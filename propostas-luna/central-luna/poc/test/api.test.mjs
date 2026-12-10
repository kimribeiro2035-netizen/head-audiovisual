// Testes do contrato da Central da Luna (POC). Rodar: node --test test/
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import { criarCentral } from '../server.mjs';

const SEGREDO = 'segredo-de-teste';
let c, base, hook, hookBase, recebidos = [], falharProximas = 0;
const DONO = 'tok-dono', APROV = 'tok-aprov', AG = 'tok-agente', OUTRO = 'tok-outro';

async function chamar(metodo, rota, corpo, token = AG, extra = {}) {
  const r = await fetch(base + rota, { method: metodo, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token, ...extra }, body: corpo ? JSON.stringify(corpo) : undefined });
  return { status: r.status, corpo: await r.json() };
}
const pedido = (x = {}) => ({ projeto: 'luna', agente: 'ag-motion', tipo: 'aprovar_peca', titulo: 'Criativo 16 · A IA que manda mensagem primeiro · 4:5 · v3', materiais: [{ t: 'Prévia 4:5', video: 'mat/c16-v3.mp4' }], ...x });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
async function ate(cond, ms = 5000) { const t = Date.now(); while (Date.now() - t < ms) { if (await cond()) return true; await esperar(50); } return false; }

before(async () => {
  hook = http.createServer((req, res) => {
    let s = ''; req.on('data', (d) => (s += d)); req.on('end', () => {
      if (falharProximas > 0) { falharProximas--; res.writeHead(503); return res.end(); }
      recebidos.push({ corpo: s, assinatura: req.headers['x-central-assinatura'] }); res.writeHead(200); res.end('ok');
    });
  });
  await new Promise((r) => hook.listen(0, r));
  hookBase = 'http://127.0.0.1:' + hook.address().port;
  c = criarCentral({ segredoWebhook: SEGREDO, retryMs: [50, 100, 150, 200, 250] });
  c.semear({
    projetos: [{ id: 'luna', nome: 'Luna', fase: 'Fase 1 · Motor Luna v1', lider_agente: 'ag-lider' }, { id: 'bumma', nome: 'Bumma', fase: 'Fase 1' }],
    pessoas: [{ token: DONO, id: 'kim', nome: 'Kim', papel: 'dono' }, { token: APROV, id: 'ana', nome: 'Ana', papel: 'aprovador' }, { token: AG, id: 'ag-motion', nome: 'Motion de criativos', papel: 'agente' }, { token: OUTRO, id: 'zeca', nome: 'Zeca', papel: 'aprovador' }],
    aprovadores: [{ projeto: 'luna', pessoa: 'ana' }],
    agentes: [{ id: 'ag-motion', nome: 'Motion de criativos', projeto: 'luna', webhook: hookBase + '/motion' }, { id: 'ag-lider', nome: 'Gestor de publicidade', projeto: 'luna', webhook: hookBase + '/lider' }, { id: 'ag-sem-hook', nome: 'Revisão', projeto: 'bumma' }],
  });
  await new Promise((r) => c.server.listen(0, r));
  base = 'http://127.0.0.1:' + c.server.address().port;
});
after(() => { c.fechar(); hook.close(); });

test('T01 · agente cria pedido com material e ele entra na fila', async () => {
  const r = await chamar('POST', '/v1/pedidos', pedido({ id: 'p1' }));
  assert.equal(r.status, 201); assert.equal(r.corpo.estado, 'aberto'); assert.equal(r.corpo.materiais[0].video, 'mat/c16-v3.mp4');
});
test('T02 · regra do Kim: aprovar peça sem imagem ou vídeo é recusado (422)', async () => {
  const r = await chamar('POST', '/v1/pedidos', pedido({ materiais: [{ link: 'https://claude.ai/x' }] }));
  assert.equal(r.status, 422); assert.equal(r.corpo.erro, 'sem_material');
});
test('T03 · regra do Kim: título vago ("v2") é recusado', async () => {
  const r = await chamar('POST', '/v1/pedidos', pedido({ titulo: 'v2' }));
  assert.equal(r.corpo.erro, 'titulo_vago');
});
test('T04 · material com URL insegura (http, javascript:) é recusado', async () => {
  const r = await chamar('POST', '/v1/pedidos', pedido({ materiais: [{ img: 'javascript:alert(1)' }] }));
  assert.equal(r.corpo.erro, 'url_insegura');
});
test('T05 · mesmo pedido mandado 2x (rede caiu) não duplica: Idempotency-Key', async () => {
  const a = await chamar('POST', '/v1/pedidos', pedido({ titulo: 'Criativo 17 · 4:5 · v1' }), AG, { 'idempotency-key': 'k-17' });
  const b = await chamar('POST', '/v1/pedidos', pedido({ titulo: 'Criativo 17 · 4:5 · v1' }), AG, { 'idempotency-key': 'k-17' });
  assert.equal(a.status, 201); assert.equal(b.status, 200); assert.equal(a.corpo.id, b.corpo.id);
});
test('T06 · urgente aparece no topo da fila', async () => {
  await chamar('POST', '/v1/pedidos', pedido({ id: 'p-urg', prioridade: 'urgente', titulo: 'Criativo 18 · urgente · v1' }));
  const r = await chamar('GET', '/v1/pedidos', null, DONO);
  assert.equal(r.corpo[0].id, 'p-urg');
});
test('T07 · agente não pode aprovar o próprio pedido (403)', async () => {
  const r = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'aprovar' }, AG);
  assert.equal(r.status, 403);
});
test('T08 · aprovador de outro projeto não aprova (403)', async () => {
  const r = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'aprovar' }, OUTRO);
  assert.equal(r.status, 403);
});
test('T09 · Ajuste sem nota é recusado (o agente precisa saber o quê)', async () => {
  const r = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'ajuste' }, DONO);
  assert.equal(r.corpo.erro, 'nota_obrigatoria');
});
test('T23 · Recusar sem motivo é recusado; nota só com espaços também', async () => {
  const r = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'recusar' }, DONO);
  assert.equal(r.corpo.erro, 'nota_obrigatoria');
  const r2 = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'mudar_rumo', nota: '   ' }, DONO);
  assert.equal(r2.corpo.erro, 'nota_obrigatoria');
});
test('T10 · Kim aprova: resposta volta ao agente por webhook assinado (HMAC)', async () => {
  recebidos = [];
  const r = await chamar('POST', '/v1/pedidos/p1/resposta', { escolha: 'aprovar', nota: 'Pode agendar' }, DONO);
  assert.equal(r.status, 201);
  assert.ok(await ate(() => recebidos.length >= 1));
  const { corpo, assinatura } = recebidos[0];
  const esperado = 'sha256=' + crypto.createHmac('sha256', SEGREDO).update(corpo).digest('hex');
  assert.equal(assinatura, esperado);
  assert.equal(JSON.parse(corpo).dados.escolha, 'aprovar');
});
test('T11 · dois aprovadores tocam ao mesmo tempo: só um vale, o outro recebe 409', async () => {
  await chamar('POST', '/v1/pedidos', pedido({ id: 'p-corrida', titulo: 'Criativo 19 · 4:5 · v1' }));
  const [a, b] = await Promise.all([chamar('POST', '/v1/pedidos/p-corrida/resposta', { escolha: 'aprovar' }, DONO), chamar('POST', '/v1/pedidos/p-corrida/resposta', { escolha: 'recusar', nota: 'fora da marca' }, APROV)]);
  assert.deepEqual([a.status, b.status].sort(), [201, 409]);
});
test('T12 · webhook do agente fora do ar: tenta de novo até entregar', async () => {
  recebidos = []; falharProximas = 2;
  await chamar('POST', '/v1/pedidos', pedido({ id: 'p-retry', titulo: 'Criativo 20 · 4:5 · v1' }));
  await chamar('POST', '/v1/pedidos/p-retry/resposta', { escolha: 'aprovar' }, DONO);
  assert.ok(await ate(() => recebidos.some((x) => JSON.parse(x.corpo).dados.pedido === 'p-retry')));
  const e = c.db.prepare("SELECT * FROM entregas ORDER BY id DESC LIMIT 1").get();
  assert.equal(e.estado, 'entregue'); assert.equal(e.tentativas, 3);
});
test('T13 · plano B: agente sem webhook puxa as respostas por polling', async () => {
  c.db.prepare("INSERT INTO pessoas(token,id,nome,papel) VALUES('tok-rev','ag-sem-hook','Revisão','agente')").run();
  await chamar('POST', '/v1/pedidos', { projeto: 'bumma', agente: 'ag-sem-hook', tipo: 'decisao', titulo: 'Bumma · legenda do post 3 · decisão', id: 'p-poll', opcoes: [{ l: 'A' }, { l: 'B' }] }, 'tok-rev');
  await chamar('POST', '/v1/pedidos/p-poll/resposta', { escolha: 'aprovar' }, DONO);
  const r = await chamar('GET', '/v1/agentes/ag-sem-hook/respostas?desde=0', null, 'tok-rev');
  assert.equal(r.corpo.at(-1).dados.pedido, 'p-poll');
});
test('T14 · Mudar rumo pausa os outros pedidos da mesma demanda e avisa o líder', async () => {
  recebidos = [];
  await chamar('POST', '/v1/pedidos', pedido({ id: 'd1', demanda: 'camp-seg', titulo: 'Campanha segunda · criativo A · v1' }));
  await chamar('POST', '/v1/pedidos', pedido({ id: 'd2', demanda: 'camp-seg', titulo: 'Campanha segunda · criativo B · v1' }));
  const r = await chamar('POST', '/v1/pedidos/d1/resposta', { escolha: 'mudar_rumo', nota: 'Quero com apresentador falando' }, DONO);
  assert.deepEqual(r.corpo.pausados, ['d2']);
  const d2 = c.db.prepare("SELECT estado FROM pedidos WHERE id='d2'").get();
  assert.equal(d2.estado, 'pausado');
  assert.ok(await ate(() => recebidos.some((x) => JSON.parse(x.corpo).tipo === 'rumo.mudado')));
});
test('T15 · trava prende pedidos e, resolvida, solta e avisa o agente', async () => {
  await chamar('POST', '/v1/travas', { id: 'tr-motor', projeto: 'luna', titulo: 'Motor Luna v1', motivo: 'Nenhum motion antes do motor', destrava: 'aprovar a combinação' }, DONO);
  const p = await chamar('POST', '/v1/pedidos', pedido({ id: 'p-preso', trava: 'tr-motor', titulo: 'Reels 3 · Agora tem · v1' }));
  assert.equal(p.corpo.estado, 'preso');
  const r = await chamar('POST', '/v1/travas/tr-motor/resolver', null, DONO);
  assert.deepEqual(r.corpo.soltos, ['p-preso']);
  assert.equal(c.db.prepare("SELECT estado FROM pedidos WHERE id='p-preso'").get().estado, 'aberto');
});
test('T16 · tempo real: a Central recebe o pedido novo por SSE sem recarregar', async () => {
  const ctrl = new AbortController();
  const r = await fetch(base + '/v1/eventos', { headers: { accept: 'text/event-stream', 'last-event-id': '999999' }, signal: ctrl.signal });
  const leitor = r.body.getReader(); let txt = '';
  await chamar('POST', '/v1/pedidos', pedido({ id: 'p-sse', titulo: 'Criativo 21 · 4:5 · v1' }));
  const t = Date.now();
  while (!txt.includes('p-sse') && Date.now() - t < 3000) txt += new TextDecoder().decode((await leitor.read()).value);
  ctrl.abort();
  assert.ok(txt.includes('event: pedido.criado') && txt.includes('p-sse'));
});
test('T17 · conexão caiu: ao voltar com Last-Event-ID recebe só o que perdeu', async () => {
  const todos = (await (await fetch(base + '/v1/eventos?desde=0')).json());
  const meio = todos[Math.floor(todos.length / 2)].seq;
  const resto = await (await fetch(base + '/v1/eventos', { headers: { 'last-event-id': String(meio) } })).json();
  assert.equal(resto[0].seq, meio + 1); assert.equal(resto.length, todos.length - todos.findIndex((e) => e.seq === meio) - 1);
});
test('T18 · Radar ordena quem precisa de você primeiro e conta travas', async () => {
  const r = await chamar('GET', '/v1/radar', null, DONO);
  assert.equal(r.corpo[0].id, 'luna'); assert.ok(r.corpo[0].precisa_de_voce >= 1);
});
test('T19 · status do agente (fazendo agora, volta com) aparece em Agentes ao vivo', async () => {
  await chamar('POST', '/v1/agentes/ag-motion/status', { estado: 'trabalhando', fazendo_agora: 'Renderizando o criativo 17', progresso: 40, volta_com: '3 versões para aprovar', eta_min: 20 });
  const r = await chamar('GET', '/v1/agentes', null, DONO);
  const ag = r.corpo.find((a) => a.id === 'ag-motion');
  assert.equal(ag.volta_com, '3 versões para aprovar'); assert.equal(ag.progresso, 40);
});
test('T20 · gamificação calcula a partir das decisões reais (sem número inventado)', async () => {
  const r = await chamar('GET', '/v1/gamificacao', null, DONO);
  assert.ok(r.corpo.decididos >= 5); assert.equal(typeof r.corpo.aprovado_taxa, 'number');
});
test('T21 · carga: 10 projetos × 50 pedidos, fila e radar respondem rápido', async () => {
  for (let i = 0; i < 10; i++) c.semear({ projetos: [{ id: 'carga' + i, nome: 'Projeto ' + i }] });
  const ins = c.db.prepare("INSERT INTO pedidos(id,projeto,agente,tipo,titulo,estado,criado,materiais) VALUES(?,?,?,?,?,?,?,?)");
  for (let i = 0; i < 10; i++) for (let j = 0; j < 50; j++) ins.run(`c${i}-${j}`, 'carga' + i, 'ag-motion', 'decisao', `Projeto ${i} · item ${j}`, 'aberto', new Date().toISOString(), '[]');
  let t = performance.now(); const f = await chamar('GET', '/v1/pedidos', null, DONO); const tf = performance.now() - t;
  t = performance.now(); await chamar('GET', '/v1/radar', null, DONO); const tr = performance.now() - t;
  console.log(`   fila com ${f.corpo.length} pedidos: ${tf.toFixed(0)} ms · radar: ${tr.toFixed(0)} ms`);
  assert.ok(f.corpo.length >= 500); assert.ok(tf < 500 && tr < 500);
});
test('T22 · sem token não entra (401)', async () => {
  const r = await fetch(base + '/v1/pedidos'); assert.equal(r.status, 401);
});
