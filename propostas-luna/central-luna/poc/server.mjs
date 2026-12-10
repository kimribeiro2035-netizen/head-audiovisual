// Central da Luna · prova de conceito do back-end · v1 (05/12/2026)
// Zero dependências: Node 22 (node:http + node:sqlite + node:crypto).
// Objetivo: provar o contrato entre agentes, Central e dono antes de a Luna construir o back de verdade.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ESCOLHAS = ['aprovar', 'ajuste', 'recusar', 'mudar_rumo'];
const TIPOS = ['aprovar_peca', 'decisao', 'trava', 'perguntas'];
const PRIORIDADE = { urgente: 0, alta: 1, normal: 2, baixa: 3 };
const RETRY_MS = [500, 1000, 2000, 4000, 8000]; // 5 tentativas, depois "falhou" e o agente puxa por polling

export function criarCentral({ dbPath = ':memory:', segredoWebhook = 'troque-este-segredo', staticDir = null, retryMs = RETRY_MS } = {}) {
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS projetos(id TEXT PRIMARY KEY, nome TEXT NOT NULL, fase TEXT, progresso INTEGER DEFAULT 0, lider_agente TEXT, prioridade INTEGER DEFAULT 999, estado TEXT DEFAULT 'espera', bolha TEXT, conselho TEXT);
    CREATE TABLE IF NOT EXISTS pessoas(token TEXT PRIMARY KEY, id TEXT UNIQUE, nome TEXT, papel TEXT CHECK(papel IN ('dono','aprovador','agente')));
    CREATE TABLE IF NOT EXISTS aprovadores(projeto TEXT, pessoa TEXT, PRIMARY KEY(projeto,pessoa));
    CREATE TABLE IF NOT EXISTS agentes(id TEXT PRIMARY KEY, nome TEXT, projeto TEXT, webhook TEXT,
      estado TEXT DEFAULT 'parado', fazendo_agora TEXT, progresso INTEGER, volta_com TEXT, eta_min INTEGER, visto_em TEXT);
    CREATE TABLE IF NOT EXISTS pedidos(id TEXT PRIMARY KEY, projeto TEXT NOT NULL, setor TEXT, agente TEXT NOT NULL,
      tipo TEXT NOT NULL, titulo TEXT NOT NULL, contexto TEXT, prioridade TEXT DEFAULT 'normal', prazo TEXT,
      opcoes TEXT, rec INTEGER, materiais TEXT, perguntas TEXT, demanda TEXT, trava TEXT,
      estado TEXT DEFAULT 'aberto', visto_em TEXT, criado TEXT NOT NULL, idem TEXT UNIQUE);
    CREATE TABLE IF NOT EXISTS respostas(pedido TEXT PRIMARY KEY, pessoa TEXT, escolha TEXT, nota TEXT, criado TEXT);
    CREATE TABLE IF NOT EXISTS travas(id TEXT PRIMARY KEY, projeto TEXT, titulo TEXT, motivo TEXT, destrava TEXT, estado TEXT DEFAULT 'aberta', criado TEXT, resolvido TEXT);
    CREATE TABLE IF NOT EXISTS eventos(seq INTEGER PRIMARY KEY AUTOINCREMENT, tipo TEXT, projeto TEXT, alvo TEXT, dados TEXT, criado TEXT);
    CREATE TABLE IF NOT EXISTS config(chave TEXT PRIMARY KEY, valor TEXT);
    CREATE TABLE IF NOT EXISTS consumo(id INTEGER PRIMARY KEY AUTOINCREMENT, agente TEXT, projeto TEXT, tokens INTEGER, criado TEXT);
    CREATE TABLE IF NOT EXISTS ligacoes(de TEXT, para TEXT, tipo TEXT, PRIMARY KEY(de,para,tipo));
    CREATE TABLE IF NOT EXISTS entregas(id INTEGER PRIMARY KEY AUTOINCREMENT, agente TEXT, evento INTEGER, tentativas INTEGER DEFAULT 0, estado TEXT DEFAULT 'pendente', ultimo_erro TEXT);
  `);
  const agora = () => new Date().toISOString();
  const q = (sql) => db.prepare(sql);
  const clientesSSE = new Set();

  const cfg = (k, padrao = null) => { const r = q('SELECT valor FROM config WHERE chave=?').get(k); return r ? JSON.parse(r.valor) : padrao; };
  const setCfg = (k, v) => q('INSERT OR REPLACE INTO config(chave,valor) VALUES(?,?)').run(k, JSON.stringify(v));
  // Projeto em foco: foco rápido (se ainda valendo) ganha da fila de prioridades
  function projetoEmFoco() {
    const fr = cfg('foco_rapido');
    if (fr && new Date(fr.ate) > new Date()) return fr.projeto;
    return q("SELECT id FROM projetos WHERE estado='foco' ORDER BY prioridade LIMIT 1").get()?.id || null;
  }
  // Notificação dinâmica: interrompe | resumo | central
  function classificar(tipo, projeto, dados) {
    let nivel = 'central';
    if (tipo === 'pedido.criado') nivel = dados.prioridade === 'urgente' || projeto === projetoEmFoco() ? 'interrompe' : 'resumo';
    if (tipo === 'trava.criada') nivel = (dados.presas || 0) >= 3 ? 'interrompe' : 'resumo';
    if (tipo === 'fase.concluida' || tipo === 'consumo.alerta') nivel = 'resumo';
    const np = cfg('nao_perturbe');
    if (nivel === 'interrompe' && np && dados.prioridade !== 'urgente') {
      const h = new Date().getHours(); const dentro = np.de > np.ate ? h >= np.de || h < np.ate : h >= np.de && h < np.ate;
      if (dentro) nivel = 'resumo';
    }
    return nivel;
  }
  function emitir(tipo, projeto, alvo, dados) {
    dados = { ...dados, notificar: classificar(tipo, projeto, dados || {}) };
    const criado = agora();
    const r = q('INSERT INTO eventos(tipo,projeto,alvo,dados,criado) VALUES(?,?,?,?,?)').run(tipo, projeto, alvo, JSON.stringify(dados), criado);
    const ev = { seq: Number(r.lastInsertRowid), tipo, projeto, alvo, dados, criado };
    for (const c of clientesSSE) enviarSSE(c, ev);
    return ev;
  }
  function enviarSSE(res, ev) { res.write(`id: ${ev.seq}\nevent: ${ev.tipo}\ndata: ${JSON.stringify(ev)}\n\n`); }

  // ---------- Webhook ao agente (assinado, com novas tentativas) ----------
  function assinar(corpo) { return 'sha256=' + crypto.createHmac('sha256', segredoWebhook).update(corpo).digest('hex'); }
  async function entregar(entregaId) {
    const e = q('SELECT * FROM entregas WHERE id=?').get(entregaId);
    const ag = q('SELECT * FROM agentes WHERE id=?').get(e.agente);
    const ev = q('SELECT * FROM eventos WHERE seq=?').get(e.evento);
    const corpo = JSON.stringify({ ...ev, dados: JSON.parse(ev.dados) });
    try {
      const r = await fetch(ag.webhook, { method: 'POST', headers: { 'content-type': 'application/json', 'x-central-assinatura': assinar(corpo), 'x-central-evento': String(ev.seq) }, body: corpo, signal: AbortSignal.timeout(5000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      q("UPDATE entregas SET estado='entregue', tentativas=tentativas+1 WHERE id=?").run(entregaId);
    } catch (err) {
      const t = e.tentativas + 1;
      const falhou = t >= retryMs.length;
      q('UPDATE entregas SET tentativas=?, estado=?, ultimo_erro=? WHERE id=?').run(t, falhou ? 'falhou' : 'pendente', String(err.message), entregaId);
      if (!falhou) setTimeout(() => entregar(entregaId), retryMs[t]).unref?.();
    }
  }
  function avisarAgente(agenteId, ev) {
    const ag = q('SELECT webhook FROM agentes WHERE id=?').get(agenteId);
    if (!ag?.webhook) return; // sem webhook: o agente puxa por GET /v1/agentes/:id/respostas
    const r = q('INSERT INTO entregas(agente,evento) VALUES(?,?)').run(agenteId, ev.seq);
    entregar(Number(r.lastInsertRowid));
  }

  // ---------- Regras de negócio ----------
  const erro = (status, codigo, msg) => Object.assign(new Error(msg), { status, codigo });
  function pessoaDoToken(req) {
    const t = (req.headers.authorization || '').replace(/^Bearer /, '');
    const p = t && q('SELECT * FROM pessoas WHERE token=?').get(t);
    if (!p) throw erro(401, 'sem_token', 'Token ausente ou inválido');
    return p;
  }
  function podeAprovar(p, projeto) {
    if (p.papel === 'dono') return true;
    if (p.papel === 'aprovador') return !!q('SELECT 1 FROM aprovadores WHERE projeto=? AND pessoa=?').get(projeto, p.id);
    return false;
  }
  function validarPedido(b) {
    const faltam = ['projeto', 'agente', 'tipo', 'titulo'].filter((k) => !b[k]);
    if (faltam.length) throw erro(422, 'campos_faltando', 'Faltam: ' + faltam.join(', '));
    if (!TIPOS.includes(b.tipo)) throw erro(422, 'tipo_invalido', 'tipo deve ser ' + TIPOS.join('|'));
    if (b.prioridade && !(b.prioridade in PRIORIDADE)) throw erro(422, 'prioridade_invalida', 'prioridade inválida');
    if (/^v\d+$/i.test(b.titulo.trim())) throw erro(422, 'titulo_vago', 'Título precisa dizer o que é, para que serve e de qual projeto (nunca só "v2")');
    const mats = b.materiais || [];
    for (const m of mats) for (const k of ['img', 'video', 'link']) if (m[k] && !/^(https:\/\/|\/|mat\/)/.test(m[k])) throw erro(422, 'url_insegura', `${k} precisa ser https:// ou arquivo da Central`);
    if (b.tipo === 'aprovar_peca' && !mats.some((m) => m.img || m.video)) throw erro(422, 'sem_material', 'Aprovar peça exige pelo menos uma imagem ou vídeo dentro do pedido');
  }
  function linhaPedido(p) {
    if (!p) return null;
    const r = q('SELECT escolha,nota,pessoa,criado FROM respostas WHERE pedido=?').get(p.id);
    return { ...p, opcoes: JSON.parse(p.opcoes || 'null'), materiais: JSON.parse(p.materiais || '[]'), perguntas: JSON.parse(p.perguntas || 'null'), resposta: r || null };
  }
  const ordem = () => `ORDER BY CASE p.prioridade WHEN 'urgente' THEN 0 ELSE 1 END, CASE WHEN p.projeto=? THEN 0 ELSE 1 END, COALESCE(pr.prioridade,999), CASE p.prioridade WHEN 'alta' THEN 1 WHEN 'normal' THEN 2 ELSE 3 END, COALESCE(p.prazo,'9999'), p.criado`;

  const api = {
    criarPedido(p, b, idem) {
      if (p.papel !== 'agente') throw erro(403, 'so_agente', 'Só agentes criam pedidos');
      validarPedido(b);
      if (idem) { const ja = q('SELECT * FROM pedidos WHERE idem=?').get(idem); if (ja) return { status: 200, corpo: linhaPedido(ja) }; }
      const id = b.id || 'p_' + crypto.randomUUID().slice(0, 8);
      const trava = b.trava && q("SELECT id FROM travas WHERE id=? AND estado='aberta'").get(b.trava) ? b.trava : null;
      q(`INSERT INTO pedidos(id,projeto,setor,agente,tipo,titulo,contexto,prioridade,prazo,opcoes,rec,materiais,perguntas,demanda,trava,estado,criado,idem)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(id, b.projeto, b.setor || null, b.agente, b.tipo, b.titulo, b.contexto || null,
        b.prioridade || 'normal', b.prazo || null, JSON.stringify(b.opcoes || null), b.rec ?? null, JSON.stringify(b.materiais || []),
        JSON.stringify(b.perguntas || null), b.demanda || null, trava, trava ? 'preso' : 'aberto', agora(), idem || null);
      const ped = linhaPedido(q('SELECT * FROM pedidos WHERE id=?').get(id));
      emitir('pedido.criado', b.projeto, id, ped);
      return { status: 201, corpo: ped };
    },
    listar(f) {
      const est = f.estado || 'aberto';
      const base = 'SELECT p.* FROM pedidos p LEFT JOIN projetos pr ON pr.id=p.projeto WHERE p.estado=?';
      const foco = projetoEmFoco() || '';
      const rows = f.projeto ? q(`${base} AND p.projeto=? ${ordem()}`).all(est, f.projeto, foco) : q(`${base} ${ordem()}`).all(est, foco);
      return rows.map(linhaPedido);
    },
    visto(p, id) {
      const ped = q('SELECT * FROM pedidos WHERE id=?').get(id);
      if (!ped) throw erro(404, 'nao_achei', 'Pedido não existe');
      q('UPDATE pedidos SET visto_em=COALESCE(visto_em,?) WHERE id=?').run(agora(), id);
      emitir('pedido.visto', ped.projeto, id, { por: p.id });
      return linhaPedido(q('SELECT * FROM pedidos WHERE id=?').get(id));
    },
    responder(p, id, b) {
      const ped = q('SELECT * FROM pedidos WHERE id=?').get(id);
      if (!ped) throw erro(404, 'nao_achei', 'Pedido não existe');
      if (!podeAprovar(p, ped.projeto)) throw erro(403, 'sem_permissao', 'Você não aprova este projeto');
      if (!ESCOLHAS.includes(b.escolha)) throw erro(422, 'escolha_invalida', 'escolha deve ser ' + ESCOLHAS.join('|'));
      if (b.escolha !== 'aprovar' && !(b.nota || '').trim()) throw erro(422, 'nota_obrigatoria', 'Ajuste, Recusar e Mudar rumo pedem uma nota para o agente (o que mudar, o motivo ou a nova direção)');
      db.exec('BEGIN IMMEDIATE');
      try {
        const r = q("UPDATE pedidos SET estado='respondido' WHERE id=? AND estado IN ('aberto','preso')").run(id);
        if (r.changes === 0) { db.exec('ROLLBACK'); throw erro(409, 'ja_respondido', 'Outra pessoa já respondeu este pedido'); }
        q('INSERT INTO respostas(pedido,pessoa,escolha,nota,criado) VALUES(?,?,?,?,?)').run(id, p.id, b.escolha, b.nota || null, agora());
        let pausados = [];
        if (b.escolha === 'mudar_rumo' && ped.demanda) {
          pausados = q("SELECT id FROM pedidos WHERE demanda=? AND id<>? AND estado='aberto'").all(ped.demanda, id).map((x) => x.id);
          q("UPDATE pedidos SET estado='pausado' WHERE demanda=? AND id<>? AND estado='aberto'").run(ped.demanda, id);
        }
        db.exec('COMMIT');
        const resp = { pedido: id, escolha: b.escolha, nota: b.nota || null, por: p.id, pausados };
        const ev = emitir('resposta.criada', ped.projeto, ped.agente, resp);
        avisarAgente(ped.agente, ev);
        if (b.escolha === 'mudar_rumo') {
          const lider = q('SELECT lider_agente FROM projetos WHERE id=?').get(ped.projeto)?.lider_agente;
          const ev2 = emitir('rumo.mudado', ped.projeto, lider || ped.agente, resp);
          if (lider && lider !== ped.agente) avisarAgente(lider, ev2);
        }
        return { status: 201, corpo: resp };
      } catch (e) { try { db.exec('ROLLBACK'); } catch {} throw e; }
    },
    respostasDoAgente(agente, desde) {
      return q("SELECT * FROM eventos WHERE alvo=? AND tipo IN ('resposta.criada','rumo.mudado','trava.resolvida') AND seq>? ORDER BY seq").all(agente, Number(desde) || 0)
        .map((e) => ({ ...e, dados: JSON.parse(e.dados) }));
    },
    statusAgente(p, id, b) {
      if (p.papel !== 'agente') throw erro(403, 'so_agente', 'Só agentes mandam status');
      const ag = q('SELECT * FROM agentes WHERE id=?').get(id);
      if (!ag) throw erro(404, 'nao_achei', 'Agente não existe');
      q('UPDATE agentes SET estado=?, fazendo_agora=?, progresso=?, volta_com=?, eta_min=?, visto_em=? WHERE id=?')
        .run(b.estado || 'trabalhando', b.fazendo_agora || null, b.progresso ?? null, b.volta_com || null, b.eta_min ?? null, agora(), id);
      emitir('agente.status', ag.projeto, id, b);
      return q('SELECT * FROM agentes WHERE id=?').get(id);
    },
    criarTrava(b) {
      const id = b.id || 't_' + crypto.randomUUID().slice(0, 8);
      q('INSERT INTO travas(id,projeto,titulo,motivo,destrava,criado) VALUES(?,?,?,?,?,?)').run(id, b.projeto, b.titulo, b.motivo || null, b.destrava || null, agora());
      emitir('trava.criada', b.projeto, id, b);
      return q('SELECT * FROM travas WHERE id=?').get(id);
    },
    resolverTrava(p, id) {
      const t = q('SELECT * FROM travas WHERE id=?').get(id);
      if (!t) throw erro(404, 'nao_achei', 'Trava não existe');
      if (!podeAprovar(p, t.projeto)) throw erro(403, 'sem_permissao', 'Você não resolve travas deste projeto');
      q("UPDATE travas SET estado='resolvida', resolvido=? WHERE id=?").run(agora(), id);
      const soltos = q("SELECT id, agente FROM pedidos WHERE trava=? AND estado='preso'").all(id);
      q("UPDATE pedidos SET estado='aberto' WHERE trava=? AND estado='preso'").run(id);
      for (const s of soltos) avisarAgente(s.agente, emitir('trava.resolvida', t.projeto, s.agente, { trava: id, pedido: s.id }));
      emitir('trava.resolvida', t.projeto, id, { trava: id, soltos: soltos.map((s) => s.id) });
      return { trava: id, soltos: soltos.map((s) => s.id) };
    },
    prioridades(p, b) {
      if (p.papel !== 'dono') throw erro(403, 'so_dono', 'Só o dono define prioridades');
      if (!Array.isArray(b.ordem) || !b.ordem.length) throw erro(422, 'ordem', 'Mande ordem: [ids dos projetos]');
      if (typeof b.um_por_vez === 'boolean') setCfg('um_por_vez', b.um_por_vez);
      if (typeof b.rodizio_por_fase === 'boolean') setCfg('rodizio_por_fase', b.rodizio_por_fase);
      const umPorVez = cfg('um_por_vez', true);
      // Pausado e concluído ficam como estão: só o dono muda isso (POST /v1/projetos/:id/estado)
      let n = 0;
      b.ordem.forEach((id, i) => {
        const atual = q('SELECT estado FROM projetos WHERE id=?').get(id)?.estado;
        if (atual === 'pausado' || atual === 'concluido') return q('UPDATE projetos SET prioridade=? WHERE id=?').run(i + 1, id);
        q('UPDATE projetos SET prioridade=?, estado=? WHERE id=?').run(i + 1, !umPorVez || n === 0 ? 'foco' : 'espera', id); n++;
      });
      const lista = q('SELECT id,nome,fase,prioridade,estado,lider_agente FROM projetos ORDER BY prioridade').all();
      for (const pr of lista) if (pr.lider_agente) avisarAgente(pr.lider_agente, emitir('prioridade.mudou', pr.id, pr.lider_agente, { estado: pr.estado, prioridade: pr.prioridade }));
      return lista;
    },
    concluirFase(p, id, b) {
      if (!podeAprovar(p, id)) throw erro(403, 'sem_permissao', 'Você não aprova este projeto');
      const pr = q('SELECT * FROM projetos WHERE id=?').get(id);
      if (!pr) throw erro(404, 'nao_achei', 'Projeto não existe');
      q('UPDATE projetos SET fase=?, progresso=0 WHERE id=?').run(b.proxima_fase || null, id);
      emitir('fase.concluida', id, id, { fase: pr.fase, proxima: b.proxima_fase || null });
      let novoFoco = pr.estado === 'foco' ? id : projetoEmFoco();
      if (pr.estado === 'foco' && cfg('um_por_vez', true) && (cfg('rodizio_por_fase', false) || !b.proxima_fase)) {
        const fila = q("SELECT id FROM projetos WHERE estado NOT IN ('pausado','concluido') AND id<>? ORDER BY prioridade").all(id).map((x) => x.id);
        if (b.proxima_fase) fila.push(id);
        if (!b.proxima_fase) q("UPDATE projetos SET estado='concluido' WHERE id=?").run(id);
        if (fila.length) api.prioridades({ papel: 'dono' }, { ordem: fila });
        novoFoco = projetoEmFoco();
      }
      return { projeto: id, fase_nova: b.proxima_fase || null, foco: novoFoco };
    },
    focoRapido(p, b) {
      if (p.papel !== 'dono') throw erro(403, 'so_dono', 'Só o dono');
      const ate = new Date(Date.now() + (Number(b.minutos) || 30) * 60000).toISOString();
      setCfg('foco_rapido', { projeto: b.projeto, ate });
      emitir('foco.rapido', b.projeto, b.projeto, { ate });
      return { projeto: b.projeto, ate };
    },
    consumo(p, id, b) {
      if (p.papel !== 'agente') throw erro(403, 'so_agente', 'Só agentes registram consumo');
      const ag = q('SELECT projeto FROM agentes WHERE id=?').get(id);
      if (!ag) throw erro(404, 'nao_achei', 'Agente não existe');
      q('INSERT INTO consumo(agente,projeto,tokens,criado) VALUES(?,?,?,?)').run(id, ag.projeto, Number(b.tokens) || 0, agora());
      const r = api.verConsumo();
      if (r.usado_pct >= 70 && !cfg('alerta_70_' + r.semana)) { setCfg('alerta_70_' + r.semana, true); emitir('consumo.alerta', null, 'dono', { usado_pct: r.usado_pct }); }
      return r;
    },
    verConsumo() {
      const d = new Date(); const ini = new Date(d); ini.setHours(0, 0, 0, 0); ini.setDate(ini.getDate() - ((ini.getDay() + 6) % 7)); // segunda 00h
      const limite = cfg('limite_semana_tokens', 10_000_000);
      const porProjeto = q('SELECT projeto, SUM(tokens) t FROM consumo WHERE criado>=? GROUP BY projeto ORDER BY t DESC').all(ini.toISOString());
      const total = porProjeto.reduce((a, x) => a + x.t, 0);
      const passado = (d - ini) / (7 * 864e5);
      const ritmo = passado > 0 ? total / passado : 0; // tokens por semana no ritmo atual
      const acabaEm = ritmo > limite ? new Date(ini.getTime() + (limite / ritmo) * 7 * 864e5).toISOString() : null;
      return { semana: ini.toISOString().slice(0, 10), limite, usado: total, usado_pct: Math.round((total / limite) * 100), projetos: porProjeto.map((x) => ({ projeto: x.projeto, tokens: x.t, pct: Math.round((x.t / limite) * 100) })), acaba_em: acabaEm };
    },
    resumo() {
      const desde = cfg('ultimo_resumo', 0);
      const evs = q("SELECT * FROM eventos WHERE seq>? ORDER BY seq").all(desde).map((e) => ({ ...e, dados: JSON.parse(e.dados) })).filter((e) => e.dados.notificar === 'resumo');
      const grupos = {}; for (const e of evs) (grupos[e.projeto || 'geral'] ??= []).push(e.tipo);
      const ultimo = q('SELECT COALESCE(MAX(seq),0) s FROM eventos').get().s; setCfg('ultimo_resumo', ultimo);
      return { total: evs.length, por_projeto: Object.entries(grupos).map(([projeto, tipos]) => ({ projeto, itens: tipos.length })) };
    },
    mapa() {
      const projetos = q('SELECT * FROM projetos').all(); const agentes = q('SELECT id,nome,projeto,estado FROM agentes').all();
      const nos = [...projetos.map((p) => ({ id: p.id, tipo: 'projeto', nome: p.nome, bolha: p.bolha || p.id, principal: true, estado: p.estado })),
        ...agentes.map((a) => ({ id: a.id, tipo: 'agente', nome: a.nome, bolha: q('SELECT bolha FROM projetos WHERE id=?').get(a.projeto)?.bolha || a.projeto, principal: false, estado: a.estado }))];
      const arestas = [...agentes.map((a) => ({ de: a.projeto, para: a.id, tipo: 'time' })),
        ...projetos.filter((p) => p.conselho).map((p) => ({ de: p.id, para: p.conselho, tipo: 'conselho' })),
        ...q('SELECT * FROM ligacoes').all()];
      // regra do Kim: cada bolha tem exatamente um principal
      const bolhas = {}; for (const n of nos) if (n.tipo === 'projeto') (bolhas[n.bolha] ??= []).push(n.id);
      for (const [b, ids] of Object.entries(bolhas)) { const pri = projetos.find((p) => p.id === b) ? b : ids[0]; for (const n of nos) if (n.tipo === 'projeto' && n.bolha === b) n.principal = n.id === pri; }
      return { nos, arestas };
    },
    radar() {
      return q('SELECT * FROM projetos').all().map((pr) => {
        const c = (e) => q('SELECT COUNT(*) n FROM pedidos WHERE projeto=? AND estado=?').get(pr.id, e).n;
        const precisa = c('aberto');
        const travas = q("SELECT COUNT(*) n FROM travas WHERE projeto=? AND estado='aberta'").get(pr.id).n;
        const rodando = q("SELECT COUNT(*) n FROM agentes WHERE projeto=? AND estado='trabalhando'").get(pr.id).n;
        const ult = q('SELECT MAX(criado) u FROM eventos WHERE projeto=?').get(pr.id).u;
        return { ...pr, precisa_de_voce: precisa, travas, rodando, presos: c('preso'), ultima_atividade: ult };
      }).sort((a, b) => (b.precisa_de_voce + b.travas) - (a.precisa_de_voce + a.travas));
    },
    gamificacao() {
      const resp = q('SELECT p.demanda, r.escolha FROM respostas r JOIN pedidos p ON p.id=r.pedido').all();
      const aprov = resp.filter((r) => r.escolha === 'aprovar').length;
      const abertos = q("SELECT COUNT(*) n FROM pedidos WHERE estado='aberto'").get().n;
      const media = q("SELECT AVG((julianday(r.criado)-julianday(p.criado))*1440) m FROM respostas r JOIN pedidos p ON p.id=r.pedido").get().m;
      return { fila_zerada: abertos === 0, decididos: resp.length, aprovado_taxa: resp.length ? Math.round((aprov / resp.length) * 100) : null, tempo_medio_resposta_min: media == null ? null : Math.round(media * 10) / 10 };
    },
  };

  // ---------- HTTP ----------
  const lerCorpo = (req) => new Promise((ok, falha) => {
    let s = ''; req.on('data', (c) => { s += c; if (s.length > 1e6) falha(erro(413, 'grande_demais', 'Corpo acima de 1 MB')); });
    req.on('end', () => { try { ok(s ? JSON.parse(s) : {}); } catch { falha(erro(400, 'json_invalido', 'JSON inválido')); } });
  });
  const json = (res, status, corpo) => { res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' }); res.end(JSON.stringify(corpo)); };

  const server = http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x');
    const m = (metodo, re) => req.method === metodo && u.pathname.match(re);
    let k;
    try {
      if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type,idempotency-key,last-event-id', 'access-control-allow-methods': 'GET,POST' }); return res.end(); }
      if (staticDir && req.method === 'GET' && !u.pathname.startsWith('/v1/')) {
        const f = path.join(staticDir, u.pathname === '/' ? 'index.html' : path.normalize(u.pathname).replace(/^(\.\.[/\\])+/, ''));
        if (f.startsWith(staticDir) && fs.existsSync(f) && fs.statSync(f).isFile()) {
          const tipo = { '.html': 'text/html; charset=utf-8', '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream';
          res.writeHead(200, { 'content-type': tipo }); return fs.createReadStream(f).pipe(res);
        }
      }
      if (m('GET', /^\/v1\/saude$/)) return json(res, 200, { ok: true });
      if (m('GET', /^\/v1\/eventos$/)) {
        const desde = Number(req.headers['last-event-id'] || u.searchParams.get('desde') || 0);
        const perdidos = q('SELECT * FROM eventos WHERE seq>? ORDER BY seq').all(desde).map((e) => ({ ...e, dados: JSON.parse(e.dados) }));
        if ((req.headers.accept || '').includes('text/event-stream')) {
          res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive', 'access-control-allow-origin': '*' });
          res.write('retry: 2000\n\n');
          for (const e of perdidos) enviarSSE(res, e);
          // Achado do teste E04: sem isto, a tela que conectou sem eventos não tinha Last-Event-ID e perdia o que chegava durante a queda.
          const ultimo = q('SELECT COALESCE(MAX(seq),0) s FROM eventos').get().s;
          if (!perdidos.length) res.write(`id: ${ultimo}\nevent: ola\ndata: {}\n\n`);
          clientesSSE.add(res);
          const pulso = setInterval(() => res.write(': pulso\n\n'), 15000);
          req.on('close', () => { clearInterval(pulso); clientesSSE.delete(res); });
          return;
        }
        return json(res, 200, perdidos); // plano B: polling simples
      }
      const p = pessoaDoToken(req);
      if (m('POST', /^\/v1\/pedidos$/)) { const r = api.criarPedido(p, await lerCorpo(req), req.headers['idempotency-key']); return json(res, r.status, r.corpo); }
      if (m('GET', /^\/v1\/pedidos$/)) return json(res, 200, api.listar(Object.fromEntries(u.searchParams)));
      if ((k = m('POST', /^\/v1\/pedidos\/([\w-]+)\/visto$/))) return json(res, 200, api.visto(p, k[1]));
      if ((k = m('POST', /^\/v1\/pedidos\/([\w-]+)\/resposta$/))) { const r = api.responder(p, k[1], await lerCorpo(req)); return json(res, r.status, r.corpo); }
      if ((k = m('GET', /^\/v1\/agentes\/([\w-]+)\/respostas$/))) return json(res, 200, api.respostasDoAgente(k[1], u.searchParams.get('desde')));
      if ((k = m('POST', /^\/v1\/agentes\/([\w-]+)\/status$/))) return json(res, 200, api.statusAgente(p, k[1], await lerCorpo(req)));
      if (m('GET', /^\/v1\/agentes$/)) return json(res, 200, q('SELECT id,nome,projeto,estado,fazendo_agora,progresso,volta_com,eta_min,visto_em FROM agentes').all());
      if (m('POST', /^\/v1\/travas$/)) return json(res, 201, api.criarTrava(await lerCorpo(req)));
      if ((k = m('POST', /^\/v1\/travas\/([\w-]+)\/resolver$/))) return json(res, 200, api.resolverTrava(p, k[1]));
      if (m('POST', /^\/v1\/prioridades$/)) return json(res, 200, api.prioridades(p, await lerCorpo(req)));
      if ((k = m('POST', /^\/v1\/projetos\/([\w-]+)\/concluir-fase$/))) return json(res, 200, api.concluirFase(p, k[1], await lerCorpo(req)));
      if ((k = m('POST', /^\/v1\/projetos\/([\w-]+)\/estado$/))) {
        if (p.papel !== 'dono') throw erro(403, 'so_dono', 'Só o dono');
        const b = await lerCorpo(req); if (!['pausado', 'espera'].includes(b.estado)) throw erro(422, 'estado', 'estado: pausado|espera');
        q('UPDATE projetos SET estado=? WHERE id=?').run(b.estado, k[1]); emitir('projeto.estado', k[1], k[1], b); return json(res, 200, { id: k[1], ...b });
      }
      if (m('POST', /^\/v1\/foco-rapido$/)) return json(res, 200, api.focoRapido(p, await lerCorpo(req)));
      if (m('POST', /^\/v1\/config$/)) { if (p.papel !== 'dono') throw erro(403, 'so_dono', 'Só o dono'); const b = await lerCorpo(req); for (const [kk, v] of Object.entries(b)) setCfg(kk, v); return json(res, 200, b); }
      if ((k = m('POST', /^\/v1\/agentes\/([\w-]+)\/consumo$/))) return json(res, 200, api.consumo(p, k[1], await lerCorpo(req)));
      if (m('GET', /^\/v1\/consumo$/)) return json(res, 200, api.verConsumo());
      if (m('GET', /^\/v1\/resumo$/)) return json(res, 200, api.resumo());
      if (m('GET', /^\/v1\/mapa$/)) return json(res, 200, api.mapa());
      if (m('POST', /^\/v1\/ligacoes$/)) { const b = await lerCorpo(req); q('INSERT OR IGNORE INTO ligacoes(de,para,tipo) VALUES(?,?,?)').run(b.de, b.para, b.tipo); return json(res, 201, b); }
      if (m('GET', /^\/v1\/radar$/)) return json(res, 200, api.radar());
      if (m('GET', /^\/v1\/gamificacao$/)) return json(res, 200, api.gamificacao());
      throw erro(404, 'rota', 'Rota não existe');
    } catch (e) {
      json(res, e.status || 500, { erro: e.codigo || 'interno', mensagem: e.message });
    }
  });

  const semear = (s) => {
    for (const pr of s.projetos || []) q('INSERT OR REPLACE INTO projetos(id,nome,fase,progresso,lider_agente,prioridade,estado,bolha,conselho) VALUES(?,?,?,?,?,?,?,?,?)').run(pr.id, pr.nome, pr.fase || null, pr.progresso || 0, pr.lider_agente || null, pr.prioridade ?? 999, pr.estado || 'espera', pr.bolha || null, pr.conselho || null);
    for (const pe of s.pessoas || []) q('INSERT OR REPLACE INTO pessoas(token,id,nome,papel) VALUES(?,?,?,?)').run(pe.token, pe.id, pe.nome, pe.papel);
    for (const a of s.aprovadores || []) q('INSERT OR REPLACE INTO aprovadores(projeto,pessoa) VALUES(?,?)').run(a.projeto, a.pessoa);
    for (const ag of s.agentes || []) q('INSERT OR REPLACE INTO agentes(id,nome,projeto,webhook) VALUES(?,?,?,?)').run(ag.id, ag.nome, ag.projeto, ag.webhook || null);
  };
  return { server, db, api, semear, assinar, fechar: () => { for (const c of clientesSSE) c.end(); server.close(); } };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const c = criarCentral({ dbPath: process.env.CENTRAL_DB || 'central.db', segredoWebhook: process.env.CENTRAL_SEGREDO || 'troque-este-segredo', staticDir: path.resolve('front') });
  if (fs.existsSync('semente.json')) c.semear(JSON.parse(fs.readFileSync('semente.json', 'utf8')));
  const porta = Number(process.env.PORT || 8787);
  c.server.listen(porta, () => console.log('Central da Luna (POC) em http://localhost:' + porta));
}
