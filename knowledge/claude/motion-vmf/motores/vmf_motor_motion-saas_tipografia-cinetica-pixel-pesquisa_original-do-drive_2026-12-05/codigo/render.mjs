// Renderiza o filme SaaS quadro a quadro no Chrome sem janela (captura de tela por quadro: o DOM é o desenho).
//   node render.mjs --p=planos/futurecut.json --stills=1,4,8
//   node render.mjs --p=planos/futurecut.json --video [--n=2] [--fps=30] [--from --to] --out=out/filme.mp4 --eventos=out/eventos.json
// --n = sub-quadros misturados por quadro (desfoque de movimento real nos chicotes). 1 = prévia, 2-3 = final.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer';
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const ROOT = path.resolve('.');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--font-render-hinting=none'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1920, deviceScaleFactor: 1 });
page.on('console', (m) => { if (['error', 'warning', 'warn'].includes(m.type()) && !/GL Driver/.test(m.text())) console.log('[page]', m.type(), m.text()); });
page.on('requestfailed', (r) => console.log('[rf]', r.url(), r.failure()?.errorText));
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?render=1&p=${encodeURIComponent(args.p || 'planos/futurecut.json')}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true', { timeout: 20000 });
const { W, H } = await page.evaluate('window.__dims'); await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
const total = await page.evaluate('window.total');
if (args.eventos) { fs.mkdirSync(path.dirname(String(args.eventos)), { recursive: true }); fs.writeFileSync(String(args.eventos), JSON.stringify(await page.evaluate('window.eventos'), null, 1)); console.log('eventos ->', args.eventos); }
const grab = async (t) => { await page.evaluate((tt) => window.renderAt(tt), t); return page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: W, height: H } }); };
if (args.stills) {
  const out = args.out || 'stills'; fs.mkdirSync(out, { recursive: true });
  for (const s of String(args.stills).split(',')) { const t = parseFloat(s); const f = `${out}/t${t.toFixed(2).padStart(6, '0')}.png`; fs.writeFileSync(f, await grab(t)); console.log('still ->', f); }
} else if (args.video) {
  const fps = +(args.fps || 30), N = +(args.n || 1), from = +(args.from || 0), to = +(args.to || total), n = Math.round((to - from) * fps);
  const outFile = args.out || 'out/filme.mp4'; fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const vf = N > 1 ? ['-vf', `tmix=frames=${N},framestep=${N}`] : [];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps * N), '-c:v', 'png', '-i', '-', ...vf, '-r', String(fps),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', String(args.crf || 17), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now(), SH = 0.5 / fps;   // obturador de 180 graus
  for (let i = 0; i < n; i++) for (let k = 0; k < N; k++) {
    const t = from + i / fps + (N > 1 ? (k + 0.5) / N * SH - SH / 2 : 0);
    const buf = await grab(Math.max(0, t)); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (k === 0 && i % 60 === 0 && i) { const s = (Date.now() - t0) / 1000; console.log(`quadro ${i}/${n}  ${s.toFixed(0)} s, faltam ~${((n - i) * s / i).toFixed(0)} s`); }
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('video ->', outFile, `${n} quadros em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
server.close(); await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 6000))]); try { browser.process()?.kill('SIGKILL'); } catch {} process.exit(0);
