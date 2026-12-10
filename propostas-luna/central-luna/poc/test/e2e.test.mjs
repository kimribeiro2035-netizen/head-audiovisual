// Teste no navegador real (Chromium): tempo real, vídeo mudo em loop, aprovar, celular, fila zerada.
// Rodar: NODE_PATH=$(npm root -g) node --test test/e2e.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { criarCentral } from '../server.mjs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require(path.join(process.env.NODE_PATH || '', 'playwright'));

let c, base, nav, hook, recebidos = [];
const ag = (rota, corpo) => fetch(base + rota, { method: 'POST', headers: { authorization: 'Bearer tok-ag', 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
const pedido = (id, x = {}) => ({ id, projeto: 'luna', agente: 'ag-motion', tipo: 'aprovar_peca', titulo: `Criativo ${id} · 4:5 · v1`, contexto: 'Abre a campanha de segunda', materiais: [{ video: '/mat/c16-v3.mp4' }], ...x });

const limparFila = async () => { const l = await (await fetch(base + '/v1/pedidos', { headers: { authorization: 'Bearer tok-kim' } })).json();
  for (const p of l) await fetch(base + `/v1/pedidos/${p.id}/resposta`, { method: 'POST', headers: { authorization: 'Bearer tok-kim', 'content-type': 'application/json' }, body: JSON.stringify({ escolha: 'recusar', nota: 'limpeza do teste' }) }); };
before(async () => {
  hook = http.createServer((req, res) => { let s = ''; req.on('data', (d) => (s += d)); req.on('end', () => { recebidos.push(JSON.parse(s)); res.end('ok'); }); });
  await new Promise((r) => hook.listen(0, r));
  c = criarCentral({ staticDir: path.resolve('front') });
  c.semear({ projetos: [{ id: 'luna', nome: 'Luna' }], pessoas: [{ token: 'tok-kim', id: 'kim', nome: 'Kim', papel: 'dono' }, { token: 'tok-ag', id: 'ag-motion', nome: 'Motion', papel: 'agente' }],
    agentes: [{ id: 'ag-motion', nome: 'Motion de criativos', projeto: 'luna', webhook: 'http://127.0.0.1:' + hook.address().port }] });
  await new Promise((r) => c.server.listen(0, r));
  base = 'http://127.0.0.1:' + c.server.address().port;
  nav = await chromium.launch({ executablePath: process.env.CHROME || undefined });
});
after(async () => { await nav?.close(); c.fechar(); hook.close(); });

test('E01 · computador: pedido aparece sozinho, vídeo toca mudo em loop, Aprovar devolve ao agente, fila zera', async () => {
  const pg = await nav.newPage({ viewport: { width: 1280, height: 800 } });
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForSelector('#zerada');
  await pg.waitForFunction(() => document.getElementById('vivo').textContent.includes('ao vivo'));
  const t0 = Date.now();
  await ag('/v1/pedidos', pedido('16', { prioridade: 'urgente' }));
  await pg.waitForSelector('.card[data-id="16"]', { timeout: 3000 });
  console.log(`   pedido apareceu na tela em ${Date.now() - t0} ms, sem recarregar`);
  const v = await pg.$('video');
  await pg.waitForFunction((el) => el.currentTime > 0.5, v, { timeout: 5000 });
  const st = await v.evaluate((el) => ({ muted: el.muted, loop: el.loop, paused: el.paused, playsInline: el.playsInline }));
  assert.deepEqual(st, { muted: true, loop: true, paused: false, playsInline: true });
  await pg.screenshot({ path: 'evidencias/e01-computador-pedido.png' });
  await pg.click('.card[data-id="16"] button[data-e="aprovar"]');
  await pg.waitForSelector('#zerada');
  await new Promise((r) => setTimeout(r, 300));
  assert.ok(recebidos.some((e) => e.tipo === 'resposta.criada' && e.dados.pedido === '16' && e.dados.escolha === 'aprovar'));
  await pg.screenshot({ path: 'evidencias/e01-computador-fila-zerada.png' });
  await pg.close();
});

test('E02 · Ajuste sem nota mostra o motivo no próprio cartão; com nota, vai', async () => {
  const pg = await nav.newPage();
  await ag('/v1/pedidos', pedido('17'));
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForSelector('.card[data-id="17"]');
  await pg.click('.card[data-id="17"] button[data-e="ajuste"]');
  await pg.waitForFunction(() => document.querySelector('.card[data-id="17"] textarea').placeholder.includes('nota'));
  await pg.fill('.card[data-id="17"] textarea', 'Trocar a música');
  await pg.click('.card[data-id="17"] button[data-e="ajuste"]');
  await pg.waitForSelector('#zerada');
  await pg.close();
});

test('E03 · celular (390×844, toque): cartão em uma coluna, botões de 44 px, vídeo toca', async () => {
  const ctx = await nav.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined });
  const pg = await ctx.newPage();
  await ag('/v1/pedidos', pedido('18'));
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForSelector('.card[data-id="18"] video');
  await pg.waitForFunction(() => document.querySelector('video').currentTime > 0.3, null, { timeout: 5000 });
  const larg = await pg.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert.ok(larg[0] <= larg[1], 'sem rolagem para o lado');
  const alt = await pg.$eval('button[data-e="aprovar"]', (b) => b.getBoundingClientRect().height);
  assert.ok(alt >= 44);
  await pg.screenshot({ path: 'evidencias/e03-celular.png' });
  await pg.tap('button[data-e="aprovar"]');
  await pg.waitForSelector('#zerada');
  await ctx.close();
});

test('E04 · conexão cai e volta: a tela reconecta sozinha e recebe o que chegou', async () => {
  const pg = await nav.newPage();
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForFunction(() => document.getElementById('vivo').textContent.includes('ao vivo'));
  // derruba todas as conexões SSE abertas do lado do servidor
  c.server.closeAllConnections();
  await ag('/v1/pedidos', pedido('19'));
  await pg.waitForSelector('.card[data-id="19"]', { timeout: 8000 });
  await pg.close();
});

test('E05 · aprovar em slides: tela cheia sem rolagem, anima, teclado A aprova e passa, Recusar pede motivo, fim = fila zerada', async () => {
  await limparFila();
  const pg = await nav.newPage({ viewport: { width: 1280, height: 800 } });
  for (const id of ['s1', 's2', 's3']) await ag('/v1/pedidos', pedido(id));
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForSelector('.card[data-id="s3"]');
  await pg.click('#abrir-slides');
  await pg.waitForSelector('#slides.on');
  const semRolagem = await pg.evaluate(() => { const s = document.getElementById('slides'); return s.scrollHeight <= s.clientHeight && getComputedStyle(s).overflow === 'hidden'; });
  assert.ok(semRolagem, 'slide cabe na tela');
  assert.equal(await pg.textContent('#pos'), '1 de 3');
  const trans = await pg.$eval('#trilho', (el) => getComputedStyle(el).transitionDuration);
  assert.notEqual(trans, '0s', 'tem animação');
  await pg.waitForFunction(() => document.querySelector('.slide video').currentTime > 0.3);
  await pg.screenshot({ path: 'evidencias/e05-slides-computador.png' });
  await pg.keyboard.press('a');
  await pg.waitForFunction(() => document.getElementById('slides').dataset.atual === '1');
  await pg.keyboard.press('ArrowLeft'); await pg.keyboard.press('ArrowRight');
  await pg.keyboard.press('r');
  await pg.waitForFunction(() => /motivo/.test(document.querySelector('.slide[data-id="s2"] textarea').placeholder));
  assert.equal(await pg.$eval('#slides', (el) => el.dataset.atual), '1', 'Recusar sem motivo não passa o slide');
  await pg.fill('.slide[data-id="s2"] textarea', 'fora da marca');
  await pg.click('.slide[data-id="s2"] button[data-e="recusar"]'); await pg.waitForFunction(() => document.getElementById('slides').dataset.atual === '2');
  await pg.click('.slide[data-id="s3"] button[data-e="aprovar"]');
  await pg.waitForFunction(() => document.getElementById('slides').dataset.atual === '3');
  await pg.waitForTimeout(600);
  await pg.screenshot({ path: 'evidencias/e05-slides-fim.png' });
  assert.ok(recebidos.filter((e) => ['s1', 's2', 's3'].includes(e.dados?.pedido)).length >= 3);
  await pg.close();
});

test('E06 · slides no celular: deslizar passa de slide, sem rolagem', async () => {
  const ctx = await nav.newContext({ ...devices['iPhone 13'] });
  const pg = await ctx.newPage();
  await limparFila();
  for (const id of ['m1', 'm2']) await ag('/v1/pedidos', pedido(id));
  await pg.goto(base + '/?t=tok-kim');
  await pg.waitForSelector('.card[data-id="m2"]');
  await pg.tap('#abrir-slides');
  await pg.waitForSelector('#slides.on');
  await pg.waitForTimeout(300);
  await pg.screenshot({ path: 'evidencias/e06-slides-celular.png' });
  await pg.evaluate(() => { const t = document.getElementById('trilho'); const mk = (x) => new Touch({ identifier: 1, target: t, clientX: x, clientY: 300 });
    t.dispatchEvent(new TouchEvent('touchstart', { touches: [mk(300)], bubbles: true })); t.dispatchEvent(new TouchEvent('touchend', { changedTouches: [mk(100)], bubbles: true })); });
  await pg.waitForFunction(() => document.getElementById('slides').dataset.atual === '1');
  const s = await pg.evaluate(() => { const el = document.getElementById('slides'); return el.scrollHeight <= el.clientHeight; });
  assert.ok(s);
  await ctx.close();
});
