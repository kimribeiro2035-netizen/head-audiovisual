// Testes da v2: prioridade em fases, foco, notificação dinâmica, consumo, mapa.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { criarCentral } from '../server.mjs';

let c, base;
const DONO = 'tok-dono', AG = 'tok-ag';
const chamar = async (metodo, rota, corpo, token = DONO) => { const r = await fetch(base + rota, { method: metodo, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: corpo ? JSON.stringify(corpo) : undefined }); return { status: r.status, corpo: await r.json() }; };
const pedido = (id, projeto, x = {}) => ({ id, projeto, agente: 'ag-' + projeto, tipo: 'decisao', titulo: `${projeto} · item ${id} · v1`, ...x });

before(async () => {
  c = criarCentral({});
  const projs = ['luna', 'futurecut', 'fsound', 'crm'];
  c.semear({
    projetos: [{ id: 'luna', nome: 'Luna', fase: 'Fase 1 · Motor Luna v1', lider_agente: 'ag-luna', bolha: 'luna', conselho: 'vmf-conselho' }, { id: 'insta', nome: 'Instagram Luna', bolha: 'luna' }, ...projs.slice(1).map((id) => ({ id, nome: id, fase: 'Fase 1', lider_agente: 'ag-' + id }))],
    pessoas: [{ token: DONO, id: 'kim', nome: 'Kim', papel: 'dono' }, { token: AG, id: 'ag-luna', nome: 'Gestor Luna', papel: 'agente' }],
    agentes: projs.map((id) => ({ id: 'ag-' + id, nome: 'Líder ' + id, projeto: id })),
  });
  await new Promise((r) => c.server.listen(0, r));
  base = 'http://127.0.0.1:' + c.server.address().port;
});
after(() => c.fechar());

test('P01 · um projeto por vez: só o primeiro da fila fica em foco', async () => {
  const r = await chamar('POST', '/v1/prioridades', { ordem: ['luna', 'futurecut', 'fsound', 'crm'], um_por_vez: true });
  assert.deepEqual(r.corpo.filter((p) => p.estado === 'foco').map((p) => p.id), ['luna']);
});
test('P02 · agente não muda prioridade (403)', async () => {
  assert.equal((await chamar('POST', '/v1/prioridades', { ordem: ['crm'] }, AG)).status, 403);
});
test('P03 · fila: urgente primeiro, depois o projeto em foco, depois a ordem de prioridade', async () => {
  await chamar('POST', '/v1/pedidos', pedido('a', 'crm'), AG);
  await chamar('POST', '/v1/pedidos', pedido('b', 'luna'), AG);
  await chamar('POST', '/v1/pedidos', pedido('c', 'fsound', { prioridade: 'urgente' }), AG);
  await chamar('POST', '/v1/pedidos', pedido('d', 'futurecut'), AG);
  const ids = (await chamar('GET', '/v1/pedidos')).corpo.map((p) => p.id);
  assert.deepEqual(ids, ['c', 'b', 'd', 'a']);
});
test('P04 · notificação: projeto em foco e urgente interrompem; outros vão para o resumo', async () => {
  const evs = await (await fetch(base + '/v1/eventos?desde=0')).json();
  const n = Object.fromEntries(evs.filter((e) => e.tipo === 'pedido.criado').map((e) => [e.alvo, e.dados.notificar]));
  assert.deepEqual(n, { a: 'resumo', b: 'interrompe', c: 'interrompe', d: 'resumo' });
});
test('P05 · resumo agrupa por projeto e não repete o que já foi resumido', async () => {
  const r1 = (await chamar('GET', '/v1/resumo')).corpo;
  assert.ok(r1.por_projeto.some((g) => g.projeto === 'crm'));
  const r2 = (await chamar('GET', '/v1/resumo')).corpo;
  assert.equal(r2.total, 0);
});
test('P06 · foco rápido de 30 min: o projeto escolhido passa a interromper e sobe na fila', async () => {
  await chamar('POST', '/v1/foco-rapido', { projeto: 'crm', minutos: 30 });
  await chamar('POST', '/v1/pedidos', pedido('e', 'crm'), AG);
  const ev = (await (await fetch(base + '/v1/eventos?desde=0')).json()).find((x) => x.alvo === 'e');
  assert.equal(ev.dados.notificar, 'interrompe');
  const ids = (await chamar('GET', '/v1/pedidos')).corpo.map((p) => p.id);
  assert.deepEqual(ids.slice(0, 3), ['c', 'a', 'e']);
  c.db.prepare("DELETE FROM config WHERE chave='foco_rapido'").run();
});
test('P07 · não perturbe: fora do urgente, nada interrompe', async () => {
  const h = new Date().getHours();
  await chamar('POST', '/v1/config', { nao_perturbe: { de: h, ate: (h + 1) % 24 } });
  await chamar('POST', '/v1/pedidos', pedido('f', 'luna'), AG);
  await chamar('POST', '/v1/pedidos', pedido('g', 'luna', { prioridade: 'urgente' }), AG);
  const evs = await (await fetch(base + '/v1/eventos?desde=0')).json();
  assert.equal(evs.find((x) => x.alvo === 'f').dados.notificar, 'resumo');
  assert.equal(evs.find((x) => x.alvo === 'g').dados.notificar, 'interrompe');
  await chamar('POST', '/v1/config', { nao_perturbe: null });
});
test('P08 · fase concluída sem rodízio: o projeto em foco continua até acabar', async () => {
  const r = await chamar('POST', '/v1/projetos/luna/concluir-fase', { proxima_fase: 'Fase 2 · Criativos' });
  assert.equal(r.corpo.foco, 'luna');
});
test('P09 · com rodízio por fase: ao concluir a fase, o foco passa ao próximo e o atual vai para o fim', async () => {
  await chamar('POST', '/v1/config', { rodizio_por_fase: true });
  const r = await chamar('POST', '/v1/projetos/luna/concluir-fase', { proxima_fase: 'Fase 3 · Teste' });
  assert.equal(r.corpo.foco, 'futurecut');
  const ordem = c.db.prepare("SELECT id FROM projetos WHERE prioridade<999 ORDER BY prioridade").all().map((x) => x.id);
  assert.equal(ordem.at(-1), 'luna');
});
test('P10 · projeto concluído (sem próxima fase) sai da fila e o próximo assume', async () => {
  const r = await chamar('POST', '/v1/projetos/futurecut/concluir-fase', {});
  assert.equal(c.db.prepare("SELECT estado FROM projetos WHERE id='futurecut'").get().estado, 'concluido');
  assert.notEqual(r.corpo.foco, 'futurecut');
});
test('P11 · consumo: soma por projeto, alerta uma vez ao passar de 70% e prevê quando acaba', async () => {
  await chamar('POST', '/v1/config', { limite_semana_tokens: 1000 });
  await chamar('POST', '/v1/agentes/ag-luna/consumo', { tokens: 500 }, AG);
  const r = (await chamar('POST', '/v1/agentes/ag-luna/consumo', { tokens: 250 }, AG)).corpo;
  assert.equal(r.usado_pct, 75); assert.equal(r.projetos[0].projeto, 'luna');
  await chamar('POST', '/v1/agentes/ag-luna/consumo', { tokens: 10 }, AG);
  const alertas = (await (await fetch(base + '/v1/eventos?desde=0')).json()).filter((e) => e.tipo === 'consumo.alerta');
  assert.equal(alertas.length, 1);
});
test('P12 · mapa: cada bolha tem exatamente um principal, com time e conselho ligados', async () => {
  await chamar('POST', '/v1/ligacoes', { de: 'fsound', para: 'luna', tipo: 'usa motor' });
  const m = (await chamar('GET', '/v1/mapa')).corpo;
  const principais = {}; for (const n of m.nos.filter((n) => n.tipo === 'projeto')) principais[n.bolha] = (principais[n.bolha] || 0) + (n.principal ? 1 : 0);
  assert.ok(Object.values(principais).every((x) => x === 1));
  assert.equal(m.nos.find((n) => n.id === 'insta').principal, false);
  assert.ok(m.arestas.some((a) => a.tipo === 'conselho' && a.para === 'vmf-conselho'));
  assert.ok(m.arestas.some((a) => a.tipo === 'usa motor'));
});
test('P13 · projeto concluído ou pausado não volta ao foco quando a fila é reordenada', async () => {
  await chamar('POST', '/v1/projetos/crm/estado', { estado: 'pausado' });
  const r = (await chamar('POST', '/v1/prioridades', { ordem: ['futurecut', 'crm', 'fsound', 'luna'] })).corpo;
  const est = Object.fromEntries(r.map((p) => [p.id, p.estado]));
  assert.equal(est.futurecut, 'concluido'); assert.equal(est.crm, 'pausado'); assert.equal(est.fsound, 'foco'); assert.equal(est.luna, 'espera');
});
