// Future Club · Agentes ao Vivo · gravar.mjs
// Grava o index.html (com agentes.js) quadro a quadro em MP4.
// Uso: node gravar.mjs [--vertical] [--fps 30] [--rapido] [--conferir] [--pagina index.html]
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const req = createRequire(import.meta.url);
const pw = req(process.env.PLAYWRIGHT_PATH || 'playwright');
const args = process.argv.slice(2), tem = k => args.includes(k), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const VERT = tem('--vertical'), RAP = tem('--rapido'), CONF = tem('--conferir');
const FPS = +opt('--fps', RAP ? 24 : 30), W = VERT ? 1080 : 1920, H = VERT ? 1920 : 1080;
const pagina = path.resolve(opt('--pagina', 'index.html'));
const out = path.resolve('out'); fs.mkdirSync(out, { recursive: true });
let ff = 'ffmpeg'; try { ff = req('ffmpeg-static') || 'ffmpeg'; } catch {}
const b = await pw.chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined, args: ['--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const erros = []; p.on('pageerror', e => erros.push(e.message));
await p.goto(pathToFileURL(pagina).href + '?gravar=1', { waitUntil: 'load', timeout: 120000 });
await p.waitForFunction(() => window.FCAgentes && window.FCAgentes.pronto, null, { timeout: 60000 });
const info = await p.evaluate(() => ({ duracao: window.FCAgentes.duracao, camadas: window.FCAgentes.camadas, agentes: window.FCAgentes.agentes }));
const tag = VERT ? '9x16' : '16x9';
if (CONF) {
  const d = path.join(out, 'conferir'); fs.mkdirSync(d, { recursive: true });
  for (const [i, f] of [0.12, 0.3, 0.5, 0.7, 0.88, 1].entries()) { await p.evaluate(t => window.FCAgentes.seek(t), info.duracao * f); await p.screenshot({ path: path.join(d, `${tag}-0${i + 1}.jpg`), type: 'jpeg', quality: 80 }); }
  console.log(JSON.stringify({ ...info, erros: erros.length, mensagens: erros.slice(0, 5), quadros: path.join(out, 'conferir') }));
  await b.close(); process.exit(erros.length ? 1 : 0);
}
const N = Math.ceil(info.duracao * FPS), mp4 = path.join(out, `agentes-${tag}.mp4`);
const enc = spawn(ff, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', RAP ? 'veryfast' : 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let f = 0; f < N; f++) {
  await p.evaluate(t => window.FCAgentes.seek(t), f / FPS);
  const img = await p.screenshot({ type: 'jpeg', quality: RAP ? 80 : 92 });
  if (!enc.stdin.write(img)) await new Promise(r => enc.stdin.once('drain', r));
  if (f % (FPS * 5) === 0) { const s = (Date.now() - t0) / 1000, falta = f ? s / f * (N - f) : 0; console.log(`${tag}: quadro ${f}/${N} · faltam ~${Math.round(falta / 60)} min`); }
}
enc.stdin.end(); await new Promise(r => enc.on('close', r));
await b.close();
console.log(JSON.stringify({ video: mp4, ...info, fps: FPS, quadros: N, segundos: Math.round((Date.now() - t0) / 1000) }));
