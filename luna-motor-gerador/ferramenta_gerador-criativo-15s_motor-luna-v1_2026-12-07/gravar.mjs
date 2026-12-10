// grava os quadros do motor: node gravar.mjs <pasta-motor> <saida> <altura 960|675> [tempos separados por vírgula]
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright', CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const { chromium } = require(PW);
const [motor, dir, h = '960', ts0] = process.argv.slice(2); const H = +h;
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const ts = ts0 ? ts0.split(',').map(Number) : Array.from({ length: 450 }, (_, i) => i / 30);
const b = await chromium.launch({ executablePath: CHROME, args: ['--force-color-profile=srgb', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 540, height: H }, deviceScaleFactor: 2 });
let erro = 0; p.on('pageerror', e => { erro = 1; console.log('ERRO', e.message); });
await p.goto(`file://${motor}/motor.html?c=p&m=L&h=${H}`); await p.evaluate(() => window.pronto);
for (let i = 0; i < ts.length; i++) {
  await p.evaluate(t => { window.setT(t); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, ts[i]);
  await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
  if (i % 90 == 0) console.log(`  quadro ${i}/${ts.length}`);
}
await b.close(); process.exit(erro);
