// Future Club · Agentes ao Vivo · capturar.mjs
// Congela a página real (URL ou pasta local) em index.html, sem os scripts dela, e põe o agentes.js no fim.
// Uso: node capturar.mjs <url | pasta | arquivo.html> [--accent "#7C5CFF"] [--largura 1920]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const req = createRequire(import.meta.url);
const pw = req(process.env.PLAYWRIGHT_PATH || 'playwright');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
let alvo = args.find(a => !a.startsWith('--') && !/^#|^\d+$/.test(a));
if (!alvo) { console.error('Falta a URL ou a pasta. Ex.: node capturar.mjs https://seusite.com.br'); process.exit(1); }
if (!/^https?:|^file:/.test(alvo)) { let p = path.resolve(alvo); if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); alvo = pathToFileURL(p).href; }
const ACC = opt('--accent', '#7C5CFF'), W = +opt('--largura', 1920);
const b = await pw.chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined, args: ['--mute-audio', '--hide-scrollbars'] });
const p = await b.newPage({ viewport: { width: W, height: 1080 } });
await p.goto(alvo, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => p.waitForLoadState('load'));
// rola a página inteira: carrega o que é preguiçoso e dispara as entradas ao rolar
await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 140)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
await p.waitForTimeout(1500);
const html = await p.evaluate(({ ACC }) => {
  const d = document.documentElement.cloneNode(true);
  d.querySelectorAll('script, noscript').forEach(s => s.remove());
  d.querySelectorAll('[loading="lazy"]').forEach(e => e.removeAttribute('loading'));
  d.querySelectorAll('video').forEach(v => { v.setAttribute('muted', ''); v.removeAttribute('autoplay'); v.setAttribute('preload', 'auto'); });
  const head = d.querySelector('head');
  const base = document.createElement('base'); base.href = location.href; head.prepend(base);
  // valores de formulário e o estado de details ficam como estão
  const s = document.createElement('script'); s.setAttribute('src', 'AGENTES_JS'); s.dataset.accent = ACC; d.querySelector('body').appendChild(s);
  return '<!doctype html>\n' + d.outerHTML;
}, { ACC });
const dir = process.cwd();
const agentes = path.join(path.dirname(new URL(import.meta.url).pathname), 'agentes.js');
fs.copyFileSync(agentes, path.join(dir, 'agentes.js'));
fs.writeFileSync(path.join(dir, 'index.html'), html.replace('src="AGENTES_JS"', 'src="' + pathToFileURL(path.join(dir, 'agentes.js')).href + '"'));
console.log(JSON.stringify({ ok: true, origem: alvo, arquivo: path.join(dir, 'index.html') }));
await b.close();
