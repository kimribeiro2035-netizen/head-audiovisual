# Altera Garage · código-fonte (v0.9.3)
Página e ficha: [[altera-garage]]. Montagem: `node build.mjs` (esbuild) gera `dist/altera-garage.html` (documento completo) e `dist/artifact.html` (fragmento publicado no Claude, com `capabilities: {downloads: true}` e os arquivos de `models/`). Dependências: `three@0.170` e `esbuild`; para comprimir modelos, `@gltf-transform/*` + `meshoptimizer` + `sharp` (meshopt nível medium, texturas WebP até 2048 px, sem juntar nem renomear nós).
Quatro módulos só carregam imagens do cliente em base64 e aparecem aqui sem os dados: `src/plate.js` (placa GO-X, 1024×318 JPEG), `src/refs.js` (43 miniaturas 120×187 WebP da biblioteca de poses), `src/logo.js` (logo do Videomaker do Futuro, PNG branco com transparência) e `src/goxlogo.js` (logotipo GOX, ícone X cheio e ícone em néon). As miniaturas em `models/index.json` também saem sem os dados.
Ordem dos remendos desta versão (em `patches/`): p6 rig, p7 console e skins, p8 ações do carro, p9 desvio da loja, p10 troca de carros, p11 marca e celular, p12 projeto 3D e prateleira, p13 Avenida neon e câmera do menu, p14 interruptor de carro andando, p15 troca de carro com saída e entrada e carro andando no cenário, p16 modos de tela (computador, tablet, celular), p17 celular refeito e saída dos carros genéricos, p18 rodas pelo eixo real, cenário embutido e rebaixo da placa, p19 fotos na loja, p20 passeio do menu, p21 luzes do carro (`src/lamps.js`), p22 rig andando na pista, p23 acabamento e verniz da pintura (mais, sem remendo próprio: raios e pneu em fatias em `rig.js`, papel de pintura em `cars.js`; passeio do menu refeito em `camera.js` com `engine.clearDist` e a função de take completo `tourGo` em `app.js`; na 0.9.2, percurso planejado `safeKeys` e `engine.lojaHit`, menu de Takes em grupos (`MV_GROUPS`), minhas combinações (`MoveSequence`, `buildMoveSequence`) e a banda do pneu em gomos em `rig.js`; na 0.9.3, mapa completo da loja (`useLojaMap`, `lojaSpot`, `_mapVox`, `lojaPlan` em `engine.js`; `loadLojaMap`, `FOTO_SPOTS_MAP`, `fotoKeys` e `fotoTake` em `app.js`).

Arquivos que não são código e não aparecem aqui: `models/gox-mapa.glb` (o mapa, 1,8 MB) e `models/cenario.json` (onde ele está).

## `build.mjs`

````js
// Junta tudo em um HTML único: versão autônoma (documento completo) e fragmento para publicação
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const r = await build({ entryPoints: ['src/app.js'], bundle: true, format: 'iife', minify: true, write: false, target: 'es2020', legalComments: 'none' });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync('src/style.css', 'utf8');
const body = readFileSync('src/body.html', 'utf8');
const fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600;700&family=JetBrains+Mono:wght@500;600&family=Oxanium:wght@600;700;800&family=Permanent+Marker&display=swap">';
const title = '<title>Altera Garage</title>';
mkdirSync('dist', { recursive: true });
writeFileSync('dist/altera-garage.html', `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${title}
${fonts}
<style>
${css}
</style>
</head>
<body>
${body}
<script>
${js}
</script>
</body>
</html>
`);
writeFileSync('dist/artifact.html', `${title}\n${fonts}\n<style>\n${css}\n</style>\n${body}\n<script>\n${js}\n</script>\n`);
console.log('ok', (js.length / 1024).toFixed(0) + ' KB js');
````

## `src/body.html`

````html
<div id="app" data-tab="menu">
  <main class="stage" id="stage">
    <div class="view" id="view"><canvas id="gl" aria-label="Visualização 3D do carro"></canvas><canvas id="fx" aria-hidden="true"></canvas><div class="slate" id="slate"></div></div>
    <header class="hd" id="hd">
      <i class="brand" id="brand" aria-hidden="true"></i>
      <svg class="emb" viewBox="0 0 64 64" aria-hidden="true"><path class="e1" d="M32 4 58 20v24L32 60 6 44V20Z"/><path class="e2" d="M20 46 32 16l12 30h-7l-5-14-5 14Z"/><path class="e3" d="M14 38h36"/></svg>
      <div class="hdr">
        <h1 class="ttl"><span id="ttl">Menu principal</span></h1>
        <nav class="strip" aria-label="Menu">
          <button class="arr" data-act="nav" data-v="-1" aria-label="Item anterior">‹</button>
          <div class="win" id="win"><div class="rail" id="rail"></div></div>
          <button class="arr" data-act="nav" data-v="1" aria-label="Próximo item">›</button>
        </nav>
      </div>
    </header>
    <div class="wordmark">ALTERA<i>GARAGE</i></div>
    <div class="skinbar" id="skinbar"></div>
    <div class="carbar" id="carbar"></div>
    <div id="sting" hidden aria-hidden="true"><b class="s-top"></b><b class="s-bot"></b><i class="s-line"></i><i class="s-logo"></i><span class="s-cap">Garage · biblioteca 3D</span></div>
    <section class="pan" id="pan" aria-live="polite"></section>
    <div class="dock" id="dock"></div>
    <nav class="tabs" id="tabs" aria-label="Seções"></nav>
    <div class="hints" id="hints"></div>
    <div class="drop" id="drop" hidden>Solte o arquivo .glb para adicionar à garagem</div>
    <div class="toast" id="toast" role="status" hidden></div>
    <div class="fatal" id="fatal" hidden><p>Este navegador não iniciou o WebGL, necessário para o 3D. Abra em Chrome, Edge, Firefox ou Safari recentes, com aceleração gráfica ligada.</p></div>
  </main>
  <input type="file" id="filePick" hidden>
</div>
````

## `src/style.css`

````css
/* Layout: o carro ocupa a tela inteira. O menu é uma faixa horizontal de itens no canto superior esquerdo,
   sob o título da tela; ao entrar em um item a câmera muda de ângulo e um painel (grade + detalhes) abre à esquerda.
   Dicas de tecla no canto inferior esquerdo. No celular, cabeçalho, palco e painel empilham. */
:root {
  color-scheme: dark;
  --bg: #04080c; --ink: #eef6f6; --dim: #8ea6aa; --panel: rgba(4, 12, 17, .8); --panel-2: rgba(140, 230, 225, .07);
  --line: rgba(120, 232, 224, .28); --accent: #19cdbd; --accent-ink: #021211; --hot: #f2e63a; --rec: #ff3636;
  --f-title: "Oxanium", "Eurostile", "Arial Narrow", "Segoe UI", sans-serif;
  --f-ui: "Barlow Semi Condensed", "Arial Narrow", "Segoe UI", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --title-tilt: 0deg;
}
:root[data-skin="vmf"] { --bg: #000; --ink: #fff; --dim: #a6a6a6; --panel: rgba(0, 0, 0, .84); --panel-2: rgba(255, 255, 255, .07); --line: rgba(255, 255, 255, .26); --accent: #fff; --accent-ink: #000; --hot: #fff; --f-title: "Barlow Semi Condensed", "Arial Narrow", "Segoe UI", sans-serif; --title-tilt: 0deg; }
:root[data-skin="gox"] { --bg: #050608; --ink: #f6f6f2; --dim: #a5a8ad; --panel: rgba(8, 9, 11, .86); --panel-2: rgba(242, 194, 0, .08); --line: rgba(242, 194, 0, .36); --accent: #f2c200; --accent-ink: #0a0a0a; --hot: #ffffff; --f-title: "Oxanium", "Eurostile", "Arial Narrow", sans-serif; }
:root[data-skin="katana"] { --bg: #070506; --ink: #f4efe9; --dim: #a3969a; --panel: rgba(13, 8, 10, .82); --panel-2: rgba(255, 255, 255, .06); --line: rgba(255, 110, 110, .3); --accent: #d3182a; --accent-ink: #fff; --hot: #ffd9a8; }
:root[data-skin="blacklist"] { --bg: #0a0a08; --ink: #f3f0e4; --dim: #a39f8e; --panel: rgba(16, 15, 11, .86); --panel-2: rgba(245, 196, 0, .07); --line: rgba(245, 196, 0, .34); --accent: #f5c400; --accent-ink: #141200; --hot: #ffffff; }
:root[data-skin="spray"] { --bg: #0c0912; --ink: #fbf7ff; --dim: #a99bbd; --panel: rgba(17, 12, 26, .84); --panel-2: rgba(198, 255, 26, .07); --line: rgba(198, 255, 26, .32); --accent: #c6ff1a; --accent-ink: #111a00; --hot: #ff3d9a; --f-title: "Permanent Marker", "Marker Felt", "Comic Sans MS", cursive; --title-tilt: -2deg; }

*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
html, body { height: 100%; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 500 15px/1.35 var(--f-ui); overflow: hidden; -webkit-font-smoothing: antialiased; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; border: 0; background: none; padding: 0; }
:focus-visible { outline: 2px solid var(--hot); outline-offset: 2px; }
kbd { font: 600 10.5px/1 var(--f-mono); padding: 3px 5px; border: 1px solid var(--line); background: rgba(0, 0, 0, .5); color: var(--ink); min-width: 20px; text-align: center; display: inline-block; }
h1, h2, h3, p { margin: 0; }

#app { height: 100%; }
.stage { position: relative; height: 100%; overflow: hidden; }
.view { position: absolute; inset: 0; background: var(--bg); }
#gl, #fx { position: absolute; display: block; }
#gl { touch-action: none; }
#fx { inset: 0; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: screen; }
[data-tab="takes"] #gl { outline: 1px solid var(--line); box-shadow: 0 0 0 100vmax rgba(0, 0, 0, .5); }
.stage::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(100deg, rgba(0, 0, 0, .78), rgba(0, 0, 0, .5) 26%, transparent 52%), linear-gradient(to bottom, rgba(0, 0, 0, .5), transparent 22%), radial-gradient(120% 100% at 60% 55%, transparent 55%, rgba(0, 0, 0, .55)); }
.nohud .stage::after { display: none; }
[data-tab="takes"] .stage::after { display: none; }

/* cabeçalho: emblema + título + faixa de itens */
.hd { position: absolute; left: 6.5%; top: 4.5%; z-index: 4; display: flex; align-items: flex-start; gap: 4px; max-width: min(640px, 86%); }
.emb { width: 74px; height: 74px; flex: none; margin-top: -6px; filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 60%, transparent)); }
.emb .e1 { fill: color-mix(in srgb, var(--accent) 22%, transparent); stroke: var(--accent); stroke-width: 2.5; }
.emb .e2 { fill: var(--accent); } .emb .e3 { stroke: var(--bg); stroke-width: 3; fill: none; }
.hdr { min-width: min(400px, 62vw); flex: 1; padding-top: 2px; }
[data-tab="takes"] .hdr { min-width: 0; }
.ttl { display: flex; align-items: center; gap: 10px; font: 600 27px/1.1 var(--f-title); letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; transform: rotate(var(--title-tilt)); transform-origin: left center; text-shadow: 0 0 14px rgba(255, 255, 255, .25); }
.ttl::before, .ttl > span::after { content: ""; width: 5px; height: 5px; background: var(--ink); flex: none; display: inline-block; }
.ttl > span::after { margin-left: 10px; vertical-align: middle; }
.ttl::after { content: ""; flex: 1; min-width: 40px; height: 2px; align-self: flex-end; margin-bottom: 4px; background: linear-gradient(to right, var(--line), transparent); }
.strip { display: flex; align-items: center; margin-top: 5px; height: 26px; background: linear-gradient(to right, rgba(0, 0, 0, .72), rgba(0, 0, 0, .5) 70%, transparent); border-top: 1px solid var(--line); border-bottom: 1px solid rgba(255, 255, 255, .08); }
.arr { width: 26px; height: 26px; flex: none; color: var(--hot); font: 700 22px/22px var(--f-ui); text-shadow: 0 0 8px var(--hot); }
.arr:hover { transform: scale(1.25); }
.win { position: relative; flex: 1; min-width: 0; height: 100%; overflow: hidden; -webkit-mask: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent); mask: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent); }
.rail { position: absolute; left: 0; top: 0; height: 100%; display: flex; align-items: center; gap: 4px; white-space: nowrap; transition: transform .22s cubic-bezier(.2, .8, .2, 1); will-change: transform; }
.it { padding: 0 11px; height: 100%; font: 600 12.5px/26px var(--f-ui); letter-spacing: .11em; text-transform: uppercase; color: var(--dim); transition: color .15s; }
.it:hover { color: var(--ink); }
.it.on { color: var(--hot); text-shadow: 0 0 10px color-mix(in srgb, var(--hot) 70%, transparent); }
.dots { color: var(--dim); letter-spacing: .3em; font-size: 12px; padding: 0 8px; opacity: .7; }
.wordmark { position: absolute; right: 3.5%; top: 4.5%; z-index: 4; font: 800 15px/1 var(--f-title); letter-spacing: .22em; opacity: .85; pointer-events: none; }
.wordmark i { font-style: normal; color: var(--accent); margin-left: .4em; }

/* painel: grade de blocos + caixa de detalhes */
.pan { position: absolute; left: 6.5%; top: calc(4.5% + 96px); z-index: 3; width: min(620px, 47%); max-height: calc(100% - 4.5% - 96px - 74px); overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line) transparent; display: flex; flex-direction: column; gap: 8px; padding-right: 4px; }
.pan:empty { display: none; }
[data-tab="takes"] .pan { width: min(400px, 34%); top: calc(4.5% + 58px); max-height: calc(100% - 4.5% - 58px - 132px); }
[data-tab="takes"] .strip { display: none; }
[data-tab="takes"] .hints { max-width: min(400px, 34%); }
[data-tab="takes"] .hd { max-width: min(400px, 34%); }
[data-tab="exportar"] .pan { width: min(660px, 52%); }
.gd { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px; align-items: start; }
[data-tab="takes"] .gd { grid-template-columns: minmax(0, 1fr); }
.tiles { display: grid; grid-template-columns: repeat(3, 62px); gap: 5px; max-height: 300px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line) transparent; padding: 2px; }
.tiles.cars { grid-template-columns: repeat(3, 94px); }
[data-tab="takes"] .tiles { grid-template-columns: repeat(4, 80px); max-height: 232px; }
[data-tab="takes"] .tile { aspect-ratio: 1 / .88; }
[data-tab="takes"] .tile svg { margin-bottom: 20px; }
[data-tab="takes"] .tile small { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.2; padding: 3px 3px; }
.tile { position: relative; aspect-ratio: 1; display: grid; place-items: center; background: rgba(0, 0, 0, .62); border: 1px solid var(--line); color: var(--ink); overflow: hidden; transition: border-color .12s, transform .12s; }
.tiles.cars .tile { aspect-ratio: 5 / 3.4; }
.tile:hover { border-color: var(--ink); }
.tile.on { border-color: var(--hot); box-shadow: 0 0 0 1px var(--hot), 0 0 14px color-mix(in srgb, var(--hot) 45%, transparent); }
.tile svg { width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.tile.on svg { stroke: var(--hot); }
.tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.tile small { position: absolute; left: 0; right: 0; bottom: 0; padding: 2px 3px; font: 600 8.5px/1.15 var(--f-mono); letter-spacing: .02em; text-transform: uppercase; text-align: center; background: rgba(0, 0, 0, .7); color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tile.sw { background: var(--c); } .tile.add { border-style: dashed; color: var(--dim); font: 700 24px/1 var(--f-ui); }
.det { background: var(--panel); border: 1px solid var(--line); padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 7px; min-width: 0; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.det h2 { font: 700 15px/1.2 var(--f-ui); letter-spacing: .02em; }
.det .tier { color: var(--hot); font-size: 13px; font-weight: 600; margin-top: -5px; }
.det .kind { font-size: 13px; font-weight: 600; margin-top: -5px; }
.det h3 { font: 600 11.5px/1.2 var(--f-ui); color: var(--dim); margin-top: 2px; }
.box { background: rgba(0, 0, 0, .55); border: 1px solid var(--line); padding: 7px 10px; text-align: center; font-size: 13px; font-weight: 600; color: var(--accent); }
.note { color: var(--dim); font-size: 13px; line-height: 1.4; max-width: 62ch; }
.note.tight { margin-top: -3px; }
.note b, .note code { color: var(--ink); }
code, .code { font-family: var(--f-mono); font-size: 12px; }
.acts, .tgs { display: flex; flex-wrap: wrap; gap: 6px; }
.grp { display: flex; flex-direction: column; gap: 7px; padding-top: 8px; border-top: 1px solid var(--line); }
.btn { padding: 7px 11px; border: 1px solid var(--line); background: rgba(0, 0, 0, .5); font: 700 12.5px/1 var(--f-ui); letter-spacing: .08em; text-transform: uppercase; }
.btn:hover { border-color: var(--ink); }
.btn.pri { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.btn.pri:hover { filter: brightness(1.12); }
.btn.on { border-color: var(--hot); color: var(--hot); }
.btn.warn { color: #ff8a70; }
.menu { display: flex; flex-direction: column; gap: 3px; }
.mi { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; text-align: left; padding: 6px 10px; border: 1px solid transparent; background: rgba(0, 0, 0, .45); font: 600 13px/1.2 var(--f-ui); letter-spacing: .08em; text-transform: uppercase; color: var(--dim); }
.mi small { font: 500 10.5px/1.2 var(--f-mono); letter-spacing: 0; text-transform: none; }
.mi:hover { color: var(--ink); } .mi.on { color: var(--hot); border-color: var(--hot); }
.stat { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; align-items: baseline; }
.stat span { font-size: 12px; color: var(--dim); }
.stat b { font: 600 13px/1 var(--f-mono); font-variant-numeric: tabular-nums; }
.segs { grid-column: 1 / -1; height: 7px; background: linear-gradient(to right, var(--accent) calc(var(--p) * 100%), rgba(255, 255, 255, .08) 0); -webkit-mask: repeating-linear-gradient(to right, #000 0 6px, transparent 6px 8px); mask: repeating-linear-gradient(to right, #000 0 6px, transparent 6px 8px); }
.kv { display: grid; grid-template-columns: auto 1fr; gap: 3px 14px; margin: 0; font-size: 12.5px; }
.kv dt { color: var(--dim); } .kv dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.fld { display: flex; flex-direction: column; gap: 3px; font-size: 12.5px; color: var(--dim); min-width: 0; }
.fld > span { display: flex; justify-content: space-between; gap: 8px; }
.fld output { color: var(--ink); font-family: var(--f-mono); font-size: 11.5px; font-variant-numeric: tabular-nums; }
.fld.row { flex-direction: row; align-items: center; justify-content: space-between; }
.fld input[type="text"], textarea, select { width: 100%; background: rgba(0, 0, 0, .5); border: 1px solid var(--line); padding: 6px 8px; color: var(--ink); font-size: 13.5px; border-radius: 0; }
textarea { font: 12px/1.5 var(--f-mono); resize: vertical; min-height: 170px; }
input[type="range"] { -webkit-appearance: none; appearance: none; width: 100%; height: 16px; background: none; margin: 0; }
input[type="range"]::-webkit-slider-runnable-track { height: 3px; background: var(--line); }
input[type="range"]::-moz-range-track { height: 3px; background: var(--line); }
input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 8px; height: 16px; margin-top: -6.5px; background: var(--hot); border: 0; }
input[type="range"]::-moz-range-thumb { width: 8px; height: 16px; background: var(--hot); border: 0; border-radius: 0; }
input[type="color"] { width: 42px; height: 24px; padding: 0; border: 1px solid var(--line); background: none; }
.cols2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
.cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.cols3 .fld.row { flex-direction: column; align-items: flex-start; }
.seg { display: flex; flex-wrap: wrap; gap: 3px; }
.seg button { flex: 1 1 auto; padding: 6px 8px; background: rgba(0, 0, 0, .5); border: 1px solid var(--line); font: 600 11.5px/1 var(--f-mono); color: var(--dim); white-space: nowrap; }
.seg button.on { color: var(--hot); border-color: var(--hot); }
/* Takes: seletor de grupo no alto da grade de movimentos e títulos de bloco dentro da grade de cenários */
.tiles > .seg.mvg, .tiles > .tgrp { grid-column: 1 / -1; }
.tiles > .seg.mvg { position: sticky; top: -2px; z-index: 2; background: var(--bg); padding: 2px 0 5px; flex-wrap: nowrap; }
.seg.mvg button { flex: 1 1 0; min-width: 0; padding: 8px 4px; font-size: 11px; letter-spacing: .04em; text-transform: uppercase; }
.seg.mvg button.on { background: var(--hot); color: var(--bg); }
.seg.mvg i, .tgrp i { font-style: normal; opacity: .55; margin-left: 5px; font-weight: 500; }
.tgrp { margin: 6px 0 1px; padding: 0 1px 4px; border-bottom: 1px solid var(--line); font: 600 10px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase; color: var(--dim); }
.tgrp:first-child { margin-top: 0; }
/* minhas combinações: lista de planos com duração e ordem */
.tile.add { border-style: dashed; } .tile.add svg { fill: none; stroke: currentColor; stroke-width: 2; }
.cbl { margin: 6px 0; padding: 0; list-style: none; display: grid; gap: 2px; max-height: 232px; overflow-y: auto; scrollbar-width: thin; }
.cbl li { display: grid; grid-template-columns: 18px minmax(0, 1fr) auto 26px 26px 26px; gap: 4px; align-items: center; padding: 3px 4px 3px 8px; background: rgba(0, 0, 0, .45); font-size: 12.5px; border-left: 2px solid transparent; }
.cbl li.on { border-left-color: var(--hot); }
.cbl li > b { font: 600 10.5px/1 var(--f-mono); color: var(--dim); }
.cbl li > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cbl li > span small { display: inline-block; margin-right: 6px; font: 600 9.5px/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--dim); }
.cbl label { display: flex; align-items: center; gap: 3px; } .cbl em { font-style: normal; font-size: 11px; color: var(--dim); }
.cbl input[type="text"] { width: 46px; padding: 4px 5px; background: rgba(0, 0, 0, .5); border: 1px solid var(--line); color: var(--ink); font: 500 12px/1 var(--f-mono); text-align: right; border-radius: 0; }
.cbl button { height: 26px; background: rgba(0, 0, 0, .5); border: 1px solid var(--line); color: var(--ink); font-size: 12px; line-height: 1; } .cbl button:disabled { opacity: .3; }
.cbadd { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px; margin-bottom: 8px; } .cbadd select { width: 100%; background: rgba(0, 0, 0, .5); border: 1px solid var(--line); padding: 7px 8px; color: var(--ink); font-size: 13px; border-radius: 0; }
:root[data-touch] .cbl li { grid-template-columns: 18px minmax(0, 1fr) auto 34px 34px 34px; } :root[data-touch] .cbl button { height: 34px; } :root[data-touch] .cbl input[type="text"] { padding: 8px 5px; }
.tg { display: inline-flex; align-items: center; gap: 7px; padding: 5px 9px 5px 7px; border: 1px solid var(--line); font-size: 13px; font-weight: 600; background: rgba(0, 0, 0, .5); }
.tg i { width: 11px; height: 11px; border: 1px solid var(--dim); display: block; }
.tg.on { border-color: var(--hot); } .tg.on i { background: var(--hot); border-color: var(--hot); }
.mats { display: flex; flex-direction: column; gap: 4px; max-height: 300px; overflow-y: auto; }
.mat { display: grid; grid-template-columns: 14px minmax(0, 1fr) 108px; gap: 8px; align-items: center; font-size: 12.5px; }
.mat i { width: 14px; height: 14px; border: 1px solid var(--line); } .mat span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .mat select { padding: 3px 6px; font-size: 12px; }
.refs { margin: 0; padding: 0; list-style: none; display: grid; gap: 3px; }
.refs li { display: grid; grid-template-columns: 70px 88px minmax(0, 1fr); gap: 8px; align-items: baseline; padding: 5px 8px; background: rgba(0, 0, 0, .45); font-size: 13px; }
.refs b { font: 600 11.5px/1.2 var(--f-mono); color: var(--accent); } .refs small { color: var(--dim); font-size: 12px; }
.pv { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; }
.pv figure { margin: 0; } .pv img { display: block; width: 100%; border: 1px solid var(--line); } .pv figcaption { font: 500 10px/1.4 var(--f-mono); color: var(--dim); overflow-wrap: anywhere; }
.code { margin: 0; padding: 9px 11px; background: rgba(0, 0, 0, .55); border: 1px solid var(--line); overflow-x: auto; line-height: 1.55; white-space: pre; color: var(--ink); }
.lib { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.lib th { text-align: left; font: 600 10px/1.2 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--dim); padding: 5px 8px 5px 0; border-bottom: 1px solid var(--line); }
.lib td { padding: 5px 8px 5px 0; border-bottom: 1px solid rgba(255, 255, 255, .08); overflow-wrap: anywhere; }
.shots { margin: 0; padding: 0; list-style: none; counter-reset: sh; display: grid; gap: 2px; max-height: 190px; overflow-y: auto; scrollbar-width: thin; }
.shots li { counter-increment: sh; display: grid; grid-template-columns: 22px minmax(0, 1fr) auto; gap: 6px; align-items: baseline; padding: 3px 8px; background: rgba(0, 0, 0, .45); font-size: 12px; border-left: 2px solid transparent; }
.shots li::before { content: counter(sh); font: 600 10.5px/1 var(--f-mono); color: var(--dim); }
.shots li b { font: 500 10.5px/1 var(--f-mono); color: var(--dim); }
.shots li.on { border-left-color: var(--hot); color: var(--hot); }
.keys { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; font-size: 13px; align-items: center; }

/* legenda do quadro e timeline */
.slate { position: absolute; pointer-events: none; }
.tour .slate { display: none; } /* passeio completo: nem a etiqueta do take aparece */
.sl { position: absolute; left: 10px; top: 10px; font: 600 10.5px/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; background: rgba(0, 0, 0, .6); color: #fff; padding: 5px 7px; display: flex; align-items: center; gap: 6px; }
.dot { width: 9px; height: 9px; border-radius: 50%; background: var(--rec); display: inline-block; animation: blink 1s steps(2) infinite; }
.thirds { position: absolute; inset: 0; background: linear-gradient(to right, transparent calc(33.33% - .5px), rgba(255, 255, 255, .35) calc(33.33% - .5px) calc(33.33% + .5px), transparent calc(33.33% + .5px) calc(66.66% - .5px), rgba(255, 255, 255, .35) calc(66.66% - .5px) calc(66.66% + .5px), transparent calc(66.66% + .5px)), linear-gradient(to bottom, transparent calc(33.33% - .5px), rgba(255, 255, 255, .35) calc(33.33% - .5px) calc(33.33% + .5px), transparent calc(33.33% + .5px) calc(66.66% - .5px), rgba(255, 255, 255, .35) calc(66.66% - .5px) calc(66.66% + .5px), transparent calc(66.66% + .5px)); }
@keyframes blink { 50% { opacity: .2; } }
.dock { position: absolute; z-index: 4; }
.dock:empty { display: none; }
.dock.tl { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 8px 12px; background: var(--panel); border: 1px solid var(--line); right: 3.5%; bottom: 22px; backdrop-filter: blur(8px); }
.play { width: 38px; height: 38px; flex: none; border: 1px solid var(--hot); color: var(--hot); font-size: 14px; }
.track { position: relative; flex: 1; min-width: 60px; }
.ticks { position: absolute; left: 4px; right: 4px; top: -3px; height: 6px; pointer-events: none; }
.ticks i { position: absolute; width: 2px; height: 6px; background: var(--accent); margin-left: -1px; }
.tcode { font: 600 11.5px/1 var(--f-mono); font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--ink); }
.recb { display: inline-flex; align-items: center; gap: 8px; padding: 9px 12px; border: 1px solid var(--rec); font: 700 12.5px/1 var(--f-ui); letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; flex: none; }
.recb i { width: 10px; height: 10px; border-radius: 50%; background: var(--rec); }
.recb.on { background: var(--rec); color: #fff; } .recb.on i { background: #fff; animation: blink 1s steps(2) infinite; }

/* dicas de tecla, canto inferior esquerdo */
.hints { position: absolute; left: 6.5%; bottom: 22px; z-index: 4; display: flex; flex-wrap: wrap; gap: 6px 10px; max-width: 60%; }
.hint { display: inline-flex; align-items: center; gap: 7px; padding: 4px 22px 4px 6px; font-size: 12px; color: var(--ink); background: linear-gradient(to right, rgba(0, 0, 0, .7), rgba(0, 0, 0, .25) 75%, transparent); }
.hint:hover { color: var(--hot); }

.drop { position: absolute; inset: 14px; z-index: 9; display: grid; place-items: center; border: 2px dashed var(--accent); background: rgba(0, 0, 0, .72); font: 700 26px/1.2 var(--f-title); text-transform: uppercase; letter-spacing: .08em; text-align: center; padding: 20px; }
.toast { position: absolute; left: 50%; top: 16px; transform: translateX(-50%); z-index: 10; max-width: min(560px, calc(100% - 32px)); padding: 9px 16px; background: var(--ink); color: var(--bg); font-weight: 600; font-size: 14px; text-align: center; }
.fatal { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 24px; text-align: center; background: var(--bg); }

.nohud .hd, .nohud .pan, .nohud .dock, .nohud .hints, .nohud .wordmark { display: none; }
.rec .pan, .rec .hd { opacity: .35; pointer-events: none; }

/* tela empilhada (celular, tablet em pé, janela estreita): cabeçalho, visor, rodapé e painel um embaixo do outro */
:root[data-stack] body { overflow: auto; }
:root[data-stack] .stage { overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 12px 16px 16px; }
:root[data-stack] .stage::after { display: none; }
:root[data-stack] [data-tab="takes"] #gl { box-shadow: none; }
:root[data-stack] .hd, :root[data-stack] .pan, :root[data-stack] .dock.tl, :root[data-stack] .hints { position: static; width: auto; max-width: none; max-height: none; }
:root[data-stack] [data-tab="takes"] .pan, :root[data-stack] [data-tab="exportar"] .pan, :root[data-stack] [data-tab="takes"] .hd { width: auto; max-width: none; max-height: none; }
:root[data-stack] .hd { order: 1; }
:root[data-stack] .emb { width: 54px; height: 54px; }
:root[data-stack] .ttl { font-size: 21px; }
:root[data-stack] .view { position: relative; order: 2; flex: none; height: 42vh; min-height: 230px; margin-inline: -16px; inset: auto; }
:root[data-stack] .dock { order: 3; }
:root[data-stack] .pan { order: 4; overflow: visible; padding-right: 0; }
:root[data-stack] .hints { order: 5; }
:root[data-stack] .dock.tl { flex-wrap: wrap; }
:root[data-stack] .track { flex-basis: 100%; order: 5; }
:root[data-stack] .wordmark { right: 14px; top: 10px; transform: scale(.62); transform-origin: right top; }
:root[data-stack] .gd { grid-template-columns: minmax(0, 1fr); }
:root[data-stack] .tiles, :root[data-stack] [data-tab="takes"] .tiles { grid-template-columns: repeat(auto-fill, minmax(58px, 1fr)); max-height: none; }
:root[data-stack] .tiles.cars { grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); }
:root[data-stack] .hint kbd { display: none; }
:root[data-stack] .hint { padding-left: 10px; border: 1px solid var(--line); }
:root[data-stack] .nohud .view { height: 100%; }
:root[data-stack] .drop { position: fixed; }
:root[data-stack] .toast { position: fixed; top: 12px; }
:root[data-stack] .refs li { grid-template-columns: 70px minmax(0, 1fr); }
:root[data-stack] .refs small { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

/* cenas, poses e placa */
.tiles.big { grid-template-columns: repeat(3, 84px); max-height: 318px; }
.tiles.big .tile { aspect-ratio: 1 / .88; }
.tiles.big .tile svg { margin-bottom: 20px; }
.tiles.big .tile small { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.2; padding: 3px 3px; }
.plprev { display: block; width: 100%; max-width: 300px; height: auto; border: 1px solid var(--line); }
:root[data-stack] .tiles.big { grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); max-height: none; }
.drvb { display: inline-flex; align-items: center; gap: 7px; padding: 7px 10px; border: 1px solid var(--line); font: 700 11.5px/1 var(--f-ui); letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; flex: none; color: var(--dim); }
.drvb svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.drvb.on { color: var(--hot); border-color: var(--hot); }
.tiles.big .tile.ref { aspect-ratio: 9 / 14; }
.tile.ref small b { color: var(--hot); font-weight: 700; }
[data-tab="takes"] .tiles.big { grid-template-columns: repeat(4, 80px); max-height: 300px; }
.drvb b { font: 700 10px/1 var(--f-mono); padding: 3px 5px; border: 1px solid currentColor; letter-spacing: .06em; }
.drvb.on b { background: var(--hot); color: #000; border-color: var(--hot); }

/* skin Videomaker do Futuro: preto e branco, título condensado em itálico, logo no canto e vinheta de entrada */
:root[data-skin="vmf"] .ttl { font-style: italic; font-weight: 700; letter-spacing: .01em; }
:root[data-skin="vmf"] .emb, :root[data-skin="gox"] .emb { display: none; }
.brand { display: none; flex: none; background: left center / contain no-repeat; }
:root[data-skin="vmf"] .brand { display: block; width: 92px; height: 43px; margin: 1px 14px 0 0; background-image: var(--logo); }
:root[data-skin="gox"] .brand { display: block; width: 140px; height: 29px; margin: 6px 16px 0 0; background-image: var(--lockup-gox); filter: drop-shadow(0 0 8px rgba(255, 255, 255, .35)); } /* assinatura oficial: ícone + GOX */
:root[data-skin="vmf"] .wordmark { display: none; } /* sem ícone ainda: a marca fica só no canto esquerdo */
:root[data-skin="vmf"] .skinbar { top: 4.5%; }
:root[data-skin="vmf"] .it.on, :root[data-skin="vmf"] .tile.on small b { color: #fff; }
:root[data-skin="vmf"] .it.on { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px; }
:root[data-skin="vmf"] .tile.on { box-shadow: 0 0 0 2px #fff; }
:root[data-skin="vmf"] .tg.on i, :root[data-skin="vmf"] .drvb.on b { background: #fff; }


/* skin GO-X: amarelo do brise e preto da chapa; a marca do canto vira a placa */
:root[data-skin="gox"] .ttl { font-weight: 800; letter-spacing: .14em; }
:root[data-skin="gox"] .wordmark { display: none; } /* a assinatura já está no canto esquerdo */
:root[data-skin="gox"] .skinbar { top: 4.5%; }
:root[data-skin="gox"] .tile.on { box-shadow: 0 0 0 2px #f2c200; border-color: #f2c200; }
:root[data-skin="gox"] .it.on { color: #f2c200; }

/* índice da seção: todos os itens visíveis de uma vez, no topo do painel */
.idx { display: flex; flex-wrap: wrap; gap: 3px; padding: 5px; background: var(--panel); border: 1px solid var(--line); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); position: sticky; top: 0; z-index: 3; flex: none; }
.idx button { flex: 1 1 auto; padding: 7px 9px; border: 1px solid transparent; font: 600 11.5px/1 var(--f-ui); letter-spacing: .09em; text-transform: uppercase; color: var(--dim); white-space: nowrap; text-align: center; }
.idx button:hover { color: var(--ink); border-color: var(--line); }
.idx button.on { color: var(--hot); border-color: var(--hot); background: var(--panel-2); }
[data-tab="takes"] .idx { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
:root[data-skin="gox"] .idx button.on { color: #f2c200; border-color: #f2c200; }

/* ajuste rápido no rodapé dos takes: carro, personagem e câmera sem sair do take */
.quick { flex: 1 1 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding-bottom: 7px; border-bottom: 1px solid var(--line); }
.qg { display: flex; align-items: center; gap: 5px; min-width: 0; } .qg small { font: 600 10px/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--dim); margin-right: 2px; }
.qg > b { font: 600 12px/1 var(--f-ui); letter-spacing: .04em; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qa { min-width: 24px; height: 24px; border: 1px solid var(--line); color: var(--hot); font: 700 16px/20px var(--f-ui); } .qa:hover { border-color: var(--hot); } .qa.txt { font: 600 10.5px/1 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; padding: 0 8px; color: var(--dim); }
.qs { display: grid; gap: 2px; width: 104px; } .qs span { display: flex; justify-content: space-between; font: 600 10px/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--dim); } .qs output { color: var(--ink); } .qs input { width: 100%; height: 14px; }
.quick .drvb { padding: 3px 5px; }
/* carro do menu: trocar e pôr para andar sem sair da tela */
.carbar { position: absolute; right: 3.5%; bottom: 4.5%; z-index: 4; display: flex; align-items: center; gap: 6px; padding: 6px 9px; background: var(--panel); border: 1px solid var(--line); }
.carbar:empty, .nohud .carbar, .rec .carbar { display: none; }
.carbar small { font: 600 10px/1 var(--f-mono); letter-spacing: .12em; text-transform: uppercase; color: var(--dim); }
.carbar > b { font: 600 12.5px/1 var(--f-ui); letter-spacing: .05em; min-width: 120px; max-width: 220px; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.carbar .drvb { padding: 4px 7px; margin-left: 6px; } .carbar .drvb svg { width: 18px; height: 18px; }
/* troca de skin à vista no menu principal */
.skinbar { position: absolute; right: 3.5%; top: calc(4.5% + 96px); z-index: 4; display: none; align-items: center; gap: 6px; padding: 6px 9px; background: var(--panel); border: 1px solid var(--line); }
[data-tab="menu"] .skinbar { display: flex; } .nohud .skinbar { display: none; }
.skinbar small { font: 600 10px/1 var(--f-mono); letter-spacing: .12em; text-transform: uppercase; color: var(--dim); } .skinbar b { font: 600 11.5px/1 var(--f-ui); letter-spacing: .05em; margin-left: 4px; }
.skinbar button { width: 20px; height: 20px; background: var(--c); border: 1px solid rgba(255, 255, 255, .35); } .skinbar button.on { outline: 2px solid var(--ink); outline-offset: 2px; }
:root[data-skin="canyon"] .skinbar, :root:not([data-skin]) .skinbar { top: calc(4.5% + 34px); }
/* vinheta de entrada: uma linha de luz abre a marca, um brilho corre por ela, e o preto se abre como claquete para o cenário */
#sting { position: absolute; inset: 0; z-index: 30; pointer-events: none; overflow: hidden; display: grid; place-items: center; }
#sting .s-top, #sting .s-bot { position: absolute; left: 0; right: 0; height: 50.2%; background: #000; } #sting .s-top { top: 0; } #sting .s-bot { bottom: 0; }
#sting .s-line { position: absolute; left: 50%; top: 50%; width: min(70vw, 760px); height: 2px; margin-left: calc(min(70vw, 760px) / -2); background: linear-gradient(to right, transparent, #fff 20%, #fff 80%, transparent); transform: scaleX(0); }
#sting .s-logo { position: relative; width: min(52vw, 560px); aspect-ratio: 2.137; background: var(--logo) center / contain no-repeat; opacity: 0; }
#sting .s-logo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 38%, rgba(160, 215, 255, .95) 50%, transparent 62%) 150% 0 / 300% 100% no-repeat; -webkit-mask: var(--logo) center / contain no-repeat; mask: var(--logo) center / contain no-repeat; mix-blend-mode: screen; opacity: 0; }
#sting .s-cap { position: absolute; top: calc(50% + min(13vw, 140px)); left: 0; right: 0; text-align: center; font: 600 13px/1 var(--f-mono); letter-spacing: .5em; text-transform: uppercase; color: #cfd3d8; opacity: 0; }
:root[data-skin="gox"] #sting .s-logo { width: min(64vw, 680px); aspect-ratio: 4.84; background-image: var(--lockup-gox); } :root[data-skin="gox"] #sting .s-logo::after { -webkit-mask-image: var(--lockup-gox); mask-image: var(--lockup-gox); }
:root[data-skin="gox"] #sting .s-line { background: linear-gradient(to right, transparent, #f2c200 20%, #f2c200 80%, transparent); }
#sting.go .s-line { animation: st-line 2.9s cubic-bezier(.3, .7, .2, 1) both; }
#sting.go .s-logo { animation: st-logo 2.9s cubic-bezier(.2, .8, .2, 1) both; } #sting.go .s-logo::after { animation: st-shine 2.9s ease both; }
#sting.go .s-cap { animation: st-cap 2.9s ease both; }
#sting.go .s-top { animation: st-top 2.9s cubic-bezier(.7, 0, .2, 1) both; } #sting.go .s-bot { animation: st-bot 2.9s cubic-bezier(.7, 0, .2, 1) both; }
@keyframes st-line { 0% { transform: scaleX(0); opacity: 1; } 18% { transform: scaleX(1); opacity: 1; } 34% { transform: scaleX(1) translateY(min(11vw, 118px)); opacity: .5; } 74% { transform: scaleX(1) translateY(min(11vw, 118px)); opacity: .5; } 86%, 100% { transform: scaleX(1.3) translateY(min(11vw, 118px)); opacity: 0; } }
@keyframes st-logo { 0%, 14% { opacity: 0; clip-path: inset(50% 0 50% 0); transform: scale(1.07); filter: blur(6px); } 36% { opacity: 1; clip-path: inset(0 0 0 0); transform: scale(1.02); filter: blur(0); } 74% { opacity: 1; clip-path: inset(0 0 0 0); transform: scale(1); } 88%, 100% { opacity: 0; clip-path: inset(0 0 0 0); transform: scale(.985); } }
@keyframes st-shine { 0%, 38% { opacity: 0; background-position: 150% 0; } 42% { opacity: 1; } 66% { opacity: 1; background-position: -50% 0; } 70%, 100% { opacity: 0; background-position: -50% 0; } }
@keyframes st-cap { 0%, 40% { opacity: 0; letter-spacing: .9em; } 56% { opacity: 1; letter-spacing: .5em; } 74% { opacity: 1; } 86%, 100% { opacity: 0; } }
@keyframes st-top { 0%, 76% { transform: none; } 100% { transform: translateY(-101%); } }
@keyframes st-bot { 0%, 76% { transform: none; } 100% { transform: translateY(101%); } }

/* troca de carros: fila de etapas */
.swq { list-style: none; margin: 0 0 4px; padding: 0; display: grid; gap: 3px; }
.swq li { display: flex; align-items: center; gap: 8px; padding: 4px 6px; border: 1px solid var(--line); background: rgba(0, 0, 0, .45); font: 600 12px/1.2 var(--f-ui); letter-spacing: .03em; }
.swq li.on { border-color: var(--hot); }
.swq li > b { flex: none; width: 20px; height: 20px; display: grid; place-items: center; font: 700 11px/1 var(--f-mono); border: 1px solid var(--line); color: var(--dim); }
.swq li.on > b { background: var(--hot); border-color: var(--hot); color: #000; }
.swq img { flex: none; width: 46px; height: 30px; object-fit: cover; }
.swq span { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.swq i { flex: none; width: 14px; height: 14px; border: 1px solid rgba(255, 255, 255, .5); }
.swq button { flex: none; width: 24px; height: 24px; border: 1px solid var(--line); color: var(--dim); font: 700 15px/1 var(--f-ui); }
.swq button:hover { color: var(--hot); border-color: var(--hot); }
.swadd { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 4px; }
.swadd button { display: grid; gap: 3px; padding: 3px; border: 1px solid var(--line); background: rgba(0, 0, 0, .45); text-align: left; min-width: 0; }
.swadd button:hover:not(:disabled) { border-color: var(--hot); }
.swadd img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; display: block; }
.swadd span { font: 600 10px/1.15 var(--f-ui); letter-spacing: .04em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.swp { display: grid; grid-template-columns: repeat(8, 1fr); gap: 3px; }
.swp button { aspect-ratio: 1; border: 1px solid rgba(255, 255, 255, .28); }
.swp button:hover:not(:disabled) { outline: 2px solid var(--hot); outline-offset: 1px; }
.swadd button:disabled, .swp button:disabled { opacity: .35; }

/* ---------- celular: menu simplificado ---------- */
.tabs, .home, .qbtn { display: none; }
/* toque (celular e tablet): barra de seções embaixo, botões grandes, ajustes recolhidos, sem dicas de teclado */
:root[data-touch] .strip, :root[data-touch] .hints { display: none; }
:root[data-touch] .tabs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); padding: 4px 2px calc(4px + env(safe-area-inset-bottom, 0px)); background: rgba(6, 6, 8, .95); border-top: 1px solid var(--line); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
:root[data-touch] .tabs button { display: grid; justify-items: center; gap: 4px; padding: 6px 0 4px; min-width: 0; color: var(--dim); font: 600 9px/1 var(--f-ui); letter-spacing: .03em; text-transform: uppercase; }
:root[data-touch] .tabs svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
:root[data-touch] .tabs span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:root[data-touch] .tabs button.on { color: var(--hot); } :root[data-touch] .tabs button.on svg { filter: drop-shadow(0 0 6px var(--hot)); }
:root[data-touch] .nohud .tabs, :root[data-touch] .rec .tabs { display: none; }
:root[data-touch] .home { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
:root[data-touch] .home button { display: grid; grid-template-columns: 30px minmax(0, 1fr); gap: 2px 10px; align-items: center; text-align: left; padding: 12px 10px; background: var(--panel); border: 1px solid var(--line); }
:root[data-touch] .home svg { grid-row: 1 / 3; width: 28px; height: 28px; fill: none; stroke: var(--hot); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
:root[data-touch] .home b { font: 700 14px/1.1 var(--f-ui); letter-spacing: .06em; text-transform: uppercase; } :root[data-touch] .home small { font: 500 11px/1.25 var(--f-ui); color: var(--dim); }
:root[data-touch] .idx, :root[data-touch] [data-tab="takes"] .idx { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; } :root[data-touch] .idx::-webkit-scrollbar { display: none; }
:root[data-touch] .idx button { flex: none; padding: 11px 13px; font-size: 12px; }
:root[data-touch] .tiles, :root[data-touch] [data-tab="takes"] .tiles { grid-template-columns: repeat(auto-fill, minmax(74px, 1fr)); }
:root[data-touch] .btn, :root[data-touch] .tg { min-height: 40px; } :root[data-touch] .seg button { padding: 11px 8px; }
:root[data-touch] .fld input[type="range"], :root[data-touch] .qs input { height: 26px; }
:root[data-touch] .qbtn { display: inline-flex; align-items: center; height: 34px; } :root[data-touch] .quick { display: none; } :root[data-touch] .dock.qopen .quick { display: flex; }
:root[data-touch] .qa { min-width: 34px; height: 34px; } :root[data-touch] .swq button { width: 34px; height: 34px; }
:root[data-touch] .skinbar button { width: 26px; height: 26px; } :root[data-touch] .uibar button { min-width: 34px; height: 30px; }
/* toque + empilhada (celular, tablet em pé) */
:root[data-touch][data-stack] .stage { padding: 10px 14px 84px; gap: 8px; }
:root[data-touch][data-stack] .hd { gap: 0; align-items: center; } :root[data-touch][data-stack] .hdr { min-width: 0; padding-top: 0; } :root[data-touch][data-stack] .ttl { font-size: 19px; } :root[data-touch][data-stack] .ttl::after { min-width: 16px; }
:root[data-touch][data-stack][data-skin="vmf"] .brand { width: 70px; height: 33px; margin-right: 10px; } :root[data-touch][data-stack][data-skin="gox"] .brand { width: 104px; height: 22px; margin: 0 10px 0 0; }
:root[data-touch][data-stack] .view { position: sticky; top: 0; z-index: 6; height: 38vh; min-height: 220px; margin-inline: -14px; background: var(--bg); }
:root[data-touch][data-stack] [data-tab="takes"] .view { height: 46vh; } :root[data-touch][data-stack] [data-tab="menu"] .view { height: 44vh; }
:root[data-stack] [data-tab="menu"] .skinbar { display: flex; position: static; order: 3; align-self: flex-start; flex-wrap: wrap; }
:root[data-stack] .skinbar { display: none; }
:root[data-stack] .carbar { position: static; order: 3; align-self: stretch; flex-wrap: wrap; } :root[data-stack] .carbar > b { flex: 1; min-width: 0; max-width: none; } :root[data-stack] .carbar .drvb { flex: 1 1 100%; justify-content: center; margin: 4px 0 0; padding: 9px 6px; }
:root[data-touch][data-stack] .idx, :root[data-touch][data-stack] [data-tab="takes"] .idx { position: static; margin-inline: -14px; padding-inline: 14px; border-inline: 0; }
:root[data-touch][data-stack] .qbtn { order: 9; } :root[data-touch][data-stack] .quick { order: 10; } :root[data-touch][data-stack] .dock.qopen .quick { border-bottom: 0; border-top: 1px solid var(--line); padding: 8px 0 0; }
:root[data-touch][data-stack] .dock.tl { gap: 6px; } :root[data-touch][data-stack] .dock.tl .play { order: 1; } :root[data-touch][data-stack] .dock.tl .track { order: 2; flex: 1 1 50%; } :root[data-touch][data-stack] .dock.tl .tcode { order: 3; } :root[data-touch][data-stack] .dock.tl .drvb { order: 4; flex: 1 1 28%; justify-content: center; padding: 9px 6px; } :root[data-touch][data-stack] .dock.tl .drvb svg { display: none; } :root[data-touch][data-stack] .dock.tl .recb { order: 5; flex: 1 1 100%; justify-content: center; min-height: 42px; }
:root[data-touch][data-stack] .qg { flex: 1 1 100%; } :root[data-touch][data-stack] .qg > b { flex: 1; max-width: none; } :root[data-touch][data-stack] .qs { width: 100%; }
/* celular escolhido à mão numa tela larga: coluna com largura de telefone, no meio */
:root[data-ui="mobile"] .stage { max-width: 560px; margin-inline: auto; } :root[data-ui="mobile"] .tabs { max-width: 560px; margin-inline: auto; }
/* tablet deitado: a composição do computador (carro em tela cheia, painel à esquerda) com a barra de seções embaixo e controles de toque */
:root[data-ui="tablet"]:not([data-stack]) .pan { max-height: calc(100% - 4.5% - 70px - 86px); top: calc(4.5% + 66px); }
:root[data-ui="tablet"]:not([data-stack]) [data-tab="takes"] .pan { max-height: calc(100% - 4.5% - 58px - 96px); }
:root[data-ui="tablet"]:not([data-stack]) .dock.tl, :root[data-ui="tablet"]:not([data-stack]) .carbar { bottom: 76px; }
:root[data-ui="tablet"]:not([data-stack]) .ttl { font-size: 30px; }
:root[data-ui="tablet"] .home button { padding: 16px 12px; } :root[data-ui="tablet"] .home b { font-size: 15.5px; } :root[data-ui="tablet"] .home small { font-size: 12px; }
:root[data-ui="tablet"] .tabs button { font-size: 10.5px; padding: 8px 0 6px; } :root[data-ui="tablet"] .tabs svg { width: 26px; height: 26px; }
:root[data-ui="tablet"][data-stack] .view { height: 50vh; } :root[data-ui="tablet"][data-stack] [data-tab="takes"] .view { height: 54vh; }
:root[data-ui="tablet"][data-stack] .home { grid-template-columns: repeat(3, minmax(0, 1fr)); }
/* escolha da tela, ao lado das skins */
.uibar { display: inline-flex; gap: 3px; margin-left: 10px; padding-left: 10px; border-left: 1px solid var(--line); }
.uibar button { width: auto !important; min-width: 26px; height: 20px; padding: 0 5px; background: none !important; border: 1px solid var(--line) !important; color: var(--dim); display: grid; place-items: center; outline: 0 !important; }
.uibar button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.uibar button.on { color: var(--hot); border-color: var(--hot) !important; }
.uibar button b { font: 700 9.5px/1 var(--f-mono); letter-spacing: .06em; margin: 0; }

/* celular e tablet em pé (0.7.1, "a visualização mobile não tá boa"): o visor fica preso no topo com o título e o seletor de carro por cima dele,
   e o menu aparece inteiro logo abaixo, sem rolar. --vh é a altura do visor */
:root[data-touch][data-stack] .stage { --vh: max(200px, 35vh); padding-top: 0; }
:root[data-touch][data-stack] [data-tab="menu"] .stage { --vh: max(220px, 50vh); }
:root[data-ui="tablet"][data-stack] [data-tab="menu"] .stage { --vh: 52vh; }
:root[data-ui="tablet"][data-stack] .stage { --vh: 48vh; }
:root[data-touch][data-stack] .view { height: var(--vh); min-height: 0; }
:root[data-touch][data-stack] [data-tab="menu"] .view { height: var(--vh); }
:root[data-touch][data-stack] .hd { position: sticky; top: 0; z-index: 8; order: 1; flex: none; height: 50px; margin: 0 -14px -58px; padding: 9px 14px 0; background: linear-gradient(to bottom, rgba(0, 0, 0, .82), rgba(0, 0, 0, .45) 60%, transparent); pointer-events: none; }
:root[data-touch][data-stack] [data-tab="takes"] .hd { position: static; height: auto; margin: 0; padding: 9px 0 0; background: none; }
:root[data-touch][data-stack] .carbar { position: sticky; top: calc(var(--vh) - 52px); z-index: 8; order: 2; flex: none; flex-wrap: nowrap; height: 44px; margin: -60px 0 0; padding: 4px 5px; gap: 5px; background: rgba(0, 0, 0, .6); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
:root[data-touch][data-stack] .carbar small { display: none; }
:root[data-touch][data-stack] .carbar > b { font-size: 13px; }
:root[data-touch][data-stack] .carbar .drvb { flex: none; margin: 0 0 0 3px; padding: 8px 8px; font-size: 10.5px; } :root[data-touch][data-stack] .carbar .drvb svg { display: none; }
:root[data-ui="mobile"] [data-tab="menu"] .skinbar { display: none; }
:root[data-ui="mobile"] .home { gap: 6px; }
:root[data-ui="mobile"] .home button { grid-template-columns: 26px minmax(0, 1fr); gap: 1px 9px; padding: 9px 10px; }
:root[data-ui="mobile"] .home svg { width: 24px; height: 24px; }
:root[data-ui="mobile"] .home b { font-size: 13px; }
:root[data-ui="mobile"] .home small { font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
:root[data-ui="mobile"] .home button:last-child:nth-child(odd) { grid-column: 1 / -1; }

/* fotos na loja: mapa do terreno com os pontos, ângulos e prévia */
.fot { display: grid; grid-template-columns: minmax(0, 44%) minmax(0, 1fr); gap: 8px; align-items: start; }
:root[data-stack] .fot { grid-template-columns: minmax(0, 1fr); }
.fotL { position: sticky; top: 0; background: var(--panel); border: 1px solid var(--line); padding: 6px; }
:root[data-stack] .fotL { position: static; }
.fmap { display: block; width: 100%; height: auto; touch-action: manipulation; cursor: crosshair; }
.fmap .gnd { fill: #2a2c30; } .fmap .rua { fill: #17181b; } .fmap .pista { fill: none; stroke: #121316; stroke-width: 2.6; } .fmap .zb { fill: none; stroke: #c4161c; stroke-width: .36; stroke-dasharray: 1 1; }
.fmap .bld { fill: #0c0d0f; stroke: #5a5d62; stroke-width: .2; } .fmap .cy { fill: #f0c010; } .fmap .cp { fill: #0c0d0f; stroke: #8a8d92; stroke-width: .2; } .fmap .twr { fill: #000; stroke: #f0c010; stroke-width: .3; }
.fmap .posto { fill: rgba(224, 122, 20, .35); stroke: #e07a14; stroke-width: .25; } .fmap .verde { fill: #2f4a26; } .fmap .palm { fill: #3f7a36; } .fmap .vagas { fill: none; stroke: rgba(255, 255, 255, .25); stroke-width: .2; stroke-dasharray: .3 2.3; }
.fmap .lb { fill: rgba(255, 255, 255, .5); font: 700 1.9px/1 var(--f-mono); text-anchor: middle; letter-spacing: .12em; pointer-events: none; }
.fmap .pin { cursor: pointer; } .fmap .pin circle { fill: #0a0b0d; stroke: #fff; stroke-width: .34; } .fmap .pin text { fill: #fff; font: 700 2.1px/1 var(--f-ui); text-anchor: middle; pointer-events: none; }
.fmap .pin .cone { fill: rgba(255, 255, 255, .16); } .fmap .pin.on circle { fill: var(--hot); stroke: var(--hot); } .fmap .pin.on text { fill: #000; } .fmap .pin.on .cone { fill: var(--hot); opacity: .5; }
.chips { display: flex; flex-wrap: wrap; gap: 4px; margin: 2px 0 8px; }
.chips button { padding: 7px 10px; border: 1px solid var(--line); font: 600 12px/1 var(--f-ui); color: var(--dim); } .chips button.on { color: var(--bg); background: var(--ink); border-color: var(--ink); }
.tiles.big.fpose { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 74px; max-height: none; overflow-x: auto; overflow-y: hidden; scrollbar-width: thin; margin: 6px 0 2px; }
.fprev { display: block; width: min(100%, 230px); height: auto; margin: 8px 0; background: #000; border: 1px solid var(--line); }
:root[data-touch] .chips button { padding: 10px 12px; font-size: 13px; }

[data-tab="estudio"][data-item="fotos"] .pan { width: min(860px, 60%); }
:root[data-stack] [data-tab="estudio"][data-item="fotos"] .pan { width: auto; }
.fot { grid-template-columns: minmax(0, 48%) minmax(0, 1fr); }
.fprev[hidden] { display: none; }

/* luzes: amostras de cor da luz interna */
.swl { display: flex; gap: 6px; margin: 2px 0 10px; } .swl button { width: 30px; height: 30px; background: var(--c); border: 1px solid var(--line); outline: 2px solid transparent; outline-offset: 2px; } .swl button.on { outline-color: var(--ink); }

/* rodapé dos Takes como HUD de jogo (0.9.2): 1) transporte, 2) cinco abas que mostram o que está valendo, 3) só os controles da aba aberta */
.dock.tl { display: grid; gap: 8px; padding: 10px 12px; }
.hud { display: flex; align-items: center; gap: 12px; min-width: 0; }
.hud .play { width: 46px; height: 46px; font-size: 16px; }
.hud .recb { padding: 14px 18px; font-size: 13px; }
.hudtabs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
.ht { display: grid; grid-template-columns: 26px minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 9px; row-gap: 3px; align-items: center; text-align: left; padding: 8px 11px; border: 1px solid var(--line); background: rgba(0, 0, 0, .35); min-width: 0; }
.ht svg { grid-row: 1 / 3; width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; color: var(--dim); }
.ht span { font: 700 9.5px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase; color: var(--dim); }
.ht em { font: 600 12.5px/1.15 var(--f-ui); font-style: normal; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ht:hover { border-color: var(--hot); }
.ht.live svg { color: var(--hot); }
.ht.on { border-color: var(--hot); background: var(--hot); } .ht.on svg, .ht.on span, .ht.on em { color: #000; }
.hudrow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; padding-top: 9px; border-top: 1px solid var(--line); min-height: 42px; }
.hudrow .qg > b { max-width: 230px; min-width: 96px; text-align: center; font-size: 13.5px; } .hudrow .qa { min-width: 30px; height: 30px; } .hudrow .qs { width: 160px; } .hudrow .drvb { padding: 7px 10px; }
:root:not([data-stack]) .dock.tl { min-width: min(760px, 62vw); }
:root[data-stack] .hud { flex-wrap: wrap; gap: 8px; } :root[data-stack] .hud .recb { margin-left: auto; padding: 12px 14px; }
:root[data-stack] .hudtabs { gap: 4px; }
:root[data-stack] .ht { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto; justify-items: center; row-gap: 5px; padding: 9px 2px 8px; text-align: center; }
:root[data-stack] .ht svg { grid-row: auto; width: 22px; height: 22px; } :root[data-stack] .ht em { display: none; } :root[data-stack] .ht span { font-size: 8.5px; letter-spacing: .06em; }
:root[data-touch][data-stack] .dock.tl .recb { order: 4; flex: 0 0 auto; min-height: 0; }
:root[data-touch][data-stack] .hudrow .drvb { flex: 1 1 28%; justify-content: center; }

/* mapa das fotos sobre a planta do mapa completo */
.fmap.full { background: #15171b; } .fmap.full image { opacity: .92; }
.fmap.full .pin circle { stroke-width: .42; } .fmap.full .pin text { font-size: 2.2px; } .fmap.full .pin .cone { fill: rgba(255, 255, 255, .34); }
.fmap.full .lb { font-size: 2.1px; fill: rgba(255, 255, 255, .62); }
````

## `src/app.js`

````js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { Engine, STUDIOS } from './engine.js';
import { CONCEPTS, buildConcept, analyzeModel, normalizeModel, FINISHES } from './cars.js';
import { MENU_STOPS, tourInfo, MOVES, Take, ASPECTS, frameBox, fovFor, STYLES, REEL, buildSequence, buildMoveSequence, describeSequence, shotKeys, describeShot, PART_PT, MOVE_PT, VARIANTS, applyVariant } from './camera.js';
import { POSES } from './figure.js';
import { inlineTextures } from './gltftex.js';
import { PLATE_GOX } from './plate.js';
import { REF_THUMBS } from './refs.js';
import { LOGO_VMF } from './logo.js';
import { LOGO_GOX, ICON_GOX, NEON_GOX, LOCKUP_GOX } from './goxlogo.js';
import { autoRig, tagPaths, setPart, PART_NAMES, guessFront, pruneExtras } from './rig.js';
import { buildLamps, setLamps } from './lamps.js';
import * as EX from './exporter.js';
import { exportGLB, blenderScript } from './export3d.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = (s) => String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'carro';
const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Árvore do menu: tela principal -> seção -> item (cada item abre um painel) */
const MENU = {
  menu: { title: 'Menu principal', items: [['garagem', 'Garagem'], ['oficina', 'Oficina'], ['estudio', 'Estúdio'], ['takes', 'Takes'], ['exportar', 'Exportar'], ['skins', 'Skins'], ['opcoes', 'Opções']] },
  garagem: { title: 'Garagem', items: [['carros', 'Meus carros'], ['importar', 'Importar GLB'], ['creditos', 'Créditos'], ['modelo', 'Ajustar modelo']] },
  oficina: { title: 'Oficina', items: [['pintura', 'Pintura'], ['acabamento', 'Acabamento'], ['rodas', 'Rodas'], ['pincas', 'Pinças'], ['vidros', 'Vidros'], ['placa', 'Placa'], ['luzes', 'Luzes'], ['pecas', 'Abrir e girar'], ['interior', 'Entrar no carro'], ['materiais', 'Materiais']] },
  estudio: { title: 'Estúdio', items: [['cenario', 'Cenário'], ['fotos', 'Fotos na loja', 'Fotos'], ['cenas', 'Cenas prontas'], ['personagem', 'Personagem'], ['luz', 'Luz'], ['piso', 'Piso e fundo'], ['modo', 'Modo de render'], ['backplate', 'Fundo por imagem']] },
  takes: { title: 'Takes', items: [['passeio', 'Passeio do menu', 'Passeio'], ['movimento', 'Movimento'], ['cenas', 'Cenários'], ['combos', 'Combinações'], ['troca', 'Troca de carros', 'Troca'], ['formato', 'Formato'], ['gravacao', 'Gravação'], ['trajeto', 'Trajeto próprio', 'Trajeto']] },
  exportar: { title: 'Exportar', items: [['refs', 'Referências'], ['cena3d', 'Projeto 3D'], ['prompt', 'Prompt'], ['lib', 'Biblioteca'], ['api', 'Integrar']] },
  opcoes: { title: 'Opções', items: [['skin', 'Skin do menu'], ['tela', 'Tela e animações', 'Tela'], ['cenario', 'Cenário do menu'], ['atalhos', 'Atalhos'], ['sobre', 'Sobre']] },
};
/* menu simplificado (padrão no celular): some com os itens de ajuste fino. O item aberto nunca some */
const SIMPLE_HIDE = { garagem: ['creditos', 'modelo'], oficina: ['pincas', 'vidros', 'materiais'], estudio: ['luz', 'piso', 'modo', 'backplate'], takes: ['trajeto'], exportar: ['lib', 'api'], opcoes: ['cenario', 'atalhos'] };
const menuItems = (tab) => { const all = MENU[tab].items, hide = S.simple && SIMPLE_HIDE[tab]; return hide ? all.filter(([id]) => !hide.includes(id) || id === S.sub[tab]) : all; };
const TAB_ICONS = {
  menu: '<path d="M5 15 16 5l11 10M8 13v13h6v-7h4v7h6V13"/>', garagem: '<path d="M3 21v-4l3-1 3-5h14l3 5 3 1v4"/><circle cx="9" cy="21" r="2.6"/><circle cx="23" cy="21" r="2.6"/>',
  oficina: '<path d="M19 5a6 6 0 0 0-5 8l-9 9 5 5 9-9a6 6 0 0 0 8-5l-4 3-3-3 3-4a6 6 0 0 0-4-4Z"/>', estudio: '<path d="M10 5h12l4 9H6Z"/><path d="M9 18l-3 9M16 18v9M23 18l3 9"/>',
  takes: '<rect x="4" y="12" width="16" height="13"/><path d="M20 17l8-4v11l-8-4"/><circle cx="8.5" cy="8" r="3"/><circle cx="15.5" cy="8" r="3"/>', exportar: '<path d="M16 4v15M10 13l6 6 6-6M5 22v5h22v-5"/>',
  skins: '<path d="M16 4a12 12 0 1 0 0 24c2 0 3-1 3-3s-1-3 1-4h3a5 5 0 0 0 5-5c0-7-5-12-12-12Z"/><circle cx="10" cy="14" r="1.6"/><circle cx="15" cy="9.5" r="1.6"/><circle cx="21" cy="11" r="1.6"/>', opcoes: '<path d="M5 9h22M5 16h22M5 23h22"/><circle cx="11" cy="9" r="3"/><circle cx="21" cy="16" r="3"/><circle cx="13" cy="23" r="3"/>',
};
const HOME_TXT = { garagem: 'Escolher e importar carros', oficina: 'Pintura, rodas, placa, abrir portas', estudio: 'Cenário, luz e personagem', takes: 'Câmera, FPV, troca de carros, gravar', exportar: 'Referências e prompt', skins: 'Aparência do menu', opcoes: 'Menu, atalhos e sobre' };
const SKINS = [['vmf', 'Videomaker do Futuro', '#ffffff'], ['gox', 'GO-X', '#f2c200'], ['canyon', 'Cânion', '#19cdbd'], ['katana', 'Katana', '#d3182a'], ['blacklist', 'Asfalto', '#f5c400'], ['spray', 'Spray', '#c6ff1a']];
const PAINTS = [['Carmesim', '#7a0c16'], ['Vermelho corrida', '#c1121f'], ['Laranja brasa', '#e0791a'], ['Amarelo', '#f2c200'], ['Verde britânico', '#0f3d2a'], ['Verde ácido', '#7bd11a'], ['Turquesa', '#18a7a0'], ['Azul elétrico', '#1747c9'], ['Azul noite', '#0b1a3a'], ['Roxo', '#5a2a9b'], ['Rosa', '#e85a9b'], ['Branco pérola', '#e9e6df'], ['Prata', '#b9bcc2'], ['Grafite', '#3a3d42'], ['Preto', '#08080a'], ['Bronze', '#7a5a3a']];
const RIMS = [['Preto', '#101012'], ['Grafite', '#3c3e43'], ['Prata', '#c4c7cc'], ['Bronze', '#8a6a42'], ['Branco', '#ecebe7'], ['Vermelho', '#b3131f']];
const CALIPERS = [['Vermelho', '#c1121f'], ['Amarelo', '#f2c200'], ['Azul', '#1747c9'], ['Verde', '#3fb21a'], ['Laranja', '#e0791a'], ['Preto', '#111113'], ['Prata', '#b9bcc2']];
const ROLE_NAMES = { paint: 'Pintura', glass: 'Vidro', rim: 'Roda', tire: 'Pneu', caliper: 'Pinça', disc: 'Disco', headlight: 'Farol', taillight: 'Lanterna', light: 'Luz', trim: 'Acabamento', interior: 'Interior', other: 'Outro' };
const ICONS = {
  'Órbita': '<path d="M5 16a11 6 0 1 0 6-5.3"/><path d="M11 5v6h6"/>', 'Eixo': '<path d="M4 16h17M15 10l6 6-6 6"/><circle cx="26" cy="16" r="2"/>',
  'Grua': '<path d="M16 26V6M9 13l7-7 7 7M8 26h16"/>', 'Detalhe': '<path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6"/><circle cx="16" cy="16" r="3"/>',
  'Travada': '<rect x="8" y="8" width="16" height="12"/><path d="M16 20v7M10 27h12"/>', 'FPV': '<path d="M3 20c5-12 8 8 13-2s7-8 13 0"/><path d="M24 12l5 6-7 1"/>',
  'Livre': '<circle cx="6" cy="22" r="2.5"/><circle cx="16" cy="9" r="2.5"/><circle cx="26" cy="20" r="2.5"/><path d="M8 20l6-9M18 11l6 7"/>',
  'Dolly': '<path d="M4 22h24M8 22v-8h16v8"/><circle cx="10" cy="25" r="2"/><circle cx="22" cy="25" r="2"/><path d="M13 9h6"/>',
  'Panorâmica': '<path d="M5 20a11 5 0 0 1 22 0"/><path d="M22 14l5 6-7 1"/><circle cx="16" cy="24" r="2"/>',
  'Zoom': '<circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M10 14h8M14 10v8"/>',
  'Rig': '<circle cx="12" cy="19" r="8"/><circle cx="12" cy="19" r="2.5"/><path d="M20 12l8-6M24 5h5v5"/>',
  'Combinação': '<rect x="3" y="9" width="7" height="14"/><rect x="12.5" y="9" width="7" height="14"/><rect x="22" y="9" width="7" height="14"/>',
  'Carro': '<path d="M3 21v-4l3-1 3-5h11l4 5 5 1v4"/><circle cx="9" cy="21" r="2.6"/><circle cx="23" cy="21" r="2.6"/><path d="M2 9h6M1 13h4"/>',
  'Pose': '<circle cx="16" cy="6" r="3"/><path d="M16 9v10M9 13l7-2 7 2M16 19l-4 9M16 19l4 9"/>',
  'Loja': '<path d="M4 27V13h18v14M4 19h18M8 13V7h6v6M22 27V5h5v22M2 27h28"/>',
  'Troca': '<path d="M2 13v-3l2-1 2-4h8l3 4 3 1v3"/><circle cx="6.5" cy="13" r="1.9"/><circle cx="15.5" cy="13" r="1.9"/><path d="M12 28v-3l2-1 2-4h8l3 4 3 1v3"/><circle cx="16.5" cy="28" r="1.9"/><circle cx="25.5" cy="28" r="1.9"/><path d="M24 6h4v4M28 6l-5 5M8 26H4v-4M4 26l5-5"/>',
  'Cena': '<circle cx="8" cy="8" r="2.5"/><path d="M8 11v8M4 14h8M8 19l-3 8M8 19l3 8"/><path d="M14 24v-4l2-1 2-4h7l3 4 2 1v4z"/>',
};
/* cenário em inglês, para o prompt */
const STUDIO_EN = { avenida: 'car dealership forecourt at night: a long glass showroom with a red neon sign on the roof, a purple-lit building with vertical neon strips, a tall tower with lit windows, street lamps, wet asphalt and light haze', silhueta: 'black studio with a glowing orange backdrop, the car in silhouette inside a rectangle of light on the floor', loja: 'forecourt of a two-storey shipping-container car showroom with yellow sun louvres, a black tower and a circular track around it, late afternoon', loja_entrega: 'under a yellow cantilevered shipping container at the side of a container-built car showroom, late afternoon', loja_chegada: 'parking forecourt facing a two-storey container-built car showroom with yellow louvres and a black tower, late afternoon', loja_vitrine: 'outside the glass front of a car showroom with rust-coloured steel columns, late afternoon', loja_posto: 'EV charging bay under a yellow and orange V-shaped canopy, a container-built showroom behind, late afternoon', loja_showroom: 'inside a car showroom with a granite bar, timber ceiling and a glass front', loja_salao: 'inside a showroom with timber floor, yellow mesh ceiling with arrow-shaped lights, a leather lounge and a reception desk', loja_noite: 'night forecourt of a container-built car showroom, LED sign lit, warm windows, wet asphalt', gox: 'near-black studio with a wet concrete floor and one hard spotlight beam cutting through haze from the top left', ponte: 'cable-stayed bridge deck at blue hour with warm street lamps and the city across the water', drift: 'drift pad at night with tyre marks, tyre barriers, cones and floodlight towers, light smoke in the air', pista: 'race track main straight at golden hour with kerbs, starting grid, pit wall and grandstand', hex: 'dark hangar with hexagonal LED rings on the ceiling and a wet reflective floor', chumbo: 'dark charcoal studio with a polished concrete floor and one cool white spotlight from above', tubos: 'dark studio with crossed white LED tubes overhead', azul: 'blue gradient studio', garagem: 'covered parking garage with concrete pillars and strip lights', heliponto: 'rooftop helipad at dusk above the city', rua: 'night city street with wet asphalt and neon signs', dojo: 'black and crimson studio with a wet floor', ciclorama: 'white cyclorama studio', previz: 'plain grey studio', tunel: 'neon tunnel with cyan and magenta light strips', hangar: 'cold concrete hangar with white ceiling lights', poente: 'open ground at sunset with a low orange horizon', vitrine: 'black showroom with a single overhead softbox' };
/* cenas prontas: pose + cenário/luz + ângulo + movimento, tiradas da biblioteca de referências de pose */
const C9 = (part, az, h, pct, mm, move) => ({ part, az, h, pct, mm, move }); // enquadramento pensado em 9:16, como as referências
const SCENES = [
  { id: 'lj_fachada', ref: '', loja: true, name: 'Loja: fachada e letreiro', pose: 'paralama', studio: 'loja', cam: C9('carro', 62, 1.0, 0.8, 35, 'pedUp'), note: 'Carro na pista em anel com a fachada inteira atrás: brises amarelos, letreiro e torre. Pedestal subindo.' },
  { id: 'lj_torre', ref: '', loja: true, name: 'Loja: contrapicada na torre', pose: 'cotovelo', studio: 'loja', cam: C9('dupla', 118, 0.3, 1.1, 20, 'arcL'), note: 'Do chão, grande-angular, pegando o carro e a torre preta com o X subindo no quadro.' },
  { id: 'lj_entrega', ref: '', loja: true, name: 'Loja: entrega sob o contêiner', pose: 'macaneta', studio: 'loja_entrega', cam: C9('dupla', 52, 0.9, 0.95, 28, 'push'), note: 'O ponto de entrega: carro parado embaixo do contêiner amarelo, o assinante na porta. Push in.' },
  { id: 'lj_chegada', ref: '', loja: true, name: 'Loja: chegada', pose: 'costas', studio: 'loja_chegada', cam: C9('dupla', 168, 1.7, 0.7, 28, 'push'), note: 'Por trás do carro e de quem chega, com a loja inteira na frente. Avanço lento.' },
  { id: 'lj_vitrine', ref: '', loja: true, name: 'Loja: vitrine do showroom', pose: 'bolsosenc', studio: 'loja_vitrine', cam: C9('dupla', 70, 0.8, 1.0, 35, 'truckR'), note: 'Lateral do carro rente ao vidro do showroom, pilares em corten marcando o ritmo. Truck lateral.' },
  { id: 'lj_posto', ref: '', loja: true, name: 'Loja: recarga no eletroposto', pose: 'relogio', studio: 'loja_posto', cam: C9('dupla', 40, 0.5, 1.0, 24, 'arcR'), note: 'Baixo, sob a cobertura em V; o personagem espera a recarga olhando o relógio.' },
  { id: 'lj_showroom', ref: '', loja: true, name: 'Loja: dentro do showroom', pose: 'apresenta', studio: 'loja_showroom', cam: C9('dupla', 35, 1.1, 0.85, 28, 'arcL'), note: 'Carro na vaga de exposição, bar e forro de madeira ao fundo, o vendedor apresentando.' },
  { id: 'lj_salao', ref: '', loja: true, name: 'Loja: salão e recepção', pose: 'cruzados', studio: 'loja_salao', cam: C9('dupla', 150, 1.0, 0.9, 24, 'pull'), note: 'Dentro da loja, com o lounge de um lado, a recepção do outro e o forro de tela amarela por cima. Pull out.' },
  { id: 'lj_noite', ref: '', loja: true, name: 'Loja: letreiro à noite', pose: 'frente', studio: 'loja_noite', cam: C9('dupla', 76, 0.45, 0.85, 24, 'push'), note: 'Baixo, à noite, com o letreiro em LED e as janelas acesas refletindo no asfalto molhado.' },
  { id: 'lj_aerea', ref: '', loja: true, name: 'Loja: vista alta da pista', pose: 'solto', studio: 'loja', cam: C9('carro', 80, 9, 0.5, 24, 'arcR'), note: 'De cima, pegando o carro, a pista em anel com as zebras e a loja no centro.' },
  { id: 'r01', ref: 'R01', name: 'Contrapicada no para-lama', pose: 'cotovelo', studio: 'gox', cam: C9('dupla', 38, 0.3, 1.15, 24, 'push'), note: 'Câmera no chão, grande-angular, carro em três-quartos enchendo o quadro e o personagem apoiado nele. Push in lento.' },
  { id: 'r16', ref: 'R16', name: 'Hero três-quartos', pose: 'paralama', studio: 'gox', cam: C9('carro', 38, 1.1, 0.95, 50, 'push'), note: 'Carro inteiro na altura dos olhos, personagem de braços cruzados no para-lama, facho de luz atrás.' },
  { id: 'r36', ref: 'R36', name: 'Autoridade', pose: 'paralama', studio: 'gox', cam: C9('corpo', 32, 0.4, 0.42, 28, 'push'), note: 'Contrapicada fechada no personagem de braços cruzados, com a frente do carro ao lado.' },
  { id: 'r09', ref: 'R09', name: 'Debruçado no capô', pose: 'debrucado', studio: 'gox', cam: C9('grade', 24, 0.4, 0.58, 24, 'pedUp'), note: 'Lente baixa colada na grade; o personagem aparece por trás do capô, apoiado nos antebraços. Pedestal subindo.' },
  { id: 'r28', ref: 'R28', name: 'Sentado no capô', pose: 'capo', along: 0.9, studio: 'gox', cam: C9('corpo', 62, 0.5, 0.45, 35, 'push'), note: 'Perfil baixo do personagem sentado na ponta do capô, roda em primeiro plano.' },
  { id: 'r32', ref: 'R32', name: 'Zenital no capô', pose: 'capoolha', studio: 'gox', cam: C9('dupla', 18, 5.2, 1.0, 35, 'pedDown'), note: 'De cima para baixo: o personagem encostado na frente do carro olha para a câmera. Pedestal descendo.' },
  { id: 'r34', ref: 'R34', name: 'De cima, no para-lama', pose: 'bolsosenc', along: 0.5, studio: 'gox', cam: C9('dupla', 34, 4.4, 1.1, 35, 'arcR'), note: 'Plongée em três-quartos, personagem encostado com as mãos nos bolsos. Arco curto.' },
  { id: 'r03', ref: 'R03', name: 'Zenital com passagem', pose: 'andando', along: 0.5, dist: -0.35, studio: 'gox', cam: C9('carro', 55, 6.5, 1.0, 35, 'arcL'), note: 'Vista alta do carro inteiro com o personagem caminhando ao lado.' },
  { id: 'r15', ref: 'R15', name: 'Perfil, cotovelo no carro', pose: 'cotovelo', along: -1.0, studio: 'gox', cam: C9('dupla', 72, 1.0, 1.1, 50, 'truckR'), note: 'Lateral limpa do carro, personagem apoiado na traseira. Truck lateral.' },
  { id: 'r25', ref: 'R25', name: 'Traseira baixa', pose: 'bolsosenc', along: -0.6, studio: 'gox', cam: C9('dupla', 138, 0.3, 1.2, 24, 'arcL'), note: 'Contrapicada pelo três-quartos traseiro, personagem encostado na lateral.' },
  { id: 'r17', ref: 'R17', name: 'Sentado no porta-malas', pose: 'portamalas', studio: 'gox', cam: C9('dupla', 150, 0.6, 1.1, 35, 'pull'), note: 'Três-quartos traseiro baixo com o personagem sentado na borda. Pull out revelando o carro.' },
  { id: 'r04', ref: 'R04', name: 'Na porta traseira', pose: 'teto', along: -0.5, studio: 'gox', cam: C9('corpo', 140, 0.4, 0.42, 24, 'pedUp'), note: 'Personagem em pé ao lado da porta, mão no carro, visto de baixo.' },
  { id: 'r10', ref: 'R10', name: 'Roda em primeiro plano', pose: 'teto', studio: 'gox', cam: C9('porta', 24, 0.3, 0.5, 20, 'truckL'), note: 'Lente rente ao chão junto da roda dianteira, personagem ao fundo com a mão no teto.' },
  { id: 'r37', ref: 'R37', name: 'Braço no teto', pose: 'teto', studio: 'gox', cam: C9('dupla', 58, 0.9, 1.2, 35, 'arcL'), note: 'Três-quartos na altura da cintura, personagem apoiado no carro olhando para fora do quadro.' },
  { id: 'r29', ref: 'R29', name: 'Encostado, vista baixa', pose: 'encostado', studio: 'gox', cam: C9('corpo', 28, 0.45, 0.42, 35, 'tiltUp'), note: 'De baixo, pela frente: o personagem encostado na porta olhando para o chão. Tilt subindo.' },
  { id: 'r30', ref: 'R30', name: 'Olhando o relógio', pose: 'relogio', studio: 'gox', cam: C9('corpo', 112, 0.9, 0.4, 50, 'hand'), note: 'Plano médio em câmera na mão, pelo três-quartos traseiro, com o carro atrás.' },
  { id: 'r07', ref: 'R07', name: 'Passando na frente', pose: 'andando', at: 'frente', along: 1.3, dist: 0.6, studio: 'gox', cam: C9('dupla', 6, 0.9, 0.8, 35, 'pull'), note: 'O personagem cruza a frente do carro vindo para a câmera, que recua na mesma velocidade.' },
  { id: 'r31', ref: 'R31', name: 'Chegada no heliponto', pose: 'telefone', at: 'frente', along: 1.6, dist: 1.2, studio: 'heliponto', cam: C9('corpo', 8, 1.0, 0.45, 35, 'pull'), note: 'Andando ao telefone em direção à câmera, carro entrando pelo lado do quadro.' },
  { id: 'r05', ref: 'R05', name: 'Primeiro plano, carro ao fundo', pose: 'bolsos', at: 'longe', dist: 1.3, studio: 'gox', cam: C9('corpo', 105, 1.0, 0.4, 35, 'push'), note: 'Personagem grande na frente, carro pequeno lá atrás, muito espaço escuro em cima.' },
  { id: 'r33', ref: 'R33', name: 'Close pensativo', pose: 'pensando', studio: 'gox', cam: C9('figura', 74, 1.05, 0.5, 85, 'push'), note: 'Tele fechada no personagem sentado com a mão no queixo; o carro fica desfocado ao fundo na referência.' },
  { id: 'r27', ref: 'R27', name: 'Correndo para o carro', pose: 'correndo', dist: 0.8, studio: 'gox', cam: C9('dupla', 100, 0.5, 0.9, 35, 'push'), note: 'Plano aberto e baixo: o personagem corre para o carro, visto por trás.' },
  { id: 'r08', ref: 'R08', name: 'Cockpit por cima do ombro', pose: 'volante', studio: 'gox', interior: true, cam: { mm: 16, h: 1.0, part: 'figura', move: 'push', custom: (d) => ({ p: [-d.L * 0.3, d.H * 0.82, -d.W * 0.04], a: [d.L * 0.12, d.H * 0.62, -d.W * 0.2], mm: 16 }), text: 'Inside the cabin, from the rear seat over the driver\'s right shoulder, looking past the head at the steering wheel and dashboard. A slow push in of a few centimetres. No shake.' }, note: 'De dentro, do banco de trás, por cima do ombro de quem dirige. Pede modelo com interior.' },
  { id: 'r11', ref: 'R11', name: 'Ao volante, do carona', pose: 'volante', studio: 'gox', interior: true, cam: { mm: 16, h: 0.8, part: 'figura', move: 'push', custom: (d) => ({ p: [d.L * 0.06, d.H * 0.6, d.W * 0.24], a: [-d.L * 0.06, d.H * 0.62, -d.W * 0.2], mm: 16 }), text: 'Inside the cabin from the passenger seat, low, looking across at the driver in profile, one hand on the steering wheel. A slow push in of a few centimetres. No shake.' }, note: 'De dentro, do banco do carona, pegando o motorista de perfil. Pede modelo com interior.' },
  { id: 'e1', ref: 'E1', name: 'Estúdio: braços cruzados', pose: 'cruzados', at: 'longe', studio: 'azul', cam: C9('corpo', 84, 1.35, 0.9, 85, 'push'), note: 'Meio corpo de braços cruzados, fundo azul de estúdio, carro atrás.' },
  { id: 'e2', ref: 'E2', name: 'Estúdio: sentado no cubo', pose: 'cubo', studio: 'azul', cam: C9('corpo', 80, 0.8, 0.42, 50, 'arcR'), note: 'Corpo inteiro sentado no cubo, antebraços nos joelhos. Arco curto.' },
  { id: 'e3', ref: 'E3', name: 'Estúdio: apontando', pose: 'apontacam', studio: 'azul', cam: C9('corpo', 90, 1.1, 0.38, 35, 'push'), note: 'Corpo inteiro apontando para a câmera.' },
  { id: 'e4', ref: 'E4', name: 'Estúdio: mãos nos bolsos', pose: 'bolsos', at: 'longe', studio: 'azul', cam: C9('corpo', 86, 1.0, 0.36, 50, 'pedUp'), note: 'Corpo inteiro, mãos nos bolsos, pedestal subindo.' },
  { id: 'ponte', ref: '', name: 'Rua: na ponte', pose: 'paralama', studio: 'ponte', cam: C9('carro', 30, 0.8, 0.9, 35, 'arcR'), note: 'Carro parado no tabuleiro da ponte, torres e estais ao fundo, luz quente dos postes.' },
  { id: 'drift', ref: '', name: 'Rua: pista de drift', pose: 'agachado', studio: 'drift', cam: C9('dupla', 42, 0.35, 1.0, 24, 'push'), note: 'Baixo, no asfalto marcado de pneu, personagem agachado na roda, refletores ao fundo.' },
  { id: 'grid', ref: '', name: 'Rua: grid de largada', pose: 'frente', studio: 'pista', cam: C9('dupla', 4, 0.7, 0.75, 35, 'pull'), note: 'Carro na posição do grid, visto de frente pela reta, pórtico de luzes atrás.' },
];
const refKey = (r) => (/^[CEMPS]\d\d$/.test(r || '') ? 'pose-' + r.toLowerCase() : (r || '').toLowerCase());
const refTile = (act, id, on, name, ref, icon) => { const t = REF_THUMBS[refKey(ref)]; return `<button class="tile ref${on ? ' on' : ''}" data-act="${act}" data-v="${id}" title="${esc(name)}">${t ? `<img alt="" src="${t}">` : `<svg viewBox="0 0 32 32">${icon}</svg>`}<small>${ref ? `<b>${ref}</b> ` : ''}${esc(name)}</small></button>`; };
/* keyframes e texto de uma cena: enquadramento medido ou câmera própria (interiores) */
function sceneKeys(sc, d, dur, asp, k) {
  const c = sc.cam;
  if (c.custom) { const q = c.custom(d), p1 = q.p.map((v, i) => v + (q.a[i] - v) * 0.08 * Math.min(2, k)); return { keys: [{ t: 0, p: q.p, a: q.a, f: q.mm, roll: 0 }, { t: 1, p: p1, a: q.a, f: q.mm, roll: 0 }], text: c.text }; }
  const r = shotKeys(c, d, dur, asp, k); return { keys: r.keys, text: describeShot(r.info, dur) };
}
const PLATE_STYLES = { escuro: ['Fundo escuro', '#0b0b0d', '#f3f3f1', '#c9ccd1'], claro: ['Fundo claro', '#f2f2ee', '#101113', '#101113'], metal: ['Metalizado', null, '#0e0f11', '#4f535a'] };

/* ---------- armazenamento local (IndexedDB), sempre opcional ---------- */
const idb = {
  db: null,
  open() { return new Promise((res) => { try { const r = indexedDB.open('altera-garage', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { idb.db = r.result; res(true); }; r.onerror = () => res(false); } catch (e) { res(false); } }); },
  tx(mode, fn) { return new Promise((res) => { if (!idb.db) return res(undefined); try { const q = fn(idb.db.transaction('kv', mode).objectStore('kv')); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); } catch (e) { res(undefined); } }); },
  get: (k) => idb.tx('readonly', (s) => s.get(k)), set: (k, v) => idb.tx('readwrite', (s) => s.put(v, k)), del: (k) => idb.tx('readwrite', (s) => s.delete(k)),
};
const memBlobs = new Map();

/* ---------- estado ---------- */
const S = {
  tab: 'menu', menuIdx: 0, sub: { garagem: 'carros', oficina: 'pintura', estudio: 'cenario', takes: 'movimento', exportar: 'refs', opcoes: 'skin' },
  skin: 'vmf', cars: [], sel: null, mode: 'real', figure: false, uniform: true, scene: null, hud: true, guides: false, studioId: 'avenida', cruise: false, ui: 'auto', fx: 'auto', simple: false, quickOpen: false,
  plate: { src: 'gox', text: 'GO-X', style: 'escuro', img: null }, plateView: 'rear',
  take: { kind: 'move', move: 'orbita360', style: 'beat', seed: 1, bpm: REEL.bpm, k: 1, dur: 10, aspect: '16:9', lens: 0, ease: 'suave', res: 1080, fps: 24, loop: true, turntable: false, wheels: false, driving: false, speed: 55, blur: true, blurAmt: 80, adjK: 100, adjRot: 0, adjH: 0, shake: false, shakeAmt: 100, carAct: 'parado', variant: 0, swap: { on: false, list: [], fx: 'varredura' }, free: false, custom: [] },
  t: 0, playing: false, recording: false, lastTake: null, subjectImg: null,
  prompt: { base: true, angles: true, closeups: true, interior: false, subjectRef: false, video: true, subject: '', subjectAction: 'leaning on it', studio: 'studio', cam: false },
  sheetBg: '#050505', previews: null,
  lights: { head: true, tail: true, cabin: true, beam: true, k: 1, cabinColor: '#ffe6c4' }, lightView: 'front',
  foto: { spot: 'fachada', ang: 'f34', flip: false, night: false, fmt: '4:5', free: null, px: 2160 },
};
let engine, controls, car = null, take = null, loader, busy = false;
const listeners = {};
const emit = (ev, data) => (listeners[ev] || []).forEach((f) => { try { f(data); } catch (e) { /* ouvinte externo */ } });
const meta = () => S.cars.find((c) => c.id === S.sel);
const carNow = () => car;
const curItem = () => (S.tab === 'menu' ? null : S.sub[S.tab]);
/* modo de tela: automático pela largura e pelo toque, ou escolhido à mão. stack = tudo empilhado; touch = controles de toque */
const UI_NAMES = { auto: 'Automático', desktop: 'Computador', tablet: 'Tablet', mobile: 'Celular' };
const UI_ICONS = { desktop: '<rect x="4" y="6" width="24" height="15"/><path d="M11 27h10M16 21v6"/>', tablet: '<rect x="4" y="7" width="24" height="18" rx="2"/><path d="M8 16h.01"/>', mobile: '<rect x="10" y="4" width="12" height="24" rx="2"/><path d="M15 24h2"/>' };
const uiNow = () => { if (S.ui && S.ui !== 'auto') return S.ui; const w = window.innerWidth, coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); return w <= 700 ? 'mobile' : coarse || w <= 1100 ? 'tablet' : 'desktop'; };
const stacked = () => { const ui = uiNow(), w = window.innerWidth; return ui === 'mobile' || w <= 900 || (ui === 'tablet' && w < window.innerHeight * 1.08); };
/* animações leves (padrão fora do computador): sem balanço de câmera, sem riscos de luz, resolução interna menor */
const lite = () => S.fx === 'lite' || (S.fx !== 'full' && uiNow() !== 'desktop');
const swapOk = () => S.fx === 'full' || (S.fx !== 'lite' && uiNow() !== 'mobile');
function applyUi() { const r = document.documentElement, ui = uiNow(); r.dataset.ui = ui; r.toggleAttribute('data-stack', stacked()); r.toggleAttribute('data-touch', ui !== 'desktop'); }
const wide = () => !stacked();
const isSeq = () => S.take.kind === 'seq';
/* carro andando em qualquer take de câmera (esteira: chão e cenário correm, rodas giram) */
const halted = () => !!S.take.halt; // "carro parado" escolhido pelo usuário: nada move o carro, nem o take
const selfMoving = () => !halted() && !!(take && (take.car || take.drive));
const drivingOn = () => !halted() && S.take.driving && !(take && take.car);
/* o carro está em movimento agora? Nos takes: pelo take, pela ação ou pelo interruptor. Fora deles: pelo interruptor do cenário */
const carMoving = () => (S.tab === 'takes' ? !halted() && !!((take && (take.car || take.drive || (take.shots && take.shots.some((x) => x.drive || (x.mv && x.mv.car))))) || S.take.driving || actMove()) : !!S.cruise && !!cruiseKind());
/* o que o carro faz durante o take, independente da câmera. As que andam de verdade levam a câmera junto */
const CAR_ACTS = [['parado', 'Parado'], ['andando', 'Andando'], ['car_anel', 'Volta no anel'], ['car_anel_drift', 'Drift no anel'], ['car_derrapa', 'Derrapagem em arco'], ['car_giro360', 'Girando no lugar']];
const actMove = () => (!halted() && take && !take.car && String(S.take.carAct).startsWith('car_') ? MOVES.find((x) => x.id === S.take.carAct) : null);
const canVary = (mv) => !isSeq() && mv && mv.build && !mv.car && mv.group !== 'Rig' && mv.group !== 'Cena' && mv.id !== 'custom';
function setAct(id) { S.take.carAct = id; S.take.driving = id === 'andando'; if (id !== 'parado') S.take.halt = false; if (String(id).startsWith('car_') && id.includes('anel') && !engine.ringInfo && !String(S.studioId).startsWith('loja')) toast('Sem pista em anel neste cenário: o carro faz um círculo no lugar. Na Loja GO-X ele contorna o prédio.', 4200); }

function defaultCars() {
  return CONCEPTS.map((c) => ({ id: c.id, kind: 'concept', concept: c.id, name: c.name, brand: 'ALTERA', cls: c.cls, credit: { author: 'Conceito procedural', license: 'Livre', source: '' }, yaw: 0, stats: { power: c.power, accel: c.accel, weight: c.weight },
    setup: { paint: c.paint, finish: 'metalica', rim: '#101012', caliper: '#c1121f', tint: 0.96, plate: 'ALTERA' } }));
}
/* os 6 carros genéricos são só um ponto de partida: saem quando a garagem tem algum modelo de verdade (06/10: "pode tirar esses carros") */
function dropConcepts() {
  if (window.__keepConcepts || !S.cars.some((c) => c.kind === 'glb')) return false;
  const n = S.cars.length; S.cars = S.cars.filter((c) => c.kind === 'glb');
  if (S.take.swap) S.take.swap.list = (S.take.swap.list || []).filter((x) => x && S.cars.some((c) => c.id === x.car));
  return S.cars.length !== n;
}
const firstCar = () => (S.cars.find((c) => c.id === S.sel) || S.cars.find((c) => c.def) || S.cars[0]).id;
let saveT;
function persist() {
  clearTimeout(saveT);
  saveT = setTimeout(() => idb.set('meta', JSON.parse(JSON.stringify({ v: 3, skinV: 2, menuV: 3, ui: S.ui, fx: S.fx, cruise: !!S.cruise, simple: S.simple, floorLogo: S.floorLogo !== false, cars: S.cars, sel: S.sel, skin: S.skin, take: S.take, studio: seqKeep || engine.studio, studioId: S.studioId, mode: S.mode, figure: S.figure, uniform: S.uniform, foto: S.foto, lights: S.lights, fig: FG.keep || engine.figState, scene: S.scene, plate: S.plate, prompt: S.prompt }))), 400);
}

/* ---------- carros ---------- */
const isUnder = (o, anc) => { for (let p = o.parent; p; p = p.parent) if (p === anc) return true; return false; };
async function buildRuntime(m) {
  if (m.kind === 'concept') {
    const c = buildConcept(CONCEPTS.find((x) => x.id === m.concept), m.setup.plate), group = new THREE.Group(); group.add(c.group);
    const sz = new THREE.Box3().setFromObject(c.group).getSize(new THREE.Vector3()); let tris = 0;
    const old = []; c.group.traverse((o) => { if (o.userData.role === 'plate') old.push(o); }); old.forEach((o) => o.removeFromParent()); // a placa agora é a peça 3D do motor
    for (const w of c.wheels) { w.userData.baseY = w.rotation.y; w.userData.spinSign = w.userData.side < 0 ? -1 : 1; w.userData.r = CONCEPTS.find((x) => x.id === m.concept).wr || 0.35; }
    c.group.traverse((o) => { if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
    m.stats = { ...m.stats, tris: Math.round(tris), mats: 9, tex: 1 };
    const R = { paint: [c.mats.paint], glass: [c.mats.glass], rim: [c.mats.rim], caliper: [c.mats.caliper] };
    return { id: m.id, group, dims: { L: sz.x, W: sz.z, H: sz.y }, wheels: c.wheels, materials: [], roleOf: (o, mt, i) => (o.userData.roles ? o.userData.roles[i] : o.userData.role), byRole: (r) => R[r] || [] };
  }
  let blob = memBlobs.get(m.id) || (await idb.get('glb:' + m.id));
  if (!blob && m.url) { try { const r = await fetch(m.url); if (r.ok) { blob = await r.blob(); memBlobs.set(m.id, blob); } } catch (e) { /* cai no aviso abaixo */ } }
  // onde o servidor não entrega .glb (a página publicada no Claude), o modelo vem em partes de texto base64
  if (!blob && m.parts) { try { const bufs = []; for (const u of m.parts) { const r = await fetch(u); if (!r.ok) throw new Error(u); const bin = atob((await r.text()).trim()), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); bufs.push(u8); } blob = new Blob(bufs, { type: 'model/gltf-binary' }); memBlobs.set(m.id, blob); } catch (e) { /* cai no aviso abaixo */ } }
  if (!blob) throw new Error(m.url || m.parts ? 'Não consegui baixar este modelo da biblioteca. Confira a conexão e tente de novo.' : 'Arquivo do modelo não está neste navegador. Importe o GLB de novo.');
  let gltf;
  try { gltf = await loader.parseAsync(await blob.arrayBuffer(), ''); }
  catch (e) { const t = String((e && e.message) || e); throw new Error(/draco/i.test(t) ? 'Este GLB usa compressão Draco, que este visualizador não abre. Exporte sem Draco.' : /ktx|basis/i.test(t) ? 'Este GLB usa texturas KTX2, que este visualizador não abre. Exporte com PNG ou JPG.' : 'Não foi possível ler este GLB: ' + t.slice(0, 120)); }
  const root = gltf.scene, conv = new Map();
  const up = (mt) => { if (!mt || mt.isMeshPhysicalMaterial || !mt.isMeshStandardMaterial) return mt; if (!conv.has(mt)) { const p = new THREE.MeshPhysicalMaterial(); THREE.MeshStandardMaterial.prototype.copy.call(p, mt); p.defines = { STANDARD: '', PHYSICAL: '' }; p.name = mt.name; conv.set(mt, p); } return conv.get(mt); };
  root.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(up) : up(o.material); });
  // alguns arquivos trazem o mesmo carro em vários níveis de detalhe, lado a lado: fica só o mais detalhado
  { const lods = []; root.traverse((o) => { const k = /(?:^|[^a-z])lod[_ ]?(\d)(?!\d)/i.exec(o.name || ''); if (k && !lods.some((x) => x.o === o.parent || isUnder(o, x.o))) lods.push({ o, n: +k[1] }); }); const best = Math.min(...lods.map((x) => x.n)); if (lods.length > 1 && lods.some((x) => x.n > best)) for (const x of lods) if (x.n > best) x.o.removeFromParent(); }
  tagPaths(root);
  let pruned = null; try { pruned = pruneExtras(root); } catch (e) { /* fica como veio */ } // capa, chão de vitrine e sombra pintada não entram na medida do carro
  // o giro de "frente para o lado certo" fica num nó de dentro: o grupo do carro continua com a frente em +X, e as peças móveis são montadas nele
  const { fit } = normalizeModel(root), group = new THREE.Group(), yawG = new THREE.Group(); yawG.add(fit); yawG.rotation.y = (m.yaw || 0) * Math.PI / 2; group.add(yawG);
  const info = analyzeModel(root), roles = info.roles;
  for (const mt of info.materials) {
    if (m.roles && m.roles[mt.name]) roles[mt.uuid] = m.roles[mt.name];
    mt.userData.o = { color: mt.color ? mt.color.getHex() : 0xffffff, metalness: mt.metalness, roughness: mt.roughness, clearcoat: mt.clearcoat || 0, clearcoatRoughness: mt.clearcoatRoughness || 0, iridescence: mt.iridescence || 0, opacity: mt.opacity, transparent: mt.transparent };
  }
  // modelo que veio de ré: na primeira vez, vira sozinho pela posição de capô, faróis, lanternas e porta-malas. Depois vale o que o usuário escolher em Ajustar modelo
  if (m.yawAuto == null) { m.yawAuto = 1; if (!m.yaw) { let g = null; try { g = guessFront(group, roles); } catch (e) { /* fica como veio */ } if (g === 2) { m.yaw = 2; m.thumb = null; yawG.rotation.y = Math.PI; } } }
  group.updateWorldMatrix(true, true);
  const sz = new THREE.Box3().setFromObject(group, true).getSize(new THREE.Vector3());
  m.stats = { tris: info.tris, mats: info.materials.length, tex: info.textures };
  const rig = autoRig(group, { L: sz.x, W: sz.z, H: sz.y }, m.rig && m.rig.manual);
  if (pruned && (pruned.extra || pruned.floor || pruned.scene)) rig.report.removed = pruned;
  let lamps = null; try { lamps = buildLamps(group, { L: sz.x, W: sz.z, H: sz.y }, roles, { roles: m.roles, lights: m.lights }); rig.report.lamps = { head: lamps.head, tail: lamps.tail, cabin: lamps.cabin }; } catch (e) { rig.report.lampsError = String(e.message || e); }
  return { id: m.id, group, dims: { L: sz.x, W: sz.z, H: sz.y }, wheels: rig.wheels.length ? rig.wheels : null, parts: rig.parts, lamps, rigReport: rig.report, materials: info.materials, roles, roleOf: (o, mt) => roles[mt.uuid] || 'other', byRole: (r) => info.materials.filter((mt) => roles[mt.uuid] === r) };
}
/* luzes: acende ou apaga os materiais de farol, lanterna e interior do carro e põe os feixes no lugar */
function applyLights(c = car) { if (!c) return; setLamps(c.lamps, S.lights); if (c === car) engine.setCarLights(c.lamps ? c.lamps.pos : null, { ...S.lights, beam: S.lights.beam && !lite(), warm: !!(c.lamps && c.lamps.warm) }); }
function applySetup(m = meta(), c = car, over = null) {
  if (!m || !c) return; const s = over ? { ...m.setup, ...over } : m.setup, fin = FINISHES[s.finish] || FINISHES.metalica;
  const restore = (mt) => { const o = mt.userData.o; if (!o) return; mt.color && mt.color.setHex(o.color); Object.assign(mt, { metalness: o.metalness, roughness: o.roughness, clearcoat: o.clearcoat, clearcoatRoughness: o.clearcoatRoughness, iridescence: o.iridescence }); };
  for (const mt of c.byRole('paint')) {
    const F = { metalness: fin.metalness, roughness: fin.roughness, clearcoat: fin.clearcoat, clearcoatRoughness: fin.clearcoatRoughness, iridescence: fin.iridescence };
    if (s.paint) { mt.color.set(s.paint); Object.assign(mt, F); }
    else { restore(mt); const o = mt.userData.o;
      if (s.finishSet) Object.assign(mt, F);                                                              // acabamento escolhido, cor do modelo
      else if (o && (o.clearcoat || 0) < 0.2 && o.roughness > 0.28) Object.assign(mt, { clearcoat: 1, clearcoatRoughness: 0.05, roughness: Math.min(o.roughness, 0.36) }); } // pintura que veio fosca, sem verniz: ganha verniz de carro
    mt.needsUpdate = true; }
  for (const mt of c.byRole('rim')) { if (s.rim) mt.color.set(s.rim); else restore(mt); }
  for (const mt of c.byRole('caliper')) { if (s.caliper) mt.color.set(s.caliper); else restore(mt); }
  for (const mt of c.byRole('glass')) { if (s.tint != null) { mt.opacity = s.tint; mt.transparent = s.tint < 0.995; } else if (mt.userData.o) { mt.opacity = mt.userData.o.opacity; mt.transparent = mt.userData.o.transparent; } mt.needsUpdate = true; }
  if (c === carNow()) applyPlate();
}
function disposeCar(c) {
  if (!c) return;
  c.group.traverse((o) => { if (!o.isMesh) return; o.geometry.dispose(); for (const mt of [].concat(o.userData.orig || o.material)) { if (!mt) continue; for (const k in mt) if (mt[k] && mt[k].isTexture) mt[k].dispose(); mt.dispose(); } });
}
async function selectCar(id, quiet) {
  const m = S.cars.find((c) => c.id === id); if (!m || busy) return; busy = true;
  if (m.kind === 'glb' && !quiet) toast('Carregando ' + m.name + '…', 60000);
  try {
    const next = await buildRuntime(m), old = car, leave = !quiet && old && old !== next && canSwapAnim() ? csGrab(old) : (csEnd(), null);
    car = next; S.sel = id; engine.setCarPose(null); engine.setHighlight(null); pickSel = null; if (S.inside) leaveCabin(true); engine.setCar(car); applyParts(true); applySetup(); applyLights(); engine.figure.visible = S.figure; engine.refreshMaterials();
    { const pc = SW.rt.get(id); if (pc && pc !== next) { SW.rt.set(id, next); clipOf(next); if (pc !== old) disposeCar(pc); } } SW.cur = -1; FG.car = null;
    if (!leave && ![...SW.rt.values()].includes(old)) disposeCar(old);
    if (!quiet) { if (leave) goPose(); else goPose(true); rebuildTake(); renderAll(); toast(''); persist(); emit('select', pub(m)); if (!m.thumb) makeThumb(m); }
  } catch (e) { toast(e.message || 'Não foi possível abrir este modelo.', 6000); }
  busy = false;
}
function makeThumb(m) {
  const d = engine.dims, wasFig = engine.figure.visible, gh = CS.ghost && CS.ghost.visible; engine.figure.visible = false; if (gh) CS.ghost.visible = false;
  const c = engine.snapshot(360, 244, (cam) => frameBox(cam, d, [1, 0.28, 0.95], [0, d.H * 0.45, 0], 360 / 244, 60, 1.08), { clean: true, bg: '#0a0c0e' });
  engine.figure.visible = wasFig; if (gh) CS.ghost.visible = true; m.thumb = c.toDataURL('image/jpeg', 0.82);
  const img = $(`.tile[data-car="${m.id}"] img`); if (img) img.src = m.thumb; persist();
}
async function thumbsForAll() {
  const cur = S.sel;
  for (const m of S.cars) { if (m.thumb || m.kind !== 'concept' || m.id === cur) continue; await selectCar(m.id, true); makeThumb(m); await new Promise((r) => setTimeout(r, 30)); }
  if (S.sel !== cur) { await selectCar(cur, true); goPose(true); rebuildTake(); }
  renderPan(); window.__thumbs = true;
}
async function importGLB(file, extra = {}) {
  const name = (extra.name || file.name || 'Modelo').replace(/\.(glb|gltf)$/i, '').replace(/[_-]+/g, ' ').trim();
  const id = 'glb-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const m = { id, kind: 'glb', name: name.toUpperCase().slice(0, 40), brand: extra.brand || '', cls: 'Modelo importado', file: file.name || id + '.glb', size: file.size, credit: { author: extra.author || '', license: extra.license || '', source: extra.source || '' }, yaw: 0, roles: {}, stats: {},
    setup: { paint: null, finish: 'metalica', rim: null, caliper: null, tint: null, plate: '' } };
  memBlobs.set(id, file); S.cars.push(m);
  const ok = await idb.set('glb:' + id, file);
  await selectCar(id);
  if (S.sel !== id) { S.cars = S.cars.filter((c) => c.id !== id); memBlobs.delete(id); idb.del('glb:' + id); renderAll(); return null; }
  if (dropConcepts()) { renderAll(); persist(); }
  if (ok === undefined) toast('Modelo aberto. Este navegador não guardou o arquivo: ele some ao recarregar.', 6000);
  return id;
}

/* ---------- troca de carro fora dos takes: o carro atual sai andando e o próximo chega por trás e para na marca ----------
   Na pista em anel os dois seguem a curva; nos outros cenários saem e chegam em linha reta. O carro que sai fica num
   grupo à parte (com cópia das placas) até sumir. */
const CS = { on: false, t: 0, ghost: null, old: null, keep: false, D: 20 }, CS_OUT = 1.35, CS_WAIT = 0.2, CS_IN = 2.0;
const ringAt = (a, ring) => { const Rr = ring.r, sd = ring.side || -1, dg = THREE.MathUtils.radToDeg(a); return { x: Rr * Math.sin(a), z: sd * Rr * (1 - Math.cos(a)), yaw: -sd * dg, head: -sd * dg }; };
const canSwapAnim = () => S.tab !== 'takes' && !S.inside && !reduced() && swapOk() && (!window.__fast || window.__swapAnim) && !!(engine.ringInfo || !engine.studio.loja);
function csEnd() {
  if (!CS.on) return; CS.on = false; const g = CS.ghost, old = CS.old; CS.ghost = CS.old = null;
  if (g) { if (old) old.group.removeFromParent(); engine.scene.remove(g); }
  if (old && !CS.keep && old !== car && ![...SW.rt.values()].includes(old)) disposeCar(old);
}
function csGrab(old) { // antes de o motor trocar de carro: tira o carro atual da vaga, com as placas como estão
  csEnd(); const g = new THREE.Group(); g.add(old.group); for (const pl of engine.plates) if (pl.visible) g.add(pl.clone()); engine.scene.add(g);
  Object.assign(CS, { on: true, t: 0, ghost: g, old, keep: false, D: Math.max(16, engine.dims.L * 4.2) }); return g;
}
/* avança a troca e devolve a pose do carro que chega; slot é a vaga em movimento (carro andando no anel) ou null */
function csStep(dt, slot, base) {
  CS.t += dt; const t = CS.t, ring = engine.ringInfo, a0 = slot ? base / ring.r : 0, D = CS.D;
  const uo = Math.min(1, t / CS_OUT), so = D * 1.25 * uo * uo, ui = Math.min(1, Math.max(0, (t - CS_WAIT) / CS_IN)), si = -D * Math.pow(1 - ui, 3);
  const at = (d) => (ring ? { ...ringAt(a0 + d / ring.r, ring), steer: -(ring.side || -1) * 9 } : { x: d });
  if (CS.ghost) { const p = at(so); p.pitch = 1.3 * Math.sin(Math.min(1, t / 0.45) * Math.PI); engine.poseObj(CS.ghost, p); CS.ghost.visible = uo < 1;
    for (const w of CS.old.wheels || []) w.userData.spin.rotation.z = -((base + so) / (w.userData.r || 0.35)) * (w.userData.spinSign || 1); }
  const q = at(si); q.dist = base + D + si; q.pitch = ui > 0.5 && ui < 0.95 ? -1.3 * Math.sin(((ui - 0.5) / 0.45) * Math.PI) : 0;
  if (t >= CS_WAIT + CS_IN) { csEnd(); return null; }
  return q;
}
/* o carro pode andar neste cenário? anel: dá a volta de verdade · esteira: o cenário corre · parado: não há para onde ir */
const cruiseKind = () => { const st = engine.studio; return engine.ringInfo ? 'anel' : st.loja || st.helipad || st.drift ? null : 'esteira'; };

/* ---------- placa: arte (imagem ou texto) vira textura de uma peça 3D presa ao carro ---------- */
const plate = { url: '', res: null };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const rrect = (x, w, h, r, inset = 0) => { x.beginPath(); if (x.roundRect) x.roundRect(inset, inset, w - inset * 2, h - inset * 2, Math.max(1, r - inset)); else x.rect(inset, inset, w - inset * 2, h - inset * 2); };
function dataBlob(uri) { const m = /^data:([^;,]*);base64,(.*)$/s.exec(uri || ''); if (!m) return null; const bin = atob(m[2]), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new Blob([u8], { type: m[1] || 'image/png' }); }
/* placa escrita: fundo escuro, claro ou metalizado, com moldura e letras em relevo */
async function textPlate(text, style) {
  const W = 1024, H = 318, st = PLATE_STYLES[style] || PLATE_STYLES.escuro, metal = st === PLATE_STYLES.metal, face = cv(W, H), x = face.getContext('2d'), bump = cv(W, H), b = bump.getContext('2d');
  const t = (String(text || '').trim() || 'GO-X').toUpperCase().slice(0, 12), fam = '"Oxanium", "Barlow Semi Condensed", Arial, sans-serif';
  try { await Promise.race([document.fonts.load('800 120px Oxanium', t), new Promise((r) => setTimeout(r, 1500))]); } catch (e) { /* segue com a fonte que houver */ }
  if (metal) {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e6e8ec'); g.addColorStop(0.45, '#b2b6bd'); g.addColorStop(0.56, '#c8cbd1'); g.addColorStop(1, '#92969e'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    let sd = 5; for (let i = 0; i < 1100; i++) { sd = (sd * 16807) % 2147483647; x.fillStyle = sd & 1 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.07)'; x.fillRect((sd >> 9) % W, sd % H, 40 + ((sd >> 4) % 260), 1); } // escovado
  } else { x.fillStyle = st[1]; x.fillRect(0, 0, W, H); }
  let size = 196; const font = () => `800 ${size}px ${fam}`; x.font = font();
  while (x.measureText(t).width > W * 0.84 && size > 44) { size -= 6; x.font = font(); }
  const art = (c, frame, ink) => { c.lineWidth = 12; c.strokeStyle = frame; rrect(c, W, H, 18, 11); c.stroke(); c.font = font(); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, W / 2, H / 2 + size * 0.05); };
  art(x, st[3], st[2]);
  b.fillStyle = '#000'; b.fillRect(0, 0, W, H); try { b.filter = 'blur(1.5px)'; } catch (e) { /* sem filtro */ } art(b, '#fff', '#fff');
  let orm = null; if (metal) { orm = cv(W, H); const o = orm.getContext('2d'); o.fillStyle = 'rgb(0,92,150)'; o.fillRect(0, 0, W, H); art(o, 'rgb(0,130,0)', 'rgb(0,130,0)'); } // verde = rugosidade, azul = metal
  return { face, bump, orm };
}
/* placa por imagem: a arte vai na face; o relevo sai do contraste com a cor de fundo da própria placa */
function imagePlate(src) {
  const W = Math.min(1024, src.width), H = Math.max(8, Math.round((W * src.height) / src.width)), face = cv(W, H), x = face.getContext('2d', { willReadFrequently: true });
  x.drawImage(src, 0, 0, W, H);
  const id = x.getImageData(0, 0, W, H), d = id.data, lum = (i) => d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, smp = [];
  for (let i = 0; i < d.length; i += 4 * 97) smp.push(lum(i)); smp.sort((a, b) => a - b); const med = smp[smp.length >> 1] || 0;
  const e = (Math.round(H * 0.012) * W + (W >> 1)) * 4, edge = `rgb(${d[e]},${d[e + 1]},${d[e + 2]})`;
  const raw = cv(W, H), rx = raw.getContext('2d'), bd = rx.createImageData(W, H);
  for (let i = 0; i < d.length; i += 4) { const v = Math.min(255, Math.max(0, Math.abs(lum(i) - med) - 26) * 1.5); bd.data[i] = bd.data[i + 1] = bd.data[i + 2] = v; bd.data[i + 3] = 255; }
  rx.putImageData(bd, 0, 0);
  const bump = cv(W, H), b = bump.getContext('2d'); try { b.filter = 'blur(1.4px)'; } catch (err) { /* sem filtro */ } b.drawImage(raw, 0, 0);
  // cantos arredondados: o que sobra fora do raio recebe a cor da moldura
  x.globalCompositeOperation = 'destination-in'; rrect(x, W, H, H * 0.045); x.fill(); x.globalCompositeOperation = 'destination-over'; x.fillStyle = edge; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
  return { face, bump, orm: null };
}
/* recorta a placa de dentro da imagem enviada (fundo liso ou transparente em volta) */
function cropPlate(bmp) {
  const sc = Math.min(1, 1400 / bmp.width), w = Math.max(1, Math.round(bmp.width * sc)), h = Math.max(1, Math.round(bmp.height * sc)), c = cv(w, h), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(bmp, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data, at = (a, b) => (b * w + a) * 4, cs = [at(1, 1), at(w - 2, 1), at(1, h - 2), at(w - 2, h - 2)], bg = [0, 1, 2, 3].map((k) => cs.reduce((s, i) => s + d[i + k], 0) / 4), clear = bg[3] < 40;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const i = at(xx, yy); if (d[i + 3] > 60 && (clear || Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 60)) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; } }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1; if (bw < w * 0.2 || bh < h * 0.06 || (bw > w * 0.985 && bh > h * 0.985)) return c; // nada a recortar
  const ow = Math.min(1024, bw), o = cv(ow, Math.max(4, Math.round((ow * bh) / bw))); o.getContext('2d').drawImage(c, x0, y0, bw, bh, 0, 0, o.width, o.height); return o;
}
async function refreshPlate() {
  const p = S.plate; let out = null;
  if (p.src === 'text') out = await textPlate(p.text, p.style);
  else { try { const bmp = await createImageBitmap(dataBlob(p.src === 'custom' && p.img ? p.img : PLATE_GOX)); out = imagePlate(bmp); if (bmp.close) bmp.close(); } catch (e) { out = await textPlate('GO-X', 'escuro'); } }
  engine.setPlateImage(out.face, out.bump, out.orm); plate.url = out.face.toDataURL('image/jpeg', 0.86); applyPlate();
  const im = $('.plprev'); if (im) im.src = plate.url;
}
const plCfg = (m) => ({ front: true, rear: true, fy: null, ry: null, size: 1, out: 0, ...((m && m.setup.pl) || {}) });
function applyPlate() { const m = meta(); if (m && car) plate.res = engine.placePlates(plCfg(m)); }
const setPl = (k, v) => { const m = meta(); m.setup.pl = { ...(m.setup.pl || {}), [k]: v }; applyPlate(); persist(); };
async function loadPlateImage(src) { const bmp = await createImageBitmap(typeof src === 'string' ? dataBlob(src) : src); S.plate.img = cropPlate(bmp).toDataURL('image/jpeg', 0.9); S.plate.src = 'custom'; if (bmp.close) bmp.close(); await refreshPlate(); persist(); }

/* ---------- peças móveis e cabine ---------- */
let pickOn = false, pickSel = null;
const pickCount = (n) => { let c = 0; n.traverse((o) => { if (o.isMesh) c++; }); return c; };
function applyParts(snap) { const m = meta(); if (!car || !car.parts || !m) return; const op = m.setup.open || {}; for (const p of car.parts) { p.target = op[p.id] ? 1 : 0; if (snap) { p.v = p.target; p._amt = null; setPart(p, p.v); p.pivot.rotation[p.axis] = p.sign * p.max * (m.setup.openAmt ?? 1) * p.v; } } }
function saveOpen() { const m = meta(), o = {}; for (const p of car.parts || []) if (p.target > 0.5) o[p.id] = 1; m.setup.open = o; persist(); }
function pickAt(x, y) {
  let o = engine.pickCar(x, y); if (!o) return toast('Não achei peça nesse ponto.');
  while (o && !o.userData.p) o = o.parent; // malhas criadas ao repartir as rodas não têm caminho
  if (!o || o.userData.p === 'r') return toast('Essa parte já foi separada como roda.');
  if (o.isMesh && o.parent && o.parent.userData.p && o.parent.userData.p !== 'r' && o.parent.children.length <= 6) o = o.parent; // o Sketchfab embrulha cada peça num grupo com o nome dela
  pickSel = o; engine.setHighlight(o); renderPan();
}
const seatOf = (m) => ({ x: 0, y: 0, z: 0, mm: 16, ...((m && m.setup.seat) || {}) });
function cabinEye(seat) {
  const { L, W, H } = engine.dims, st = seatOf(meta()), rear = seat === 'rear', side = seat === 'pass' ? 1 : seat === 'driver' ? -1 : 0;
  return new THREE.Vector3((rear ? -L * 0.2 : -L * 0.03) + st.x / 100, Math.min(H * 0.76, H - 0.2) + st.y / 100, side * W * 0.2 + (side || 1) * (st.z / 100));
}
function enterCabin(seat) {
  camRaw.ok = false;
  S.inside = seat; anim.on = false; const eye = cabinEye(seat), cam = engine.camera;
  controls.target.copy(eye); cam.position.set(eye.x - 0.02, eye.y + 0.002, eye.z); cam.up.set(0, 1, 0); cam.near = 0.02; cam.fov = fovFor(seatOf(meta()).mm, Math.max(1, cam.aspect)); cam.updateProjectionMatrix();
  Object.assign(controls, { minDistance: 0.015, maxDistance: 0.03, enableZoom: false, enablePan: false, rotateSpeed: -0.45, minPolarAngle: Math.PI * 0.12, maxPolarAngle: Math.PI * 0.88 }); controls.update(); renderPan();
}
function leaveCabin(quiet) {
  camRaw.ok = false;
  if (!S.inside) return; S.inside = null; engine.camera.near = 0.03;
  Object.assign(controls, { minDistance: 0.4, maxDistance: 40, enableZoom: true, enablePan: true, rotateSpeed: 1, minPolarAngle: 0, maxPolarAngle: Math.PI * 0.6 }); if (!quiet) goPose(true);
}
function seatSet(k, v) { const m = meta(); m.setup.seat = { ...seatOf(m), [k]: v }; if (S.inside) enterCabin(S.inside); persist(); }

/* ---------- personagem ---------- */
function setFig(st) {
  const po = engine.placeFigure(st); engine.fig.setUniform(S.uniform); engine.figure.visible = S.figure;
  if (po && po.en) S.prompt.subjectAction = po.en;
  if (take && S.tab === 'takes') rebuildTake();
  return po;
}

/* biblioteca fixa: modelos publicados ao lado do HTML e listados em models/index.json entram sozinhos na garagem,
   sem depender de o navegador guardar o arquivo. Formato: ["carro.glb", { "file": "outro.glb", "name": "...", "author": "...", "license": "..." }] */
/* mapa completo da loja GO-X: models/cenario.json diz onde está o arquivo (no servidor, um .glb; na página do Claude, partes de texto base64).
   Chega depois do primeiro carro, sem travar a abertura. Sem ele (HTML aberto direto do disco) fica a loja simplificada */
let mapTry = null;
function loadLojaMap() {
  if (mapTry) return mapTry; if (!/^https?:$/.test(location.protocol) || window.__noMap) return (mapTry = Promise.resolve(false));
  return (mapTry = (async () => {
    try {
      const r = await fetch('models/cenario.json', { cache: 'no-cache' }); if (!r.ok) return false; const info = (await r.json()).loja; if (!info || !info.file) return false; let buf;
      if (Array.isArray(info.parts) && info.parts.length) { const bufs = []; for (const u of info.parts) { const q = await fetch('models/' + String(u).replace(/^models\//, '')); if (!q.ok) throw new Error(u); const bin = atob((await q.text()).trim()), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); bufs.push(u8); } buf = await new Blob(bufs).arrayBuffer(); }
      else { const q = await fetch('models/' + String(info.file).replace(/^models\//, '')); if (!q.ok) return false; buf = await q.arrayBuffer(); }
      const gltf = await loader.parseAsync(buf, ''); engine.useLojaMap(gltf.scene); S.lojaMap = { name: info.name || 'Loja GO-X', size: info.size || buf.byteLength };
      if (engine.studio.loja) { if (S.tab === 'estudio' && curItem() === 'fotos') { fotoApply(); goPose(true); } if (S.tab === 'takes' && !S.recording) rebuildTake(); floorMark(); renderPan(); renderDock(); }
      emit('map', S.lojaMap); return true;
    } catch (e) { console.warn('mapa da loja não carregou', e); return false; }
  })());
}
async function loadShelf(quiet) {
  if (!/^https?:$/.test(location.protocol) || window.__noShelf) return 0;
  let list; try { const r = await fetch('models/index.json', { cache: 'no-cache' }); if (!r.ok) return 0; list = await r.json(); } catch (e) { return 0; }
  let n = 0;
  for (const it of Array.isArray(list) ? list : (list && list.models) || []) {
    const info = typeof it === 'string' ? { file: it } : it || {}, file = String(info.file || '').replace(/^models\//, ''); if (!/\.glb$/i.test(file)) continue;
    const id = 'shelf-' + slug(file.replace(/\.glb$/i, '')); let m = S.cars.find((c) => c.id === id);
    const parts = Array.isArray(info.parts) && info.parts.length ? info.parts.map((q) => 'models/' + String(q).replace(/^models\//, '')) : null;
    if (!m) { if (!parts) { try { const h = await fetch('models/' + file, { method: 'HEAD' }); if (h.status === 404) continue; } catch (e) { /* servidor sem HEAD: o erro aparece ao abrir o carro */ } }
      m = { id, kind: 'glb', name: String(info.name || file.replace(/\.glb$/i, '').split('/').pop().replace(/[_-]+/g, ' ')).toUpperCase().slice(0, 40), brand: info.brand || '', cls: info.cls || 'Modelo da biblioteca', file, size: info.size || 0, credit: { author: info.author || '', license: info.license || '', source: info.source || '' }, yaw: info.yaw || 0, roles: {}, stats: {}, setup: { paint: null, finish: 'metalica', rim: null, caliper: null, tint: null, plate: '' } };
      if (info.yaw != null) m.yawAuto = 1; if (info.default) m.def = 1; if (info.lights) m.lights = info.lights; if (info.thumb) m.thumb = info.thumb; if (info.rig) m.rig = info.rig; S.cars.push(m); n++; }
    else { if (info.thumb && !m.thumb) m.thumb = info.thumb; if (info.default) m.def = 1; else delete m.def; if (info.lights) m.lights = info.lights; else delete m.lights; }
    if (parts) { m.parts = parts; delete m.url; } else { m.url = 'models/' + file; delete m.parts; }
  }
  if (quiet) return n;
  const gone = dropConcepts();
  if (n || gone) { renderAll(); persist(); if (n) toast(`${n} carro(s) da biblioteca entraram na garagem`, 4500); }
  if (gone && !S.cars.some((c) => c.id === S.sel)) selectCar(firstCar());
  return n;
}

/* ---------- fotos na loja: pontos do terreno onde o carro para e os ângulos de cada ponto ----------
   Coordenadas da loja (centro do prédio na origem, +x para o eletroposto, +z para o pátio e a rua). cb = de que lado fica o fotógrafo
   (graus, 0 = +x, 90 = +z): o carro gira no ponto e o fundo continua sendo o que está do outro lado dele. in = ponto coberto (cenário de dentro) */
const FOTO_SPOTS = [
  { id: 'fachada', n: 'Fachada, na pista', x: -2.5, z: 11.9, cb: 90, note: 'Diante do letreiro, com os brises amarelos e a torre preta atrás.', en: 'on the red-and-white kerbed ring track right in front of the GO-X store facade, white GOX sign and yellow vertical fins behind it, black tower with the X on the left' },
  { id: 'torre', n: 'Ao pé da torre', x: -9.96, z: 6.97, cb: 145, note: 'Na curva da pista, com a torre do X subindo atrás do carro.', en: 'on the curve of the ring track at the foot of the tall black GO-X tower with the white and yellow X' },
  { id: 'entrega', n: 'Entrega, sob o contêiner amarelo', x: -12.16, z: 0, cb: 180, note: 'O ponto onde o assinante recebe o carro, embaixo do contêiner em balanço.', en: 'under the cantilevered yellow shipping container at the end of the GO-X store, the hand-over spot, slim black pillars beside it' },
  { id: 'fundo_torre', n: 'Atrás, com o contêiner amarelo', x: -10.5, z: -6.1, cb: -150, note: 'Curva de trás da pista: contêiner amarelo da cobertura e a torre ao fundo.', en: 'on the back curve of the ring track, the black container store with the yellow rooftop container and the tower behind' },
  { id: 'fundos', n: 'Fachada de trás', x: -2.5, z: -11.9, cb: -90, note: 'O outro letreiro, visto do corredor entre a loja e o showroom.', en: 'on the ring track behind the GO-X store, rear facade with the white GOX sign and yellow fins' },
  { id: 'preto', n: 'Sob o contêiner preto', x: 12.16, z: 0.8, cb: 0, note: 'A ponta do lado do eletroposto, com o contêiner preto em balanço.', en: 'under the cantilevered black shipping container at the east end of the GO-X store, ring track kerbs in front' },
  { id: 'curva', n: 'Curva da pista, lado do posto', x: 9.96, z: 6.97, cb: 35, note: 'A loja em diagonal: fachada, janelas acesas e o contêiner preto.', en: 'on the curve of the ring track with the GO-X store seen diagonally behind, warm lit window band and black cantilevered container' },
  { id: 'vitrine', n: 'Vitrine do showroom', x: 1, z: -15.4, cb: 90, note: 'Rente ao vidro do showroom, com os pilares em corten e o nível de eventos em cima.', en: 'parked along the glass front of the showroom, corten steel columns and the black events level above' },
  { id: 'showroom', n: 'Dentro do showroom', x: -4.2, z: -22.3, cb: 90, in: 'loja_showroom', note: 'Na vaga de exposição, com o painel de madeira e o bar de granito ao fundo.', en: 'inside the showroom on polished concrete, wood panel wall and granite bar behind, warm spot lights from the wood ceiling' },
  { id: 'salao', n: 'Salão da loja', x: -1.4, z: 0.4, cb: 90, in: 'loja_salao', note: 'No térreo, entre o lounge e a recepção, sob o forro de tela amarela.', en: 'inside the store ground floor on wood plank flooring, yellow mesh ceiling with arrow lights, leather lounge chairs and reception desk around' },
  { id: 'posto', n: 'Eletroposto, na baia', x: 30.8, z: 3.7, cb: 90, note: 'Na baia de recarga, com os carregadores e a cobertura em V amarela e laranja.', en: 'in the charging bay of the GO-X EV station, white chargers with blue screens behind, yellow and orange V-shaped canopy above' },
  { id: 'posto_loja', n: 'Eletroposto, loja ao fundo', x: 30.8, z: 3.7, cb: 20, note: 'A mesma baia vista do outro lado: pilar em V, palmeiras e a loja atrás.', en: 'in the charging bay of the GO-X EV station seen from the far side, yellow V-shaped pillar, palm trees and the store in the background' },
  { id: 'palmeiras', n: 'Pátio, palmeiras', x: 20, z: 9, cb: 70, note: 'No pátio, com o canteiro das palmeiras e a loja ao fundo.', en: 'on the forecourt with the planted island of palm trees and the GO-X store behind' },
  { id: 'chegada', n: 'Chegada, de frente para a loja', x: 3, z: 21, cb: 90, best: 'ampla', note: 'A vista de quem chega: a loja inteira atrás do carro.', en: 'on the forecourt facing the whole GO-X store, the complete facade, tower and ring track behind the car' },
  { id: 'vaga', n: 'Na vaga do pátio', x: 9.5, z: 25, cb: 115, note: 'Estacionado na vaga, com a loja e as palmeiras ao fundo.', en: 'parked in a marked bay of the forecourt, GO-X store and palm trees in the background' },
  { id: 'entrada', n: 'Entrada do terreno', x: -13, z: 22, cb: 135, best: 'ampla', note: 'Vista geral em diagonal: torre na frente, loja e eletroposto ao fundo.', en: 'at the entrance of the lot with a diagonal overview of the GO-X site, black tower in front, store and EV station further back' },
];
/* Pontos do mapa completo (gox-mapa.glb), em metros, no sistema do terreno: +x avenida, -x R. Musas, -z fundo do lote, +z eletroposto.
   São os 17 pontos do modo Fotos do projeto GoX Loja Externa 3D. cb = de que lado fica a câmera (o fundo da foto é o lado oposto) ·
   as = rumos em que o carro cabe ali (faixa da pista, vaga, baia) · giro = quanto ele pode sair desse rumo · livre = pátio, gira à vontade ·
   y = altura do piso naquele ponto · in = cenário de luz para ponto dentro de prédio. Ângulos como no _placeLoja: rumo (cos a, sen a) em x, z */
const FOTO_SPOTS_MAP = [
  { id: 'fachada', n: 'Fachada principal', x: 14.24, z: -26.5, y: 0.025, cb: -20, as: [-90, 90], giro: 26, note: 'Na pista, do lado da avenida. Atrás ficam os brises, o letreiro e a torre.', en: 'on the circular track that rings the showroom, in front of its main façade: yellow sun louvres, the white GOX sign and the black tower with the X' },
  { id: 'musas', n: 'Fachada da R. Musas', x: -9.51, z: -23.7, y: 0.025, cb: 140, as: [76.5, -103.5], giro: 26, note: 'Na pista, do lado da R. Musas, com a fachada dos fundos e o letreiro atrás.', en: 'on the circular track that rings the showroom, in front of its rear façade with the white GOX sign and yellow louvres' },
  { id: 'conteiner', n: 'Sob o contêiner da frente', x: 2.2, z: -14.46, y: 0.025, cb: 20, as: [0, 180], giro: 12, best: 'contra', note: 'Na pista, embaixo do contêiner amarelo que sai da torre.', en: 'on the track under a yellow shipping container that bridges over it, right at the foot of the black tower' },
  { id: 'entrega', n: 'Entrega ao assinante', x: 2.75, z: -38.53, y: 0.025, cb: -163, as: [-177.4, 2.6], giro: 12, note: 'Embaixo do contêiner amarelo dos fundos, onde o assinante recebe o carro.', en: 'stopped under a yellow shipping container that bridges over the track behind the showroom, at the hand-over point' },
  { id: 'chegando', n: 'Chegando à loja', x: 12.3, z: -17.2, y: 0, cb: 33, as: [-135, 45], giro: 25, best: 't34', note: 'Na entrada da rotatória, com a loja inteira na frente.', en: 'arriving at the roundabout in front of the container-built showroom' },
  { id: 'vitrine', n: 'Vitrine do showroom', x: 11.7, z: -2.4, y: 0, cb: -160, as: [-90, 90], giro: 12, best: 'perfil', note: 'De lado, rente ao vidro do showroom da avenida, com a galeria atrás.', en: 'alongside the glass front of a long car gallery with a pitched roof' },
  { id: 'portao', n: 'Portão do showroom', x: 17.3, z: 4.42, y: 0.12, cb: 160, as: [-178.55], giro: 4, in: 'loja_showroom', note: 'Dentro do showroom da avenida, na vaga do portão: o carro saindo.', en: 'inside a glass car gallery, nose at its open gate, about to drive out' },
  { id: 'torre', n: 'Em frente à torre', x: 6.4, z: 2.4, y: 0, cb: 79, as: [0, 180], giro: 20, best: 'longe', note: 'Na travessia entre o posto e a loja, com a torre e o X subindo atrás, entre as palmeiras.', en: 'on the forecourt in front of the showroom, the black tower rising straight behind it between palm trees' },
  { id: 'recarga', n: 'Recarga no eletroposto', x: 6.2, z: 14.05, y: 0, cb: -40, as: [0], giro: 4, note: 'Na terceira baia do eletroposto, embaixo da cobertura em V.', en: 'in an EV charging bay under a yellow and orange V-shaped canopy' },
  { id: 'posto', n: 'Frente do posto', x: 6.4, z: 23.4, y: 0, cb: 82, livre: true, note: 'No pátio da esquina, com as baias de recarga, a cobertura e o pilar em V atrás.', en: 'on the corner forecourt, in front of an EV charging station with a yellow and orange canopy on a V-shaped pillar' },
  { id: 'saida', n: 'Saída entre as palmeiras', x: -0.9, z: 17.0, y: 0, cb: 90, as: [90, -90], giro: 10, best: 'frente', note: 'Na faixa de saída, de frente, com a loja lá no fundo.', en: 'on an exit lane lined with palm trees, under the edge of a yellow canopy, the showroom far behind' },
  { id: 'alca', n: 'Entrada pela alça', x: 14.4, z: 12.3, y: 0, cb: 30, as: [-172, 8], giro: 25, best: 't34', note: 'No portão da alça da avenida, entrando, com o posto e a loja na frente.', en: 'driving in through the gate from the avenue ramp, the charging station and the showroom ahead' },
  { id: 'rmusas', n: 'Entrada pela R. Musas', x: -12.4, z: -20.6, y: 0, cb: 160, as: [0, 180], giro: 20, best: 't34', note: 'No portão da R. Musas, entrando, com a fachada dos fundos na frente.', en: 'driving in through the side-street gate, the rear façade of the showroom ahead' },
  { id: 'vaga', n: 'Estacionamento', x: -6.16, z: 1.75, y: 0, cb: 104, as: [0, 180], giro: 4, note: 'Na quinta vaga, com a loja e a torre atrás.', en: 'in a parking bay, the showroom and its black tower behind' },
  { id: 'fundo', n: 'Showroom do fundo', x: 12.4, z: -40.6, y: 0, cb: 98, livre: true, note: 'No pátio dos fundos, em frente à galeria de vidro.', en: 'on the back yard in front of a long glass car gallery with a pitched roof' },
  { id: 'fundo2', n: 'Pátio dos fundos', x: -11.5, z: -37.5, y: 0, cb: -158, livre: true, note: 'No canto dos fundos do lado da R. Musas, com a quina da loja e o contêiner amarelo atrás.', en: 'on the back yard, the rear corner of the container-built showroom and its yellow bridge container behind' },
  { id: 'loja', n: 'Dentro da loja', x: 2.2, z: -29.21, y: 0.07, cb: -133, livre: true, in: 'loja_salao', note: 'No tablado do showroom, embaixo do vazio, com o lounge e a recepção em volta.', en: 'on the display platform inside the showroom, timber floor, yellow mesh ceiling and a leather lounge around it' },
];
const fotoSpots = () => (engine.lojaMapOn ? FOTO_SPOTS_MAP : FOTO_SPOTS);
/* car = quantos graus o carro fica girado em relação à câmera (0 = de frente, 90 = perfil, 180 = de costas); h = altura da câmera (m); d = distância em comprimentos de carro
   ax = para onde a câmera mira ao longo do carro, em comprimentos (0 = meio, 0,4 = frente) · az = para o lado da câmera, em larguras · ay = altura da mira · in = cabe dentro de prédio */
const FOTO_ANGLES = [
  { id: 'f34', n: 'Frente 3/4', car: 36, h: 0.62, d: 1.55, mm: 35, in: 1, en: 'front three-quarter view from a low camera' },
  { id: 'perfil', n: 'Perfil', car: 90, h: 0.78, d: 1.75, mm: 50, in: 1, en: 'pure side profile at hip height' },
  { id: 't34', n: 'Traseira 3/4', car: 144, h: 0.7, d: 1.6, mm: 35, in: 1, en: 'rear three-quarter view from a low camera' },
  { id: 'frente', n: 'De frente, rasante', car: 4, h: 0.3, d: 1.45, mm: 50, in: 1, en: 'head-on view with the camera almost on the ground' },
  { id: 'traseira', n: 'De costas', car: 176, h: 0.55, d: 1.5, mm: 50, in: 1, en: 'straight rear view from a low camera' },
  { id: 'ampla', n: 'Aberta, com o lugar', car: 30, h: 1.5, d: 1.95, mm: 24, ay: 1.15, en: 'wide establishing shot at eye level, the car in the lower third and the architecture filling the frame' },
  { id: 'alta', n: 'Do alto', car: 40, h: 5.4, d: 2.2, mm: 28, ay: 0.4, en: 'high three-quarter view looking down, as from a low drone' },
  { id: 'zenital', n: 'De cima', car: 90, h: 11.5, d: 0.06, mm: 35, ay: 0, en: 'top-down drone view straight above the car' },
  // 0.9.3: mais ângulos, nenhum repetido (rasantes, do alto, tele e detalhes)
  { id: 'rasante', n: 'Frente 3/4 rasante', car: 28, h: 0.26, d: 1.3, mm: 24, in: 1, en: 'front three-quarter view with the camera almost on the ground, wide-angle lens, the car looming over it' },
  { id: 'contra', n: 'Contrapicada frontal', car: 12, h: 0.16, d: 1.05, mm: 20, ay: 0.75, in: 1, en: 'dramatic low-angle view from the ground right in front of the nose, looking up, ultra-wide lens' },
  { id: 'meio', n: 'Meio perfil', car: 62, h: 0.9, d: 1.65, mm: 40, in: 1, en: 'view from just ahead of the side profile at waist height' },
  { id: 'f34alto', n: 'Frente 3/4 do alto', car: 42, h: 2.5, d: 1.7, mm: 35, en: 'front three-quarter view from above head height, looking slightly down' },
  { id: 'perfilbaixo', n: 'Perfil rasante', car: 90, h: 0.24, d: 1.55, mm: 35, in: 1, en: 'side profile from ground level, the wheels and sills filling the lower frame' },
  { id: 't34baixo', n: 'Traseira 3/4 rasante', car: 152, h: 0.28, d: 1.35, mm: 24, in: 1, en: 'rear three-quarter view with the camera almost on the ground, wide-angle lens' },
  { id: 'trasalto', n: 'Traseira do alto', car: 156, h: 3.2, d: 1.9, mm: 35, en: 'rear three-quarter view from high above, looking down at the roof and rear deck' },
  { id: 'longe', n: 'De longe, tele', car: 52, h: 1.35, d: 4.0, mm: 85, en: 'long-lens view from far away, the background compressed large behind the car' },
  { id: 'roda', n: 'Detalhe: roda', car: 74, h: 0.42, d: 0.62, mm: 70, ax: 0.29, az: 0.46, ay: 0.36, in: 1, en: 'close detail of the front wheel and fender from a low camera' },
  { id: 'farol', n: 'Detalhe: farol', car: 34, h: 0.72, d: 0.7, mm: 85, ax: 0.4, az: 0.3, ay: 0.62, in: 1, en: 'close detail of the headlight and front corner' },
  { id: 'lanterna', n: 'Detalhe: lanterna', car: 148, h: 0.86, d: 0.72, mm: 85, ax: -0.42, az: 0.3, ay: 0.8, in: 1, en: 'close detail of the tail light and rear corner' },
];
const FOTO_FMT = { '4:5': [4, 5], '9:16': [9, 16], '1:1': [1, 1], '16:9': [16, 9] };
function fotoNow() {
  const f = S.foto, L = fotoSpots(), sp = (f.spot === 'livre' && f.free && !!f.free.map === !!engine.lojaMapOn && f.free) || L.find((x) => x.id === f.spot) || L[0], angs = sp.in ? FOTO_ANGLES.filter((a) => a.in) : FOTO_ANGLES;
  return { sp, angs, an: angs.find((a) => a.id === f.ang) || angs[0] };
}
const fotoTh = (an) => THREE.MathUtils.degToRad(an.car * (S.foto.flip ? -1 : 1));
const nrm180 = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
/* rumo do carro no ponto: o que o ângulo pede, preso aos rumos em que ele cabe ali (na pista ele não fica atravessado: quem dá a volta é a câmera) */
const fotoLoja = (sp, an) => { let a = sp.cb - an.car * (S.foto.flip ? -1 : 1);
  if (engine.lojaMapOn && sp.as && !sp.livre) { let h = sp.as[0], best = 1e9; for (const q of sp.as) { const d = Math.abs(nrm180(a - q)); if (d < best) { best = d; h = q; } } const g = sp.giro || 0; a = h + Math.max(-g, Math.min(g, nrm180(a - h))); }
  return { x: sp.x, z: sp.z, y: sp.y || 0, a, in: !!sp.in, night: !!S.foto.night && !sp.in }; };
/* leva a loja para o ponto e o ângulo pedidos (o carro fica na origem; quem anda é o terreno) */
function fotoPlace(sp, an) {
  const lj = fotoLoja(sp, an), baseId = sp.in || (S.foto.night ? 'loja_noite' : 'loja_chegada');
  if (engine.studio.id !== baseId || !engine.studio.loja) { const p = STUDIOS.find((x) => x.id === baseId); seqKeep = null; S.studioId = baseId; S.scene = null; S.prompt.studio = STUDIO_EN[baseId] || 'studio'; engine.applyStudio({ ...p, loja: lj, mapa: lj, ring: undefined }); floorMark(); }
  else { engine.studio.loja = lj; engine.studio.mapa = lj; delete engine.studio.ring; engine._placeLoja(lj); }
  engine.ringInfo = null;
}
function fotoApply() { const { sp, an } = fotoNow(); fotoPlace(sp, an); renderCarbar(); persist(); }
function fotoPose(sp, an) {
  if (!sp) ({ sp, an } = fotoNow()); const d = engine.dims, th = fotoTh(an); let D = Math.max(an.d * d.L, an.d > 1 ? 4.2 : 0); if (sp.in) D = Math.min(D, 4.4);
  const ax = (an.ax || 0) * d.L, az = (an.az || 0) * d.W * (Math.sin(th) < 0 ? -1 : 1), aim = [ax, an.ay != null ? an.ay : d.H * 0.45, az], v = new THREE.Vector3(ax + Math.cos(th) * D, sp.in ? Math.min(an.h, 1.9) : an.h, az + Math.sin(th) * D); let mm = sp.in ? Math.min(an.mm, an.ax ? 50 : 28) : an.mm;
  if (engine.lojaMapOn) { // mapa completo: se há parede, pilar ou vidro entre o carro e a câmera, ela vem para dentro e a lente abre para o carro continuar do mesmo tamanho
    const dist = Math.hypot(v.x - aim[0], v.y - aim[1], v.z - aim[2]), free = engine.clearDist(aim, v.toArray()) - 0.45;
    if (free < dist) { const k = Math.max(0.3, free / dist); v.set(aim[0] + (v.x - aim[0]) * k, Math.max(0.12, aim[1] + (v.y - aim[1]) * k), aim[2] + (v.z - aim[2]) * k); mm = Math.max(16, Math.round(mm * Math.max(k, 0.55))); } }
  else engine.lojaAvoid(v);
  return { pos: v.toArray(), aim, mm, roll: 0, at: [0.5, 0.54], fill: 0.5 };
}
/* vídeo a partir do ponto e do ângulo da foto: o mesmo enquadramento vira o quadro de chegada (ou o do meio) de um take curto */
const FOTO_MOVES = [['push', 'Avançar'], ['pull', 'Recuar'], ['arcR', 'Arco à direita'], ['arcL', 'Arco à esquerda'], ['rise', 'Subir'], ['lock', 'Travada']];
function fotoKeys(kind) {
  const p = fotoPose(), P = new THREE.Vector3(...p.pos), A0 = new THREE.Vector3(...p.aim), v = P.clone().sub(A0), up = new THREE.Vector3(0, 1, 0), r3 = (x) => +x.toFixed(3);
  const at = (k, rot = 0, dy = 0) => { const q = v.clone().multiplyScalar(k).applyAxisAngle(up, THREE.MathUtils.degToRad(rot)).add(A0); q.y = Math.max(0.1, q.y + dy); return q; }, K = (t, pos) => ({ t, p: pos.toArray().map(r3), a: A0.toArray().map(r3), f: p.mm, roll: 0 });
  const top = v.y > Math.hypot(v.x, v.z) * 2.5; // de cima: o arco vira giro em torno do carro
  switch (kind) {
    case 'pull': return [K(0, at(0.92)), K(1, at(1.2))];
    case 'arcR': return [K(0, at(1, top ? -30 : -16)), K(0.5, at(1)), K(1, at(1, top ? 30 : 16))];
    case 'arcL': return [K(0, at(1, top ? 30 : 16)), K(0.5, at(1)), K(1, at(1, top ? -30 : -16))];
    case 'rise': return [K(0, at(1.02, 0, -Math.min(0.8, Math.max(0, P.y - 0.2)))), K(1, at(1, 0, 1.3))];
    case 'lock': return [K(0, at(1.035)), K(1, at(1))];
    default: return [K(0, at(1.2)), K(1, at(0.92))];
  }
}
function fotoTake(kind, rec) {
  if (S.recording) return; const { sp, an } = fotoNow(), k = FOTO_MOVES.some((x) => x[0] === kind) ? kind : S.foto.mv || 'push'; S.foto.mv = k;
  Object.assign(S.take, { kind: 'move', move: 'foto', fotoKeys: fotoKeys(k), fotoName: `${sp.n} · ${an.n} · ${FOTO_MOVES.find((x) => x[0] === k)[1].toLowerCase()}`, dur: 5, lens: 0, variant: 0, driving: false, carAct: 'parado', grp: 'camera', aspect: S.foto.fmt in ASPECTS ? S.foto.fmt : S.take.aspect });
  S.sub.takes = 'movimento'; enter('takes'); if (rec) startRecording(); else startTake(); toast(rec ? 'Gravando o vídeo deste ângulo…' : 'Take montado a partir da foto. Para gravar, use Gravar.', 3200);
}
const fotoSize = () => { const [a, b] = FOTO_FMT[S.foto.fmt] || FOTO_FMT['4:5'], px = Math.max(240, Math.min(4096, S.foto.px || 2160)), k = px / Math.max(a, b); return [Math.round(a * k), Math.round(b * k)]; };
/* uma foto: cur = do jeito que está na tela (vale o giro feito à mão); senão monta o ponto e o ângulo pedidos */
function fotoCanvas(sp, an, cur, size) {
  const [w, h] = size || fotoSize(), asp = w / h;
  const lift = (a, top) => (top ? 0 : asp < 0.7 ? 1.25 : asp < 0.95 ? 0.8 : asp < 1.2 ? 0.4 : 0); // de cima não sobe a mira
  if (cur) { const p0 = fotoPose(), tg = controls.target, top = fotoNow().an.h > 4; return engine.snapshot(w, h, (cam) => { cam.up.set(0, 1, 0); cam.lookAt(tg.x, tg.y + lift(asp, top), tg.z); cam.fov = fovFor(p0.mm, asp); }, {}); }
  fotoPlace(sp, an); const p = fotoPose(sp, an), top = an.h > 4;
  return engine.snapshot(w, h, (cam) => { cam.position.set(...p.pos); cam.up.set(0, 1, 0); cam.lookAt(p.aim[0], p.aim[1] + lift(asp, top), p.aim[2]); cam.fov = fovFor(p.mm, asp); }, {});
}
function fotoPrompt() {
  const { sp, an } = fotoNow(), m = meta(), po = S.figure ? POSES.find((x) => x.id === engine.figState.pose) : null, col = colorName(m.setup.paint);
  return [
    'Use the attached render as the exact layout reference: same camera position and lens, same car placement and scale, same architecture and horizon.',
    `Photorealistic commercial car photograph of a ${col ? col + ' ' : ''}${[m.brand, m.name].filter(Boolean).join(' ')} ${sp.in ? 'displayed' : 'parked'} ${sp.en || 'on the forecourt of the GO-X store'}.`,
    `Camera: ${an.en}, ${fotoPose().mm} mm lens, ${S.foto.fmt} frame.`,
    sp.in ? 'Light: warm interior lighting, soft reflections on the bodywork.' : S.foto.night ? 'Light: night, the GOX sign and the window band glowing, wet asphalt with reflections, deep blue sky.' : 'Light: late afternoon, low warm sun from the left, long soft shadows, clear sky fading to peach at the horizon.',
    po ? `One person: ${po.en}. Navy knit short-sleeve top with a small XGOX chest embroidery, black tailored trousers, white sneakers.` : 'No people in the frame.',
    'Keep the GO-X store exactly as in the reference: two-storey black container building, yellow vertical fins, white GOX sign, black tower with the X, red-and-white kerbs of the ring track. Real materials and reflections, no extra cars, no added text or logos; the licence plate reads GO-X.',
  ].join('\n');
}
/* mapa do terreno visto de cima: prédio, pista, showroom, eletroposto, canteiro e os pontos numerados. A rua fica embaixo */
/* mapa das fotos sobre o mapa completo: a planta de verdade (o terreno visto de cima, feito uma vez) com os pinos por cima */
function fotoMapFull() {
  const f = S.foto, cur = fotoNow().sp, pl = engine.lojaPlan(520), [bx, bz, bw, bh] = pl.box;
  const pin = (sp, i) => { const on = sp === cur || sp.id === cur.id, a = THREE.MathUtils.degToRad(sp.cb), cx = sp.x + Math.cos(a) * 3.7, cz = sp.z + Math.sin(a) * 3.7; return `<g class="pin${on ? ' on' : ''}" data-act="fotospot" data-v="${sp.id}" role="button" aria-label="${esc(sp.n)}"><title>${esc(sp.n)}</title><path class="cone" d="M${sp.x} ${sp.z}L${(cx + Math.sin(a) * 1.8).toFixed(2)} ${(cz - Math.cos(a) * 1.8).toFixed(2)}L${(cx - Math.sin(a) * 1.8).toFixed(2)} ${(cz + Math.cos(a) * 1.8).toFixed(2)}Z"/><circle cx="${sp.x}" cy="${sp.z}" r="1.85"/><text x="${sp.x}" y="${sp.z + 0.8}">${i}</text></g>`; };
  return `<svg id="fotomap" class="fmap full" viewBox="${bx} ${bz} ${bw} ${bh}" role="img" aria-label="Planta do terreno da loja GO-X com os pontos de foto. Em cima, o fundo do lote; embaixo, a esquina do eletroposto">
    <image href="${pl.url}" x="${bx}" y="${bz}" width="${bw}" height="${bh}" preserveAspectRatio="none"/>
    <text x="${bx + bw - 1.2}" y="-24" class="lb v" transform="rotate(90 ${bx + bw - 1.2} -24)">AVENIDA</text><text x="${bx + 1.2}" y="-14" class="lb v" transform="rotate(-90 ${bx + 1.2} -14)">R. MUSAS</text>
    ${FOTO_SPOTS_MAP.map((sp, i) => pin(sp, i + 1)).join('')}${f.spot === 'livre' && f.free && f.free.map ? pin({ ...f.free, id: 'livre', n: 'Ponto livre' }, '+') : ''}</svg>`;
}
function fotoMap() {
  if (engine.lojaMapOn) return fotoMapFull();
  const f = S.foto, cur = fotoNow().sp, B = Engine.LOJA_BOXES, r = (x0, x1, z0, z1, c, extra = '') => `<rect x="${x0}" y="${z0}" width="${x1 - x0}" height="${z1 - z0}" class="${c}"${extra}/>`;
  const pin = (sp, i) => { const on = sp === cur || sp.id === cur.id, a = THREE.MathUtils.degToRad(sp.cb), cx = sp.x + Math.cos(a) * 3.1, cz = sp.z + Math.sin(a) * 3.1; return `<g class="pin${on ? ' on' : ''}" data-act="fotospot" data-v="${sp.id}" role="button" aria-label="${esc(sp.n)}"><title>${esc(sp.n)}</title><path class="cone" d="M${sp.x} ${sp.z}L${(cx + Math.sin(a) * 1.5).toFixed(2)} ${(cz - Math.cos(a) * 1.5).toFixed(2)}L${(cx - Math.sin(a) * 1.5).toFixed(2)} ${(cz + Math.cos(a) * 1.5).toFixed(2)}Z"/><circle cx="${sp.x}" cy="${sp.z}" r="1.85"/><text x="${sp.x}" y="${sp.z + 0.75}">${i}</text></g>`; };
  // dois pontos no mesmo lugar (as duas vistas do eletroposto): o segundo pino sai um pouco para o lado
  const seen = [], pins = FOTO_SPOTS.map((sp, i) => { const dup = seen.some((q) => Math.hypot(q.x - sp.x, q.z - sp.z) < 1); seen.push(sp); return pin(dup ? { ...sp, x: sp.x + 3.9 } : sp, i + 1); }).join('');
  return `<svg id="fotomap" class="fmap" viewBox="-25 -30 67 63" role="img" aria-label="Mapa do terreno da loja GO-X com os pontos de foto">
    <rect x="-25" y="-30" width="67" height="63" class="gnd"/><rect x="-25" y="29.5" width="67" height="3.5" class="rua"/><text x="8" y="32.2" class="lb">RUA</text>
    <circle cx="0" cy="0" r="12.16" class="pista"/><circle cx="0" cy="0" r="10.68" class="zb"/><circle cx="0" cy="0" r="13.64" class="zb"/>
    ${r(17, 23, -8.5, 4.5, 'verde')}${r(-4.1, 14.1, 22.5, 27.5, 'vagas')}
    ${r(-8.7, 8.7, -4.5, 4.5, 'bld')}${r(-0.3, 5.75, -5.7, 5.7, 'bld')}${r(-12.87, -8.7, -1.22, 1.22, 'cy')}${r(8.7, 12.87, -0.42, 2.02, 'cp')}${r(-8.9, -6.6, 2.35, 4.65, 'twr')}${r(-7.45, -1.35, -1.85, 0.65, 'cy')}
    ${r(-11.15, 11.15, -26.05, -17.95, 'bld')}${r(25.2, 34.8, -6.7, 6.7, 'posto')}${r(29.7, 33.1, -5.1, -2.1, 'cy')}
    ${Engine.LOJA_PALMS.map((t) => `<circle cx="${t[0]}" cy="${t[1]}" r="1.1" class="palm"/>`).join('')}
    <text x="0" y="0.9" class="lb">LOJA</text><text x="0" y="-21.3" class="lb">SHOWROOM</text><text x="30" y="-8" class="lb">ELETROPOSTO</text>
    ${pins}${f.spot === 'livre' && f.free ? pin({ ...f.free, id: 'livre', n: 'Ponto livre' }, '+') : ''}</svg>`;
}
function panFotos() {
  const f = S.foto, { sp, an, angs } = fotoNow(), SPOTS = fotoSpots(), i = SPOTS.indexOf(sp), po = POSES.find((x) => x.id === engine.figState.pose) || POSES[0], [w, h] = fotoSize();
  const seg = (act, list, cur) => `<div class="seg">${list.map(([id, n]) => `<button class="${cur === id ? 'on' : ''}" data-act="${act}" data-v="${id}">${n}</button>`).join('')}</div>`;
  return `<div class="fot"><div class="fotL">${fotoMap()}<p class="note tight">Toque num número para levar o carro até lá. Toque em qualquer outro lugar do mapa para criar um ponto livre. O leque mostra de que lado fica a câmera.</p></div>
    ${det(`<h2>${i >= 0 ? i + 1 + ' · ' : ''}${esc(sp.n)}</h2><p class="kind">${esc(sp.note || 'Ponto escolhido no mapa. Gire o fundo até achar o melhor enquadramento.')}</p>
      ${f.spot === 'livre' ? rng('foto-cb', 'Girar o fundo', -180, 180, 5, Math.round(sp.cb), '°') : ''}
      <h3>Ângulo do carro</h3><div class="chips">${angs.map((a) => `<button class="${a.id === an.id ? 'on' : ''}" data-act="fotoang" data-v="${a.id}">${esc(a.n)}</button>`).join('')}</div>
      <div class="tgs">${tog('fotoflip', 'Mostrar o outro lado do carro', f.flip)}${sp.in ? '' : tog('fotonight', 'Noite', f.night)}</div>
      <h3>Pessoa na cena</h3><div class="tgs">${tog('figure', S.figure ? 'Com pessoa: ' + esc(po.name) : 'Sem pessoa', S.figure)}${S.figure ? '<button class="tg" data-act="figside"><i></i>Trocar de lado</button>' : ''}</div>
      <div class="tiles big fpose">${POSES.filter((x) => x.at !== 'dentro').map((x) => refTile('pose', x.id, S.figure && x.id === po.id, x.name, x.ref, ICONS.Pose)).join('')}</div>
      <h3>Formato</h3>${seg('fotofmt', Object.keys(FOTO_FMT).map((k) => [k, k]), f.fmt)}
      <img id="fotoprev" class="fprev" alt="" hidden style="aspect-ratio:${w}/${h}">
      <h3>Vídeo deste ângulo</h3><div class="chips">${FOTO_MOVES.map(([id, n]) => `<button class="${(f.mv || 'push') === id ? 'on' : ''}" data-act="fotomv" data-v="${id}">${n}</button>`).join('')}</div>
      <div class="acts"><button class="btn" data-act="fototake">Ver o take</button><button class="btn" data-act="fotorec">Gravar vídeo</button></div>
      <div class="acts"><button class="btn pri" data-act="fotoshot">Baixar esta foto</button><button class="btn" data-act="fotozip">Os ${angs.length} ângulos deste ponto</button><button class="btn" data-act="fotoall">Todos os ${SPOTS.length} pontos</button><button class="btn" data-act="fotoprompt">Copiar prompt</button></div>
      <p class="note">Sai em PNG, ${w}×${h} px, com o carro, a placa, a pose e o modo de render que estiverem na tela. Para trocar o carro use o seletor ‹ › no canto; a cor e as rodas ficam na Oficina. A foto serve de referência de composição para a IA de imagem: o prompt já descreve o lugar, o ângulo, a luz e a pose. Cada ponto e ângulo também vira vídeo: escolha o movimento e grave. ${engine.lojaMapOn ? 'Cenário: mapa completo da loja (lote, loja por dentro e por fora, pista, eletroposto, showrooms e entorno).' : 'Cenário: loja simplificada (o mapa completo entra quando a página é aberta de um servidor ou do Claude).'}</p>`)}</div>`;
}
let fotoPrevT = 0;
function fotoPreview() {
  clearTimeout(fotoPrevT); if (window.__fast && !window.__fotoPrev) return;
  fotoPrevT = setTimeout(() => { const im = $('#fotoprev'); if (!im || S.tab !== 'estudio' || curItem() !== 'fotos' || anim.on) { if (im && anim.on) fotoPreview(); return; } const [w, h] = fotoSize(), k = 420 / Math.max(w, h); try { im.src = fotoCanvas(null, null, true, [Math.round(w * k), Math.round(h * k)]).toDataURL('image/jpeg', 0.8); im.hidden = false; } catch (e) { /* prévia é opcional */ } }, 500);
}
async function fotoFiles(all) {
  const { sp, angs } = fotoNow(), out = [], n2 = (k) => String(k).padStart(2, '0'), m = meta();
  const list = all ? fotoSpots().map((q, k) => [q, FOTO_ANGLES.find((a) => a.id === (q.best || 'f34')), `${n2(k + 1)}_${q.id}`]) : angs.map((a, k) => [sp, a, `${n2(k + 1)}_${a.id}`]);
  for (const [q, a, name] of list) { out.push({ name: `fotos_loja/${name}.png`, data: await EX.canvasBlob(fotoCanvas(q, a)) }); await new Promise((r) => setTimeout(r, 0)); }
  out.push({ name: 'fotos_loja/LEIA-ME.txt', data: `Fotos na loja GO-X · Altera Garage\nCarro: ${[m.brand, m.name].filter(Boolean).join(' ')}\n${all ? 'Um ângulo por ponto do terreno:' : 'Ponto: ' + sp.n + '. Ângulos:'}\n${list.map(([q, a, name]) => `${name}.png · ${q.n} · ${a.n}`).join('\n')}\n\nPrompt (inglês) do ponto e do ângulo que estavam na tela:\n${fotoPrompt()}\n` });
  fotoApply(); goPose(true); return out;
}

/* ---------- câmera do menu: cada tela tem um ângulo; a transição contorna o carro ---------- */
/* Cada seção tem um enquadramento próprio, na gramática do menu de referência (06/10): câmera baixa e aberta, quadro inclinado,
   e o carro posto no espaço que o painel deixa livre. roll = inclinação do quadro em graus; at = [x, y] do ponto de mira dentro
   da área livre (0..1); fill = fração da largura da tela que o carro ocupa neste ângulo, para afastar quando a área livre é estreita. */
function poseFor(tab, item) {
  const d = engine.dims, { L, H } = d, hx = L / 2, hz = d.W / 2, P = (dir, dist, aim, mm, roll = 0, at = [0.5, 0.56], fill = 0.5) => ({ dir, dist, aim, mm, roll, at, fill });
  if (tab === 'menu') return P([1, 0.1, 0.8], L * 0.98, [0.3, H * 0.44, 0], 24, -5, [0.56, 0.6], 0.58);                 // frente três-quartos, baixa, quadro inclinado
  if (tab === 'garagem') return P([1, 0.09, -0.95], L * 1.38, [0.1, H * 0.4, 0], 28, 8, [0.52, 0.62], 0.5);             // o outro lado da frente, mais longe e mais inclinada
  if (tab === 'oficina') {
    if (item === 'rodas' || item === 'pincas') return P([0.45, 0.1, 1], 2.7, [hx * 0.62, 0.38, hz], 40, -4, [0.5, 0.56], 0.4);
    if (item === 'vidros') return P([0.15, 0.3, 1], L * 1.35, [-0.1, H * 0.6, 0], 35, 3, [0.5, 0.54], 0.55);
    if (item === 'luzes') { const fr = S.lightView !== 'rear'; return P([fr ? 1 : -1, 0.13, 0.62], L * 1.22, [fr ? 0.25 : -0.25, H * 0.42, 0], 30, fr ? -3 : 3, [0.5, 0.56], 0.5); }
    if (item === 'placa') { const fr = S.plateView === 'front', r = plate.res || {}, y = (fr ? r.fy : r.ry) || H * 0.4; return P([fr ? 1 : -1, 0.14, 0.34], L * 0.62, [fr ? hx : -hx, y, 0], 35, 0, [0.5, 0.52], 0.4); }
    if (item === 'pecas') return P([1, 0.36, 0.9], L * 1.6, [0, H * 0.45, 0], 30, -3, [0.5, 0.56], 0.55);
    if (item === 'interior') return P([0.2, 0.5, -1], L * 1.25, [0, H * 0.6, 0], 30, 4, [0.5, 0.55], 0.5);
    return P([0.85, 0.5, 0.8], L * 1.5, [0.2, H * 0.4, 0], 32, 6, [0.5, 0.55], 0.52);                                    // de cima, para ver a pintura inteira
  }
  if (tab === 'estudio') {
    const shot = (spec) => { const k = shotKeys({ ...spec, move: 'lock' }, dimsForMove(), 1, Math.max(1, engine.camera.aspect), 1).keys[0]; return { pos: k.p, aim: k.a, mm: k.f, roll: 0, at: [0.5, 0.52], fill: 0.5 }; };
    if (item === 'fotos') return fotoPose();
    const sc = SCENES.find((x) => x.id === S.scene);
    if (item === 'cenas' && sc) { const k = sceneKeys({ ...sc, cam: { ...sc.cam, move: 'lock' } }, dimsForMove(), 1, 9 / 16, 1).keys[0]; return { pos: k.p, aim: k.a, mm: k.f, fov: fovFor(k.f, 9 / 16), roll: 0, at: [0.5, 0.52], fill: 0.4 }; }
    if (item === 'personagem' && S.figure) { const at = (POSES.find((x) => x.id === engine.figState.pose) || POSES[0]).at; return shot({ part: 'dupla', az: at === 'traseira' ? 150 : at === 'frente' || at === 'capo' ? 24 : at === 'frente34' ? 34 : 58, h: 1.25, pct: 0.6, mm: 35 }); }
    return P([-0.8, 0.14, 1], L * 2.0, [0, H * 0.45, 0], 24, -4, [0.5, 0.62], 0.5);                                      // traseira três-quartos aberta: mostra o cenário
  }
  if (tab === 'exportar') return P([0.06, 0.035, 1], L * 1.75, [0, H * 0.5, 0], 35, 0, [0.5, 0.8], 0.62);               // perfil rasante, carro na faixa de baixo, como nas telas cheias de painel
  if (tab === 'opcoes') return P([1, 1.15, 0.2], L * 0.74, [hx * 0.5, H * 0.55, 0], 28, 9, [0.5, 0.55], 0.75);          // de cima, fechada no capô
  return P([1, 0.3, 0.95], L * 1.3, [0, H * 0.4, 0], 35);
}
/* onde o ponto de mira cai na tela: o centro da área que o painel deixa livre. Devolve o deslocamento do quadro e a folga de largura */
function frameFor(p) {
  const at = (p && p.at) || [0.5, 0.5]; if (S.tab === 'takes' || !S.hud || !wide() || S.inside) return { sx: 0, sy: 0, free: 1 };
  let x0 = 0; const v = $('#view').getBoundingClientRect(), pan = $('#pan');
  if (S.tab !== 'menu' && pan && pan.firstElementChild && v.width > 10) { const r = pan.getBoundingClientRect(); if (r.width > 40) x0 = Math.min(0.72, Math.max(0, (r.right + 14 - v.left) / v.width)); }
  const free = 1 - x0; return { sx: x0 + free * at[0] - 0.5, sy: at[1] - 0.5, free };
}
let menuRoll = 0, menuRollT = 0, frameNow = { sx: 0, sy: 0, free: 1 };
const anim = { on: false, t: 0, dur: 0.8, a: null, b: null };
const sph = (pos, aim) => { const v = pos.clone().sub(aim), r = v.length() || 1; return { r, el: Math.asin(THREE.MathUtils.clamp(v.y / r, -1, 1)), az: Math.atan2(v.z, v.x), aim: aim.clone() }; };
const camRaw = { ok: false, p: new THREE.Vector3() };
function setSph(s, fov) {
  camRaw.ok = false;
  const c = Math.cos(s.el); engine.camera.position.set(s.aim.x + s.r * c * Math.cos(s.az), s.aim.y + s.r * Math.sin(s.el), s.aim.z + s.r * c * Math.sin(s.az));
  engine.camera.up.set(0, 1, 0); controls.target.copy(s.aim); engine.camera.lookAt(s.aim); engine.camera.fov = fov; engine.camera.updateProjectionMatrix();
}
function goPose(snap) {
  if (S.tab === 'takes' || S.inside) return;
  const p = poseFor(S.tab, curItem()), aim = new THREE.Vector3(...p.aim); frameNow = frameFor(p); menuRollT = p.roll || 0;
  const far = p.pos ? 1 : Math.max(1, (p.fill || 0.5) / Math.max(0.2, frameNow.free * 0.9));
  const b = sph(p.pos ? new THREE.Vector3(...p.pos) : aim.clone().addScaledVector(new THREE.Vector3(...p.dir).normalize(), p.dist * far), aim); b.fov = p.fov ?? fovFor(p.mm, Math.max(1, engine.camera.aspect));
  if (snap || reduced()) { anim.on = false; menuRoll = menuRollT; setSph(b, b.fov); controls.update(); return; }
  const a = sph(camRaw.ok ? camRaw.p : engine.camera.position, controls.target); a.fov = engine.camera.fov;
  let dz = b.az - a.az; while (dz > Math.PI) dz -= Math.PI * 2; while (dz < -Math.PI) dz += Math.PI * 2; b.az = a.az + dz;
  Object.assign(anim, { on: true, t: 0, a, b });
}
const smooth = (t) => t * t * (3 - 2 * t);
function stepAnim(dt) {
  anim.t = Math.min(1, anim.t + dt / anim.dur); const e = smooth(smooth(anim.t)), { a, b } = anim, L = THREE.MathUtils.lerp;
  setSph({ r: L(a.r, b.r, e), el: L(a.el, b.el, e), az: L(a.az, b.az, e), aim: a.aim.clone().lerp(b.aim, e) }, L(a.fov, b.fov, e));
  if (anim.t >= 1) anim.on = false;
}

/* riscos de luz na troca de tela */
const FX = {
  trails: [], ctx: null, w: 0, h: 0,
  size() { const c = $('#fx'), r = c.getBoundingClientRect(); this.w = c.width = Math.max(2, Math.round(r.width)); this.h = c.height = Math.max(2, Math.round(r.height)); this.ctx = c.getContext('2d'); },
  burst() {
    if (reduced() || lite() || !this.ctx) return; const { w, h } = this, R = Math.random;
    for (let k = 0; k < 3; k++) {
      const y0 = h * (0.25 + R() * 0.5), cx = w * (0.2 + R() * 0.3), cy = h * (0.2 + R() * 0.25), rx = w * (0.08 + R() * 0.1), ry = h * (0.08 + R() * 0.1);
      const pts = [[-0.1 * w, y0], [cx - rx * 1.6, cy + ry * 1.2], [cx - rx, cy - ry * 0.4], [cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx * 0.6, cy], [cx + rx * 1.8, cy - ry * 1.4], [w * (0.6 + R() * 0.2), h * (0.1 + R() * 0.35)], [w * 1.1, h * (0.1 + R() * 0.5)]];
      this.trails.push({ curve: new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], 0)), false, 'catmullrom', 0.5), p: -k * 0.12, w: 1.6 + R() * 2.2, blue: k === 1 });
    }
  },
  draw(dt) {
    const x = this.ctx; if (!x) return; x.clearRect(0, 0, this.w, this.h); if (!this.trails.length) return;
    const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#19cdbd', v = new THREE.Vector3();
    x.lineCap = 'round'; x.globalCompositeOperation = 'lighter';
    for (const t of this.trails) {
      t.p += dt * 1.25; const u1 = Math.min(1, t.p), u0 = Math.max(0, t.p - 0.42); if (u1 <= 0 || u0 >= 1) continue;
      const N = 46;
      for (let i = 0; i < N; i++) {
        const fa = i / N, ua = u0 + (u1 - u0) * fa, ub = u0 + (u1 - u0) * ((i + 1) / N);
        t.curve.getPoint(ua, v); const ax = v.x, ay = v.y; t.curve.getPoint(ub, v);
        x.strokeStyle = t.blue ? acc : '#ffffff'; x.globalAlpha = fa * fa * 0.9; x.lineWidth = t.w * (0.4 + fa * 1.6); x.shadowColor = t.blue ? acc : '#bfe8ff'; x.shadowBlur = 14;
        x.beginPath(); x.moveTo(ax, ay); x.lineTo(v.x, v.y); x.stroke();
      }
    }
    x.globalAlpha = 1; x.shadowBlur = 0; x.globalCompositeOperation = 'source-over';
    this.trails = this.trails.filter((t) => t.p < 1.45);
  },
};
/* marca da skin como letreiro no cenário: logo do Videomaker do Futuro ou GO-X. Fica fora dos takes e das folhas de referência */
const markCv = {};
async function floorMark() {
  if (!engine) return; engine.setNeon(S.skin === 'vmf' ? 'VIDEOMAKER DO FUTURO' : S.skin === 'gox' ? 'GOX' : 'ALTERA GARAGE'); const on = (S.skin === 'vmf' || S.skin === 'gox') && S.floorLogo !== false && S.tab !== 'takes' && !S.inside;
  if (!on) return engine.setFloorMark(null);
  if (!markCv[S.skin]) {
    if (S.skin === 'vmf') { try { const bmp = await createImageBitmap(dataBlob(LOGO_VMF)), c = cv(bmp.width, bmp.height); c.getContext('2d').drawImage(bmp, 0, 0); markCv.vmf = c; } catch (e) { return; } }
    else { try { const bmp = await createImageBitmap(dataBlob(LOCKUP_GOX)), c = cv(bmp.width, bmp.height); c.getContext('2d').drawImage(bmp, 0, 0); markCv.gox = c; } catch (e) { return; } } // assinatura oficial GOX
  }
  if ((S.skin === 'vmf' || S.skin === 'gox') && S.tab !== 'takes' && !S.inside) engine.setFloorMark(markCv[S.skin], S.skin === 'vmf' ? 3.2 : 4.6);
}
function sting() {
  const el = $('#sting'); if (!el || reduced()) return; el.hidden = false; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; el.classList.remove('go'); }, 3000);
}
function scramble(el, text) {
  clearInterval(el._i); if (reduced()) { el.textContent = text; return; }
  const G = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789+-?;', total = 13; let f = 0;
  el._i = setInterval(() => { f++; const done = Math.floor((text.length * f) / total); el.textContent = text.split('').map((c, i) => (i < done || c === ' ' ? c : G[(Math.random() * G.length) | 0])).join(''); if (f >= total) { clearInterval(el._i); el.textContent = text; } }, 34);
}

/* ---------- troca de carros no meio do take ----------
   Uma fila de etapas (carro, ou o mesmo carro com outra pintura). O take anda e o carro vira o próximo da fila
   nos tempos do take (ou a cada corte, nas combinações). Os carros da fila ficam montados de antemão. */
const SW = { rt: new Map(), ready: false, job: 0, cur: -1, wipe: null, flash: false };
const SWFX = { varredura: ['Varredura de luz', 0.7], brilho: ['Clarão', 0.45], corte: ['Corte seco', 0] };
const SW_MAX = 6;
const swStages = () => ((S.take.swap && S.take.swap.list) || []).filter((x) => S.cars.some((c) => c.id === x.car));
const swOn = () => !!(S.take.swap && S.take.swap.on) && swStages().length > 1;
const swName = (x) => { const m = S.cars.find((c) => c.id === x.car); return (m ? m.name : '?') + (x.paint ? ' · ' + (PAINTS.find((q) => q[1] === x.paint) || [x.paint])[0].toLowerCase() : ''); };
const swTimes = (n) => (take && take.sw ? take.sw(n) : Array.from({ length: n - 1 }, (_, k) => (k + 1) / n));
function clipOf(rt) {
  if (rt.clip) return; rt.clip = new THREE.Plane(new THREE.Vector3(1, 0, 0), 1e5); const seen = new Set();
  rt.group.traverse((o) => { if (!o.isMesh) return; for (const mt of [].concat(o.userData.orig || o.material)) if (mt && !seen.has(mt)) { seen.add(mt); mt.clippingPlanes = [rt.clip]; mt.needsUpdate = true; } });
}
function swDrop(keep) { for (const [id, rt] of SW.rt) if (!keep.includes(id)) { SW.rt.delete(id); if (rt !== car) disposeCar(rt); } }
async function prepSwap() {
  const st = swStages(), ids = [...new Set(st.map((x) => x.car))], job = ++SW.job;
  if (!swOn()) { SW.ready = false; swDrop([]); return; }
  swDrop(ids); if (car && ids.includes(S.sel) && !SW.rt.has(S.sel)) SW.rt.set(S.sel, car);
  const miss = ids.filter((id) => !SW.rt.has(id));
  if (miss.length) {
    SW.ready = false; toast('Preparando os carros da troca…', 60000);
    for (const id of miss) {
      const m = S.cars.find((c) => c.id === id);
      try { const rt = await buildRuntime(m); if (job !== SW.job) { disposeCar(rt); return; } applySetup(m, rt); SW.rt.set(id, rt); }
      catch (e) { if (job === SW.job) { S.take.swap.list = S.take.swap.list.filter((x) => x.car !== id); toast((m ? m.name : 'Carro') + ' saiu da fila: ' + (e.message || 'não abriu'), 5000); } }
      await new Promise((r) => setTimeout(r, 0)); if (job !== SW.job) return;
    }
    toast(''); if (S.tab === 'takes') renderPan();
  }
  for (const rt of SW.rt.values()) clipOf(rt);
  SW.ready = swOn(); SW.cur = -1;
}
function swClear() {
  const w = SW.wipe; if (!w) return; SW.wipe = null; if (w.old) w.old.removeFromParent();
  for (const m of w.mats || []) m.dispose(); for (const pl of w.planes) { pl.normal.set(1, 0, 0); pl.constant = 1e5; } engine.setScan(null);
}
function swShow(i) {
  const st = swStages(), sg = st[i], rt = SW.rt.get(sg.car); if (!rt) return false; swClear();
  if (rt !== car) { car = rt; S.sel = sg.car; pickSel = null; engine.setHighlight(null); engine.setCar(car); applyParts(true); applyLights(); FG.car = null; }
  applySetup(meta(), car, sg.paint ? { paint: sg.paint } : null); SW.cur = i;
  const b = $('#q-car'); if (b) b.textContent = meta().name; document.querySelectorAll('.swq li').forEach((el, k) => el.classList.toggle('on', k === i)); renderSlate(); emit('swap', { stage: i, car: sg.car, paint: sg.paint || null });
  return true;
}
const shown = (o, top) => { for (let q = o; q && q !== top; q = q.parent) if (!q.visible) return false; return true; };
function swWipe(i, u) {
  const st = swStages(), sg = st[i], pv = st[i - 1];
  if (!SW.wipe || SW.wipe.i !== i) {
    swClear(); const w = { i, planes: [car.clip], d: { ...car.dims } };
    if (pv.car !== sg.car) { // dois carros: o anterior volta para a cena só durante a varredura
      const prt = SW.rt.get(pv.car); if (!prt) return; applySetup(S.cars.find((c) => c.id === pv.car), prt, pv.paint ? { paint: pv.paint } : null);
      w.old = prt.group; w.oldPlane = prt.clip; w.planes.push(prt.clip); w.d = { L: Math.max(car.dims.L, prt.dims.L), W: Math.max(car.dims.W, prt.dims.W), H: Math.max(car.dims.H, prt.dims.H) };
    } else { // mesmo carro, outra pintura: uma casca com a pintura anterior, sem duplicar geometria nem textura
      applySetup(meta(), car, pv.paint ? { paint: pv.paint } : null);
      const R = engine.carRoot, g = new THREE.Group(), map = new Map(), pl = new THREE.Plane(new THREE.Vector3(1, 0, 0), 1e5); w.mats = [];
      R.updateWorldMatrix(true, true); const inv = R.matrixWorld.clone().invert(), cl = (m) => { if (!map.has(m)) { const c = m.clone(); c.clippingPlanes = [pl]; map.set(m, c); w.mats.push(c); } return map.get(m); };
      car.group.traverse((o) => { if (!o.isMesh || !shown(o, R)) return; const m = new THREE.Mesh(o.geometry, Array.isArray(o.material) ? o.material.map(cl) : cl(o.material)); m.matrixAutoUpdate = false; m.matrix.multiplyMatrices(inv, o.matrixWorld); m.castShadow = o.castShadow; g.add(m); });
      applySetup(meta(), car, sg.paint ? { paint: sg.paint } : null); w.old = g; w.oldPlane = pl; w.planes.push(pl);
    }
    engine.carRoot.add(w.old); SW.wipe = w;
  }
  // a faixa corre do bico para a traseira: à frente dela já é o carro novo, atrás ainda é o anterior
  const w = SW.wipe, x = (w.d.L / 2 + 0.25) * (1 - 2 * smooth(u)), R = engine.carRoot; R.updateWorldMatrix(true, false);
  const n = new THREE.Vector3(1, 0, 0).transformDirection(R.matrixWorld), P = new THREE.Vector3(x, 0, 0).applyMatrix4(R.matrixWorld);
  car.clip.setFromNormalAndCoplanarPoint(n, P); w.oldPlane.setFromNormalAndCoplanarPoint(n.clone().negate(), P);
  engine.setScan(x, w.d, getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff');
}
function swFlashOff() { if (!SW.flash) return; SW.flash = false; engine.renderer.toneMappingExposure = engine.studio.exposure; engine.carRoot.scale.setScalar(1); }
function swEnd() { swClear(); swFlashOff(); if (SW.cur !== -1) { SW.cur = -1; if (car) applySetup(); if (S.tab === 'takes') renderSlate(); } }
function swapTick(inTake) {
  if (!(inTake && SW.ready && swOn() && !S.inside)) { if (SW.cur !== -1 || SW.wipe || SW.flash) swEnd(); return; }
  const st = swStages(), n = st.length; let i = 0, at = 0, cut = false;
  if (take.shots) { const tt = S.t * take.dur; let k = take.shots.findIndex((x) => tt >= x.start && tt < x.start + x.dur); if (k < 0) k = take.shots.length - 1; i = k % n; cut = true; }
  else { const T = swTimes(n); while (i < n - 1 && S.t >= T[i]) i++; at = i ? T[i - 1] : 0; }
  let fx = cut ? 'corte' : take.swfx || S.take.swap.fx; if (!SWFX[fx] || (fx === 'varredura' && engine.mode !== 'real')) fx = 'corte';
  const dur = SWFX[fx][1], u = i > 0 && dur ? Math.min(1, ((S.t - at) * S.take.dur) / dur) : 1;
  if (i !== SW.cur) { const first = SW.cur === -1; if (!swShow(i)) return; if (fx === 'corte' || u >= 1) engine.cutBlur(); if (!first && fx === 'brilho' && u < 0.5 && S.playing && !S.recording) FX.burst(); }
  if (fx === 'varredura' && u < 1) swWipe(i, u); else if (SW.wipe) swClear();
  if (fx === 'brilho' && u < 1) { const k = (1 - u) * (1 - u); engine.renderer.toneMappingExposure = engine.studio.exposure * (1 + 1.5 * k); engine.carRoot.scale.setScalar(1 - 0.03 * k); SW.flash = true; } else swFlashOff();
}
/* monta uma fila quando ainda não há: o carro atual e os próximos da garagem. ref: uma troca de carro e duas de pintura, como na referência */
function swEnsure(ref) {
  const sp = S.take.swap, ids = S.cars.map((c) => c.id), k = Math.max(0, ids.indexOf(S.sel)), at = (j) => ids[(k + j) % ids.length];
  if (swStages().length < 2 || (ref && !sp.list.some((x) => x.paint))) sp.list = ref ? [{ car: at(0) }, { car: at(1) }, { car: at(1), paint: '#7a5a3a' }, { car: at(1), paint: '#e85a9b' }] : [{ car: at(0) }, { car: at(1) }, { car: at(2) }];
  sp.on = true;
}
function swChanged() { S.take.swap.auto = false; rebuildTake(); if (S.tab === 'takes') { renderPan(); renderDock(); renderSlate(); } persist(); }
function swManual() { if (S.take.swap.on) { S.take.swap.on = false; swEnd(); SW.ready = false; toast('Troca de carros desligada: o carro escolhido fica fixo.', 3600); } }
function swPrompt() {
  if (!swOn() || !take) return ''; const st = swStages(), n = st.length, fx = take.swfx || S.take.swap.fx;
  const who = (x) => { const m = S.cars.find((c) => c.id === x.car), col = colorName(x.paint || (m && m.setup.paint)); return `${m ? m.name : 'car'}${col ? ', ' + col : ''}`; };
  if (take.shots) return `\nCar change: after every cut the car is a different one, in this order and repeating: ${st.map((x, i) => `${i + 1}) ${who(x)}`).join('; ')}. The location, the light and the way each shot is framed do not change; only the car does.`;
  const T = swTimes(n), how = { varredura: 'a thin vertical frame of light sweeps along the body from nose to tail; ahead of it is already the new car, behind it still the old one', brilho: 'a short burst of light and fine glitter covers the body and clears to show the new one', corte: 'an instant swap on a single frame, hidden by the speed of the camera move' }[fx] || '';
  return `\nCar change: there is no cut; the car transforms in place while the camera keeps moving. It starts as ${who(st[0])}. ` + T.map((t, i) => `At ${(t * S.take.dur).toFixed(1)} s it becomes ${st[i + 1].car === st[i].car ? 'the same car repainted ' + (colorName(st[i + 1].paint || (S.cars.find((c) => c.id === st[i + 1].car) || { setup: {} }).setup.paint) || 'in a new colour') : 'a different car (' + who(st[i + 1]) + ')'}.`).join(' ') + ` Each change: ${how}. The car never moves from its spot during a change; wheels stay on the ground, lighting and reflections stay continuous.`;
}
/* personagem com marcação: alguns takes levam o manequim de um ponto a outro durante o take */
const FG = { take: null, car: null, i: '', pts: null, keep: null };
function figTick(inTake) {
  const F = inTake && S.figure ? take.fig : null;
  if (!F) { if (FG.keep) { engine.placeFigure(FG.keep); FG.keep = null; FG.take = null; } return; }
  if (!FG.keep) FG.keep = { ...engine.figState };
  const st = (f, pose) => ({ along: f.along || 0, dist: f.dist || 0, yaw: 0, side: -1, pose: pose || f.pose, at: f.at });
  if (FG.take !== take || FG.car !== car) { FG.pts = F.map((f) => { engine.placeFigure(st(f)); const r = engine.fig.root; return { p: r.position.clone(), y: r.rotation.y }; }); FG.take = take; FG.car = car; FG.i = ''; }
  let i = 0; while (i < F.length - 1 && S.t >= F[i + 1].t) i++;
  const f = F[i], u = i && f.arrive ? Math.min(1, (S.t - f.t) / (f.arrive - f.t)) : 1, walking = u < 1 && f.walk !== false, key = i + (walking ? 'w' : '');
  if (key !== FG.i) { FG.i = key; engine.placeFigure(st(f, walking ? 'andando' : null)); }
  const r = engine.fig.root, b = FG.pts[i];
  if (u < 1) { const a = FG.pts[i - 1]; r.position.lerpVectors(a.p, b.p, walking ? u : smooth(u)); r.rotation.y = walking ? Math.atan2(b.p.x - a.p.x, b.p.z - a.p.z) : b.y; }
  else { r.position.copy(b.p); r.rotation.y = b.y; }
}

/* ---------- takes ---------- */
const dimsForMove = () => { const d = engine.dims; return { ...d, hx: d.L / 2, hz: d.W / 2, head: engine.figureHead(), chest: engine.figureChest(), side: engine.figSide || 1, ring: engine.ringInfo, sw: swOn() ? swStages().length : 3, clear: (a, p) => engine.clearDist(a, p) }; };
const takeAspect = () => { const [a, b] = ASPECTS[S.take.aspect]; return a / b; };
/* minhas combinações: filas de movimentos montadas pelo usuário, guardadas com o resto do take (S.take.my) */
const myList = () => (Array.isArray(S.take.my) ? S.take.my : (S.take.my = []));
const myCombo = (id = S.take.style) => (String(id).startsWith('my:') ? myList().find((c) => 'my:' + c.id === id) || null : null);
const myDur = (c) => c.items.reduce((t, x) => t + (+x.dur || 0), 0);
const curStyle = () => { const c = isSeq() ? myCombo() : null; return c ? { id: 'my:' + c.id, name: c.name, desc: 'Combinação montada por você.', ref: 'Minhas combinações', my: c } : STYLES.find((x) => x.id === S.take.style) || STYLES[0]; };
function curMove() {
  if (isSeq()) { const st = curStyle(); return { id: st.id, group: 'Combinação', name: st.name, dur: S.take.dur, lens: 50, desc: st.desc, cam: () => (take && take.shots ? describeSequence(take) : '') }; }
  if (S.take.move === 'foto' && Array.isArray(S.take.fotoKeys) && S.take.fotoKeys.length) return { id: 'foto', group: 'Livre', name: 'Da foto · ' + (S.take.fotoName || ''), dur: S.take.dur, lens: S.take.fotoKeys[0].f, desc: 'Take curto montado em Estúdio › Fotos na loja, a partir do ponto e do ângulo escolhidos. O enquadramento da foto é o quadro de chegada (ou o do meio, nos arcos).', ease: 'suave', build: () => S.take.fotoKeys, cam: () => 'Camera: one slow continuous move that ends exactly on the framing of the reference image, no cuts.' };
  if (S.take.move === 'custom') return { id: 'custom', group: 'Livre', name: 'Meu trajeto', dur: S.take.dur, lens: 35, desc: 'Trajeto montado com os seus keyframes, na ordem em que foram salvos.', build: () => S.take.custom, cam: () => 'Camera: follow the reference video path exactly.' };
  if (String(S.take.move).startsWith('cena:')) {
    const sc = SCENES.find((x) => 'cena:' + x.id === S.take.move) || SCENES[0], sp = sc.cam;
    return { id: 'cena:' + sc.id, group: 'Cena', name: 'Cena · ' + sc.name, dur: S.take.dur, lens: sp.mm, desc: sc.note, ease: 'linear', shake: sp.move === 'hand' ? 1 : 0,
      build: (d, asp) => sceneKeys(sc, d, S.take.dur, asp, 2.5).keys, cam: (d, asp) => 'Camera: one phase and no others. ' + sceneKeys(sc, d, S.take.dur, asp, 2.5).text };
  }
  return MOVES.find((x) => x.id === S.take.move) || MOVES.find((x) => x.id === 'orbita360');
}
/* combinações que trocam de cenário no corte: guarda o cenário do usuário e devolve quando o take termina ou muda */
let seqKeep = null;
function seqStudio(id) { if (!id || engine.studio.id === id) return; const st = STUDIOS.find((x) => x.id === id); if (!st) return; if (!seqKeep) seqKeep = JSON.parse(JSON.stringify(engine.studio)); engine.applyStudio(st); }
function seqRestore() { if (seqKeep) { const k = seqKeep; seqKeep = null; engine.applyStudio(k); } }
/* desvio do cenário para os takes de câmera (FPV, órbita, grua, detalhe...): o percurso é refeito em amostras densas e, onde a linha
   do carro até a câmera esbarra em parede, pilar, poste ou palmeira, a câmera vem para dentro, mais perto do carro, com o aperto espalhado
   pelos vizinhos para não dar tranco. Sem obstáculo no caminho o take fica exatamente como era. Não entra em rig, carro andando e combinações */
const SAFE_GROUPS = ['Livre', 'FPV', 'Órbita', 'Eixo', 'Dolly', 'Grua', 'Panorâmica', 'Zoom', 'Detalhe', 'Travada'];
function safeKeys(tk, mv, d, asp, o = {}) {
  if (!d.clear || mv.dense || mv.car || mv.follow || mv.drive || !SAFE_GROUPS.includes(mv.group) || window.__noSafe) return null;
  if (actMove()) return null; // o carro faz uma manobra própria: a câmera segue outra regra
  // carro andando na pista em anel: a câmera viaja presa a ele, então o cenário muda de lugar a cada instante. O percurso é medido com o carro
  // onde ele vai estar naquele momento do take
  if (o.noRing && S.take.driving && !halted() && engine.ringInfo) return null;
  const rg = S.take.driving && !halted() && engine.ringInfo ? engine.ringInfo : null, dur = o.dur || S.take.dur || mv.dur || 6, up = safeKeys.up || (safeKeys.up = new THREE.Vector3(0, 1, 0)), v = safeKeys.v || (safeKeys.v = new THREE.Vector3());
  const toWorld = (q, t) => { if (!rg) return q; const cm = ringAt(((S.take.speed / 3.6) * t * dur) / rg.r, rg); v.set(q[0], q[1], q[2]).applyAxisAngle(up, THREE.MathUtils.degToRad(cm.head)); return [v.x + cm.x, v.y, v.z + cm.z]; };
  const C = [0, d.H * 0.55, 0], n = Math.max(24, Math.min(480, Math.round(dur * 12))), cam = safeKeys.cam || (safeKeys.cam = new THREE.PerspectiveCamera()), pts = [];
  for (let i = 0; i <= n; i++) { tk.apply(cam, i / n, asp, 0); pts.push({ t: i / n, p: cam.position.toArray(), a: tk._a.toArray(), f: tk._f, roll: tk._roll || 0 }); }
  // o mais perto que a câmera pode chegar: uma casca em volta do carro (não um raio fixo: por cima do teto cabe bem menos que ao lado)
  const ex = d.L * 0.56, ey = d.H * 0.62, ez = d.W * 0.62;
  const lim = pts.map(({ p, t }) => { const dx = p[0] - C[0], dy = p[1] - C[1], dz = p[2] - C[2], r = Math.hypot(dx, dy, dz); if (r < 0.5) return 1; const rmin = r / Math.hypot(dx / ex, dy / ey, dz / ez) + 0.25; if (r <= rmin) return 1;
    const free = d.clear(toWorld(C, t), toWorld(p, t)) - 0.6; return free >= r ? 1 : Math.max(rmin / r, free / r); });
  if (!lim.some((x) => x < 0.999)) return rg ? { keys: null, info: { tight: 1, n: 0, of: n + 1 } } : null;
  let f = lim.slice(); for (let pass = 0; pass < 14; pass++) f = f.map((x, j) => Math.min(lim[j], (f[Math.max(0, j - 1)] + x * 2 + f[Math.min(n, j + 1)]) / 4));
  const keys = pts.map((q, i) => { const k = f[i]; if (k >= 0.999) return { t: q.t, p: q.p, a: q.a, f: q.f, roll: q.roll };
    const p = q.p.map((x, j) => C[j] + (x - C[j]) * k), far = Math.hypot(q.a[0] - C[0], q.a[1] - C[1], q.a[2] - C[2]) > 2.5; // mira longe do carro (voo olhando para a frente): anda junto, para o rumo não mudar
    return { t: q.t, p, a: far ? q.a.map((x, j) => x + (p[j] - q.p[j])) : q.a, f: q.f, roll: q.roll }; });
  return { keys, info: { tight: +Math.min(...f).toFixed(3), n: f.filter((x) => x < 0.999).length, of: n + 1 } };
}
function rebuildTake() {
  seqRestore();
  const d = dimsForMove(), asp = takeAspect();
  if (isSeq()) { const st = curStyle(), plan = (tk, mv, dur) => safeKeys(tk, mv, d, asp, { dur, noRing: true });
    take = st.my ? buildMoveSequence(st.my.items, d, asp, plan) || buildMoveSequence([{ move: 'orbita360', dur: 4 }], d, asp, plan) : buildSequence(st, d, asp, { seed: S.take.seed, bpm: S.take.bpm, k: S.take.k, lens: S.take.lens });
    S.take.dur = +take.dur.toFixed(2); prepSwap(); return; }
  const mv = curMove(); let keys = mv.build(d, asp);
  if (!keys.length) keys = MOVES.find((x) => x.id === 'orbita360').build(d, asp);
  if (canVary(mv) && S.take.variant) keys = applyVariant(keys, mv.novar && S.take.variant !== 4 ? 0 : mv.tight && (S.take.variant === 2 || S.take.variant === 3) ? 0 : S.take.variant);
  if (S.take.lens > 0) keys = keys.map((k) => ({ ...k, f: S.take.lens }));
  take = new Take(keys, mv.ease || S.take.ease); take.dense = !!mv.dense; { const sk = safeKeys(take, mv, d, asp); if (sk && sk.keys) { take = new Take(sk.keys, 'linear'); take.dense = true; } take.safe = sk ? sk.info : null; take.planned = !!sk || !!mv.dense || (!!d.clear && SAFE_GROUPS.includes(mv.group) && !mv.car && !mv.follow && !mv.drive && !window.__noSafe && !actMove()); }
  if (mv.shake) take.shake = mv.shake; if (mv.vib) take.vib = mv.vib; take.drive = mv.drive || 0;
  take.parts = mv.parts || null; take.car = mv.car || null; take.follow = !!mv.follow; take.ring = mv.ring ?? null; take.hideFig = !!mv.hideFig;
  take.sw = mv.sw || null; take.fig = mv.fig || null; take.swfx = mv.swfx || null; prepSwap();
}
function startTake() { S.take.free = false; S.t = 0; S.playing = true; rebuildTake(); ringForDrive(); layout(); renderPan(); renderDock(); renderSlate(); persist(); }
/* o take atual pede o carro andando (rig, "Andando" ligado ou algum plano da combinação)? */
const takeDrives = () => { if (!take) return false; if (take.seek) take.seek(S.t); if (take.drive || S.take.driving) return true; if (take.shots) { const tt = S.t * take.dur, sh = take.shots.find((x) => tt >= x.start && tt < x.start + x.dur); return !!(sh && sh.drive); } return false; };
/* carro andando num local da loja sem pista (vitrine, eletroposto, chegada, salão...): vai para a pista em anel, onde há para onde andar */
function ringForDrive() {
  if (S.tab !== 'takes' || halted() || !take || !engine.studio.loja || engine.ringInfo) return;
  if (!(take.drive || S.take.driving || (take.shots && take.shots.some((x) => x.drive || (x.mv && /anel/.test(x.mv.id)))))) return;
  A.studio(engine.studio.loja.night ? 'loja_noite' : 'loja', true); toast('O carro precisa de pista para andar: levei para a pista em anel da loja.', 4200);
}
/* depois de mexer numa combinação minha: refaz o take se ela é a que está tocando, guarda e redesenha (quiet: sem redesenhar o painel, para não tirar o foco do campo) */
function cbApply(c, quiet) { S.cbAsk = null; if (isSeq() && S.take.style === 'my:' + c.id) { const t = S.t; rebuildTake(); S.t = Math.min(t, 0.999); updateTime(); } persist(); if (quiet) { const tr = document.querySelector('#pan .det .tier'); if (tr) tr.textContent = `Minha combinação · ${c.items.length} ${c.items.length === 1 ? 'plano' : 'planos'} · ${num(myDur(c), 1)} s`; renderDock(); } else { renderPan(); renderDock(); renderSlate(); } }
/* passeio do menu como take completo: põe o passeio no take, some com a interface e roda (ou grava) do começo ao fim. Ao acabar, a interface volta */
let tourRun = null;
function tourSet() { if (S.take.kind !== 'move' || S.take.move !== 'menu_tour' || S.take.variant) { setMove('menu_tour'); S.take.variant = 0; } S.take.free = false; S.t = 0; rebuildTake(); persist(); }
function tourGo(rec) {
  if (S.recording || busy || !car) return; if (tourRun) return tourEnd(true);
  if (rec && !EX.pickMime()) return toast('Este navegador não grava vídeo a partir do canvas. Use Chrome ou Edge.', 6000);
  S.sub.takes = 'passeio'; if (S.tab !== 'takes') enter('takes'); tourSet();
  tourRun = { hud: S.hud, loop: S.take.loop, driving: S.take.driving, t0: performance.now() }; S.take.loop = false; S.take.driving = false; rebuildTake();
  if (S.hud) { S.hud = false; $('#app').classList.add('nohud'); } $('#app').classList.add('tour'); layout();
  if (rec) startRecording(); else { S.t = 0; S.playing = true; renderDock(); renderSlate(); }
  toast(rec ? 'Gravando o passeio completo…' : 'Passeio completo. Esc ou toque na tela para sair.', 2600);
}
function tourEnd(stop) {
  const t = tourRun; if (!t) return; tourRun = null; if (S.recording) { tourRun = t; return; } // gravando: só sai quando o arquivo fechar
  S.take.loop = t.loop; S.take.driving = t.driving; if (stop) { S.playing = false; } $('#app').classList.remove('tour');
  if (t.hud) { S.hud = true; $('#app').classList.remove('nohud'); } layout(); renderAll();
}
function setMove(id) {
  const mv = MOVES.find((x) => x.id === id); if (S.take.move !== id) S.take.variant = 0; S.take.kind = 'move'; S.take.move = id; if (mv && id !== 'menu_tour') S.take.grp = grpOf(mv);
  if (mv) { S.take.dur = mv.dur; S.take.lens = 0; if (mv.aspect) S.take.aspect = mv.aspect; }
  if ((id === 'fpv' || (mv && mv.figure)) && !S.figure) { S.figure = true; engine.figure.visible = true; }
  if (mv && mv.act) { if (S.take.actKeep == null) S.take.actKeep = S.take.carAct; setAct(mv.act); } else if (S.take.actKeep != null) { setAct(S.take.actKeep); S.take.actKeep = null; }
  if (mv && mv.studio0 && !String(S.studioId).startsWith('loja')) A.studio(mv.studio0, true);
  if (mv && mv.pose) { S.figure = true; setFig({ pose: mv.pose, at: null, along: 0, dist: 0, yaw: 0 }); }
  if (mv && (mv.drive || mv.car || mv.act)) S.take.halt = false;
  if (mv && mv.swap) { if (!S.take.swap.on) S.take.swap.auto = true; swEnsure(mv.swap === 'ref'); if (mv.id === 'troca_chicote') S.take.dur = Math.max(4, swStages().length * 2); }
  else if (S.take.swap.on && S.take.swap.auto) { S.take.swap.on = false; S.take.swap.auto = false; swEnd(); }
  startTake();
}
function setStyle(id, newSeed) { S.take.kind = 'seq'; S.take.style = id; const sy = STYLES.find((x) => x.id === id); if (sy && sy.aspect) S.take.aspect = sy.aspect; if (sy && sy.act) { if (S.take.actKeep == null) S.take.actKeep = S.take.carAct; setAct(sy.act); } else if (S.take.actKeep != null) { setAct(S.take.actKeep); S.take.actKeep = null; } if (sy && sy.studio0 && !String(S.studioId).startsWith('loja')) A.studio(sy.studio0); if (newSeed) S.take.seed = (S.take.seed % 9999) + 1; S.take.lens = 0; startTake(); if (!newSeed && ((sy && sy.act) || (take && take.shots && take.shots.some((x) => x.drive || (x.mv && x.mv.car))))) { S.take.halt = false; renderDock(); renderSlate(); } }
const outSize = () => { const [a, b] = ASPECTS[S.take.aspect], r = S.take.res; return a >= b ? [Math.round((r * a) / b / 2) * 2, r] : [r, Math.round((r * b) / a / 2) * 2]; };
let rec = null;
async function startRecording() {
  if (S.recording) return;
  if (!EX.pickMime()) return toast('Este navegador não grava vídeo a partir do canvas. Use Chrome ou Edge.', 6000);
  const [w, h] = outSize(); S.take.free = false; S.recording = true; S.playing = false; S.t = 0;
  engine.setShift(0); engine.setSize(w, h, 1); take.apply(engine.camera, 0, w / h); engine.render();
  rec = EX.startRecorder(engine.canvas, S.take.fps, w * h > 1.5e6 ? 18 : 10);
  if (!rec) { S.recording = false; layout(); return toast('Não foi possível iniciar a gravação.', 5000); }
  S.playing = true; renderDock(); renderSlate(); $('#app').classList.add('rec');
}
async function finishRecording() {
  S.playing = false; S.t = 1; const r = rec; rec = null;
  await new Promise((res) => setTimeout(res, 200));
  const blob = await r.stop(); S.recording = false; $('#app').classList.remove('rec'); if (tourRun) tourEnd(); layout(); renderDock(); renderSlate();
  const name = `video_1_${slug(curMove().name)}_${S.take.aspect.replace(':', 'x')}.${r.ext}`;
  S.lastTake = { blob, name, move: curMove().name }; renderPan();
  const st = await EX.saveFile(name, blob); toast(st === 'ok' ? `Take gravado: ${name}` : 'Take gravado. O download não foi concluído; ele segue disponível em Exportar.', 5000);
  emit('take', { name, size: blob.size });
}
function addKeyframe() {
  const c = engine.camera, mm = S.take.lens || 35;
  S.take.custom.push({ t: 0, p: c.position.toArray().map((v) => +v.toFixed(3)), a: controls.target.toArray().map((v) => +v.toFixed(3)), f: mm, roll: 0 });
  const n = S.take.custom.length; S.take.custom.forEach((k, i) => (k.t = n > 1 ? i / (n - 1) : 0));
  S.take.kind = 'move'; S.take.move = 'custom'; rebuildTake(); renderPan(); renderDock(); persist(); toast(`Keyframe ${n} salvo`);
}

/* ---------- projeto 3D para fora: GLB da cena, câmera do take e fotos de carrossel ---------- */
let stepDry = null; // definido na inicialização: avança o laço num instante do take, sem desenhar
function sampleTake(fps = 24) {
  const cam = engine.camera, keep = { t: S.t, playing: S.playing, tab: S.tab, asp: cam.aspect }, asp = takeAspect();
  S.tab = 'takes'; S.take.free = false; if (!take) rebuildTake(); cam.aspect = asp;
  const n = Math.max(2, Math.round(S.take.dur * fps) + 1), P = [], Q = [], F = [], nodes = [], add = (obj, name, pos) => { if (obj) nodes.push({ obj, name, q: [], p: pos ? [] : null }); };
  add(engine.carRoot, 'AG_Carro', true); if (S.figure) add(engine.figure, 'AG_Personagem', true);
  (car.wheels || []).forEach((w, i) => { add(w, 'AG_Roda' + (i + 1) + '_esterco'); add(w.userData.spin, 'AG_Roda' + (i + 1) + '_giro'); });
  (car.parts || []).forEach((q) => add(q.pivot, 'AG_' + q.id));
  for (let i = 0; i < n; i++) { stepDry(i / (n - 1)); P.push(...cam.position.toArray()); Q.push(...cam.quaternion.toArray()); F.push(cam.fov); for (const nd of nodes) { nd.q.push(...nd.obj.quaternion.toArray()); if (nd.p) nd.p.push(...nd.obj.position.toArray()); } }
  stepDry(0); // a cena fica no primeiro quadro para a cópia
  return { fps, n, cam: { p: P, q: Q, fov: F[0], aspect: asp }, fovs: F, nodes, restore: () => { S.tab = keep.tab; S.t = keep.t; S.playing = keep.playing; seqRestore(); cam.aspect = keep.asp; cam.updateProjectionMatrix(); stepDry(S.t); layout(); renderSlate(); } };
}
async function make3D(what, withAnim) {
  let an = null; const sw = S.take.swap.on;
  try {
    if (withAnim) { S.take.swap.on = false; swEnd(); an = sampleTake(24); }
    const r = await exportGLB(engine, { car: what !== 'cenario', set: what !== 'carro', figure: what === 'cena' && S.figure, lights: what !== 'carro', anim: an });
    return { ...r, an };
  } finally { if (an) an.restore(); if (sw) { S.take.swap.on = true; prepSwap(); } }
}
function cameraData(an) {
  const [w, h] = outSize(), r5 = (v) => +v.toFixed(5), car = an.nodes[0];
  return { app: 'Altera Garage ' + API.version, take: curMove().name, unidade: 'metro', eixos: 'Y para cima, frente do carro em +X (padrão glTF)', fps: an.fps, duration: +S.take.dur.toFixed(3), width: w, height: h, aspect: S.take.aspect,
    frames: Array.from({ length: an.n }, (_, i) => ({ t: r5(i / an.fps), p: an.cam.p.slice(i * 3, i * 3 + 3).map(r5), q: an.cam.q.slice(i * 4, i * 4 + 4).map(r5), fov: +an.fovs[i].toFixed(3), carro: { p: car.p.slice(i * 3, i * 3 + 3).map(r5), q: car.q.slice(i * 4, i * 4 + 4).map(r5) } })) };
}
function carouselShots() {
  const d = engine.dims, { L, W, H } = d, hx = L / 2, hz = W / 2, asp = 1080 / 1350, sd = engine.figSide || 1, out = [];
  const box = (name, dir, mm, margin = 1.12) => out.push({ name, set: (cam) => frameBox(cam, d, dir, [0, H * 0.45, 0], asp, mm, margin) });
  const at = (name, pos, aim, mm) => out.push({ name, set: (cam) => { cam.position.set(...pos); cam.up.set(0, 1, 0); cam.lookAt(...aim); cam.fov = fovFor(mm, asp); } });
  box('01_heroi_tres_quartos', [1, 0.2, 0.85 * sd], 50); box('02_perfil', [0, 0.06, sd], 70, 1.1); box('03_traseira_tres_quartos', [-1, 0.24, 0.9 * sd], 50); box('04_frente_baixa', [1, 0.04, 0.16 * sd], 35, 1.2); box('05_de_cima', [0.55, 1, 0.55 * sd], 50, 1.15);
  at('06_roda', [hx * 0.62 + 1.25, 0.42, sd * (hz + 1.45)], [hx * 0.62 - 0.1, 0.36, sd * hz * 0.5], 70);
  at('07_farol', [hx + 1.15, H * 0.5, sd * (hz * 0.6 + 0.95)], [hx - 0.15, H * 0.48, sd * hz * 0.55], 85);
  at('08_traseira_detalhe', [-hx - 1.2, H * 0.62, sd * (hz * 0.5 + 0.9)], [-hx + 0.1, H * 0.55, sd * hz * 0.4], 85);
  return out;
}
async function carouselFiles() { const out = []; for (const sh of carouselShots()) { const c = engine.snapshot(1080, 1350, sh.set, {}); out.push({ name: `carrossel/${sh.name}.png`, data: await EX.canvasBlob(c) }); await new Promise((r) => setTimeout(r, 0)); } return out; }
const LEIAME = (m, st) => `ALTERA GARAGE · KIT DO PROJETO 3D
Carro: ${m.name}${m.credit && m.credit.author ? ' · modelo de ' + m.credit.author + (m.credit.license ? ' (' + m.credit.license + ')' : '') : ''}
Cenário: ${(STUDIOS.find((x) => x.id === S.studioId) || STUDIOS[0]).name}
Take: ${curMove().name} · ${S.take.dur} s · ${S.take.aspect}

ARQUIVOS
cena.glb        carro + cenário + personagem + luzes + a câmera do take animada (${st.tracks} trilhas). Abre em Blender, Unreal, Cinema 4D, Spline, three.js e em qualquer ferramenta que leia glTF 2.0.
carro.glb       só o carro, com pintura, rodas, placa e as peças que abrem como nós separados (AG_doorFL, AG_hood, AG_Roda1_giro...).
cenario.glb     só o cenário e as luzes, para usar com outro carro ou outro produto.
camera.json     a câmera quadro a quadro (posição, rotação em quatérnio, campo de visão) e o trajeto do carro. Metros, Y para cima.
blender_camera.py  depois de importar cena.glb no Blender, rode este script: ele acerta 24 fps, o formato e a lente quadro a quadro.
carrossel/      8 fotos 1080x1350 (4:5) do carro no cenário atual.
prompt.txt      o prompt do take para IA de vídeo.

USOS
Motion institucional: importe cena.glb, troque o carro pelo produto ou logo e mantenha AG_Camera_Take.
Cenário gamer: use cenario.glb como base e acenda as luzes emissivas no motor de destino.
Fotografia para carrossel: as 8 fotos saem prontas; para outros ângulos, abra cena.glb e renderize.
Modelo 3D completo: carro.glb.

O QUE NÃO VAI NO GLB
Reflexo espelhado do piso (vai um piso liso no lugar), céu e fundo em degradê, névoa, facho de luz, motion blur e brilho: são efeitos de tela.
O chão correndo dos takes com "carro andando" e a troca de carros no meio do take.
A lente animada: o glTF não guarda. Ela está no camera.json e o script do Blender aplica.
Modelos de terceiros seguem a licença de quem fez: confira o crédito antes de publicar.
`;

/* ---------- layout do quadro ---------- */
function layout() {
  const v = $('#view');
  /* empilhado: a prévia do take ocupa só a altura do quadro, sem faixa preta sobrando */
  if (stacked() && S.tab === 'takes') { const [qa, qh] = ASPECTS[S.take.aspect]; v.style.height = Math.round(Math.min(window.innerHeight * (uiNow() === 'tablet' ? 0.54 : 0.46), Math.max(160, (v.clientWidth - 16) * qh / qa + 16))) + 'px'; } else if (v.style.height) v.style.height = '';
  const r = v.getBoundingClientRect(); let w = r.width, h = r.height, x = 0, y = 0;
  if (S.tab === 'takes') {
    const [aw, ah] = ASPECTS[S.take.aspect], hud = S.hud && wide(), pr0 = $('#pan').getBoundingClientRect();
    const pl = hud ? Math.max(0, pr0.right - r.left) + 22 : 8, pr = hud ? r.width * 0.035 : 8, pt = hud ? 22 : 8, dk = $('#dock').getBoundingClientRect(), pb = hud ? Math.max(186, dk.height > 20 ? r.bottom - dk.top + 16 : 0) : 8;
    const sc = Math.min((r.width - pl - pr) / aw, (r.height - pt - pb) / ah);
    w = Math.max(40, Math.floor(aw * sc)); h = Math.max(40, Math.floor(ah * sc)); x = pl + (r.width - pl - pr - w) / 2; y = pt + (r.height - pt - pb - h) / 2;
    $('#dock').style.left = hud ? pl + 'px' : '';
  }
  for (const el of [engine.canvas, $('#slate')]) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  if (!S.recording) engine.setSize(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), Math.min(window.devicePixelRatio || 1, lite() ? 1.5 : 2));
  FX.size(); centerRail();
}
/* quanto empurrar o carro para a direita para ele não ficar atrás do painel */
const targetShift = () => (S.tab === 'takes' || !S.hud || !wide() || S.inside ? 0 : frameNow.sx);
const targetShiftY = () => (S.tab === 'takes' || !S.hud || !wide() || S.inside ? 0 : frameNow.sy);

/* ---------- interface ---------- */
let toastT;
function toast(msg, ms = 2600) { const t = $('#toast'); clearTimeout(toastT); if (!msg) { t.hidden = true; return; } t.textContent = msg; t.hidden = false; toastT = setTimeout(() => (t.hidden = true), ms); }
const rng = (name, label, min, max, step, val, unit = '') => `<label class="fld"><span>${label}<output id="o-${name}">${val}${unit}</output></span><input id="in-${name}" type="range" data-in="${name}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const col = (name, label, val) => `<label class="fld row"><span>${label}</span><input id="in-${name}" type="color" data-in="${name}" value="${val}"></label>`;
const tog = (act, label, on) => `<button class="tg${on ? ' on' : ''}" data-act="${act}" aria-pressed="${!!on}"><i></i>${label}</button>`;
const bar = (label, val, max, txt) => `<div class="stat"><span>${label}</span><b>${txt}</b><div class="segs" style="--p:${Math.max(0.04, Math.min(1, val / max))}"></div></div>`;
const fmtTris = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2).replace('.', ',') + ' mi' : n >= 1e3 ? Math.round(n / 1e3) + ' mil' : String(n || 0));
const num = (v, n = 2) => (+v).toFixed(n).replace('.', ',');
const swTiles = (list, cur, act) => `<div class="tiles">${list.map(([n, c]) => `<button class="tile sw${cur && cur.toLowerCase() === c ? ' on' : ''}" data-act="${act}" data-v="${c}" title="${esc(n)}" aria-label="${esc(n)}" style="--c:${c}"></button>`).join('')}</div>`;
const det = (html) => `<div class="det">${html}</div>`;
const gd = (tiles, detail) => `<div class="gd">${tiles}${det(detail)}</div>`;
const nameOf = (list, hex) => { const f = list.find(([, c]) => hex && c === hex.toLowerCase()); return f ? f[0] : hex ? 'Cor livre ' + hex : 'Original do modelo'; };

function centerRail() {
  const win = $('#win'), rail = $('#rail'), on = rail && rail.querySelector('.it.on'); if (!on) return;
  rail.style.transform = `translateX(${Math.round(win.clientWidth / 2 - (on.offsetLeft + on.offsetWidth / 2))}px)`;
}
let lastTitle = '';
function renderCarbar() { const m0 = meta(), mv = S.cruise && !!cruiseKind(); $('#carbar').innerHTML = S.tab === 'takes' ? '' : `<small>Carro</small><button class="qa" data-act="qcar" data-v="-1" aria-label="Carro anterior">‹</button><b>${esc(m0 ? m0.name : '')}</b><button class="qa" data-act="qcar" data-v="1" aria-label="Próximo carro">›</button><button class="drvb${mv ? ' on' : ''}" data-act="driving" aria-pressed="${mv}" title="Carro andando no cenário (M)"><svg viewBox="0 0 32 32">${ICONS.Carro}</svg>${mv ? 'Andando' : 'Parado'}<b>${mv ? 'ON' : 'OFF'}</b></button>`; }
function renderTop() {
  const node = MENU[S.tab], cur = S.tab === 'menu' ? node.items[S.menuIdx][0] : S.sub[S.tab];
  $('#rail').innerHTML = `<span class="dots">•••</span>${menuItems(S.tab).map(([id, n]) => `<button class="it${id === cur ? ' on' : ''}" data-act="item" data-v="${id}"${id === cur ? ' aria-current="true"' : ''}>${esc(n)}</button>`).join('')}<span class="dots">•••</span>`;
  if (lastTitle !== node.title) { lastTitle = node.title; scramble($('#ttl'), node.title); }
  document.documentElement.dataset.skin = S.skin; $('#app').dataset.tab = S.tab; $('#app').dataset.item = curItem() || '';
  $('#skinbar').innerHTML = `<small>Skin</small>${SKINS.map(([id, n, c]) => `<button class="${S.skin === id ? 'on' : ''}" data-act="skin" data-v="${id}" title="${esc(n)}" aria-label="Skin ${esc(n)}" style="--c:${c}"></button>`).join('')}<b>${esc((SKINS.find((k) => k[0] === S.skin) || SKINS[0])[1])}</b><span class="uibar" role="group" aria-label="Modo de tela"><button class="${S.ui === 'auto' ? 'on' : ''}" data-act="ui" data-v="auto" title="Tela: automático (agora ${UI_NAMES[uiNow()].toLowerCase()})"><b>AUTO</b></button>${['desktop', 'tablet', 'mobile'].map((k) => `<button class="${S.ui === k ? 'on' : ''}" data-act="ui" data-v="${k}" title="Tela: ${UI_NAMES[k]}" aria-label="Tela: ${UI_NAMES[k]}"><svg viewBox="0 0 32 32">${UI_ICONS[k]}</svg></button>`).join('')}</span>`;
  renderCarbar();
  floorMark();
  $('#tabs').innerHTML = [['menu', 'Início'], ...MENU.menu.items.filter((x) => x[0] !== 'skins')].map(([id, n]) => `<button class="${S.tab === id ? 'on' : ''}" data-act="tab" data-v="${id}"${S.tab === id ? ' aria-current="page"' : ''}><svg viewBox="0 0 32 32" aria-hidden="true">${TAB_ICONS[id]}</svg><span>${esc(n)}</span></button>`).join('');
  const H = S.tab === 'menu' ? [['Enter', 'Aceitar', 'accept']] : S.tab === 'takes' ? [['Esc', 'Voltar', 'back']] : [['Esc', 'Voltar', 'back'], ['Enter', 'Aceitar', 'accept']];
  if (S.tab === 'takes') H.push(['Espaço', 'Reproduzir', 'play'], ['R', 'Gravar', 'rec'], ['M', carMoving() ? 'Parar o carro' : 'Carro andando', 'driving'], ['B', 'Motion blur', 'blur']);
  else H.push(['M', S.cruise ? 'Parar o carro' : 'Carro andando', 'driving']);
  if (S.tab === 'garagem' || S.tab === 'menu') H.push(['↑↓', 'Trocar carro', 'nextcar']);
  if (S.tab !== 'takes') H.push(['C', 'Trocar cenário', 'nextstudio']);
  H.push(['H', 'Ocultar menu', 'hud']);
  $('#hints').innerHTML = H.map(([k, l, a]) => `<button class="hint" data-act="${a}"><kbd>${k}</kbd>${l}</button>`).join('');
  requestAnimationFrame(centerRail);
}

function panGaragem(it) {
  const m = meta(), d = engine.dims, st = m.stats || {}, glb = m.kind === 'glb';
  if (it === 'carros') {
    const tiles = `<div class="tiles cars">${S.cars.map((c) => `<button class="tile${c.id === S.sel ? ' on' : ''}" data-act="car" data-car="${c.id}" data-v="${c.id}" title="${esc(c.name)}"><img alt="" src="${c.thumb || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='}"><small>${esc(c.name)}</small></button>`).join('')}<button class="tile add" data-act="import" title="Importar GLB">+</button></div>`;
    return gd(tiles, `<h2>${esc(m.name)}</h2><p class="tier">${glb ? 'GLB importado' : 'Conceito ALTERA'}</p><p class="kind">${esc(m.cls)}</p>
      <h3>Modelo</h3><div class="box">${fmtTris(st.tris)} triângulos · ${st.mats ?? '–'} materiais</div>
      ${glb ? '' : bar('Potência', st.power, 900, st.power + ' cv') + bar('0–100 km/h', 7 - st.accel, 5, num(st.accel, 1) + ' s') + bar('Peso', 2600 - st.weight, 1400, st.weight + ' kg')}
      <dl class="kv"><dt>Comprimento</dt><dd>${num(d.L)} m</dd><dt>Largura</dt><dd>${num(d.W)} m</dd><dt>Altura</dt><dd>${num(d.H)} m</dd>${glb ? `<dt>Arquivo</dt><dd>${m.size ? num(m.size / 1048576, 1) + ' MB' : '–'}</dd>` : ''}<dt>Licença</dt><dd>${esc(m.credit.license || 'não informada')}</dd></dl>
      ${glb ? '' : '<p class="note">Desempenho fictício, só para preencher a ficha.</p>'}`);
  }
  if (it === 'importar') return det(`<h2>Importar GLB</h2><p class="note">Arraste arquivos <b>.glb</b> para qualquer lugar da tela, ou escolha pelo botão. O modelo é centralizado, apoiado no chão e ajustado à escala de um carro.</p><div class="acts"><button class="btn pri" data-act="import">Escolher arquivo</button></div><p class="note">O arquivo fica guardado só neste navegador e nesta página: outra cópia do HTML, outro navegador ou uma limpeza de dados começa sem ele. Hoje há <b>${S.cars.filter((c) => c.kind === 'glb').length}</b> modelo(s) importado(s) na garagem.</p><p class="note">Para os carros ficarem fixos no seu servidor, ponha os <b>.glb</b> numa pasta <code>models/</code> ao lado do HTML, com um <code>models/index.json</code> listando os arquivos, por exemplo <code>["porsche.glb", "bmw.glb"]</code>. Eles entram sozinhos na garagem de quem abrir. Para levar a outro computador, use Exportar › Biblioteca com modelos.</p>`);
  if (it === 'creditos') return det(`<h2>Créditos</h2>${glb ? `<label class="fld"><span>Nome</span><input type="text" data-in="c-name" value="${esc(m.name)}"></label><label class="fld"><span>Autor</span><input type="text" data-in="c-author" value="${esc(m.credit.author)}" placeholder="quem publicou"></label><label class="fld"><span>Licença</span><input type="text" data-in="c-license" value="${esc(m.credit.license)}" placeholder="ex.: CC BY 4.0"></label><label class="fld"><span>Fonte</span><input type="text" data-in="c-source" value="${esc(m.credit.source)}" placeholder="link da página"></label><p class="note">Modelos CC BY exigem crédito ao autor onde o conteúdo for publicado.</p>` : '<p class="note">Os carros conceito são gerados pelo próprio programa e não exigem crédito. Créditos editáveis aparecem nos modelos importados.</p>'}`);
  return det(`<h2>Ajustar modelo</h2>${glb ? `<p class="note">Use quando a frente do modelo vier apontando para o lado errado. Os movimentos de câmera consideram a frente virada para a mesma direção dos carros conceito.</p><div class="acts"><button class="btn" data-act="yaw">Girar frente 90°</button><button class="btn warn" data-act="remove">Remover da garagem</button></div>` : '<p class="note">Carros conceito já vêm alinhados. Este ajuste vale para modelos importados.</p>'}`);
}
function panOficina(it) {
  const m = meta(), s = m.setup, glb = m.kind === 'glb';
  const orig = (k) => (glb ? `<div class="acts"><button class="btn${s[k] == null ? ' on' : ''}" data-act="orig" data-v="${k}">Manter original</button></div>` : '');
  if (it === 'pintura') return gd(swTiles(PAINTS, s.paint, 'paint'), `<h2>${esc(nameOf(PAINTS, s.paint))}</h2><p class="tier">${esc((FINISHES[s.finish] || FINISHES.metalica).name)}</p><h3>Cor livre</h3>${col('paint', 'Escolher', s.paint || '#7a0c16')}${orig('paint')}${glb && !car.byRole('paint').length ? '<p class="note">Nenhum material deste modelo foi reconhecido como pintura. Marque um em Materiais.</p>' : ''}`);
  if (it === 'acabamento') return det(`<h2>Acabamento</h2><div class="menu">${Object.entries(FINISHES).map(([id, f]) => `<button class="mi${s.finish === id ? ' on' : ''}" data-act="finish" data-v="${id}"><span>${f.name}</span></button>`).join('')}</div>${glb ? `<div class="acts"><button class="btn${s.finishSet || s.paint ? '' : ' on'}" data-act="finishorig">Acabamento do modelo</button></div><p class="note">O acabamento vale com a cor original ou com a cor escolhida em Pintura. Modelo que vem com a pintura fosca, sem verniz, já abre com verniz de carro; para deixar fosco de propósito, escolha Fosca.</p>` : ''}`);
  if (it === 'rodas') return gd(swTiles(RIMS, s.rim, 'rim'), `<h2>${esc(nameOf(RIMS, s.rim))}</h2><p class="tier">Rodas</p>${col('rim', 'Cor livre', s.rim || '#101012')}${orig('rim')}`);
  if (it === 'pincas') return gd(swTiles(CALIPERS, s.caliper, 'caliper'), `<h2>${esc(nameOf(CALIPERS, s.caliper))}</h2><p class="tier">Pinças de freio</p>${col('caliper', 'Cor livre', s.caliper || '#c1121f')}${orig('caliper')}`);
  if (it === 'vidros') return det(`<h2>Vidros</h2>${rng('tint', 'Opacidade', 0.15, 1, 0.01, s.tint ?? 0.6)}${orig('tint')}`);
  if (it === 'luzes') {
    const lt = S.lights, lp = car && car.lamps, n = lp ? lp.list : { head: [], tail: [], cabin: [] }, short = (a) => a.slice(0, 4).map((x) => esc(String(x).replace(/^[A-Za-z]+_[A-Za-z0-9]+RewardRecycled_20\d\d/, '').slice(0, 26))).join(', ') + (a.length > 4 ? ' e mais ' + (a.length - 4) : '');
    const cols = [['#ffe6c4', 'Branco quente'], ['#dfeaff', 'Branco frio'], ['#58b8ff', 'Azul'], ['#ff2a2a', 'Vermelho'], ['#ff9a2a', 'Âmbar'], ['#a35cff', 'Roxo']];
    return det(`<h2>Luzes</h2><p class="tier">${lp ? `Faróis ${lp.head ? 'achados' : 'não achados'} · lanternas ${lp.tail ? 'achadas' : 'não achadas'} · interior ${lp.cabin ? 'com telas' : 'só a luz da cabine'}` : 'Carro conceito: faróis e lanternas fixos'}</p>
      <div class="tgs">${tog('lt-head', 'Faróis', lt.head)}${tog('lt-tail', 'Lanternas', lt.tail)}${tog('lt-cabin', 'Luz interna', lt.cabin)}${tog('lt-beam', 'Luz projetada no chão', lt.beam)}</div>
      ${rng('lt-k', 'Intensidade', 30, 250, 5, Math.round(lt.k * 100), '%')}
      <h3>Cor da luz interna</h3><div class="swl">${cols.map(([c, nm]) => `<button class="${lt.cabinColor === c ? 'on' : ''}" data-act="lt-color" data-v="${c}" title="${nm}" aria-label="${nm}" style="--c:${c}"></button>`).join('')}</div>
      <div class="seg">${[['front', 'Ver dianteira'], ['rear', 'Ver traseira']].map(([id, nm]) => `<button class="${S.lightView === id ? 'on' : ''}" data-act="lt-view" data-v="${id}">${nm}</button>`).join('')}</div>
      ${lp ? `<h3>Neste carro</h3><dl class="kv"><dt>Faróis</dt><dd>${n.head.length ? short(n.head) : 'nenhum material de farol'}</dd><dt>Lanternas</dt><dd>${n.tail.length ? short(n.tail) : 'nenhum material de lanterna'}</dd><dt>Interior</dt><dd>${n.cabin.length ? short(n.cabin) : 'sem tela ou luz ambiente no modelo'}</dd></dl>` : ''}
      <p class="note">Cada modelo guarda as luzes de um jeito. Aqui os faróis, as lanternas e as telas são achados pelo nome do material, pelo que o arquivo já traz aceso e pelo lugar da peça: frente acende branca, traseira vermelha, setas e ré ficam apagadas. Se alguma peça ficou de fora ou acendeu errado, diga o que ela é em Oficina › Materiais (Farol, Lanterna ou Luz): o carro recarrega com a correção. A luz projetada (feixe dos faróis, brilho da traseira e luz da cabine) aparece mais à noite${lite() ? '; no tablet e no celular ela fica desligada nas animações leves' : ''}. Tecla L liga e desliga tudo.</p>`);
  }
  if (it === 'placa') {
    const pl = S.plate, c = plCfg(m), r = plate.res || { fy: 0.4, ry: 0.6 };
    return det(`<h2>Placa</h2><p class="tier">${pl.src === 'text' ? 'Texto · ' + (PLATE_STYLES[pl.style] || PLATE_STYLES.escuro)[0] : pl.src === 'custom' ? 'Imagem enviada' : 'GO-X padrão'}</p>
      ${plate.url ? `<img class="plprev" alt="Arte da placa atual" src="${plate.url}">` : ''}
      <div class="seg">${[['gox', 'GO-X'], ['custom', 'Enviar imagem'], ['text', 'Escrever']].map(([id, n]) => `<button class="${pl.src === id ? 'on' : ''}" data-act="plsrc" data-v="${id}">${n}</button>`).join('')}</div>
      ${pl.src === 'custom' ? '<div class="acts"><button class="btn pri" data-act="plimg">Trocar imagem</button></div><p class="note tight">Mande a arte da placa de frente, sobre fundo liso ou transparente. O recorte é automático.</p>' : ''}
      ${pl.src === 'text' ? `<label class="fld"><span>O que vai escrito</span><input type="text" maxlength="12" data-in="pl-text" value="${esc(pl.text)}"></label><div class="seg">${Object.entries(PLATE_STYLES).map(([id, v]) => `<button class="${pl.style === id ? 'on' : ''}" data-act="plstyle" data-v="${id}">${v[0]}</button>`).join('')}</div>` : ''}
      <h3>Neste carro</h3><div class="tgs">${tog('plfront', 'Dianteira', c.front)}${tog('plrear', 'Traseira', c.rear)}</div>
      ${rng('pl-fy', 'Altura dianteira', 10, 130, 1, Math.round((c.fy ?? r.fy) * 100), ' cm')}${rng('pl-ry', 'Altura traseira', 10, 150, 1, Math.round((c.ry ?? r.ry) * 100), ' cm')}${rng('pl-size', 'Tamanho', 60, 150, 1, Math.round(c.size * 100), '%')}${rng('pl-out', 'Afastar da lataria', -40, 80, 1, Math.round(c.out * 1000), ' mm')}
      <div class="seg">${[['rear', 'Ver traseira'], ['front', 'Ver dianteira']].map(([id, n]) => `<button class="${S.plateView === id ? 'on' : ''}" data-act="plview" data-v="${id}">${n}</button>`).join('')}</div>
      <div class="acts"><button class="btn" data-act="plauto">Posição automática</button></div>
      <p class="note">A placa é uma peça 3D encostada na lataria: a posição é medida no próprio modelo e ela acompanha a inclinação da superfície${glb ? '. Se o modelo já traz uma placa na textura, a nova fica por cima' : ''}. A arte vale para todos os carros; altura e tamanho ficam guardados por carro.</p>`);
  }
  if (it === 'pecas') {
    const ws = car.wheels, ps = car.parts || [], marks = (m.rig && m.rig.manual) || [], amt = Math.round((s.openAmt ?? 1) * 100);
    const pick = pickSel ? `<div class="box">${esc(pickSel.name || 'peça sem nome')} · ${pickCount(pickSel)} malha(s)</div><div class="acts"><button class="btn" data-act="pickup">Pegar o grupo acima</button><button class="btn" data-act="pickoff">Cancelar</button></div><div class="menu">${Object.entries(PART_NAMES).map(([id, n]) => `<button class="mi" data-act="mark" data-v="${id}"><span>É: ${n}</span></button>`).join('')}<button class="mi" data-act="mark" data-v="none"><span>Não é peça móvel (tirar)</span></button></div>` : `<div class="acts"><button class="btn${pickOn ? ' on' : ''}" data-act="pick">${pickOn ? 'Clique na peça, no carro…' : 'Marcar peça no carro'}</button></div>`;
    return det(`<h2>Abrir e girar</h2><p class="tier">${glb ? `${ws ? ws.length : 0} roda(s) · ${ps.length} peça(s) que abrem` : 'Carro conceito'}</p>
      <h3>Rodas</h3>${ws ? `<div class="tgs">${tog('driving', 'Carro andando (rodas giram, chão corre)', S.cruise)}</div>${rng('speed', 'Velocidade', 5, 200, 5, S.take.speed, ' km/h')}${rng('steer', 'Esterçar', -35, 35, 1, S.steer || 0, '°')}<p class="note tight">Raio medido: ${num(ws[0].userData.r || 0.35)} m. As rodas ficam paradas até você ligar o carro andando, aqui, no Estúdio ou com a tecla M.</p>` : '<p class="note">Não consegui separar as rodas deste modelo: elas vieram fundidas com a carroceria.</p>'}
      <h3>Portas, capô e porta-malas</h3>${ps.length ? `<div class="tgs">${ps.map((p) => `<button class="tg${p.target > 0.5 ? ' on' : ''}" data-act="part" data-v="${p.id}" aria-pressed="${p.target > 0.5}"><i></i>${p.name}</button>`).join('')}</div><div class="acts"><button class="btn pri" data-act="partsall" data-v="1">Abrir tudo</button><button class="btn" data-act="partsall" data-v="0">Fechar tudo</button></div>${rng('partamt', 'Abertura', 20, 130, 5, amt, '%')}<div class="acts">${ps.map((p) => `<button class="btn" data-act="partflip" data-v="${p.id}" title="Use se a peça abrir pelo lado errado">Inverter ${p.name.toLowerCase()}</button>`).join('')}</div>` : `<p class="note">${glb ? 'Neste modelo nenhuma peça veio separada com nome de porta, capô ou porta-malas. Marque à mão abaixo: clique na peça e diga o que ela é.' : 'Os carros conceito são uma peça só: as rodas giram e esterçam, mas portas e tampas não abrem. Isso vale para os modelos importados.'}</p>`}
      ${glb ? `<h3>Marcar à mão</h3>${pick}${marks.length ? `<div class="menu">${marks.map((mk, i) => `<button class="mi" data-act="unmark" data-v="${i}"><span>${esc(mk.flip ? 'Dobradiça invertida: ' + (PART_NAMES[mk.type] || mk.type) : (PART_NAMES[mk.type] || 'Fora das peças') + ' · ' + (mk.label || mk.path))}</span><b>remover</b></button>`).join('')}</div>` : ''}<p class="note">O que abre depende de como o modelo foi feito: só dá para abrir a porta que veio como peça separada. As rodas são achadas pela forma, mesmo sem nome.</p>` : ''}`);
  }
  if (it === 'interior') {
    const st = seatOf(m);
    return det(`<h2>Entrar no carro</h2><p class="tier">${S.inside ? 'Você está dentro · arraste para olhar em volta' : 'Do lado de fora'}</p>
      <div class="seg">${[['driver', 'Motorista'], ['pass', 'Passageiro'], ['rear', 'Banco de trás']].map(([id, n]) => `<button class="${S.inside === id ? 'on' : ''}" data-act="inside" data-v="${id}">${n}</button>`).join('')}</div>
      ${S.inside ? '<div class="acts"><button class="btn pri" data-act="outside">Sair do carro</button></div>' : ''}
      ${rng('seat-x', 'Frente / trás', -80, 80, 1, st.x, ' cm')}${rng('seat-y', 'Altura dos olhos', -40, 40, 1, st.y, ' cm')}${rng('seat-z', 'Para o lado', -40, 40, 1, st.z, ' cm')}${rng('seat-mm', 'Lente', 10, 35, 1, st.mm, ' mm')}
      <p class="note">A câmera vai para a altura dos olhos de quem senta. Como cada modelo tem o banco num lugar, acerte com os controles: eles ficam guardados por carro. ${glb ? 'Só há o que ver se o modelo tiver cabine.' : 'Os carros conceito não têm cabine: use um modelo importado.'} Para chegar por fora e entrar em um take, use Takes › FPV › Entrando pela porta.</p>`);
  }
  return det(`<h2>Materiais</h2>${glb ? `<p class="note">Diga o que é cada material para a pintura, as rodas e o modo clay acertarem as peças.</p><div class="mats">${car.materials.map((mt, i) => `<label class="mat"><i style="background:#${(mt.color ? mt.color.getHexString() : '888888')}"></i><span title="${esc(mt.name)}">${esc(mt.name || 'sem nome ' + (i + 1))}</span><select data-in="role" data-i="${i}">${Object.entries(ROLE_NAMES).map(([r, n]) => `<option value="${r}"${car.roles[mt.uuid] === r ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}</div>` : '<p class="note">Carros conceito já vêm com pintura, vidro, rodas e luzes separados.</p>'}`);
}
function panEstudio(it) {
  const st = engine.studio;
  if (it === 'fotos') return panFotos();
  if (it === 'cenario') {
    const p = STUDIOS.find((x) => x.id === S.studioId) || STUDIOS[0];
    const tiles = `<div class="tiles">${STUDIOS.map((x) => `<button class="tile${x.id === S.studioId ? ' on' : ''}" data-act="studio" data-v="${x.id}" title="${esc(x.name)}" style="background:linear-gradient(${x.top} 0 42%, ${x.horizon} 42% 60%, ${x.floor} 60%)"><small>${esc({ loja: 'Loja · pista', loja_entrega: 'Loja · entrega', loja_chegada: 'Loja · chegada', loja_vitrine: 'Loja · vitrine', loja_posto: 'Loja · posto', loja_showroom: 'Loja · showroom', loja_salao: 'Loja · salão', loja_noite: 'Loja · noite', gox: 'Estúdio GO-X', chumbo: 'Chumbo', azul: 'Azul', drift: 'Drift', tubos: 'Tubos LED', previz: 'Previz' }[x.id] || x.name.split(' ')[0])}</small></button>`).join('')}</div>`;
    return gd(tiles, `<h2>${esc(p.name)}</h2><p class="tier">${p.mode === 'clay' ? 'Previz' : 'Realista'}</p><p class="kind">${esc(p.note)}</p><h3>Piso</h3><div class="box">${p.reflect > 0.3 ? 'Molhado, com reflexo' : p.reflect > 0.02 ? 'Reflexo leve' : 'Fosco'}${p.platform ? ' · com plataforma' : ''}</div><dl class="kv"><dt>Luz principal</dt><dd>${num(p.key.i, 1)}</dd><dt>Contraluz</dt><dd>${p.rim.i ? p.rim.c : 'desligada'}</dd><dt>Caixas de luz</dt><dd>${p.boxes.length}</dd></dl><h3>Carro no cenário</h3><div class="seg"><button class="${S.cruise ? '' : 'on'}" data-act="cruise" data-v="0">Parado</button><button class="${S.cruise ? 'on' : ''}" data-act="cruise" data-v="1">Em movimento</button></div>${S.cruise ? rng('speed', 'Velocidade', 5, 200, 5, S.take.speed, ' km/h') : ''}<p class="note tight">Em movimento, o cenário reage: na pista em anel da Loja GO-X o carro dá a volta de verdade e a câmera vai junto; na ponte, no autódromo, na rua, na avenida, no hangar e no estacionamento o cenário corre; nos estúdios o piso corre. Trocar de carro fora dos takes faz o atual sair andando e o próximo chegar por trás. O personagem que está ao lado do carro sai de cena. Tecla M em qualquer tela.</p>`);
  }
  if (it === 'luz') return det(`<h2>Luz</h2>${rng('exposure', 'Exposição', 0.3, 2, 0.01, st.exposure)}${rng('keyi', 'Luz principal', 0, 5, 0.05, st.key.i)}${rng('envrot', 'Girar luzes', 0, 360, 1, Math.round(THREE.MathUtils.radToDeg(engine.envRot)), '°')}${rng('rimi', 'Contraluz', 0, 60, 1, st.rim.i)}${col('rimc', 'Cor da contraluz', st.rim.c)}${rng('bloom', 'Brilho das luzes', 0, 1.2, 0.01, st.bloom)}`);
  if (it === 'piso') return det(`<h2>Piso e fundo</h2>${rng('reflect', 'Reflexo do piso', 0, 0.9, 0.01, st.reflect)}<div class="cols3">${col('top', 'Teto', st.top)}${col('horizon', 'Horizonte', st.horizon)}${col('floor', 'Piso', st.floor)}</div><div class="tgs">${tog('platform', 'Plataforma', st.platform)}</div>`);
  if (it === 'modo') return det(`<h2>Modo de render</h2><div class="seg">${[['real', 'Realista'], ['clay', 'Clay'], ['wire', 'Aramado']].map(([id, n]) => `<button class="${S.mode === id ? 'on' : ''}" data-act="mode" data-v="${id}">${n}</button>`).join('')}</div><p class="note">Clay deixa tudo fosco e de uma cor só: é o visual de previz usado como referência de movimento para a IA de vídeo.</p>`);
  if (it === 'cenas') {
    const sc = SCENES.find((x) => x.id === S.scene), tiles = `<div class="tiles big">${SCENES.map((x) => refTile('scene', x.id, x.id === S.scene, x.name, x.ref, x.loja ? ICONS.Loja : ICONS.Cena)).join('')}</div>`;
    if (!sc) return gd(tiles, `<h2>Cenas prontas</h2><p class="tier">${SCENES.length} montagens</p><p class="note">Cada cena refaz uma imagem da biblioteca de referências de pose da GO-X: pose do manequim, cenário, luz vindo de trás à esquerda, ângulo e lente, mais um movimento de câmera. Escolha uma para montar tudo de uma vez; depois ajuste em Personagem, Cenário e Luz.</p>`);
    const po = POSES.find((x) => x.id === sc.pose) || POSES[0], sd = STUDIOS.find((x) => x.id === sc.studio) || STUDIOS[0], mvn = sc.take ? (MOVES.find((x) => x.id === sc.take) || {}).name : MOVE_PT[sc.cam.move] || sc.cam.move;
    return gd(tiles, `<h2>${esc(sc.name)}</h2><p class="tier">${sc.ref ? 'Ref. ' + sc.ref + ' da biblioteca de poses' : sc.loja ? 'Loja GO-X' : 'Cenário de rua'}</p><p class="kind">${esc(sc.note)}</p>
      <dl class="kv"><dt>Pose</dt><dd>${esc(po.name)}</dd><dt>Cenário e luz</dt><dd>${esc(sd.name)}</dd><dt>Ângulo</dt><dd>${esc(PART_PT[sc.cam.part] || '')} · ${sc.cam.mm} mm · ${num(sc.cam.h, 1)} m do chão</dd><dt>Movimento</dt><dd>${esc(mvn)}</dd></dl>
      <div class="acts"><button class="btn pri" data-act="sceneplay">Tocar movimento</button><button class="btn" data-act="figside">Trocar lado</button></div>
      <p class="note tight">O botão leva para Takes com este enquadramento em movimento, em 9:16, pronto para gravar.${sc.interior ? ' Cena de interior: use um modelo GLB que tenha cabine.' : ''}</p>`);
  }
  if (it === 'personagem') {
    const f = engine.figState, po = POSES.find((x) => x.id === f.pose) || POSES[0];
    const tiles = `<div class="tiles big">${POSES.map((x) => refTile('pose', x.id, S.figure && x.id === f.pose, x.name, x.ref, ICONS.Pose)).join('')}</div>`;
    return gd(tiles, `<h2>${esc(po.name)}</h2><p class="tier">${po.ref ? 'Ref. ' + po.ref + ' da biblioteca de poses' : 'Pose livre'}</p>
      <div class="tgs">${tog('figure', 'Mostrar', S.figure)}${tog('uniform', 'Uniforme', S.uniform)}</div>
      <div class="acts"><button class="btn" data-act="figside">Trocar lado</button><button class="btn" data-act="figreset">Zerar ajustes</button></div>
      ${rng('fig-along', 'Ao longo do carro', -100, 100, 1, Math.round(f.along * 100), '%')}${rng('fig-dist', 'Afastar do carro', -20, 200, 1, Math.round(f.dist * 100), ' cm')}${rng('fig-yaw', 'Girar o corpo', -180, 180, 1, Math.round(f.yaw || 0), '°')}
      <h3>Vai para o prompt</h3><p class="note tight">${esc(po.en)}</p>
      <p class="note">Manequim no padrão da biblioteca: corpo branco brilhante sem rosto, tricô azul-marinho, calça preta e tênis branco. O apoio (porta, capô, traseira, teto) é medido na lataria do carro atual.</p>`);
  }
  return det(`<h2>Fundo por imagem</h2><p class="note">Imagem panorâmica 2:1 (equirretangular). Ela vira o fundo e também a fonte de luz e reflexo.</p><div class="acts"><button class="btn" data-act="backplate">Carregar imagem</button>${engine.backplate ? '<button class="btn warn" data-act="nobackplate">Remover</button>' : ''}</div>`);
}
/* Takes › Movimento: câmera, FPV, carro e rig são o mesmo tipo de coisa (o que se mexe no take), então ficam num item só, com um seletor no alto */
const MV_GROUPS = [['camera', 'Câmera'], ['fpv', 'FPV'], ['carro', 'Carro'], ['rig', 'Rig']];
const grpOf = (m) => (!m ? 'camera' : m.group === 'FPV' ? 'fpv' : m.group === 'Rig' ? 'rig' : m.group === 'Carro' ? 'carro' : 'camera');
const mvGroup = () => (MV_GROUPS.some(([id]) => id === S.take.grp) ? S.take.grp : grpOf(curMove()));
const mvList = (g = mvGroup()) => { const order = ['Órbita', 'Eixo', 'Dolly', 'Grua', 'Panorâmica', 'Zoom', 'Detalhe', 'Travada'];
  return g === 'camera' ? MOVES.filter((m) => !['FPV', 'Rig', 'Carro', 'Troca'].includes(m.group)).sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group)) : MOVES.filter((m) => grpOf(m) === g && m.group !== 'Troca'); };
let tileHead = '';
function moveTiles(list) {
  const tk = S.take;
  return `<div class="tiles">${tileHead}${list.map((x) => `<button class="tile${!isSeq() && tk.move === x.id ? ' on' : ''}" data-act="move" data-v="${x.id}" title="${esc(x.name)}"><svg viewBox="0 0 32 32">${ICONS[x.group] || ICONS.Eixo}</svg><small>${esc(x.name)}</small></button>`).join('')}</div>`;
}
function panTakes(it) {
  tileHead = '';
  if (it === 'movimento') { const g = mvGroup(); tileHead = `<div class="seg mvg">${MV_GROUPS.map(([id, n]) => `<button class="${g === id ? 'on' : ''}" data-act="mvgroup" data-v="${id}">${n}<i>${mvList(id).length + (id === 'camera' ? 1 : 0)}</i></button>`).join('')}</div>`; if (g !== 'camera') it = g; }
  const tk = S.take, mv = curMove(), [ow, oh] = outSize(), lensNow = tk.lens || (take && take.keys[0] ? take.keys[0].f : mv.lens);
  const varRow = canVary(mv) ? `<h3>Variação do voo</h3><div class="seg">${VARIANTS.map(([n], i) => `<button class="${(tk.variant || 0) === i ? 'on' : ''}" data-act="variant" data-v="${i}"${(mv.novar && i && i !== 4) || (mv.tight && (i === 2 || i === 3)) ? ' disabled' : ''}>${n}</button>`).join('')}</div>` : '';
  const moveDet = () => `${varRow}<h2>${esc(mv.name)}${canVary(mv) && tk.variant ? ' · ' + VARIANTS[tk.variant][0].toLowerCase() : ''}</h2><p class="tier">${esc(mv.group)}</p><p class="kind">${isSeq() ? `${take.shots.length} planos com corte seco` : 'Take único, sem cortes'}</p><h3>Duração e lente</h3><div class="box">${num(tk.dur, 1)} s · ${lensNow} mm · ${tk.aspect}</div><dl class="kv"><dt>${isSeq() ? 'Planos' : 'Keyframes'}</dt><dd>${take ? take.keys.length : 0}</dd><dt>Saída</dt><dd>${ow}×${oh}</dd>${take && take.safe && take.safe.n ? '<dt>Percurso</dt><dd>desviado do cenário</dd>' : ''}</dl>${!isSeq() && mv.id !== 'custom' && MOVES.some((q) => q.id === mv.id) ? `<div class="acts"><button class="btn" data-act="cbaddcur">＋ Adicionar à combinação${myCombo('my:' + S.take.cbSel) ? ' “' + esc(myCombo('my:' + S.take.cbSel).name) + '”' : ''}</button></div>` : ''}<h3>Descrição</h3><p class="note">${esc(mv.desc)}</p>`;
  if (it === 'passeio') { const ti = tourInfo(), on = tk.kind === 'move' && tk.move === 'menu_tour';
    return det(`<h2>Passeio do menu</h2><p class="tier">Take completo · ${num(tk.dur, 1)} s · ${tk.aspect}</p><p class="note">A câmera passa pelos ângulos de cada seção do menu, um atrás do outro, contornando o carro, e volta ao começo. Roda sem a interface, do início ao fim.</p>
      <div class="acts"><button class="btn pri" data-act="tour">Assistir sem interface</button><button class="btn" data-act="tourrec">Gravar vídeo</button></div>
      <h3>Paradas</h3><p class="note">${MENU_STOPS.slice(0, -1).map((n, i) => `${i + 1}. ${esc(n)}`).join(' · ')}</p>
      <dl class="kv"><dt>Saída</dt><dd>${ow}×${oh} · ${tk.fps} fps</dd><dt>Cenário</dt><dd>${esc(engine.studio.name)}</dd><dt>Percurso</dt><dd>${on && ti ? (ti.n ? 'desviado de objetos do cenário' : 'livre') : '—'}</dd></dl>
      <p class="note">O percurso é medido no cenário aberto: onde há poste, palmeira ou parede no caminho, a câmera passa por dentro, mais perto do carro. Formato e resolução em Formato e Gravação. Atalho: tecla P.</p>`); }
  if (it === 'movimento') return gd(moveTiles([...mvList('camera'), { id: 'custom', group: 'Livre', name: 'Meu trajeto' }, ...(Array.isArray(tk.fotoKeys) && tk.fotoKeys.length ? [{ id: 'foto', group: 'Livre', name: 'Da foto' }] : [])]), moveDet());
  if (it === 'rig') return gd(moveTiles(MOVES.filter((m) => m.group === 'Rig')), `${moveDet()}<p class="note">Câmera presa ao carro: o carro anda, a câmera não se mexe em relação a ele. O chão e o teto correm melhor nos cenários com textura (Hangar hexagonal, Rua noturna, Estacionamento). As rodas giram nos carros conceito.</p>`);
  if (it === 'carro') return gd(moveTiles(MOVES.filter((m) => m.group === 'Carro')), `<h2>Carro em movimento</h2><p class="tier">${carMoving() ? 'Em movimento' + (drivingOn() ? ' · ' + tk.speed + ' km/h' : '') : halted() ? 'Parado por você: nada move o carro' : 'Parado'}</p><div class="tgs">${tog('driving', 'Carro em movimento', carMoving())}</div>${rng('speed', 'Velocidade', 5, 200, 5, tk.speed, ' km/h')}<p class="note tight">Um interruptor só, o mesmo do rodapé e da tecla M. Ligado, o carro anda em qualquer movimento de câmera, FPV ou combinação: o chão e o cenário correm, as rodas giram. Desligado, o carro fica parado e as rodas não giram, mesmo nos takes de Rig e nos takes em que o próprio carro se move. Escolher um take de Rig ou um dos takes acima liga de novo.</p></div><div class="det">${moveDet()}<p class="note">Nos takes acima quem faz a ação é o próprio carro: cai, entra, sai, gira, passa e derrapa. A câmera fica travada ou só acompanha no tripé. Rodas giram e esterçam nos carros conceito. O personagem sai de cena com o carro em movimento.</p>`);
  if (it === 'cenas') {
    const sc = SCENES.find((x) => x.id === S.scene), playing = sc && String(tk.move) === (sc.take || 'cena:' + sc.id) && !isSeq();
    const lj = SCENES.filter((x) => x.loja), rf = SCENES.filter((x) => !x.loja), tl = (x) => refTile('scene', x.id, x.id === S.scene, x.name.replace('Loja: ', ''), x.ref, x.loja ? ICONS.Loja : ICONS.Cena);
    const tiles = `<div class="tiles big"><h4 class="tgrp">Loja GO-X <i>${lj.length}</i></h4>${lj.map(tl).join('')}<h4 class="tgrp">Referências <i>${rf.length}</i></h4>${rf.map(tl).join('')}</div>`;
    return gd(tiles, sc ? `<h2>${esc(sc.name)}</h2><p class="tier">${playing ? 'Cenário e câmera deste local' : 'Cenário montado · a câmera continua a do take atual'}</p><div class="acts">${playing ? '' : `<button class="btn pri" data-act="scenetake" data-v="${sc.id}">Usar também a câmera deste cenário</button>`}</div>${moveDet()}<dl class="kv"><dt>Pose</dt><dd>${esc((POSES.find((x) => x.id === sc.pose) || POSES[0]).name)}</dd><dt>Cenário</dt><dd>${esc((STUDIOS.find((x) => x.id === sc.studio) || STUDIOS[0]).name)}</dd><dt>Ângulo</dt><dd>${esc(PART_PT[sc.cam.part] || '')} · ${sc.cam.mm} mm · ${num(sc.cam.h, 1)} m do chão</dd></dl>` : `<h2>Cenários prontos</h2><p class="tier">${lj.length} locais da loja · ${rf.length} referências</p><p class="note">Dois blocos: os locais da Loja GO-X (fachada, torre, entrega, showroom, posto...) e as referências de pose em estúdio e rua. As voltas do carro na pista em anel ficam em Movimento › Carro. Clicar num cenário monta o lugar, a pose e a luz dele e mantém o movimento de câmera que você já escolheu (um voo FPV, um rig, uma combinação). Se quiser o ângulo original da imagem, use o botão "Usar também a câmera".</p>`);
  }
  if (it === 'fpv') return gd(moveTiles(MOVES.filter((m) => m.group === 'FPV')), `${moveDet()}<p class="note">Cada voo é uma família: escolha o voo e depois a variação (espelhado, rasante, aberto ou reverso). São ${MOVES.filter((m) => m.group === 'FPV').length} voos e até 5 variações de cada. Para voar em volta do carro em movimento, troque a Ação do carro no rodapé. Saem em 9:16 por padrão.</p>`);
  if (it === 'combos') {
    const st = curStyle(), mine = myList(), ico = (x) => (x.fpv ? ICONS.FPV : ICONS['Combinação']);
    const tiles = `<div class="tiles"><h4 class="tgrp">Minhas <i>${mine.length}</i></h4><button class="tile add" data-act="cbnew" title="Nova combinação"><svg viewBox="0 0 32 32"><path d="M16 7v18M7 16h18"/></svg><small>Nova</small></button>${mine.map((c) => `<button class="tile${isSeq() && tk.style === 'my:' + c.id ? ' on' : ''}" data-act="style" data-v="my:${c.id}" title="${esc(c.name)}"><svg viewBox="0 0 32 32">${ICONS['Combinação']}</svg><small>${esc(c.name)}</small></button>`).join('')}<h4 class="tgrp">Prontas <i>${STYLES.length}</i></h4>${STYLES.map((x) => `<button class="tile${isSeq() && tk.style === x.id ? ' on' : ''}" data-act="style" data-v="${x.id}" title="${esc(x.name)}"><svg viewBox="0 0 32 32">${ico(x)}</svg><small>${esc(x.name)}</small></button>`).join('')}</div>`;
    if (isSeq() && st.my) { const c = st.my, opt = MV_GROUPS.map(([g, n]) => `<optgroup label="${n}">${mvList(g).filter((m) => m.id !== 'menu_tour' || g === 'camera').map((m) => `<option value="${m.id}"${m.id === (S.cbPick || '') ? ' selected' : ''}>${esc(m.name)} · ${num(m.dur, 0)} s</option>`).join('')}</optgroup>`).join('');
      const rows = c.items.map((x, i) => { const m = MOVES.find((q) => q.id === x.move) || { name: x.move, group: '?' }; return `<li${take && take.cur === i ? ' class="on"' : ''}><b>${i + 1}</b><span><small>${esc(MV_GROUPS.find(([g]) => g === grpOf(m))[1])}</small>${esc(m.name)}</span><label><input type="text" inputmode="decimal" data-in="cbdur" data-i="${i}" value="${num(x.dur, 1)}" aria-label="Duração do plano ${i + 1}"><em>s</em></label><button data-act="cbup" data-v="${i}" title="Subir" aria-label="Subir"${i ? '' : ' disabled'}>↑</button><button data-act="cbdown" data-v="${i}" title="Descer" aria-label="Descer"${i < c.items.length - 1 ? '' : ' disabled'}>↓</button><button data-act="cbdel" data-v="${i}" title="Tirar" aria-label="Tirar">✕</button></li>`; }).join('');
      return gd(tiles, `<h2>${esc(c.name)}</h2><p class="tier">Minha combinação · ${c.items.length} ${c.items.length === 1 ? 'plano' : 'planos'} · ${num(myDur(c), 1)} s</p>
        <label class="fld"><span>Nome</span><input type="text" data-in="cbname" value="${esc(c.name)}" maxlength="40"></label>
        ${c.items.length ? `<ol class="cbl">${rows}</ol>` : '<div class="box">Vazia. Escolha um movimento abaixo e toque em Adicionar.</div>'}
        <h3>Adicionar movimento</h3><div class="cbadd"><select id="cb-move" aria-label="Movimento">${opt}</select><button class="btn" data-act="cbadd">Adicionar</button></div>
        <div class="acts"><button class="btn pri" data-act="cbplay">Reproduzir</button><button class="btn" data-act="rec">Gravar vídeo</button><button class="btn" data-act="cbsave">Salvar</button></div>
        <div class="acts"><button class="btn" data-act="cbdup">Duplicar</button><button class="btn" data-act="cbkill">${S.cbAsk === c.id ? 'Confirmar exclusão' : 'Excluir'}</button></div>
        <p class="note tight">Cada plano é um movimento inteiro de Câmera, FPV, Carro ou Rig, na duração que você escolher, emendado ao seguinte com corte seco. Nos planos de Carro e Rig o carro anda; nos outros fica parado, a não ser que "Carro andando" esteja ligado. Também dá para somar pelo botão "Adicionar à combinação" em Takes › Movimento. Fica guardada neste navegador.</p>`); }
    const list = isSeq() && take && take.shots ? `<ol class="shots">${take.shots.map((s, i) => `<li${take.cur === i ? ' class="on"' : ''}><span>${esc(s.pt)}</span><b>${num(s.dur, 2)} s</b></li>`).join('')}</ol>` : '';
    return gd(tiles, `<h2>${esc(st.name)}</h2><p class="tier">Base: ${esc(st.ref)}</p><p class="kind">${esc(st.desc)}</p>
      ${isSeq() ? `<div class="box">${take.shots.length} planos · ${num(tk.dur, 1)} s · ${tk.bpm} BPM · variação ${tk.seed}</div>` : '<div class="box">Escolha um estilo para montar a sequência</div>'}
      <div class="acts"><button class="btn pri" data-act="newseed">Gerar nova variação</button></div>
      ${rng('bpm', 'Batida', 80, 160, 1, tk.bpm, ' BPM')}${rng('k', 'Amplitude do movimento', 0.5, 4, 0.1, tk.k, '×')}
      <p class="note tight">Em 1× a câmera anda na velocidade mediana medida na sua biblioteca de reels: push in ${num(REEL.push * 100, 1)}%/s, pull out ${num(REEL.pull * 100, 1)}%/s, lateral ${num(REEL.lateral * 100, 1)}% da largura por segundo.</p>${list}`);
  }
  if (it === 'troca') {
    const sp = tk.swap, st = swStages(), full = st.length >= SW_MAX, last = st[st.length - 1];
    const q = st.length ? `<ol class="swq">${st.map((x, i) => { const m = S.cars.find((c) => c.id === x.car); return `<li class="${SW.cur === i ? 'on' : ''}"><b>${i + 1}</b>${m && m.thumb ? `<img src="${m.thumb}" alt="">` : ''}<span>${esc(swName(x))}</span>${x.paint ? `<i style="background:${x.paint}"></i>` : ''}<button data-act="swdel" data-v="${i}" aria-label="Tirar ${esc(swName(x))} da fila">×</button></li>`; }).join('')}</ol>` : '<div class="box">Fila vazia. Escolha os carros abaixo, na ordem em que devem aparecer.</div>';
    return gd(moveTiles(MOVES.filter((m) => m.group === 'Troca')), `<h2>Troca de carros</h2><p class="tier">${swOn() ? `Ligada · ${st.length} etapas · ${SWFX[sp.fx][0].toLowerCase()}` : 'Desligada'}</p>
      <div class="tgs">${tog('swap', 'Trocar o carro durante o take', sp.on)}</div>
      <h3>Fila da troca</h3>${q}
      <h3>Adicionar carro</h3><div class="swadd">${S.cars.map((c) => `<button data-act="swadd" data-v="${c.id}"${full ? ' disabled' : ''} title="Pôr ${esc(c.name)} na fila">${c.thumb ? `<img src="${c.thumb}" alt="">` : ''}<span>${esc(c.name)}</span></button>`).join('')}</div>
      <h3>Adicionar pintura${last ? ' em ' + esc((S.cars.find((c) => c.id === last.car) || {}).name || '') : ''}</h3><div class="swp">${PAINTS.map(([n, h]) => `<button data-act="swpaint" data-v="${h}" style="background:${h}"${full || !last ? ' disabled' : ''} title="${n}" aria-label="Etapa com pintura ${n}"></button>`).join('')}</div>
      <h3>Transição</h3><div class="seg">${Object.entries(SWFX).map(([id, [n]]) => `<button class="${sp.fx === id ? 'on' : ''}" data-act="swfx" data-v="${id}">${n}</button>`).join('')}</div>
      <div class="acts"><button class="btn" data-act="swpreset">Fila da referência</button><button class="btn" data-act="swcombo">Trocar a cada corte</button>${st.length ? '<button class="btn warn" data-act="swclear">Limpar fila</button>' : ''}</div>
      <p class="note">A troca é um modo, como o blur e o carro andando: ligada, vale para qualquer take. Num take contínuo o carro vira o próximo da fila em tempos iguais (os takes acima têm os tempos próprios da referência). Numa combinação, vira a cada corte. Uma etapa de pintura repete o último carro com outra cor. Até ${SW_MAX} etapas. O prompt de Exportar descreve cada troca com o segundo em que acontece.</p>
      ${moveDet()}`);
  }
  if (it === 'formato') return det(`<h2>Formato</h2><div class="seg">${Object.keys(ASPECTS).map((a) => `<button class="${tk.aspect === a ? 'on' : ''}" data-act="aspect" data-v="${a}">${a}</button>`).join('')}</div>${isSeq() ? `<div class="box">Duração ${num(tk.dur, 1)} s, definida pela batida em Combinações</div>` : rng('dur', 'Duração', 3, 30, 1, tk.dur, ' s')}${rng('lens', 'Lente', 0, 120, 1, tk.lens, ' mm').replace('>0 mm<', '>auto<')}<p class="note tight">No mínimo, vale a lente do próprio movimento.</p>${rng('blurAmt', 'Força do motion blur', 50, 94, 1, tk.blurAmt, '%')}${rng('shakeAmt', 'Força do tremor', 20, 300, 10, tk.shakeAmt, '%')}${isSeq() ? '' : `<div class="seg">${[['linear', 'Constante'], ['suave', 'Suave'], ['forte', 'Bem suave']].map(([id, n]) => `<button class="${tk.ease === id ? 'on' : ''}" data-act="ease" data-v="${id}">${n}</button>`).join('')}</div>`}<div class="tgs">${tog('blur', 'Motion blur', tk.blur)}${tog('shake', 'Tremor', tk.shake)}${tog('driving', 'Carro em movimento', carMoving())}${tog('turntable', 'Girar o carro', tk.turntable)}${tog('loop', 'Repetir', tk.loop)}${tog('guides', 'Guias', S.guides)}</div>`);
  if (it === 'gravacao') return det(`<h2>Gravação</h2><div class="seg">${[720, 1080].map((r) => `<button class="${tk.res === r ? 'on' : ''}" data-act="res" data-v="${r}">${r}p</button>`).join('')}${[24, 30, 60].map((f) => `<button class="${tk.fps === f ? 'on' : ''}" data-act="fps" data-v="${f}">${f} fps</button>`).join('')}</div><div class="box">${esc(mv.name)} · ${ow}×${oh} · ${num(tk.dur, 1)} s</div><p class="note">A gravação roda em tempo real. Um modelo muito pesado em máquina fraca pode gravar travado.</p><div class="acts"><button class="btn pri" data-act="rec">Gravar take</button></div>${S.lastTake ? `<p class="note">Último take: <b>${esc(S.lastTake.name)}</b></p>` : ''}`);
  return det(`<h2>Trajeto próprio</h2><p class="note">Em câmera livre, posicione a vista e salve keyframes. O trajeto passa por eles em curva, na ordem em que foram salvos.</p><div class="acts"><button class="btn${tk.free ? ' on' : ''}" data-act="free">${tk.free ? 'Voltar ao take' : 'Câmera livre'}</button><button class="btn" data-act="key">+ Keyframe</button>${tk.custom.length ? '<button class="btn warn" data-act="clearkeys">Limpar</button>' : ''}</div><div class="box">${tk.custom.length} keyframes salvos</div>`);
}
function panExportar(it) {
  const p = S.prompt;
  if (it === 'refs') {
    const pv = S.previews;
    return det(`<h2>Pacote de referências</h2><p class="note">Gera as imagens no padrão do seu fluxo e junta tudo em um ZIP, com o prompt e o último take gravado.</p>
      <ol class="refs"><li><b>image_1</b> cena base<small>a vista atual, com cenário e manequim</small></li><li><b>image_2</b> ângulos<small>7 vistas do carro</small></li><li><b>image_3</b> close-ups<small>9 detalhes externos</small></li><li><b>image_4</b> interior<small>9 vistas da cabine, se o modelo tiver interior</small></li><li><b>image_5</b> personagem<small>${S.subjectImg ? esc(S.subjectImg.name) : 'opcional, sua imagem'}</small></li><li><b>video_1</b> câmera<small>${S.lastTake ? esc(S.lastTake.name) : 'grave um take em Takes'}</small></li></ol>
      <div class="seg">${[['#050505', 'Fundo preto'], ['#ffffff', 'Fundo branco']].map(([c, n]) => `<button class="${S.sheetBg === c ? 'on' : ''}" data-act="sheetbg" data-v="${c}">${n}</button>`).join('')}</div>
      <div class="tgs">${tog('p-interior', 'Incluir interior', p.interior)}</div>
      <div class="acts"><button class="btn" data-act="preview">Gerar prévia</button><button class="btn" data-act="subject">Imagem do personagem</button><button class="btn pri" data-act="pack">Baixar pacote ZIP</button></div>
      ${pv ? `<div class="pv">${pv.map((x) => `<figure><img src="${x.url}" alt="${esc(x.name)}"><figcaption>${esc(x.name)}</figcaption></figure>`).join('')}</div>` : ''}
      <p class="note">Folhas em grade podem fazer a IA duplicar o carro. O ZIP também leva cada close-up como arquivo solto.</p>`);
  }
  if (it === 'cena3d') {
    const mv = curMove(), st = STUDIOS.find((x) => x.id === S.studioId) || STUDIOS[0];
    return det(`<h2>Projeto 3D para outras ferramentas</h2><p class="tier">${esc(meta().name)} · ${esc(st.name)} · take ${esc(mv.name)}</p>
      <p class="note">Leva o que está montado aqui para fora: a cena em GLB (o formato que Blender, Unreal, Cinema 4D, Spline e as ferramentas de cena 3D por IA abrem), com a câmera do take animada dentro.</p>
      <div class="acts"><button class="btn pri" data-act="x3dkit">Baixar kit completo (ZIP)</button></div>
      <h3>Peças soltas</h3>
      <div class="acts"><button class="btn" data-act="x3d" data-v="cena">Cena + câmera do take (.glb)</button><button class="btn" data-act="x3d" data-v="carro">Só o carro (.glb)</button><button class="btn" data-act="x3d" data-v="cenario">Só o cenário (.glb)</button><button class="btn" data-act="x3dcam">Câmera do take (.json + Blender)</button><button class="btn" data-act="carrossel">Fotos 4:5 para carrossel</button></div>
      <dl class="kv"><dt>Motion institucional</dt><dd>cena.glb + câmera</dd><dt>Cenário gamer</dt><dd>cenario.glb</dd><dt>Fotos de carrossel</dt><dd>8 PNG 1080×1350</dd><dt>Modelo 3D completo</dt><dd>carro.glb</dd></dl>
      <p class="note">O GLB sai como a cena está agora: carro, pintura, placa, cenário, personagem na pose atual e luzes. A câmera segue o take escolhido em Takes, a 24 quadros por segundo, junto com o trajeto do carro, o giro das rodas e as portas que o take abre. Não vão: o reflexo do piso, o fundo em degradê, a névoa, o blur e a troca de carros. Modelo pesado demora e gera arquivo grande.</p>`);
  }
  if (it === 'prompt') return det(`<h2>Prompt</h2><div class="tgs">${tog('p-base', 'Cena base', p.base)}${tog('p-angles', 'Ângulos', p.angles)}${tog('p-closeups', 'Close-ups', p.closeups)}${tog('p-interior', 'Interior', p.interior)}${tog('p-subjectRef', 'Personagem', p.subjectRef)}${tog('p-video', 'Vídeo de câmera', p.video)}${tog('p-cam', 'Descrever a câmera', p.cam)}</div>
      <div class="cols2"><label class="fld"><span>Personagem (em inglês)</span><input type="text" data-in="p-subject" value="${esc(p.subject)}" placeholder="the woman"></label><label class="fld"><span>O que faz</span><input type="text" data-in="p-subjectAction" value="${esc(p.subjectAction)}"></label></div>
      <label class="fld"><span>Cenário (em inglês)</span><input type="text" data-in="p-studio" value="${esc(p.studio)}"></label>
      <textarea id="promptOut" readonly rows="11" aria-label="Prompt gerado">${esc(promptText())}</textarea>
      <div class="acts"><button class="btn pri" data-act="copyprompt">Copiar prompt</button></div>
      <p class="note">Com "Descrever a câmera" ligado, o texto leva o take atual: ${esc(curMove().name)}. Um vídeo de referência com pessoas carrega essas pessoas para o resultado; o take gravado aqui tem só o manequim neutro.</p>`);
  if (it === 'lib') {
    const glbs = S.cars.filter((c) => c.kind === 'glb');
    return det(`<h2>Biblioteca</h2><p class="note">${S.cars.length} carros: ${S.cars.length - glbs.length} conceito e ${glbs.length} importados. O arquivo leva nomes, créditos, pinturas, papéis de material, cenário e trajetos.</p>
      <div class="acts"><button class="btn pri" data-act="libjson">Exportar library.json</button><button class="btn" data-act="libzip">Exportar com modelos (ZIP)</button><button class="btn" data-act="libimport">Importar biblioteca</button></div>
      <table class="lib"><thead><tr><th>Carro</th><th>Tipo</th><th>Autor</th><th>Licença</th></tr></thead><tbody>${S.cars.map((c) => `<tr><td>${esc(c.name)}</td><td>${c.kind === 'glb' ? 'GLB' : 'Conceito'}</td><td>${esc(c.credit.author || '–')}</td><td>${esc(c.credit.license || '–')}</td></tr>`).join('')}</tbody></table>`);
  }
  return det(`<h2>Integrar</h2><p class="note">Hospede este HTML e use como visualizador dentro de outro projeto. Com <code>?embed=1</code> o menu some e fica só o carro.</p>
    <h3>Embutir</h3><pre class="code">&lt;iframe id="garage" src="altera-garage.html?embed=1"
  style="width:100%;aspect-ratio:16/9;border:0"&gt;&lt;/iframe&gt;</pre>
    <h3>Comandar por mensagem</h3><pre class="code">const g = document.getElementById('garage').contentWindow;
g.postMessage({ altera: 'call', id: 1, method: 'select', args: ['kumo'] }, '*');
g.postMessage({ altera: 'call', id: 2, method: 'setPaint', args: ['#1747c9', 'perolizada'] }, '*');
window.addEventListener('message', (e) => {
  if (e.data && e.data.altera === 'result') console.log(e.data.id, e.data.result);
});</pre>
    <h3>Na mesma página</h3><pre class="code">AlteraGarage.list()                    // carros da biblioteca
AlteraGarage.select(id)                // troca o carro
AlteraGarage.open(secao, item)         // ${Object.keys(MENU).join(', ')}
AlteraGarage.setPaint(hex, acabamento) // ${Object.keys(FINISHES).join(', ')}
AlteraGarage.setStudio(id)             // ${STUDIOS.map((s) => s.id).join(', ')}
AlteraGarage.setMode(modo)             // real, clay, wire
AlteraGarage.moves()                   // ${MOVES.length} movimentos: id, nome, grupo
AlteraGarage.play(movimento, { dur, driving, speed })  // toca um movimento pelo id
AlteraGarage.tour({ record })                           // passeio do menu como take completo, sem interface; record: true grava o vídeo
AlteraGarage.combos()                                   // minhas combinações: [{ id, name, dur, items: [{ move, dur }] }]
AlteraGarage.saveCombo(nome, [{ move, dur }])           // cria uma combinação com ids de AlteraGarage.moves(); toque com playStyle(id)
AlteraGarage.setDriving(true, 60)      // carro andando em qualquer take, em km/h
AlteraGarage.rig()                     // rodas e peças móveis achadas no carro atual
AlteraGarage.openPart('doorFL', true)  // ${Object.keys(PART_NAMES).join(', ')} ou 'all'
AlteraGarage.enterCar('driver')        // driver, pass, rear; leaveCar() sai
AlteraGarage.setBlur(true, 80)         // motion blur nos takes, força de 50 a 94
AlteraGarage.playScene(cena)           // toca o take de uma referência, em 9:16
AlteraGarage.styles()                  // ${STYLES.map((s) => s.id).join(', ')}
AlteraGarage.playStyle(estilo, { seed, bpm })
AlteraGarage.poses()                   // ${POSES.length} poses do personagem
AlteraGarage.setPose(id, { side, along, dist, yaw })
AlteraGarage.scenes()                  // ${SCENES.map((s) => s.id).join(', ')}
AlteraGarage.setScene(id)              // pose + cenário + luz + ângulo
AlteraGarage.setPlate({ image })       // File, Blob ou data URL da arte da placa
AlteraGarage.setPlate({ text, style }) // ${Object.keys(PLATE_STYLES).join(', ')}
AlteraGarage.setPlate({ default: true, front, rear })
AlteraGarage.capture(largura, altura)  // devolve PNG em data URL
AlteraGarage.addGLB(urlOuArquivo, { name, author, license, source })
AlteraGarage.exportLibrary()           // objeto da library.json
AlteraGarage.on('select' | 'take', fn)</pre>`);
}
function panOpcoes(it) {
  if (it === 'cenario') return panEstudio('cenario');
  if (it === 'skin') { const cur = SKINS.find((s) => s[0] === S.skin) || SKINS[0]; return gd(`<div class="tiles">${SKINS.map(([id, n, c]) => `<button class="tile sw${S.skin === id ? ' on' : ''}" data-act="skin" data-v="${id}" title="${n}" style="--c:${c}"><small>${n}</small></button>`).join('')}</div>`, `<h2>${cur[1]}</h2><p class="tier">Skin do menu</p><p class="note">Troca as cores, o tipo do título e a marca no canto de cima, à esquerda (na GO-X, a assinatura oficial com o ícone e o GOX). Videomaker do Futuro e GO-X têm vinheta de entrada e o letreiro aceso atrás do carro, com reflexo no piso.</p><div class="tgs">${tog('floorlogo', 'Letreiro no cenário', S.floorLogo !== false)}${tog('simple', 'Menu simplificado', S.simple)}</div><p class="note tight">O menu simplificado esconde os itens de ajuste fino (materiais, luz, piso, créditos, trajeto próprio, integração). É o padrão no celular.</p><div class="acts"><button class="btn" data-act="replaysting">Ver a vinheta de novo</button></div>`); }
  if (it === 'tela') return det(`<h2>Tela e animações</h2><p class="tier">Agora: ${UI_NAMES[uiNow()]}${S.ui === 'auto' ? ' (automático)' : ''} · animações ${lite() ? 'leves' : 'completas'}</p>
    <h3>Modo de tela</h3><div class="seg">${Object.entries(UI_NAMES).map(([k, n]) => `<button class="${S.ui === k ? 'on' : ''}" data-act="ui" data-v="${k}">${n}</button>`).join('')}</div>
    <p class="note tight">No automático o menu se ajusta sozinho: celular até 700 px de largura, tablet em tela de toque ou até 1100 px, computador acima disso. O tablet deitado mantém o carro em tela cheia com o painel ao lado e ganha a barra de seções embaixo e botões de toque; em pé, empilha como no celular.</p>
    <h3>Animações</h3><div class="seg">${[['auto', 'Automático'], ['full', 'Completas'], ['lite', 'Leves']].map(([k, n]) => `<button class="${S.fx === k ? 'on' : ''}" data-act="fx" data-v="${k}">${n}</button>`).join('')}</div>
    <p class="note tight">Leves é o padrão no tablet e no celular: a câmera do menu não balança, somem os riscos de luz na troca de tela e a imagem é desenhada com menos pontos, para ficar fluida. No celular a troca de carro também é direta, sem a saída e a entrada. Completas liga tudo de volta.</p>
    <div class="tgs">${tog('simple', 'Menu simplificado', S.simple)}</div>`);
  if (it === 'atalhos') return det(`<h2>Atalhos</h2><div class="keys">${[['← →', 'Mover na faixa de itens'], ['Enter', 'Aceitar'], ['Esc', 'Voltar'], ['↑ ↓', 'Trocar a opção do painel (carro, cenário, movimento)'], ['Espaço', 'Reproduzir ou pausar o take'], ['R', 'Gravar o take'], ['M', 'Carro andando no take'], ['B', 'Motion blur no take'], ['T', 'Tremor de câmera no take'], ['N', 'Nova variação da combinação'], ['K', 'Salvar keyframe'], ['C', 'Trocar o cenário'], ['G', 'Guias de terços'], ['H', 'Ocultar o menu'], ['F', 'Tela cheia']].map(([k, l]) => `<kbd>${k}</kbd><span>${l}</span>`).join('')}</div><p class="note">Arraste na tela para girar a câmera e role para aproximar.</p>`);
  return det(`<h2>Altera Garage</h2><p class="tier">Versão ${API.version}</p><p class="note">Biblioteca de carros 3D para previz e referência de vídeo por IA. Tudo roda neste arquivo, sem servidor: os modelos importados ficam guardados no navegador.</p><dl class="kv"><dt>Movimentos de câmera</dt><dd>${MOVES.length}</dd><dt>Voos FPV</dt><dd>${MOVES.filter((m) => m.group === 'FPV').length}</dd><dt>Takes de rig</dt><dd>${MOVES.filter((m) => m.group === 'Rig').length}</dd><dt>Movimentos de carro</dt><dd>${MOVES.filter((m) => m.group === 'Carro').length}</dd><dt>Estilos de combinação</dt><dd>${STYLES.length}</dd><dt>Cenários</dt><dd>${STUDIOS.length}</dd><dt>Poses do personagem</dt><dd>${POSES.length}</dd><dt>Cenas prontas</dt><dd>${SCENES.length}</dd></dl>`);
}
function renderPan() {
  const it = curItem(), F = { garagem: panGaragem, oficina: panOficina, estudio: panEstudio, takes: panTakes, exportar: panExportar, opcoes: panOpcoes }[S.tab];
  // índice com todos os itens da seção sempre à vista: a faixa do topo só mostra dois ou três por vez
  const idx = F ? `<nav class="idx" aria-label="Itens de ${esc(MENU[S.tab].title)}">${menuItems(S.tab).map(([id, n, sh]) => `<button class="${id === it ? 'on' : ''}" data-act="item" data-v="${id}"${id === it ? ' aria-current="true"' : ''}>${esc(S.tab === 'takes' && sh ? sh : n)}</button>`).join('')}</nav>` : '';
  const home = S.tab === 'menu' ? `<div class="home">${MENU.menu.items.map(([id, n]) => `<button data-act="tab" data-v="${id}"><svg viewBox="0 0 32 32" aria-hidden="true">${TAB_ICONS[id]}</svg><b>${esc(n)}</b><small>${HOME_TXT[id] || ''}</small></button>`).join('')}</div>` : '';
  const pan = $('#pan'), top = pan.scrollTop; pan.innerHTML = F ? idx + F(it) : home; pan.scrollTop = top;
  if (engine && S.tab !== 'takes') frameNow = frameFor(poseFor(S.tab, it));
  if (S.tab === 'estudio' && it === 'fotos') fotoPreview();
}
const tc = (sec, fps) => { const f = Math.max(0, Math.round(sec * fps)), s = Math.floor(f / fps); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(f % fps).padStart(2, '0')}`; };
const adjSummary = () => { const T = S.take; return T.adjK === 100 && !T.adjRot && !T.adjH ? 'Original' : `${T.adjK}% · ${T.adjRot}° · ${T.adjH} cm`; };
function renderDock() {
  const d = $('#dock');
  if (S.tab !== 'takes') { d.className = 'dock'; d.innerHTML = ''; return; }
  const keys = take ? take.keys : [];
  d.className = 'dock tl';
  const T = S.take, m0 = meta(), fp = POSES.find((x) => x.id === engine.figState.pose) || POSES[0], tab = S.quickTab || '', moving = carMoving();
  const mini = (name, label, min, max, step, val, unit) => `<label class="qs"><span>${label}<output id="o-${name}">${val}${unit}</output></span><input type="range" data-in="${name}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  const pick = (label, act, name) => `<div class="qg"><small>${label}</small><button class="qa" data-act="${act}" data-v="-1" aria-label="${label}: anterior">‹</button><b${act === 'qcar' ? ' id="q-car"' : ''}>${esc(name)}</b><button class="qa" data-act="${act}" data-v="1" aria-label="${label}: próximo">›</button></div>`;
  const tog = (on, act, label, icon, title) => `<button class="drvb${on ? ' on' : ''}" data-act="${act}" aria-pressed="${!!on}" title="${title}"><svg viewBox="0 0 32 32">${icon}</svg>${label}<b>${on ? 'ON' : 'OFF'}</b></button>`;
  const stName = (STUDIOS.find((x) => x.id === S.studioId) || STUDIOS[0]).name, scName = (SCENES.find((x) => x.id === S.scene) || { name: 'livre' }).name, fxOn = [T.blur && 'Blur', T.shake && 'Tremor', T.swap.on && 'Troca'].filter(Boolean);
  // cinco abas, cada uma mostrando o que está valendo; só a aba aberta mostra os controles
  const TABS = [['carro', 'Carro', ICONS.Carro, (m0 ? m0.name : '') + (moving ? ' · andando' : ''), moving], ['cenario', 'Cenário', ICONS.Loja, stName, false], ['figura', 'Personagem', ICONS.Pose, S.figure ? fp.name : 'Desligado', !!S.figure],
    ['camera', 'Câmera', TAB_ICONS.takes, adjSummary(), T.adjK !== 100 || !!T.adjRot || !!T.adjH], ['efeitos', 'Efeitos', '<path d="M16 4l2.6 7.4L26 14l-7.4 2.6L16 24l-2.6-7.4L6 14l7.4-2.6zM25 21l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>', fxOn.join(' · ') || 'Nenhum', fxOn.length > 0]];
  const row = { carro: () => pick('Carro', 'qcar', m0 ? m0.name : '') + pick('Ação', 'qact', (CAR_ACTS.find((x) => x[0] === T.carAct) || CAR_ACTS[0])[1]) + tog(moving, 'driving', moving ? 'Andando' : 'Parado', ICONS.Carro, 'Carro em movimento ou parado neste take (M)'),
    cenario: () => pick('Cenário', 'qstudio', stName) + (S.scene ? `<div class="qg"><small>Montado como</small><b>${esc(scName)}</b><button class="qa txt" data-act="qscene0" title="Voltar ao cenário livre, sem pose e ângulo prontos">Soltar</button></div>` : '') + '<button class="qa txt" data-act="item" data-v="cenas" title="Lugares já montados com pose e ângulo">Cenários prontos</button>', // um seletor só: o lugar. Os lugares já montados (antes "Cena") ficam em Takes › Cenários
    figura: () => `<button class="drvb${S.figure ? ' on' : ''}" data-act="qfig" aria-pressed="${!!S.figure}"><svg viewBox="0 0 32 32">${ICONS.Pose}</svg>Personagem<b>${S.figure ? 'ON' : 'OFF'}</b></button>` + (S.figure ? pick('Pose', 'qpose', fp.name) : ''),
    camera: () => `${mini('adjK', 'Distância', 40, 250, 5, T.adjK, '%')}${mini('adjRot', 'Ângulo', -180, 180, 5, T.adjRot, '°')}${mini('adjH', 'Altura', -100, 400, 5, T.adjH, ' cm')}<button class="qa txt" data-act="adjreset" title="Voltar a câmera ao enquadramento original">Zerar</button>`,
    efeitos: () => tog(T.blur, 'blur', 'Blur', '<path d="M3 10h9M2 16h12M5 22h8"/><circle cx="21" cy="16" r="7"/>', 'Motion blur no take (B)') + tog(T.shake, 'shake', 'Tremor', '<path d="M4 16l4-6 4 12 4-12 4 12 4-12 4 6"/>', 'Vibração de câmera presa ao carro (T)') + tog(T.swap.on, 'swap', 'Troca', ICONS.Troca, 'Trocar o carro durante o take (X)') };
  d.innerHTML = `<div class="hud">
      <button class="play" data-act="play" aria-label="Reproduzir ou pausar">${S.playing ? '❚❚' : '▶'}</button>
      <div class="track"><div class="ticks">${keys.length <= 40 ? keys.map((k) => `<i style="left:${(k.t * 100).toFixed(2)}%"></i>`).join('') : ''}</div><input id="scrub" type="range" min="0" max="1000" value="${Math.round(S.t * 1000)}" data-in="scrub" aria-label="Posição no take"></div>
      <output class="tcode" id="tcode"></output>
      <button class="recb${S.recording ? ' on' : ''}" data-act="rec"><i></i>${S.recording ? 'Gravando' : 'Gravar'}</button>
    </div>
    <div class="hudtabs" role="tablist" aria-label="Ajustes do take">${TABS.map(([id, n, ic, val, live]) => `<button class="ht${tab === id ? ' on' : ''}${live ? ' live' : ''}" role="tab" aria-selected="${tab === id}" data-act="qtab" data-v="${id}"><svg viewBox="0 0 32 32">${ic}</svg><span>${n}</span><em${id === 'camera' ? ' id="hs-camera"' : ''}>${esc(val)}</em></button>`).join('')}</div>
    ${tab && row[tab] ? `<div class="hudrow" role="tabpanel">${row[tab]()}</div>` : ''}`;
  updateTime();
}
function updateTime() {
  const o = $('#tcode'); if (!o) return;
  o.textContent = `${tc(S.t * S.take.dur, S.take.fps)} / ${tc(S.take.dur, S.take.fps)}`;
  const s = $('#scrub'); if (s && document.activeElement !== s) s.value = Math.round(S.t * 1000);
}
function renderSlate() {
  if (S.tab !== 'takes') { $('#slate').innerHTML = ''; return; }
  const mv = curMove(), seq = take && take.shots, sh = seq ? take.shots[take.cur] : null, k = take && take.keys[0];
  const txt = seq ? `${mv.name} · plano ${take.cur + 1}/${take.shots.length} · ${sh.pt}` : `${mv.name} · ${S.take.lens || (k ? k.f : 35)} mm`;
  $('#slate').innerHTML = `<span class="sl">${S.recording ? '<i class="dot"></i>REC · ' : ''}${esc(txt)} · ${S.take.aspect}${drivingOn() ? ` · carro a ${S.take.speed} km/h` : ''}${halted() && take && (take.car || take.drive) ? ' · carro parado' : ''}${swOn() && SW.cur >= 0 ? ` · carro ${SW.cur + 1}/${swStages().length}` : ''}${S.take.free ? ' · câmera livre' : ''}</span>${S.guides ? '<div class="thirds"></div>' : ''}`;
}
function renderAll() { renderTop(); renderPan(); renderDock(); renderSlate(); layout(); }

/* navegação do menu */
function enter(tab) {
  if (tab === 'skins') { S.sub.opcoes = 'skin'; tab = 'opcoes'; } // atalho do menu principal para a troca de skin
  if (S.inside) leaveCabin(true); if (pickOn || pickSel) { pickOn = false; pickSel = null; engine.setHighlight(null); }
  const was = S.tab; S.tab = tab; S.playing = tab === 'takes'; if (tab === 'estudio' && S.sub.estudio === 'fotos') fotoApply();
  if (tab === 'takes') { S.take.free = false; rebuildTake(); }
  renderAll(); if (tab === 'takes') layout();
  if (was === 'takes' && tab !== 'takes') { engine.camera.up.set(0, 1, 0); seqRestore(); }
  goPose(was === 'takes'); FX.burst();
  try { history.replaceState(null, '', '#' + tab); } catch (e) { /* sem histórico */ }
}
function pickItem(id) {
  if (S.tab === 'menu') { S.menuIdx = Math.max(0, MENU.menu.items.findIndex((x) => x[0] === id)); return enter(id); }
  if (S.inside && id !== 'interior') leaveCabin(true); if ((pickOn || pickSel) && id !== 'pecas') { pickOn = false; pickSel = null; engine.setHighlight(null); }
  const changed = S.sub[S.tab] !== id; S.sub[S.tab] = id; if (S.tab === 'estudio' && id === 'fotos') fotoApply(); if (S.tab === 'takes' && id === 'passeio') tourSet(); renderTop(); renderPan(); if (S.tab === 'takes') layout();
  if (changed && (S.tab === 'oficina' || S.tab === 'estudio')) goPose();
}
function nav(dir) {
  const items = menuItems(S.tab), n = items.length;
  if (S.tab === 'menu') { S.menuIdx = (S.menuIdx + dir + n) % n; renderTop(); return; }
  pickItem(items[(items.findIndex((x) => x[0] === S.sub[S.tab]) + dir + n) % n][0]);
}
function cycle(dir) {
  const it = curItem(), step = (list, cur) => list[(Math.max(0, list.indexOf(cur)) + dir + list.length) % list.length];
  if (S.tab === 'garagem' || S.tab === 'menu') { swManual(); selectCar(step(S.cars.map((c) => c.id), S.sel)); }
  else if ((S.tab === 'estudio' || S.tab === 'opcoes') && it === 'cenario') A.studio(step(STUDIOS.map((s) => s.id), S.studioId));
  else if (S.tab === 'estudio' && it === 'cenas') A.scene(step(SCENES.map((s) => s.id), S.scene));
  else if (S.tab === 'estudio' && it === 'personagem') A.pose(step(POSES.map((s) => s.id), engine.figState.pose));
  else if (S.tab === 'takes' && it === 'movimento') A.move(step(mvList().map((m) => m.id), S.take.move));
  else if (S.tab === 'takes' && it === 'cenas') A.scenetake(step(SCENES.map((x) => x.id), S.scene));
  else if (S.tab === 'takes' && it === 'combos') A.style(step(STYLES.map((s) => s.id), S.take.style));
  else if (S.tab === 'opcoes' && it === 'skin') A.skin(step(SKINS.map((s) => s[0]), S.skin));
  else if (S.tab === 'oficina' && it === 'pintura') A.paint(step(PAINTS.map((p) => p[1]), (meta().setup.paint || '').toLowerCase()));
}

/* ---------- exportação ---------- */
function colorName(hex) {
  if (!hex) return '';
  const c = new THREE.Color(hex), h = {}; c.getHSL(h); const d = h.h * 360;
  if (h.l < 0.07) return 'black'; if (h.s < 0.12 || (h.l > 0.8 && h.s < 0.45)) return h.l > 0.8 ? 'white' : h.l > 0.5 ? 'silver' : 'grey';
  const n = d < 14 || d >= 345 ? 'red' : d < 40 ? 'orange' : d < 66 ? 'yellow' : d < 160 ? 'green' : d < 195 ? 'teal' : d < 255 ? 'blue' : d < 290 ? 'purple' : 'pink';
  return (h.l < 0.28 ? 'dark ' : '') + n;
}
function promptText() { const p = S.prompt, m = meta(); if (p.cam && !take) rebuildTake(); return EX.buildPrompt({ ...p, color: colorName(m.setup.paint), camBlock: p.cam ? curMove().cam(dimsForMove(), takeAspect()) + (canVary(curMove()) && S.take.variant ? '\nVariation: ' + VARIANTS[S.take.variant][1] : '') + (actMove() ? '\n' + (actMove().cam(dimsForMove(), takeAspect()).split('\n').find((l) => l.startsWith('Car:')) || '') + ' The camera move described above is flown relative to the moving car: the camera travels with it the whole time.' : '') + (S.take.shake ? '\nCamera shake: constant fine high-frequency vibration, as from a camera hard-mounted to a moving car. Not handheld sway.' : '') + (drivingOn() && !selfMoving() ? `\nCar: driving forward in a straight line at a constant ${S.take.speed} km/h for the whole shot, wheels spinning; the ground and the background stream past. Every camera distance above is relative to the moving car.` : '') + (S.take.adjK !== 100 || S.take.adjRot || S.take.adjH ? `\nFraming adjusted from the description above: camera at ${S.take.adjK}% of the stated distance${S.take.adjRot ? `, the whole move rotated ${S.take.adjRot} degrees around the car` : ''}${S.take.adjH ? `, lens ${S.take.adjH > 0 ? 'raised' : 'lowered'} ${Math.abs(S.take.adjH)} cm` : ''}.` : '') + (halted() && take && (take.car || take.drive) ? '\nCar: parked and completely still for the whole shot, wheels not turning. Ignore any car motion described above; only the camera moves.' : '') + swPrompt() + (S.take.blur ? '\nMotion blur: natural 180-degree shutter blur on the ground, the wheels and the background whenever the camera or the car moves; the car body stays sharp.' : '') : '', subjectRef: p.subjectRef, cuts: p.cam && isSeq() }); }
function renderRefs() {
  const d = engine.dims, bg = S.sheetBg, out = [];
  out.push({ name: 'image_1_base.png', canvas: engine.snapshot(1920, 1080, (cam) => { cam.fov = fovFor(30, 16 / 9); }, {}) });
  out.push({ name: 'image_2_angulos.png', canvas: EX.sheetAngles(engine, bg) });
  const cu = EX.sheetGrid(engine, EX.closeupShots(d), { mm: 60, bg });
  out.push({ name: 'image_3_closeups.png', canvas: cu.sheet });
  let singles = cu.singles.map((s) => ({ name: `soltas/closeup_${s.name}.png`, canvas: s.canvas }));
  if (S.prompt.interior) { const it = EX.sheetGrid(engine, EX.interiorShots(d), { mm: 16, bg, clean: false, near: 0.02 }); out.push({ name: 'image_4_interior.png', canvas: it.sheet }); singles = singles.concat(it.singles.map((s) => ({ name: `soltas/interior_${s.name}.png`, canvas: s.canvas }))); }
  return { sheets: out, singles };
}
function libraryObject() {
  return { format: 'altera-garage.library', version: 1, exportedAt: new Date().toISOString(), skin: S.skin, studio: engine.studio, plate: S.plate, figure: { ...engine.figState, on: S.figure, uniform: S.uniform },
    cars: S.cars.map((c) => ({ ...c, file: c.kind === 'glb' ? `models/${c.id}.glb` : undefined })), takes: [{ id: 'custom', name: 'Meu trajeto', keys: S.take.custom }], settings: { take: { ...S.take, custom: undefined }, mode: S.mode } };
}
async function importLibrary(file) {
  let lib, files = {};
  if (/\.zip$/i.test(file.name)) { files = await EX.readZip(file); if (!files['library.json']) throw new Error('O ZIP não tem library.json.'); lib = JSON.parse(new TextDecoder().decode(files['library.json'])); }
  else lib = JSON.parse(await file.text());
  if (!lib || lib.format !== 'altera-garage.library') throw new Error('Este arquivo não é uma biblioteca do Altera Garage.');
  let added = 0, missing = 0;
  for (const c of lib.cars || []) {
    const cur = S.cars.find((x) => x.id === c.id);
    if (c.kind === 'concept') { if (cur) Object.assign(cur, { setup: c.setup, name: c.name }); continue; }
    const bin = files[c.file]; if (!bin && !cur) { missing++; continue; }
    if (bin) { const b = new Blob([bin], { type: 'model/gltf-binary' }); memBlobs.set(c.id, b); await idb.set('glb:' + c.id, b); }
    if (cur) Object.assign(cur, c); else { S.cars.push({ ...c }); added++; }
  }
  if (lib.takes && lib.takes[0] && lib.takes[0].keys) S.take.custom = lib.takes[0].keys;
  if (lib.studio) engine.applyStudio(lib.studio);
  if (lib.plate && lib.plate.src) { S.plate = { ...S.plate, ...lib.plate }; await refreshPlate(); }
  persist(); applySetup(); renderAll();
  toast(`Biblioteca importada: ${added} carro(s) novo(s)${missing ? `, ${missing} sem arquivo de modelo (use o ZIP com modelos)` : ''}.`, 6000);
}

/* ---------- ações ---------- */
const pick = (accept, multiple) => new Promise((res) => { const i = $('#filePick'); i.accept = accept; i.multiple = !!multiple; i.value = ''; i.onchange = () => res([...i.files]); i.click(); });
const setSetup = (k, v) => { meta().setup[k] = v; applySetup(); persist(); };
const A = {
  'lt-head': () => { S.lights.head = !S.lights.head; applyLights(); renderPan(); persist(); }, 'lt-tail': () => { S.lights.tail = !S.lights.tail; applyLights(); renderPan(); persist(); },
  'lt-cabin': () => { S.lights.cabin = !S.lights.cabin; applyLights(); renderPan(); persist(); }, 'lt-beam': () => { S.lights.beam = !S.lights.beam; applyLights(); renderPan(); persist(); },
  'lt-color': (v) => { S.lights.cabinColor = v; if (!S.lights.cabin) S.lights.cabin = true; applyLights(); renderPan(); persist(); },
  'lt-view': (v) => { S.lightView = v; goPose(); renderPan(); },
  lights: () => { const on = !(S.lights.head || S.lights.tail || S.lights.cabin); Object.assign(S.lights, { head: on, tail: on, cabin: on }); applyLights(); if (S.tab === 'oficina') renderPan(); persist(); toast(on ? 'Luzes ligadas' : 'Luzes apagadas', 1800); },
  fotospot: (v) => { if (v !== 'livre') S.foto.spot = v; const { sp, angs } = fotoNow(); S.foto.ang = angs.some((a) => a.id === S.foto.ang) ? S.foto.ang : angs[0].id; if (v !== 'livre' && sp.best && !S.foto.keepAng) S.foto.ang = sp.best; fotoApply(); goPose(); renderPan(); },
  fotoang: (v) => { S.foto.ang = v; fotoApply(); goPose(); renderPan(); },
  fotomv: (v) => { S.foto.mv = v; renderPan(); persist(); }, fototake: () => fotoTake(S.foto.mv), fotorec: () => fotoTake(S.foto.mv, true),
  fotoflip: () => { S.foto.flip = !S.foto.flip; fotoApply(); goPose(); renderPan(); },
  fotonight: () => { S.foto.night = !S.foto.night; fotoApply(); renderPan(); },
  fotofmt: (v) => { if (FOTO_FMT[v]) S.foto.fmt = v; renderPan(); persist(); },
  fotoshot: () => { toast('Fotografando…', 30000); setTimeout(async () => { try { const { sp, an } = fotoNow(), name = `gox_loja_${sp.id}_${an.id}_${slug(meta().name)}.png`, st = await EX.saveFile(name, await EX.canvasBlob(fotoCanvas(null, null, true))); toast(st === 'ok' ? 'Foto salva: ' + name : 'O download não foi concluído.', 4500); } catch (e) { toast('Não foi possível gerar a foto: ' + (e.message || e), 6000); } }, 60); },
  fotozip: () => { toast('Fotografando os ângulos…', 120000); setTimeout(async () => { try { const files = await fotoFiles(false), st = await EX.saveFile(`gox_loja_${fotoNow().sp.id}_${slug(meta().name)}.zip`, await EX.makeZip(files)); toast(st === 'ok' ? `${files.length - 1} fotos prontas` : 'O download não foi concluído.', 4500); } catch (e) { fotoApply(); toast('Não foi possível gerar as fotos: ' + (e.message || e), 6000); } }, 60); },
  fotoall: () => { toast('Fotografando todos os pontos…', 240000); setTimeout(async () => { try { const files = await fotoFiles(true), st = await EX.saveFile(`gox_loja_todos_os_pontos_${slug(meta().name)}.zip`, await EX.makeZip(files)); toast(st === 'ok' ? `${files.length - 1} fotos prontas` : 'O download não foi concluído.', 4500); } catch (e) { fotoApply(); toast('Não foi possível gerar as fotos: ' + (e.message || e), 6000); } }, 60); },
  fotoprompt: async () => { const t = fotoPrompt(); try { await navigator.clipboard.writeText(t); toast('Prompt copiado'); } catch (e) { toast('Não consegui copiar. O prompt também vai no LEIA-ME do pacote de fotos.', 5000); } },
  item: (v) => pickItem(v), nav: (v) => nav(+v),
  accept: () => { if (S.tab === 'menu') return enter(MENU.menu.items[S.menuIdx][0]); const it = curItem(); if (S.tab === 'garagem' && it === 'importar') A.import(); else if (S.tab === 'takes' && it === 'gravacao') A.rec(); else if (S.tab === 'takes') A.play(); else { const b = $('#pan .btn.pri'); if (b) b.focus(); } },
  back: () => { if (S.inside) { leaveCabin(); return renderPan(); } if (S.tab !== 'menu' && !S.recording) enter('menu'); },
  hud: () => { S.hud = !S.hud; $('#app').classList.toggle('nohud', !S.hud); layout(); if (!S.hud) toast('Menu oculto. Aperte H para voltar.', 3000); },
  nextcar: () => cycle(1),
  tab: (v) => enter(v),
  ui: (v) => { if (!UI_NAMES[v]) return; S.ui = v; applyUi(); S.simple = uiNow() !== 'desktop'; renderAll(); goPose(true); persist(); toast('Tela: ' + UI_NAMES[uiNow()] + (v === 'auto' ? ' (automático)' : ''), 2200); },
  fx: (v) => { S.fx = v; layout(); renderPan(); persist(); },
  cruise: (v) => {
    const on = v === '1' || v === 1 || v === true; let msg = on ? `Carro andando a ${S.take.speed} km/h. Aperte M para parar.` : 'Carro parado';
    if (on && !cruiseKind()) { const st = engine.studio; if (st.loja) { A.studio(st.loja.night ? 'loja_noite' : 'loja', true); goPose(); msg = 'Neste local da loja não há para onde andar: levei o carro para a pista em anel.'; } else { renderPan(); return toast('Neste cenário o carro não tem para onde andar. Experimente a Loja GO-X (pista), a ponte, o autódromo, a rua, a avenida ou um estúdio.', 5200); } }
    else if (on && cruiseKind() === 'anel') msg = `Carro dando a volta na pista a ${S.take.speed} km/h. Aperte M para parar.`;
    S.cruise = on; renderTop(); renderPan(); persist(); toast(msg, 3200);
  },
  simple: () => { S.simple = !S.simple; renderTop(); renderPan(); persist(); },
  qtab: (v) => { S.quickTab = S.quickTab === v ? '' : v; renderDock(); layout(); },
  floorlogo: () => { S.floorLogo = S.floorLogo === false; floorMark(); renderPan(); persist(); },
  replaysting: () => sting(),
  skin: (v) => { const was = S.skin; S.skin = v; if (v === 'gox' && was !== 'gox' && !String(S.studioId).startsWith('loja')) { A.studio('loja'); toast('Skin GO-X: cenário da loja ligado. Troque de local com a tecla C.', 4200); } renderTop(); renderPan(); persist(); if ((v === 'vmf' || v === 'gox') && was !== v) sting(); },
  car: (v) => { swManual(); selectCar(v); },
  import: async () => { const fs = await pick('.glb,.gltf,model/gltf-binary', true); for (const f of fs) await handleFile(f); },
  yaw: () => { const m = meta(); m.yaw = ((m.yaw || 0) + 1) % 4; m.thumb = null; selectCar(m.id); },
  remove: () => { const m = meta(); if (m.kind !== 'glb') return; const b = $('[data-act="remove"]'); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Confirmar remoção'; return; } S.cars = S.cars.filter((c) => c.id !== m.id); memBlobs.delete(m.id); idb.del('glb:' + m.id); if (!S.cars.length) S.cars = defaultCars(); selectCar(S.cars[0].id); },
  paint: (v) => { setSetup('paint', v); meta().thumb = null; makeThumb(meta()); renderPan(); },
  finish: (v) => { meta().setup.finishSet = true; setSetup('finish', v); meta().thumb = null; makeThumb(meta()); renderPan(); },
  finishorig: () => { const m = meta(); m.setup.finishSet = false; applySetup(); m.thumb = null; makeThumb(m); renderPan(); persist(); },
  rim: (v) => { setSetup('rim', v); renderPan(); }, caliper: (v) => { setSetup('caliper', v); renderPan(); },
  orig: (v) => { setSetup(v, null); renderPan(); },
  nextstudio: () => { const ids = STUDIOS.map((s) => s.id), v = ids[(ids.indexOf(S.studioId) + 1) % ids.length]; A.studio(v); toast('Cenário: ' + STUDIOS.find((s) => s.id === v).name, 1800); },
  studio: (v, keep) => { seqKeep = null; S.studioId = v; if (keep !== true) S.scene = null; S.prompt.studio = STUDIO_EN[v] || 'studio'; const p = STUDIOS.find((s) => s.id === v); engine.applyStudio(p); floorMark(); renderCarbar(); if (p.mode) { S.mode = p.mode; engine.setMode(S.mode); } else if (S.mode === 'clay') { S.mode = 'real'; engine.setMode('real'); } renderPan(); persist(); },
  mode: (v) => { S.mode = v; engine.setMode(v); applyLights(); renderPan(); persist(); },
  platform: () => { engine.studio.platform = !engine.studio.platform; engine.applyStudio(); renderPan(); persist(); },
  figure: () => { S.figure = !S.figure; setFig({}); goPose(); renderPan(); persist(); },
  uniform: () => { S.uniform = !S.uniform; setFig({}); renderPan(); persist(); },
  figside: () => { setFig({ side: -(engine.figSide || 1) }); goPose(); persist(); },
  figreset: () => { setFig({ along: 0, dist: 0, yaw: 0 }); renderPan(); persist(); },
  pose: (v) => { S.figure = true; S.scene = null; setFig({ pose: v, at: null, along: 0, dist: 0, yaw: 0 }); goPose(); renderPan(); persist(); },
  scene: (v) => {
    const sc = SCENES.find((x) => x.id === v); if (!sc) return; S.scene = v; S.figure = true; A.studio(sc.studio, true);
    setFig({ pose: sc.pose, at: sc.at || null, along: sc.along || 0, dist: sc.dist || 0, yaw: 0 });
    // a luz vai para trás e à esquerda da câmera da cena, como nas referências
    if (sc.rot != null) engine.setEnvRotation(THREE.MathUtils.degToRad(sc.rot)); else { const k = sceneKeys({ ...sc, cam: { ...sc.cam, move: 'lock' } }, dimsForMove(), 1, 9 / 16, 1).keys[0]; engine.aimLights(k.p, k.a); }
    goPose(); renderPan(); if (S.tab === 'takes') renderDock(); persist();
  },
  sceneplay: () => { const sc = SCENES.find((x) => x.id === S.scene); if (!sc) return; Object.assign(S.take, { kind: 'move', move: 'cena:' + sc.id, dur: sc.dur || 5, lens: 0, aspect: '9:16' }); S.sub.takes = 'cenas'; enter('takes'); persist(); },
  scenetake: (v) => { const sc = SCENES.find((x) => x.id === v); if (!sc) return; A.scene(v); Object.assign(S.take, { kind: 'move', move: 'cena:' + sc.id, dur: sc.dur || 5, lens: 0, aspect: '9:16' }); startTake(); },
  lojamove: (v) => { if (!engine.ringInfo) A.studio('loja'); setMove(v); },
  qstudio: (v) => { const ids = STUDIOS.map((x) => x.id); A.studio(ids[(Math.max(0, ids.indexOf(S.studioId)) + +v + ids.length) % ids.length], true); S.scene = null; renderDock(); },
  qscene0: () => { S.scene = null; renderDock(); renderPan(); persist(); },
  qscene: (v) => { const ids = SCENES.map((x) => x.id), i = ids.indexOf(S.scene); A.scene(ids[((i < 0 ? (+v > 0 ? -1 : 0) : i) + +v + ids.length) % ids.length]); renderDock(); },
  qact: (v) => { S.take.actKeep = null; const ids = CAR_ACTS.map((x) => x[0]); setAct(ids[(Math.max(0, ids.indexOf(S.take.carAct)) + +v + ids.length) % ids.length]); renderDock(); renderSlate(); renderPan(); persist(); },
  shake: () => { S.take.shake = !S.take.shake; renderDock(); renderPan(); persist(); },
  variant: (v) => { S.take.variant = +v; startTake(); },
  qcar: (v) => { swManual(); const ids = S.cars.map((c) => c.id); selectCar(ids[(ids.indexOf(S.sel) + +v + ids.length) % ids.length]); },
  qfig: () => { A.figure(); renderDock(); },
  qpose: (v) => { const ids = POSES.filter((x) => x.at !== 'dentro').map((x) => x.id), i = Math.max(0, ids.indexOf(engine.figState.pose)); A.pose(ids[(i + +v + ids.length) % ids.length]); renderDock(); },
  adjreset: () => { Object.assign(S.take, { adjK: 100, adjRot: 0, adjH: 0 }); renderDock(); persist(); },
  swap: () => { if (S.recording) return; const sp = S.take.swap; if (sp.on) { sp.on = false; swEnd(); } else swEnsure(false); swChanged(); toast(sp.on ? `Troca de carros ligada: ${swStages().length} etapas` : 'Troca de carros desligada', 2200); },
  swadd: (v) => { const sp = S.take.swap; if (swStages().length >= SW_MAX) return; sp.list = [...swStages(), { car: v }]; if (sp.list.length > 1) sp.on = true; swChanged(); },
  swpaint: (v) => { const sp = S.take.swap, st = swStages(); if (!st.length || st.length >= SW_MAX) return; sp.list = [...st, { car: st[st.length - 1].car, paint: v }]; sp.on = true; swChanged(); },
  swdel: (v) => { const sp = S.take.swap; sp.list = swStages().filter((_, i) => i !== +v); if (sp.list.length < 2) { sp.on = false; swEnd(); } swChanged(); },
  swfx: (v) => { if (SWFX[v]) { S.take.swap.fx = v; swChanged(); } },
  swclear: () => { S.take.swap.list = []; S.take.swap.on = false; swEnd(); swChanged(); },
  swpreset: () => { S.take.swap.list = []; swEnsure(true); swChanged(); },
  swcombo: () => { swEnsure(false); S.sub.takes = 'troca'; setStyle(isSeq() ? S.take.style : 'beat'); toast('Combinação com um carro da fila a cada corte', 2600); },
  blur: () => { S.take.blur = !S.take.blur; if (S.tab === 'takes') { renderPan(); renderDock(); } persist(); toast(S.take.blur ? 'Motion blur ligado' : 'Motion blur desligado', 1800); },
  plsrc: async (v) => { if (v === 'custom' && !S.plate.img) return A.plimg(); S.plate.src = v; await refreshPlate(); renderPan(); persist(); },
  plimg: async () => { const [f] = await pick('image/*'); if (!f) return; try { await loadPlateImage(f); renderPan(); toast('Placa aplicada nos carros'); } catch (e) { toast('Não foi possível ler esta imagem.', 4000); } },
  plstyle: async (v) => { S.plate.style = v; await refreshPlate(); renderPan(); persist(); },
  plfront: () => { setPl('front', !plCfg(meta()).front); renderPan(); }, plrear: () => { setPl('rear', !plCfg(meta()).rear); renderPan(); },
  plview: (v) => { S.plateView = v; goPose(); renderPan(); },
  plauto: () => { const m = meta(); m.setup.pl = { front: plCfg(m).front, rear: plCfg(m).rear }; applyPlate(); goPose(); renderPan(); persist(); },
  backplate: async () => { const [f] = await pick('image/*'); if (!f) return; try { const bmp = await createImageBitmap(f), sc = Math.min(1, 4096 / bmp.width), c = cv(Math.round(bmp.width * sc), Math.round(bmp.height * sc)); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); if (bmp.close) bmp.close(); engine.setBackplate(new THREE.CanvasTexture(c)); renderPan(); } catch (e) { toast('Não foi possível ler esta imagem.', 4000); } },
  nobackplate: () => { engine.setBackplate(null); renderPan(); },
  move: (v) => { if (v === 'custom') { if (!S.take.custom.length) { S.take.kind = 'move'; S.take.free = true; S.take.move = 'custom'; S.sub.takes = 'trajeto'; renderTop(); renderPan(); renderSlate(); return toast('Posicione a câmera e use + Keyframe para montar o trajeto.', 5000); } S.take.kind = 'move'; S.take.move = 'custom'; startTake(); } else setMove(v); },
  style: (v) => { const c = myCombo(v); if (c) { S.take.cbSel = c.id; S.cbAsk = null; } setStyle(v); },
  newseed: () => setStyle(S.take.style, true),
  cbnew: () => { const L = myList(), c = { id: Date.now().toString(36) + Math.floor(Math.random() * 1e3).toString(36), name: 'Minha combinação ' + (L.length + 1), items: [] }; L.push(c); S.take.cbSel = c.id; S.sub.takes = 'combos'; renderTop(); setStyle('my:' + c.id); renderPan(); persist(); toast('Combinação criada. Adicione os movimentos.', 2600); },
  cbadd: (v) => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; const el = $('#cb-move'), id = v && MOVES.some((m) => m.id === v) ? v : el ? el.value : null, m = MOVES.find((x) => x.id === id); if (!m) return; if (c.items.length >= 24) return toast('Limite de 24 planos por combinação.', 3000); S.cbPick = id; c.items.push({ move: id, dur: m.dur }); cbApply(c); },
  cbaddcur: () => { const mv = curMove(), m = MOVES.find((x) => x.id === mv.id); if (!m) return; let c = myCombo('my:' + S.take.cbSel); const L = myList(); if (!c) { c = { id: Date.now().toString(36), name: 'Minha combinação ' + (L.length + 1), items: [] }; L.push(c); S.take.cbSel = c.id; } if (c.items.length >= 24) return toast('Limite de 24 planos por combinação.', 3000); c.items.push({ move: m.id, dur: +(+S.take.dur || m.dur).toFixed(1) }); persist(); renderPan(); toast(`${m.name} entrou em “${c.name}” (${c.items.length} ${c.items.length === 1 ? 'plano' : 'planos'}). Veja em Combinações.`, 3200); },
  cbdel: (v) => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; c.items.splice(+v, 1); cbApply(c); },
  cbup: (v) => { const c = myCombo('my:' + S.take.cbSel), i = +v; if (!c || i < 1) return; [c.items[i - 1], c.items[i]] = [c.items[i], c.items[i - 1]]; cbApply(c); },
  cbdown: (v) => { const c = myCombo('my:' + S.take.cbSel), i = +v; if (!c || i >= c.items.length - 1) return; [c.items[i + 1], c.items[i]] = [c.items[i], c.items[i + 1]]; cbApply(c); },
  cbsave: () => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; persist(); renderPan(); toast(`Combinação salva: ${c.name}`, 2600); },
  cbplay: () => { if (S.recording) return; S.take.free = false; S.t = 0; S.playing = true; renderDock(); renderSlate(); },
  cbdup: () => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; const n = { id: Date.now().toString(36), name: (c.name + ' cópia').slice(0, 40), items: c.items.map((x) => ({ ...x })) }; myList().push(n); S.take.cbSel = n.id; setStyle('my:' + n.id); renderPan(); persist(); },
  cbkill: () => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; if (S.cbAsk !== c.id) { S.cbAsk = c.id; return renderPan(); } S.cbAsk = null; const L = myList(); L.splice(L.indexOf(c), 1); S.take.cbSel = L.length ? L[L.length - 1].id : null; if (L.length) setStyle('my:' + S.take.cbSel); else setStyle(STYLES[0].id); renderPan(); persist(); toast('Combinação excluída.', 2400); },
  aspect: (v) => { S.take.aspect = v; rebuildTake(); layout(); renderPan(); renderDock(); renderSlate(); persist(); },
  ease: (v) => { S.take.ease = v; rebuildTake(); renderPan(); persist(); },
  res: (v) => { S.take.res = +v; renderPan(); persist(); }, fps: (v) => { S.take.fps = +v; renderPan(); updateTime(); persist(); },
  driving: () => {
    if (S.recording) return; S.take.actKeep = null;
    if (S.tab !== 'takes') return A.cruise(S.cruise ? '0' : '1');
    const was = carMoving();
    if (was) { S.take.halt = true; S.take.driving = false; S.take.carAct = 'parado'; }
    else { S.take.halt = false; if (!(take && (take.car || take.drive || (take.shots && take.shots.some((x) => x.drive))))) { S.take.driving = true; S.take.carAct = 'andando'; } ringForDrive(); }
    if (!isSeq()) rebuildTake(); renderPan(); renderDock(); renderSlate(); persist(); toast(was ? 'Carro parado' : S.take.driving ? `Carro andando a ${S.take.speed} km/h` : 'Carro em movimento, como o take pede', 2600);
  },
  turntable: () => { S.take.turntable = !S.take.turntable; if (!S.take.turntable) engine.carRoot.rotation.y = 0; renderPan(); },
  wheels: () => { S.take.wheels = !S.take.wheels; if (S.take.wheels && !(car && car.wheels)) toast('Neste modelo as rodas não puderam ser separadas da carroceria.', 4000); renderPan(); },
  part: (v) => { const p = (car.parts || []).find((x) => x.id === v); if (!p) return; p.target = p.target > 0.5 ? 0 : 1; saveOpen(); renderPan(); },
  partsall: (v) => { for (const p of car.parts || []) p.target = +v; saveOpen(); renderPan(); },
  partflip: (v) => { const m = meta(); m.rig = m.rig || { manual: [] }; const i = m.rig.manual.findIndex((x) => x.flip && x.type === v); if (i >= 0) m.rig.manual.splice(i, 1); else m.rig.manual.push({ type: v, flip: true }); persist(); selectCar(m.id); },
  pick: () => { pickOn = !pickOn; pickSel = null; engine.setHighlight(null); renderPan(); if (pickOn) toast('Clique na peça do carro que você quer marcar.', 3500); },
  pickoff: () => { pickOn = false; pickSel = null; engine.setHighlight(null); renderPan(); },
  pickup: () => { if (pickSel && pickSel.parent && pickSel.parent.userData.p && pickSel.parent.userData.p !== 'r') { pickSel = pickSel.parent; engine.setHighlight(pickSel); renderPan(); } else toast('Já é o grupo mais alto do modelo.'); },
  mark: (v) => { if (!pickSel) return; const m = meta(); m.rig = m.rig || { manual: [] }; m.rig.manual = m.rig.manual.filter((x) => x.path !== pickSel.userData.p); m.rig.manual.push({ path: pickSel.userData.p, type: v, label: (pickSel.name || 'peça').slice(0, 28) }); if (v !== 'none') m.setup.open = { ...(m.setup.open || {}), [v]: 1 }; pickSel = null; pickOn = false; persist(); selectCar(m.id); },
  unmark: (v) => { const m = meta(); if (!m.rig) return; m.rig.manual.splice(+v, 1); persist(); selectCar(m.id); },
  inside: (v) => enterCabin(v), outside: () => { leaveCabin(); renderPan(); },
  loop: () => { S.take.loop = !S.take.loop; renderPan(); }, guides: () => { S.guides = !S.guides; renderPan(); renderSlate(); },
  play: () => { if (S.recording || S.tab !== 'takes') return; if (S.t >= 1) S.t = 0; S.take.free = false; S.playing = !S.playing; renderDock(); renderSlate(); },
  rec: () => { if (S.tab !== 'takes') enter('takes'); if (!S.recording) startRecording(); },
  tour: () => tourGo(false), tourrec: () => tourGo(true),
  mvgroup: (v) => { if (!MV_GROUPS.some(([id]) => id === v)) return; S.take.grp = v; if (S.sub.takes !== 'movimento') { S.sub.takes = 'movimento'; renderTop(); } renderPan(); persist(); },
  free: () => { S.take.free = !S.take.free; S.playing = false; if (S.take.free) { controls.target.set(0, engine.dims.H * 0.45, 0); engine.camera.up.set(0, 1, 0); } renderPan(); renderDock(); renderSlate(); },
  key: () => { if (!S.take.free) { S.take.free = true; S.playing = false; controls.target.set(0, engine.dims.H * 0.45, 0); engine.camera.up.set(0, 1, 0); renderPan(); renderSlate(); return toast('Câmera livre ligada. Posicione a vista e salve o keyframe.', 4000); } addKeyframe(); },
  clearkeys: () => { S.take.custom = []; if (S.take.move === 'custom') S.take.move = 'orbita360'; rebuildTake(); renderPan(); renderDock(); persist(); },
  sheetbg: (v) => { S.sheetBg = v; S.previews = null; renderPan(); },
  preview: () => { toast('Gerando prévia…', 20000); setTimeout(() => { const r = renderRefs(); S.previews = r.sheets.map((s) => { const c = document.createElement('canvas'); c.width = 480; c.height = Math.round(480 * s.canvas.height / s.canvas.width); c.getContext('2d').drawImage(s.canvas, 0, 0, c.width, c.height); return { name: s.name, url: c.toDataURL('image/jpeg', 0.85) }; }); renderPan(); toast(''); }, 30); },
  subject: async () => { const [f] = await pick('image/*'); if (f) { S.subjectImg = f; S.prompt.subjectRef = true; if (!S.prompt.subject) S.prompt.subject = 'the woman'; renderPan(); } },
  pack: () => { toast('Montando o pacote…', 60000); setTimeout(async () => {
    try {
      const m = meta(), r = renderRefs(), files = [];
      for (const s of [...r.sheets, ...r.singles]) files.push({ name: s.name, data: await EX.canvasBlob(s.canvas) });
      if (S.subjectImg) files.push({ name: 'image_5_personagem.' + (S.subjectImg.name.split('.').pop() || 'png'), data: S.subjectImg });
      if (S.lastTake) files.push({ name: S.lastTake.name, data: S.lastTake.blob });
      files.push({ name: 'prompt.txt', data: promptText() });
      files.push({ name: 'manifest.json', data: JSON.stringify({ car: pub(m), studio: S.studioId, mode: S.mode, scene: S.scene, pose: S.figure ? engine.figState : null, plate: { src: S.plate.src, text: S.plate.src === 'text' ? S.plate.text : undefined }, move: curMove().id, take: S.lastTake ? S.lastTake.name : null, generatedAt: new Date().toISOString(), credit: m.credit }, null, 2) });
      const st = await EX.saveFile(`altera_refs_${slug(m.name)}.zip`, await EX.makeZip(files));
      toast(st === 'ok' ? `Pacote pronto: ${files.length} arquivos` : 'O download não foi concluído.', 5000);
    } catch (e) { toast('Falha ao montar o pacote: ' + e.message, 6000); }
  }, 30); },
  x3d: (v) => { toast('Montando o GLB…', 120000); setTimeout(async () => { try { const r = await make3D(v, v === 'cena'), name = `altera_${v}_${slug(v === 'cenario' ? S.studioId : meta().name)}.glb`, st = await EX.saveFile(name, r.blob); toast(st === 'ok' ? `${name} · ${(r.blob.size / 1048576).toFixed(1)} MB` : 'O download não foi concluído.', 6000); emit('export3d', { name, size: r.blob.size, ...r.stats }); } catch (e) { toast('Não foi possível montar o GLB: ' + (e.message || e), 7000); } }, 40); },
  x3dcam: () => { toast('Lendo a câmera do take…', 60000); setTimeout(async () => { let an = null; const sw = S.take.swap.on; try { S.take.swap.on = false; swEnd(); an = sampleTake(24); const data = cameraData(an), base = 'altera_camera_' + slug(curMove().name), zip = await EX.makeZip([{ name: 'camera.json', data: JSON.stringify(data) }, { name: 'blender_camera.py', data: blenderScript(data, 'cena.glb') }]); const st = await EX.saveFile(base + '.zip', zip); toast(st === 'ok' ? `Câmera exportada: ${data.frames.length} quadros` : 'O download não foi concluído.', 5000); } catch (e) { toast('Falha ao exportar a câmera: ' + (e.message || e), 6000); } finally { if (an) an.restore(); if (sw) { S.take.swap.on = true; prepSwap(); } } }, 40); },
  carrossel: () => { toast('Fotografando…', 60000); setTimeout(async () => { try { const files = await carouselFiles(), st = await EX.saveFile(`altera_carrossel_${slug(meta().name)}.zip`, await EX.makeZip(files)); toast(st === 'ok' ? `${files.length} fotos 4:5 prontas` : 'O download não foi concluído.', 5000); } catch (e) { toast('Falha nas fotos: ' + (e.message || e), 6000); } }, 40); },
  x3dkit: () => { toast('Montando o kit 3D: cena, carro, cenário, câmera e fotos…', 300000); setTimeout(async () => {
    try {
      const m = meta(), cena = await make3D('cena', true), data = cameraData(cena.an), carro = await make3D('carro', false), cen = await make3D('cenario', false), fotos = await carouselFiles();
      const wasCam = S.prompt.cam; S.prompt.cam = true; const prompt = promptText(); S.prompt.cam = wasCam;
      const files = [{ name: 'cena.glb', data: cena.blob }, { name: 'carro.glb', data: carro.blob }, { name: 'cenario.glb', data: cen.blob }, { name: 'camera.json', data: JSON.stringify(data) }, { name: 'blender_camera.py', data: blenderScript(data, 'cena.glb') }, ...fotos, { name: 'prompt.txt', data: prompt }, { name: 'LEIA-ME.txt', data: LEIAME(m, cena.stats) }];
      const zip = await EX.makeZip(files), st = await EX.saveFile(`altera_kit3d_${slug(m.name)}.zip`, zip);
      toast(st === 'ok' ? `Kit 3D pronto: ${files.length} arquivos · ${(zip.size / 1048576).toFixed(1)} MB` : 'O download não foi concluído.', 7000); emit('export3d', { kit: true, size: zip.size });
    } catch (e) { toast('Falha ao montar o kit: ' + (e.message || e), 7000); }
  }, 40); },
  copyprompt: async () => { const t = $('#promptOut'); try { await navigator.clipboard.writeText(t.value); toast('Prompt copiado'); } catch (e) { t.focus(); t.select(); toast('Selecionei o texto. Copie com Ctrl+C.', 4000); } },
  libjson: async () => { const st = await EX.saveFile('library.json', JSON.stringify(libraryObject(), null, 2)); toast(st === 'ok' ? 'library.json exportado' : 'O download não foi concluído.'); },
  libzip: async () => { toast('Juntando modelos…', 60000); const files = [{ name: 'library.json', data: JSON.stringify(libraryObject(), null, 2) }]; for (const c of S.cars) { if (c.kind !== 'glb') continue; const b = memBlobs.get(c.id) || (await idb.get('glb:' + c.id)); if (b) files.push({ name: `models/${c.id}.glb`, data: b }); } const st = await EX.saveFile('altera_library.zip', await EX.makeZip(files)); toast(st === 'ok' ? `Biblioteca exportada com ${files.length - 1} modelo(s)` : 'O download não foi concluído.', 5000); },
  libimport: async () => { const [f] = await pick('.json,.zip,application/json,application/zip'); if (f) try { await importLibrary(f); } catch (e) { toast(e.message, 6000); } },
};
for (const k of ['interior', 'base', 'angles', 'closeups', 'subjectRef', 'video', 'cam']) A['p-' + k] = () => { S.prompt[k] = !S.prompt[k]; S.previews = null; renderPan(); persist(); };

const IN = {
  cbdur: (v, el) => { const c = myCombo('my:' + S.take.cbSel), x = c && c.items[+el.dataset.i], n = parseFloat(String(v).replace(',', '.')); if (!x || !(n > 0)) return; x.dur = Math.max(0.5, Math.min(120, +n.toFixed(1))); cbApply(c, true); },
  cbname: (v) => { const c = myCombo('my:' + S.take.cbSel); if (!c) return; c.name = String(v).trim().slice(0, 40) || 'Minha combinação'; persist(); renderSlate(); },
  'lt-k': (v) => { S.lights.k = Math.max(0.3, Math.min(2.5, +v / 100)); applyLights(); },
  'foto-cb': (v) => { if (S.foto.free) { S.foto.free.cb = +v; fotoApply(); goPose(true); fotoPreview(); } },
  paint: (v) => setSetup('paint', v), rim: (v) => setSetup('rim', v), caliper: (v) => setSetup('caliper', v), tint: (v) => setSetup('tint', +v),
  'pl-text': (v) => { S.plate.text = v; clearTimeout(plate.t); plate.t = setTimeout(refreshPlate, 220); },
  'pl-fy': (v) => { setPl('fy', v / 100); if (S.plateView !== 'front') { S.plateView = 'front'; goPose(); } }, 'pl-ry': (v) => { setPl('ry', v / 100); if (S.plateView !== 'rear') { S.plateView = 'rear'; goPose(); } },
  'pl-size': (v) => setPl('size', v / 100), 'pl-out': (v) => setPl('out', v / 1000),
  'fig-along': (v) => setFig({ along: v / 100 }), 'fig-dist': (v) => setFig({ dist: v / 100 }), 'fig-yaw': (v) => setFig({ yaw: +v }),
  exposure: (v) => { engine.studio.exposure = +v; engine.renderer.toneMappingExposure = +v; }, keyi: (v) => { engine.studio.key.i = +v; engine.key.intensity = +v; },
  envrot: (v) => engine.setEnvRotation(THREE.MathUtils.degToRad(+v)), rimi: (v) => { engine.studio.rim.i = +v; engine.rim.intensity = +v; }, rimc: (v) => { engine.studio.rim.c = v; engine.rim.color.set(v); },
  reflect: (v) => { engine.studio.reflect = +v; engine.applyStudio(); }, bloom: (v) => { engine.studio.bloom = +v; engine.bloom.strength = +v; engine.bloom.enabled = +v > 0.01; },
  top: (v) => { engine.studio.top = v; engine.applyStudio(); }, horizon: (v) => { engine.studio.horizon = v; engine.applyStudio(); }, floor: (v) => { engine.studio.floor = v; engine.applyStudio(); },
  steer: (v) => { S.steer = +v; }, adjK: (v) => { S.take.adjK = +v; }, adjRot: (v) => { S.take.adjRot = +v; }, adjH: (v) => { S.take.adjH = +v; }, partamt: (v) => { meta().setup.openAmt = v / 100; },
  'seat-x': (v) => seatSet('x', +v), 'seat-y': (v) => seatSet('y', +v), 'seat-z': (v) => seatSet('z', +v), 'seat-mm': (v) => seatSet('mm', +v),
  dur: (v) => { S.take.dur = +v; if (!isSeq() && S.take.driving) rebuildTake(); updateTime(); }, speed: (v) => { S.take.speed = +v; if (!isSeq() && S.take.driving) rebuildTake(); renderSlate(); }, blurAmt: (v) => { S.take.blurAmt = +v; }, shakeAmt: (v) => { S.take.shakeAmt = +v; }, lens: (v) => { S.take.lens = +v; rebuildTake(); renderSlate(); },
  bpm: (v) => { S.take.bpm = +v; if (isSeq()) { rebuildTake(); renderDock(); } }, k: (v) => { S.take.k = +v; if (isSeq()) rebuildTake(); },
  scrub: (v) => { S.t = v / 1000; S.playing = false; S.take.free = false; updateTime(); },
  'c-name': (v) => { meta().name = v.toUpperCase().slice(0, 40); },
  'c-author': (v) => (meta().credit.author = v), 'c-license': (v) => (meta().credit.license = v), 'c-source': (v) => (meta().credit.source = v),
  'p-subject': (v) => { S.prompt.subject = v; $('#promptOut').value = promptText(); }, 'p-subjectAction': (v) => { S.prompt.subjectAction = v; $('#promptOut').value = promptText(); }, 'p-studio': (v) => { S.prompt.studio = v; $('#promptOut').value = promptText(); },
  role: (v, el) => { const mt = car.materials[+el.dataset.i], was = car.roles[mt.uuid], LT = ['headlight', 'taillight', 'light']; car.roles[mt.uuid] = v; meta().roles[mt.name] = v; if (LT.includes(v) || LT.includes(was)) { persist(); selectCar(S.sel); return; } applySetup(); engine.refreshMaterials(); }, // papel de luz muda a montagem das lâmpadas: recarrega o carro
};

async function handleFile(f) {
  if (/\.(glb|gltf)$/i.test(f.name)) { if (/\.gltf$/i.test(f.name)) return toast('Use o arquivo .glb (binário único). O .gltf depende de arquivos externos.', 6000); return importGLB(f); }
  if (/\.(json|zip)$/i.test(f.name)) { try { await importLibrary(f); } catch (e) { toast(e.message, 6000); } return; }
  toast('Formato não suportado: ' + f.name, 4000);
}

function bindUI() {
  document.addEventListener('click', (e) => {
    const svg = e.target.closest && e.target.closest('#fotomap'); if (!svg || e.target.closest('[data-act]')) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()), x = +q.x.toFixed(1), z = +q.y.toFixed(1);
    if (engine.lojaMapOn) { // ponto livre no mapa completo: o fundo sai virado para a loja; se cair em cima de construção, avisa
      const c = Engine.MAPA.c, hit = engine.lojaRoof(x, z); if (hit > 0.6) { toast('Aí tem construção ou árvore. Escolha um ponto no piso.', 3500); return; }
      S.foto.free = { id: 'livre', n: 'Ponto livre', map: true, livre: true, x, z, y: Math.max(0, hit), cb: Math.round(THREE.MathUtils.radToDeg(Math.atan2(z - c[1], x - c[0])) / 5) * 5, en: 'on the grounds of the GO-X store, the black container-built showroom with yellow louvres in the background' };
      S.foto.spot = 'livre'; A.fotospot('livre'); return; }
    if (z > 29) return;
    const ins = Engine.LOJA_BOXES.find((b) => b[2] <= 0 && x > b[0] && x < b[1] && z > b[4] && z < b[5]), inId = ins ? (z < -17 ? 'loja_showroom' : Math.abs(x) < 8.7 && Math.abs(z) < 4.5 ? 'loja_salao' : null) : null;
    if (ins && !inId) { toast('Aí é parede ou pilar. Escolha um ponto ao lado.', 3500); return; }
    S.foto.free = { id: 'livre', n: 'Ponto livre', x, z, cb: Math.round(THREE.MathUtils.radToDeg(Math.atan2(z, x)) / 5) * 5, ...(inId ? { in: inId, cb: 90 } : {}), en: inId ? '' : 'on the grounds of the GO-X store, the black container building with yellow fins in the background' };
    S.foto.spot = 'livre'; A.fotospot('livre');
  });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b) return; const f = A[b.dataset.act]; if (f) f(b.dataset.v, b); });
  document.addEventListener('input', (e) => {
    const el = e.target.closest('[data-in]'); if (!el) return; const f = IN[el.dataset.in]; if (!f) return;
    f(el.value, el); if (String(el.dataset.in).startsWith('adj')) { const hs = $('#hs-camera'); if (hs) hs.textContent = adjSummary(); } const o = $('#o-' + el.dataset.in); if (o) o.textContent = el.dataset.in === 'lens' && +el.value === 0 ? 'auto' : el.value + (el.dataset.unit || '');
    persist();
  });
  document.addEventListener('change', (e) => { const el = e.target.closest('[data-in]'); if (el && ['bpm', 'k', 'dur', 'pl-fy', 'pl-ry', 'speed', 'cbname', 'cbdur'].includes(el.dataset.in)) renderPan(); });
  window.addEventListener('keydown', (e) => {
    const typing = e.target.closest && e.target.closest('input[type=text],textarea,select');
    if (e.key === 'Escape') { if (typing) e.target.blur(); else if (tourRun && !S.recording) tourEnd(true); else A.back(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase(), range = e.target.type === 'range';
    if ((k === 'arrowleft' || k === 'q') && !range) { e.preventDefault(); nav(-1); }
    else if ((k === 'arrowright' || k === 'e') && !range) { e.preventDefault(); nav(1); }
    else if (k === 'arrowup' && !range) { e.preventDefault(); cycle(-1); }
    else if (k === 'arrowdown' && !range) { e.preventDefault(); cycle(1); }
    else if (k === 'enter' && !(e.target.closest && e.target.closest('button'))) A.accept();
    else if (k === 'backspace') A.back();
    else if (k === ' ' && S.tab === 'takes') { e.preventDefault(); A.play(); }
    else if (k === 'r' && S.tab === 'takes') A.rec();
    else if (k === 'p') tourGo(false);
    else if (k === 'n' && S.tab === 'takes') A.newseed();
    else if (k === 'm') A.driving();
    else if (k === 'b' && S.tab === 'takes') A.blur();
    else if (k === 't' && S.tab === 'takes') A.shake();
    else if (k === 'x' && S.tab === 'takes') A.swap();
    else if (k === 'k' && S.tab === 'takes') A.key();
    else if (k === 'c' && S.tab !== 'takes') A.nextstudio();
    else if (k === 'g') A.guides();
    else if (k === 'h') A.hud();
    else if (k === 'l') A.lights();
    else if (k === 'f') { const el = document.documentElement; try { (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()).catch(() => {}); } catch (err) { /* sem tela cheia */ } }
  });
  $('#win').addEventListener('wheel', (e) => { e.preventDefault(); nav(e.deltaY + e.deltaX > 0 ? 1 : -1); }, { passive: false });
  let pd = null; document.addEventListener('pointerdown', () => { if (tourRun && !S.recording && performance.now() - tourRun.t0 > 400) tourEnd(true); }, true); // passeio completo: qualquer toque sai
  engine.canvas.addEventListener('pointerdown', (e) => { anim.on = false; menuRollT = 0; pd = [e.clientX, e.clientY]; });
  engine.canvas.addEventListener('pointerup', (e) => { if (pickOn && pd && Math.hypot(e.clientX - pd[0], e.clientY - pd[1]) < 6) pickAt(e.clientX, e.clientY); pd = null; });
  let depth = 0; const drop = $('#drop');
  window.addEventListener('dragenter', (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { depth++; drop.hidden = false; } });
  window.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) drop.hidden = true; });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', async (e) => { e.preventDefault(); depth = 0; drop.hidden = true; for (const f of [...(e.dataTransfer ? e.dataTransfer.files : [])]) await handleFile(f); });
  new ResizeObserver(layout).observe($('#view')); new ResizeObserver(() => { if (S.tab === 'takes') layout(); }).observe($('#dock'));
  let uiWas = uiNow() + stacked(); window.addEventListener('resize', () => { applyUi(); const now = uiNow() + stacked(); if (now !== uiWas) { uiWas = now; if (S.ui === 'auto') S.simple = uiNow() !== 'desktop'; renderAll(); if (S.tab !== 'takes') goPose(true); } });
}

/* ---------- API pública ---------- */
const pub = (c) => ({ id: c.id, name: c.name, brand: c.brand, kind: c.kind, class: c.cls, credit: c.credit, stats: c.stats, setup: c.setup, yaw: c.yaw || 0, file: c.file || null });
const API = {
  version: '0.9.3',
  list: () => S.cars.map(pub),
  select: async (id) => { await selectCar(id); return pub(meta()); },
  open: (tab, item) => { if (!MENU[tab]) throw new Error('seção desconhecida'); if (S.tab !== tab) enter(tab); if (item && tab !== 'menu') pickItem(item); return [S.tab, curItem()]; },
  setPaint: (hex, finish) => { const m = meta(); m.setup.paint = hex; if (finish && FINISHES[finish]) m.setup.finish = finish; applySetup(); persist(); if (S.tab === 'oficina') renderPan(); return m.setup; },
  setStudio: (id) => { if (!STUDIOS.some((s) => s.id === id)) throw new Error('cenário desconhecido'); A.studio(id); return id; },
  setMode: (mode) => { A.mode(mode); return mode; },
  mapReady: () => loadLojaMap(), mapInfo: () => (engine.lojaMapOn ? S.lojaMap : null),
  takeInfo: () => (take ? { keys: take.keys.length, safe: take.safe || null, shots: take.shots ? take.shots.length : 0, dur: S.take.dur } : null),
  moves: () => MOVES.map((m) => ({ id: m.id, name: m.name, group: m.group, dur: m.dur })),
  styles: () => STYLES.map((s) => ({ id: s.id, name: s.name, ref: s.ref })),
  playScene: (id) => { if (!SCENES.some((x) => x.id === id)) throw new Error('cena desconhecida'); if (S.tab !== 'takes') enter('takes'); S.sub.takes = 'cenas'; A.scenetake(id); renderTop(); return curMove().id; },
  setBlur: (on, amount) => { S.take.blur = !!on; if (amount) S.take.blurAmt = Math.max(50, Math.min(94, +amount)); if (S.tab === 'takes') { renderPan(); renderDock(); } persist(); return { blur: S.take.blur, amount: S.take.blurAmt }; },
  play: (id, o = {}) => { if (S.tab !== 'takes') enter('takes'); if (o.driving != null) S.take.driving = !!o.driving; if (o.speed) S.take.speed = +o.speed; setMove(id); if (o.dur) S.take.dur = o.dur; return curMove().id; },
  setCruise: (on, speed) => { if (speed) S.take.speed = +speed; A.cruise(on ? '1' : '0'); return { cruise: S.cruise, speed: S.take.speed, kind: cruiseKind() }; },
  swapState: () => ({ on: CS.on, t: +CS.t.toFixed(2), car: engine.carRoot.position.toArray().map((v) => +v.toFixed(2)), old: CS.ghost ? CS.ghost.position.toArray().map((v) => +v.toFixed(2)) : null }),
  carMoving: () => carMoving(),
  photoSpots: () => fotoSpots().map((x, i) => ({ n: i + 1, id: x.id, name: x.n, x: x.x, z: x.z, inside: !!x.in })),
  photoAngles: () => FOTO_ANGLES.map((a) => ({ id: a.id, name: a.n })),
  setPhoto: (o = {}) => { if (S.tab !== 'estudio') enter('estudio'); if (S.sub.estudio !== 'fotos') pickItem('fotos'); if (o.px) S.foto.px = +o.px; if (o.format && FOTO_FMT[o.format]) S.foto.fmt = o.format; if (o.night != null) S.foto.night = !!o.night; if (o.flip != null) S.foto.flip = !!o.flip; if (o.spot && fotoSpots().some((x) => x.id === o.spot)) S.foto.spot = o.spot; if (o.angle) S.foto.ang = o.angle; fotoApply(); goPose(true); renderPan(); const { sp, an } = fotoNow(); return { spot: sp.id, angle: an.id, format: S.foto.fmt, night: S.foto.night, size: fotoSize() }; },
  photo: (o = {}) => { const { sp, an } = fotoNow(); return fotoCanvas(sp, an, !!o.current).toDataURL('image/png'); },
  photoPrompt: () => fotoPrompt(),
  combos: () => myList().map((c) => ({ id: 'my:' + c.id, name: c.name, dur: myDur(c), items: c.items.map((x) => ({ ...x })) })),
  saveCombo: (name, items) => { if (!Array.isArray(items) || !items.length || items.some((x) => !MOVES.some((m) => m.id === x.move))) throw new Error('itens: [{ move, dur }] com ids de AlteraGarage.moves()'); const c = { id: Date.now().toString(36), name: String(name || 'Minha combinação').slice(0, 40), items: items.slice(0, 24).map((x) => ({ move: x.move, dur: Math.max(0.5, Math.min(120, +x.dur || MOVES.find((m) => m.id === x.move).dur)) })) }; myList().push(c); S.take.cbSel = c.id; persist(); if (S.tab === 'takes') renderPan(); return 'my:' + c.id; },
  tour: (o = {}) => { tourGo(!!o.record); return { dur: S.take.dur, stops: MENU_STOPS.slice(0, -1), path: tourInfo() }; }, tourInfo: () => tourInfo(),
  setLights: (o = {}) => { for (const k of ['head', 'tail', 'cabin', 'beam']) if (o[k] != null) S.lights[k] = !!o[k]; if (o.intensity) S.lights.k = Math.max(0.3, Math.min(2.5, +o.intensity)); if (o.cabinColor) S.lights.cabinColor = o.cabinColor; applyLights(); if (S.tab === 'oficina') renderPan(); persist(); return API.lights(); },
  lights: () => ({ ...S.lights, found: car && car.lamps ? { head: car.lamps.list.head, tail: car.lamps.list.tail, cabin: car.lamps.list.cabin, pos: car.lamps.pos } : null }),
  setScreen: (mode, fx) => { if (mode) A.ui(mode); if (fx) A.fx(fx); return API.screen(); },
  screen: () => ({ mode: S.ui, now: uiNow(), stacked: stacked(), fx: S.fx, lite: lite(), simple: S.simple }),
  setDriving: (on, speed) => { S.take.driving = !!on; S.take.halt = !on; S.take.carAct = on ? 'andando' : 'parado'; if (speed) S.take.speed = +speed; if (S.tab === 'takes') { if (!isSeq()) rebuildTake(); renderPan(); renderDock(); renderSlate(); } persist(); return { driving: S.take.driving, speed: S.take.speed }; },
  playStyle: (id, o = {}) => { if (!STYLES.some((s) => s.id === id) && !myCombo(id)) throw new Error('estilo desconhecido'); if (myCombo(id)) S.take.cbSel = myCombo(id).id; if (S.tab !== 'takes') enter('takes'); if (o.seed) S.take.seed = o.seed; if (o.bpm) S.take.bpm = o.bpm; setStyle(id); return take.shots.map((s) => ({ shot: s.pt, dur: +s.dur.toFixed(2) })); },
  stop: () => { S.playing = false; },
  export3D: async (what = 'cena') => { if (!['cena', 'carro', 'cenario'].includes(what)) throw new Error('use cena, carro ou cenario'); const r = await make3D(what, what === 'cena'); return { blob: r.blob, size: r.blob.size, ...r.stats, frames: r.an ? r.an.n : 0 }; },
  cameraPath: () => { let an = null; try { an = sampleTake(24); return cameraData(an); } finally { if (an) an.restore(); } },
  thumb: (id) => { const m = S.cars.find((c) => c.id === (id || S.sel)); return m ? m.thumb || null : null; },
  setSwap: (o = {}) => { const sp = S.take.swap; if (Array.isArray(o.stages)) sp.list = o.stages.filter((x) => x && S.cars.some((c) => c.id === x.car)).slice(0, SW_MAX).map((x) => ({ car: x.car, ...(x.paint ? { paint: x.paint } : {}) })); if (o.fx && SWFX[o.fx]) sp.fx = o.fx; if (o.on != null) { sp.on = !!o.on && sp.list.length > 1; if (!sp.on) swEnd(); } swChanged(); return { on: sp.on, fx: sp.fx, stages: swStages(), ready: SW.ready, current: SW.cur }; },
  swap: () => ({ on: S.take.swap.on, fx: S.take.swap.fx, stages: swStages(), ready: SW.ready, current: SW.cur }),
  rig: () => (car ? { wheels: car.wheels ? car.wheels.length : 0, parts: (car.parts || []).map((p) => ({ id: p.id, name: p.name, open: p.target > 0.5, size: p.size, nodes: p.count })), report: car.rigReport || null } : null),
  openPart: (id, on = true) => { const ps = (car.parts || []).filter((p) => id === 'all' || p.id === id); for (const p of ps) p.target = on ? 1 : 0; saveOpen(); if (S.tab === 'oficina') renderPan(); return ps.map((p) => p.id); },
  enterCar: (seat = 'driver') => { if (S.tab !== 'oficina') enter('oficina'); S.sub.oficina = 'interior'; renderTop(); enterCabin(seat); return seat; },
  leaveCar: () => { leaveCabin(); renderPan(); },
  poses: () => POSES.map((x) => ({ id: x.id, name: x.name, ref: x.ref, prompt: x.en })),
  setPose: (id, o = {}) => { if (!POSES.some((x) => x.id === id)) throw new Error('pose desconhecida'); S.figure = true; S.scene = null; setFig({ pose: id, at: null, along: 0, dist: 0, yaw: 0, ...o }); if (S.tab !== 'takes') goPose(); renderPan(); persist(); return engine.figState; },
  scenes: () => SCENES.map((x) => ({ id: x.id, name: x.name, ref: x.ref, pose: x.pose, studio: x.studio })),
  setScene: (id) => { if (!SCENES.some((x) => x.id === id)) throw new Error('cena desconhecida'); if (S.tab !== 'estudio') enter('estudio'); S.sub.estudio = 'cenas'; A.scene(id); renderTop(); return id; },
  setPlate: async (o = {}) => {
    if (o.image) await loadPlateImage(o.image); else if (o.text != null) { S.plate.text = String(o.text); S.plate.src = 'text'; if (PLATE_STYLES[o.style]) S.plate.style = o.style; } else if (o.default) S.plate.src = 'gox';
    const m = meta(); if (o.front != null || o.rear != null) m.setup.pl = { ...(m.setup.pl || {}), ...(o.front != null ? { front: !!o.front } : {}), ...(o.rear != null ? { rear: !!o.rear } : {}) };
    await refreshPlate(); persist(); if (S.tab === 'oficina') renderPan(); return { src: S.plate.src, text: S.plate.text, style: S.plate.style, ...plate.res };
  },
  capture: (w = 1920, h = 1080) => engine.snapshot(w, h, () => {}, {}).toDataURL('image/png'),
  addGLB: async (src, info = {}) => { let f = src; if (typeof src === 'string') { const r = await fetch(src); if (!r.ok) throw new Error('não foi possível baixar o modelo'); const b = await r.blob(); f = new File([b], src.split('/').pop().split('?')[0] || 'modelo.glb'); } return importGLB(f, info); },
  exportLibrary: () => libraryObject(),
  prompt: () => promptText(),
  on: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); },
};
window.AlteraGarage = API;
window.addEventListener('message', async (e) => {
  const m = e.data; if (!m || m.altera !== 'call' || typeof API[m.method] !== 'function' || m.method === 'on') return;
  let out; try { out = { altera: 'result', id: m.id, result: await API[m.method](...(m.args || [])) }; } catch (err) { out = { altera: 'result', id: m.id, error: String(err.message || err) }; }
  if (e.source) e.source.postMessage(out, '*');
});

/* ---------- inicialização ---------- */
async function boot() {
  const canvas = $('#gl');
  try { engine = new Engine(canvas); } catch (e) { console.error('ENGINE', (e && e.stack) || e); $('#fatal').hidden = false; return; }
  loader = new GLTFLoader(); try { loader.setMeshoptDecoder(MeshoptDecoder); } catch (e) { /* opcional */ }
  loader.pluginCallbacks.unshift((parser) => inlineTextures(parser)); // texturas embutidas sem endereço blob:
  controls = new OrbitControls(engine.camera, canvas); controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 0.4; controls.maxDistance = 40; controls.maxPolarAngle = Math.PI * 0.6;
  await idb.open(); const saved = await idb.get('meta');
  S.cars = defaultCars(); if (saved && UI_NAMES[saved.ui]) S.ui = saved.ui; if (saved && ['auto', 'full', 'lite'].includes(saved.fx)) S.fx = saved.fx; applyUi(); S.simple = uiNow() !== 'desktop';
  if (saved) {
    for (const c of saved.cars || []) { const cur = S.cars.find((x) => x.id === c.id); if (cur) Object.assign(cur, { setup: { ...cur.setup, ...c.setup }, thumb: saved.v === 3 ? c.thumb : null }); else if (c.kind === 'glb') S.cars.push(c); }
    Object.assign(S.take, saved.take || {}); Object.assign(S.prompt, saved.prompt || {}); if (saved.foto) Object.assign(S.foto, saved.foto, { px: 2160 }); if (saved.lights) Object.assign(S.lights, saved.lights); S.take.free = false; S.sel = saved.sel; S.take.swap = { on: false, list: [], fx: 'varredura', ...(S.take.swap || {}) }; if (!SWFX[S.take.swap.fx]) S.take.swap.fx = 'varredura'; S.take.swap.list = (S.take.swap.list || []).filter((x) => x && S.cars.some((c) => c.id === x.car)).slice(0, SW_MAX);
    if (!MOVES.some((m) => m.id === S.take.move) && S.take.move !== 'custom' && !SCENES.some((x) => 'cena:' + x.id === S.take.move)) S.take.move = 'orbita360';
    if (S.scene && !SCENES.some((x) => x.id === S.scene)) S.scene = null;
    if (saved.skinV === 2 && SKINS.some((k) => k[0] === saved.skin)) S.skin = saved.skin; if (saved.floorLogo === false) S.floorLogo = false; S.cruise = !!saved.cruise; S.take.wheels = false; // o antigo "girar rodas" girava sem parar em todas as telas: saiu if (typeof saved.simple === 'boolean') S.simple = saved.simple; // quem vem de versão anterior abre na skin nova
    // versões antigas mantêm carros e ajustes, mas passam a abrir no cenário novo
    if (saved.v === 3) {
      Object.assign(S, { mode: saved.mode || 'real', figure: !!saved.figure, uniform: saved.uniform !== false, scene: saved.scene || null, studioId: saved.menuV === 3 && STUDIOS.some((s) => s.id === saved.studioId) ? saved.studioId : S.studioId });
      if (saved.plate) S.plate = { ...S.plate, ...saved.plate }; if (saved.fig && POSES.some((x) => x.id === saved.fig.pose)) engine.figState = { ...engine.figState, ...saved.fig };
      if (saved.studio && saved.menuV === 3) engine.applyStudio(saved.studio);
    }
  }
  if (!saved || saved.v !== 3 || !saved.studio || saved.menuV !== 3) { engine.applyStudio(STUDIOS.find((s) => s.id === S.studioId)); S.prompt.studio = STUDIO_EN[S.studioId]; }
  engine.fig.setUniform(S.uniform);
  const hash = location.hash.slice(1); if (MENU[hash]) { S.tab = hash; S.menuIdx = Math.max(0, MENU.menu.items.findIndex((x) => x[0] === hash)); }
  if (new URLSearchParams(location.search).get('embed')) { $('#app').classList.add('nohud', 'embed'); S.hud = false; }
  { const st = document.documentElement.style; st.setProperty('--logo', `url("${LOGO_VMF}")`); st.setProperty('--logo-gox', `url("${LOGO_GOX}")`); st.setProperty('--icon-gox', `url("${ICON_GOX}")`); st.setProperty('--neon-gox', `url("${NEON_GOX}")`); st.setProperty('--lockup-gox', `url("${LOCKUP_GOX}")`); }
  bindUI(); renderTop(); layout(); if ((S.skin === 'vmf' || S.skin === 'gox') && !window.__fast) sting();
  engine.mode = S.mode;
  await refreshPlate();
  // a biblioteca entra antes do primeiro carro, para a página já abrir num modelo de verdade (com limite de espera)
  let shelfLate = false; { const sh = loadShelf(true).catch(() => 0); const got = await Promise.race([sh.then(() => 1), new Promise((r) => setTimeout(() => r(0), 6000))]); if (!got) { shelfLate = true; sh.then(() => { if (dropConcepts()) { renderAll(); persist(); if (!S.cars.some((c) => c.id === S.sel)) selectCar(firstCar()); } }); } }
  if (!shelfLate) dropConcepts();
  const first = firstCar(); S.sel = first;
  await selectCar(first);
  if (S.sel !== first || !car) { S.sel = S.cars[0].id; await selectCar(S.cars[0].id); }
  if (!car) { S.cars = defaultCars().concat(S.cars); S.sel = S.cars[0].id; await selectCar(S.sel); } // nenhum modelo abriu: volta um carro genérico para a tela não ficar vazia
  if (S.tab === 'takes') { S.playing = true; rebuildTake(); renderAll(); }
  loadLojaMap();
  let cruiseDist = 0, last = performance.now(), shift = targetShift(), shiftY = targetShiftY(), clock = 0, lastShot = -1; engine.setShift(shift, shiftY);
  const loop = (now, once) => {
    if (window.__pause && !once) { last = now; requestAnimationFrame(loop); return; }
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now; clock += dt;
    const inTake = S.tab === 'takes' && !S.take.free && take;
    if (S.playing && inTake) {
      S.t += dt / S.take.dur;
      if (S.t >= 1) { if (S.recording) { S.t = 1; finishRecording(); } else if (S.take.loop) S.t = 0; else { S.t = 1; S.playing = false; renderDock(); if (tourRun) tourEnd(); } }
      updateTime();
    }
    swapTick(inTake); // troca de carros: pode mudar o carro deste quadro
    if (S.take.turntable && (S.playing || S.tab !== 'takes')) engine.carRoot.rotation.y += dt * 0.5;
    // movimento do próprio carro (queda, entrada, giro...) ou esteira (rig)
    // fora dos takes: carro andando no cenário (volta de verdade no anel, esteira nos outros) e a troca com saída e entrada
    const out = S.tab !== 'takes', kind = out && S.cruise ? cruiseKind() : null; let slot = null;
    if (out) { if (kind && !CS.on) cruiseDist += (S.take.speed / 3.6) * dt; if (kind === 'anel') { const rg = engine.ringInfo; slot = { ...ringAt(cruiseDist / rg.r, rg), dist: cruiseDist, steer: -(rg.side || -1) * 9, roll: (rg.side || -1) * 1.0 }; } }
    else if (CS.on) csEnd();
    const base = kind ? cruiseDist : 0, arrive = out && CS.on ? csStep(dt, slot, base) : null;
    if (inTake && take.seek) take.seek(S.t); // combinação montada: o plano da vez dita o que o carro faz
    const actMv = inTake ? actMove() : null; let cm = inTake ? (take.car && !halted() ? take.car(S.t, { ...engine.dims, ring: engine.ringInfo }) : actMv ? actMv.car(S.t, { ...engine.dims, ring: engine.ringInfo }) : null) : arrive || slot, ringGo = false;
    // take com o carro andando num cenário com pista em anel: ele dá a volta de verdade e a câmera viaja presa a ele (roda girando com a loja parada não existe)
    if (inTake && !cm && !halted() && engine.ringInfo && takeDrives()) { const rg = engine.ringInfo, dd = (S.take.speed / 3.6) * S.t * S.take.dur; cm = { ...ringAt(dd / rg.r, rg), dist: dd, steer: -(rg.side || -1) * 9, roll: (rg.side || -1) * 1.0 }; ringGo = true; }
    engine.setCarPose(cm);
    engine.figCarry(cm && (actMv || slot || ringGo) && engine.figOnCar ? cm : null); figTick(inTake);
    if (cm && inTake) engine.setRing(take.ring != null ? ((S.t - take.ring) * S.take.dur) / 1.3 : -1);
    engine.setOpenSky(!!(cm && inTake && take.ring != null));
    engine.setBlur(inTake && S.playing && S.take.blur ? S.take.blurAmt / 100 : 0, dt);
    let shNow = null; if (inTake && take.shots) { const tt = S.t * take.dur; shNow = take.shots.find((x) => tt >= x.start && tt < x.start + x.dur) || take.shots[take.shots.length - 1]; if (shNow.studio) seqStudio(shNow.studio); }
    const going = inTake ? !halted() && !cm && (take.drive || S.take.driving || (shNow && shNow.drive)) : kind === 'esteira';
    const fv = S.figure && !(inTake && take.hideFig) && !((going || slot || (cm && (actMv || ringGo))) && !engine.figOnCar && !S.inside) && !(out && CS.on); if (engine.figure.visible !== fv) engine.figure.visible = fv;
    const drive = cm ? cm.dist || 0 : going ? (inTake ? (S.take.speed / 3.6) * S.t * S.take.dur : cruiseDist) : 0; engine.setDrive(inTake ? (cm ? 0 : drive) : going ? cruiseDist : 0);
    if (car && car.wheels) { const sr = THREE.MathUtils.degToRad(cm && cm.steer ? cm.steer : inTake ? 0 : S.steer || 0); for (const w of car.wheels) if (w.userData.front) w.rotation.y = w.userData.baseY + sr; }
    if (drive && car && car.wheels) { for (const w of car.wheels) w.userData.spin.rotation.z = -(drive / (w.userData.r || 0.35)) * (w.userData.spinSign || 1); }
    // portas, capô e porta-malas: seguem o take quando ele manda, senão vão para o estado escolhido na Oficina
    if (car && car.parts && car.parts.length) { const tp = inTake && take.parts ? take.parts(S.t) : null, amt = (meta().setup.openAmt ?? 1); for (const p of car.parts) { const want = tp ? tp[p.id] ?? (p.id.startsWith('door') ? tp.doors : undefined) : undefined; let v = p.v; if (want != null) v = want; else if (v !== p.target) v += Math.sign(p.target - v) * Math.min(Math.abs(p.target - v), dt * 1.5); if (v !== p.v || p._amt !== amt) { p._amt = amt; setPart(p, v); p.pivot.rotation[p.axis] = p.sign * p.max * amt * smooth(v); } } }
    if (!S.recording) { const ts = targetShift(), ty = targetShiftY(), k = Math.min(1, dt * 6); shift += (ts - shift) * k; shiftY += (ty - shiftY) * k; engine.setShift(Math.abs(ts - shift) < 0.001 ? ts : shift, Math.abs(ty - shiftY) < 0.001 ? ty : shiftY); }
    controls.enabled = !inTake && !anim.on;
    // balanço lento da câmera no menu, como uma câmera de mão parada
    controls.autoRotate = !inTake && !anim.on && S.tab !== 'takes' && !reduced() && !lite() && !S.inside && !pickOn && !(S.tab === 'estudio' && S.sub.estudio === 'fotos'); controls.autoRotateSpeed = 0.35 * Math.sin(clock * 0.35);
    if (inTake) { camRaw.ok = false; take.apply(engine.camera, S.t, engine.camera.aspect, clock);
      // ajuste rápido: aproxima ou afasta, gira em volta do carro e sobe a câmera, sem mexer no movimento do take
      { const T = S.take, tk = take.shots ? take.shots[take.cur].take : take, cam = engine.camera, adj = T.adjK !== 100 || T.adjRot || T.adjH, fol = cm && (actMv || ringGo), sh = T.shake ? T.shakeAmt / 100 : 0, R = THREE.MathUtils.degToRad;
        if (adj || fol || sh || (engine.loja.visible && engine.lojaAvoidOn)) {
          const a = tk._a.clone(), p = cam.position.clone(), up = new THREE.Vector3(0, 1, 0);
          if (adj) { p.sub(a).multiplyScalar(T.adjK / 100).add(a); p.y = Math.max(0.06, p.y + T.adjH / 100); if (T.adjRot) { p.applyAxisAngle(up, R(T.adjRot)); a.applyAxisAngle(up, R(T.adjRot)); } }
          // tremedeira: vibração curta de câmera presa ao carro, não balanço de câmera na mão
          if (sh) { const t = clock; p.x += (Math.sin(t * 47) * 0.006 + Math.sin(t * 83 + 1) * 0.004) * sh; p.y += (Math.sin(t * 61 + 2) * 0.007 + Math.sin(t * 97) * 0.004) * sh; p.z += Math.sin(t * 53 + 1) * 0.005 * sh; a.x += Math.sin(t * 44) * 0.012 * sh; a.y += Math.sin(t * 39 + 3) * 0.014 * sh; }
          // carro andando de verdade: a câmera viaja no referencial dele (posição e rumo do trajeto)
          if (fol) { const hd = R(cm.head ?? cm.yaw ?? 0), off = new THREE.Vector3(cm.x || 0, 0, cm.z || 0); p.applyAxisAngle(up, hd).add(off); a.applyAxisAngle(up, hd).add(off); }
          if (!take.planned) engine.lojaAvoid(p); // na loja, o empurrão em tempo real só vale para o take que não teve o percurso planejado (rig, manobras do carro, combinações)
          cam.position.copy(p); cam.up.set(0, 1, 0); cam.lookAt(a); const rl = (tk._roll || 0) + (sh ? Math.sin(clock * 71 + 2) * 0.45 * sh : 0); if (rl) cam.rotateZ(R(rl));
        } } if (cm && take.follow) { const cp = engine.carRoot.position; engine.camera.lookAt(cp.x, cp.y + engine.dims.H * 0.45, cp.z); } if (take.shots && take.cur !== lastShot) { lastShot = take.cur; engine.cutBlur(); renderSlate(); const li = document.querySelectorAll('.shots li'); li.forEach((el, i) => el.classList.toggle('on', i === take.cur)); } }
    else { const cam = engine.camera; if (camRaw.ok) cam.position.copy(camRaw.p); // desfaz o deslocamento do quadro anterior antes de os controles lerem a câmera
      if (anim.on) stepAnim(dt); else { controls.update(); if (cam.position.y < 0.07) { cam.position.y = 0.07; cam.lookAt(controls.target); } }
      camRaw.p.copy(cam.position); camRaw.ok = true;
      // carro andando no anel: a câmera do menu viaja com a vaga do carro e desvia da loja
      if (slot) { const up = new THREE.Vector3(0, 1, 0), hd = THREE.MathUtils.degToRad(slot.head || 0), off = new THREE.Vector3(slot.x, 0, slot.z), p = cam.position.clone().applyAxisAngle(up, hd).add(off), a = controls.target.clone().applyAxisAngle(up, hd).add(off); engine.lojaAvoid(p); cam.position.copy(p); cam.up.set(0, 1, 0); cam.lookAt(a); }
      // quadro inclinado do menu: volta ao prumo quando o usuário gira a câmera na mão ou entra no carro
      const rt = S.inside || S.tab === 'takes' ? 0 : menuRollT; menuRoll += (rt - menuRoll) * Math.min(1, dt * 4.5); if (Math.abs(menuRoll) > 0.02) engine.camera.rotateZ(THREE.MathUtils.degToRad(menuRoll)); }
    if (once !== 'dry') engine.render(); FX.draw(dt);
    if (!once) requestAnimationFrame(loop);
  };
  stepDry = (t) => { S.t = t; loop(performance.now(), 'dry'); };
  window.__cruise = (d) => { cruiseDist = d; }; // teste: põe o carro num ponto do percurso
  // teste: avança um quadro num instante do take e devolve onde a câmera ficou
  window.__frame = (t, dry) => { S.t = t; S.playing = false; loop(performance.now(), dry ? 'dry' : true); return engine.camera.position.toArray(); };
  requestAnimationFrame(loop);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* opcional */ }
  API.reloadShelf = () => loadShelf();
  window.__eng = engine; window.__ready = true;
  if (window.__fast) window.__thumbs = true; else setTimeout(thumbsForAll, 300);
}
boot();
````

## `src/engine.js`

````js
// Motor: renderer, estúdio (fundo, piso, plataforma, luz, ambiente), pós-processamento e capturas
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { AfterimagePass } from 'three/addons/postprocessing/AfterimagePass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { buildFigure, POSES } from './figure.js';
import { LOGO_GOX } from './goxlogo.js';

export const STUDIOS = [
  { id: 'hex', name: 'Hangar hexagonal', note: 'Anéis de LED hexagonais no teto, piso molhado, baias com luz quente', hex: true, grain: true, fog: [16, 75],
    top: '#08090c', horizon: '#17191e', bottom: '#040405', floor: '#101216', floorRough: 0.22, reflect: 0.56, platform: false, glow: '#ffffff',
    ambient: '#07080a', boxes: [{ p: [0, 5.4, 0], s: [7, 6], c: '#ffffff', i: 9 }, { p: [0, 5.4, 9], s: [11, 0.4], c: '#ffffff', i: 12 }, { p: [0, 5.4, -9], s: [11, 0.4], c: '#ffffff', i: 12 }, { p: [9, 3.2, -15], s: [9, 3], c: '#ffb060', i: 1.6 }, { p: [-13, 4, 3], s: [0.4, 9], c: '#ffffff', i: 8 }],
    key: { c: '#f1f5ff', i: 1.1, p: [1.5, 10, 2] }, rim: { c: '#ffb060', i: 16, p: [4, 3, -9] }, bloom: 0.26, exposure: 1.08, clay: '#b8b8be' },
  { id: 'loja', name: 'Loja GO-X · pista', note: 'Na pista em anel, diante da fachada com o letreiro: brises amarelos, torre preta e os contêineres em balanço', loja: { x: 0, z: 12.16, a: 0 }, mapa: { x: 14.24, z: -26.5, y: 0.025, a: -90, ring: true }, ring: { r: 12.16, side: -1 }, grain: true, fog: [70, 260],
    top: '#3a69b0', horizon: '#f1c898', bottom: '#5a5248', floor: '#2a2c30', floorRough: 0.78, reflect: 0.03, platform: false, glow: '#ffffff', hemi: 0.8,
    ambient: '#6f84a4', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#a4c6f2', i: 2.3 }, { p: [-15, 4, 7], s: [9, 7], c: '#ffc88a', i: 4.6 }, { p: [13, 4, -8], s: [8, 6], c: '#d4e2ff', i: 1.2 }],
    key: { c: '#ffd9a8', i: 3.0, p: [-8, 7, 7] }, rim: { c: '#ffb870', i: 0, p: [-8, 3, 4] }, bloom: 0.14, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'loja_entrega', name: 'Loja GO-X · entrega', note: 'Embaixo do contêiner amarelo em balanço, o ponto onde o assinante recebe o carro', loja: { x: -12.16, z: 0, a: 90 }, mapa: { x: 2.75, z: -38.53, y: 0.025, a: -177.4, ring: true }, ring: { r: 12.16, side: -1 }, grain: true, fog: [70, 260],
    top: '#3a69b0', horizon: '#f1c898', bottom: '#5a5248', floor: '#2a2c30', floorRough: 0.78, reflect: 0.03, platform: false, glow: '#ffffff', hemi: 0.8,
    ambient: '#6f84a4', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#a4c6f2', i: 2.3 }, { p: [-15, 4, 7], s: [9, 7], c: '#ffc88a', i: 4.6 }, { p: [13, 4, -8], s: [8, 6], c: '#d4e2ff', i: 1.2 }],
    key: { c: '#ffd9a8', i: 3.0, p: [-8, 7, 7] }, rim: { c: '#ffb870', i: 0, p: [-8, 3, 4] }, bloom: 0.14, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'loja_chegada', name: 'Loja GO-X · chegada', note: 'No pátio, de frente para a loja inteira: a vista de quem chega', loja: { x: 5, z: 25, a: -90 }, mapa: { x: 12.3, z: -17.2, a: -135 }, grain: true, fog: [70, 260],
    top: '#3a69b0', horizon: '#f1c898', bottom: '#5a5248', floor: '#2a2c30', floorRough: 0.78, reflect: 0.03, platform: false, glow: '#ffffff', hemi: 0.8,
    ambient: '#6f84a4', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#a4c6f2', i: 2.3 }, { p: [-15, 4, 7], s: [9, 7], c: '#ffc88a', i: 4.6 }, { p: [13, 4, -8], s: [8, 6], c: '#d4e2ff', i: 1.2 }],
    key: { c: '#ffd9a8', i: 3.0, p: [-8, 7, 7] }, rim: { c: '#ffb870', i: 0, p: [-8, 3, 4] }, bloom: 0.14, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'loja_vitrine', name: 'Loja GO-X · vitrine do showroom', note: 'Do lado de fora, rente ao vidro do showroom, com os pilares em corten e o nível de eventos em cima', loja: { x: 1, z: -15.9, a: 0 }, mapa: { x: 11.7, z: -2.4, a: -90 }, grain: true, fog: [70, 260],
    top: '#3a69b0', horizon: '#f1c898', bottom: '#5a5248', floor: '#2a2c30', floorRough: 0.78, reflect: 0.03, platform: false, glow: '#ffffff', hemi: 0.8,
    ambient: '#6f84a4', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#a4c6f2', i: 2.3 }, { p: [-15, 4, 7], s: [9, 7], c: '#ffc88a', i: 4.6 }, { p: [13, 4, -8], s: [8, 6], c: '#d4e2ff', i: 1.2 }],
    key: { c: '#ffd9a8', i: 3.0, p: [-8, 7, 7] }, rim: { c: '#ffb870', i: 0, p: [-8, 3, 4] }, bloom: 0.14, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'loja_posto', name: 'Loja GO-X · eletroposto', note: 'Na baia de recarga, sob a cobertura em V amarela e laranja, com a loja ao fundo', loja: { x: 30, z: 3.4, a: 0 }, mapa: { x: 6.2, z: 14.05, a: 0 }, grain: true, fog: [70, 260],
    top: '#3a69b0', horizon: '#f1c898', bottom: '#5a5248', floor: '#2a2c30', floorRough: 0.78, reflect: 0.03, platform: false, glow: '#ffffff', hemi: 0.8,
    ambient: '#6f84a4', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#a4c6f2', i: 2.3 }, { p: [-15, 4, 7], s: [9, 7], c: '#ffc88a', i: 4.6 }, { p: [13, 4, -8], s: [8, 6], c: '#d4e2ff', i: 1.2 }],
    key: { c: '#ffd9a8', i: 3.0, p: [-8, 7, 7] }, rim: { c: '#ffb870', i: 0, p: [-8, 3, 4] }, bloom: 0.14, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'loja_showroom', name: 'Loja GO-X · dentro do showroom', note: 'Na vaga de exposição, com o bar de granito ao lado, forro de madeira e a loja vista pelo vidro', loja: { x: -4.2, z: -22.3, a: 90 }, mapa: { x: 17.3, z: 4.42, y: 0.12, a: -178.55, in: true }, fog: [40, 200],
    top: '#15130f', horizon: '#3a3020', bottom: '#0c0b09', floor: '#2a2420', floorRough: 0.55, reflect: 0.1, platform: false, glow: '#ffffff', hemi: 0.5,
    ambient: '#3a3226', boxes: [{ p: [0, 2.8, 0], s: [8, 5], c: '#ffe9b8', i: 5 }, { p: [-6, 2, 4], s: [5, 2.4], c: '#ffd9a0', i: 2 }, { p: [6, 2, -4], s: [5, 2.4], c: '#cfe0ff', i: 1.4 }],
    key: { c: '#fff0d2', i: 1.8, p: [1, 2.7, 1.5] }, rim: { c: '#ffd070', i: 10, p: [-3, 2.6, -3], a: 0.9 }, bloom: 0.22, exposure: 1.05, clay: '#c9c9cd' },
  { id: 'loja_salao', name: 'Loja GO-X · salão', note: 'No 1º piso, entre o lounge e a recepção: piso de tábuas, forro de tela amarela com luminárias em seta', loja: { x: -1.4, z: 0.4, a: 0 }, mapa: { x: 2.2, z: -29.21, y: 0.07, a: -118.65, in: true }, fog: [40, 200],
    top: '#15130f', horizon: '#3a3020', bottom: '#0c0b09', floor: '#2a2420', floorRough: 0.55, reflect: 0.1, platform: false, glow: '#ffffff', hemi: 0.5,
    ambient: '#3a3226', boxes: [{ p: [0, 2.8, 0], s: [8, 5], c: '#ffe9b8', i: 5 }, { p: [-6, 2, 4], s: [5, 2.4], c: '#ffd9a0', i: 2 }, { p: [6, 2, -4], s: [5, 2.4], c: '#cfe0ff', i: 1.4 }],
    key: { c: '#fff0d2', i: 1.8, p: [1, 2.7, 1.5] }, rim: { c: '#ffd070', i: 10, p: [-3, 2.6, -3], a: 0.9 }, bloom: 0.22, exposure: 1.05, clay: '#c9c9cd' },
  { id: 'loja_noite', name: 'Loja GO-X · noite', note: 'A fachada à noite: letreiro em LED aceso, janelas quentes e a pista molhada', loja: { x: 0, z: 12.16, a: 0, night: true }, mapa: { x: 14.24, z: -26.5, y: 0.025, a: -90, ring: true, night: true }, ring: { r: 12.16, side: -1 }, skyline: -26, grain: true, fog: [45, 190],
    top: '#050814', horizon: '#18223a', bottom: '#04050a', floor: '#15171b', floorRough: 0.32, reflect: 0.3, platform: false, glow: '#ffffff', hemi: 0.3,
    ambient: '#0a0e18', boxes: [{ p: [0, 5, -9], s: [14, 2.4], c: '#ffe2a8', i: 6 }, { p: [0, 14, 0], s: [20, 10], c: '#27375a', i: 1.1 }, { p: [9, 3, 8], s: [6, 5], c: '#8fa3c2', i: 0.6 }],
    key: { c: '#cfdcff', i: 1.4, p: [6, 10, 7] }, rim: { c: '#ffd070', i: 24, p: [-3, 4, -8] }, bloom: 0.34, exposure: 1.12, clay: '#b8b8be' },
  { id: 'gox', name: 'Estúdio GO-X', note: 'Padrão da biblioteca de poses: breu azulado, piso molhado e um único facho duro vindo de cima, à esquerda', beam: [-6.5, 10.5, -6], grain: true, fog: [9, 58],
    top: '#080b12', horizon: '#1b232e', bottom: '#040507', floor: '#0b0d10', floorRough: 0.2, reflect: 0.52, platform: false, glow: '#ffffff',
    ambient: '#080b10', boxes: [{ p: [-6.5, 10.5, -6], s: [4.5, 4.5], c: '#e8f1ff', i: 16 }, { p: [9, 3.5, 8], s: [9, 6], c: '#aebcd6', i: 1.7 }, { p: [-11, 2.5, 6], s: [3, 5], c: '#8fa3c2', i: 0.3 }],
    key: { c: '#e6efff', i: 2.3, p: [-6.5, 10.5, -6] }, rim: { c: '#e6efff', i: 70, p: [-6.5, 10.5, -6], a: 0.42 }, hemi: 0.42, bloom: 0.34, exposure: 1.1, clay: '#b8b8be' },
  { id: 'chumbo', name: 'Estúdio chumbo', note: 'Concreto polido, um spot branco frio de cima, névoa leve', fog: [14, 70],
    top: '#0a0b0d', horizon: '#1b1d22', bottom: '#050506', floor: '#0f1013', floorRough: 0.24, reflect: 0.46, platform: false, glow: '#ffffff',
    ambient: '#08090b', boxes: [{ p: [1.5, 9, 2.5], s: [8, 4.5], c: '#eaf2ff', i: 7.5 }, { p: [-12, 4, -8], s: [5, 6], c: '#cfd8e8', i: 0.9 }, { p: [12, 3, 9], s: [4, 5], c: '#cfd8e8', i: 0.7 }],
    key: { c: '#eef4ff', i: 1.2, p: [2, 10, 3] }, rim: { c: '#eef4ff', i: 85, p: [1, 8.5, 2.5], a: 0.5 }, bloom: 0.16, exposure: 1.05, clay: '#b8b8be' },
  { id: 'tubos', name: 'Tubos de LED', note: 'Estúdio escuro com tubos brancos cruzados no teto', tubes: true, fog: [16, 70],
    top: '#07080a', horizon: '#15171b', bottom: '#040405', floor: '#0c0d10', floorRough: 0.2, reflect: 0.55, platform: false, glow: '#ffffff',
    ambient: '#060709', boxes: [{ p: [-3, 6, 1], s: [9, 0.35], c: '#ffffff', i: 14 }, { p: [3, 6.4, -2], s: [8, 0.35], c: '#ffffff', i: 14 }, { p: [0, 5.6, 4], s: [10, 0.35], c: '#ffffff', i: 12 }, { p: [1, 7, -5], s: [7, 0.35], c: '#ffffff', i: 12 }],
    key: { c: '#f2f6ff', i: 1.0, p: [2, 10, 3] }, rim: { c: '#ffffff', i: 30, p: [-2, 7, -4], a: 0.7 }, bloom: 0.3, exposure: 1.1, clay: '#b8b8be' },
  { id: 'azul', name: 'Estúdio azul', note: 'Degradê azul de estúdio, luz suave e limpa', fog: [30, 110],
    top: '#0a1c44', horizon: '#2d63c0', bottom: '#0b1f4a', floor: '#1a3a7c', floorRough: 0.5, reflect: 0.18, platform: false, glow: '#ffffff',
    ambient: '#16306a', boxes: [{ p: [0, 10, 0], s: [18, 9], c: '#ffffff', i: 4.2 }, { p: [-12, 4, 8], s: [6, 8], c: '#dfeaff', i: 2.2 }, { p: [12, 4, -8], s: [6, 8], c: '#dfeaff', i: 2.2 }],
    key: { c: '#ffffff', i: 2.0, p: [4, 10, 5] }, rim: { c: '#9cc4ff', i: 14, p: [-6, 4, -6] }, bloom: 0.08, exposure: 1.0, clay: '#c9c9cd' },
  { id: 'garagem', name: 'Estacionamento', note: 'Pátio coberto com pilares e calhas de luz', pillars: true, grain: true, fog: [18, 60],
    top: '#101113', horizon: '#26282c', bottom: '#0c0d0e', floor: '#33363a', floorRough: 0.55, reflect: 0.14, platform: false, glow: '#ffffff',
    ambient: '#1a1c1f', boxes: [{ p: [0, 3.1, 0], s: [3, 0.6], c: '#f4f8ff', i: 9 }, { p: [-7, 3.1, 0], s: [3, 0.6], c: '#f4f8ff', i: 8 }, { p: [7, 3.1, 0], s: [3, 0.6], c: '#f4f8ff', i: 8 }, { p: [0, 3.1, 7], s: [3, 0.6], c: '#f4f8ff', i: 6 }],
    key: { c: '#eef3ff', i: 1.3, p: [1, 9, 1] }, rim: { c: '#eef3ff', i: 22, p: [-5, 3, -5] }, bloom: 0.22, exposure: 1.05, clay: '#b8b8be' },
  { id: 'heliponto', name: 'Heliponto', note: 'Cobertura ao entardecer, cidade ao fundo', helipad: true, skyline: true, grain: true, fog: [40, 160],
    top: '#182848', horizon: '#f0a06a', bottom: '#2a2430', floor: '#3a3c42', floorRough: 0.6, reflect: 0.1, platform: false, glow: '#ffffff',
    ambient: '#2a2a3a', boxes: [{ p: [-14, 2.4, 0], s: [16, 4], c: '#ffa066', i: 5 }, { p: [0, 10, 0], s: [18, 9], c: '#6f7fc0', i: 1.6 }, { p: [12, 4, 6], s: [5, 5], c: '#ffc090', i: 1.2 }],
    key: { c: '#ffb884', i: 2.4, p: [-9, 3.2, 2] }, rim: { c: '#ff9a55', i: 20, p: [-8, 2.5, -4] }, bloom: 0.2, exposure: 1.0, clay: '#b8b8be' },
  { id: 'avenida', name: 'Avenida neon', note: 'Pátio de concessionária à noite: letreiro vermelho em neon, prédio roxo, torre de janelas acesas, postes, asfalto molhado e neblina', avenida: true, grain: true, fog: [18, 150],
    top: '#07050f', horizon: '#3b2a55', bottom: '#040309', floor: '#131419', floorRough: 0.36, reflect: 0.32, platform: false, glow: '#ffffff',
    ambient: '#0b0a16', boxes: [{ p: [0, 9, 2], s: [12, 4], c: '#cdd8ff', i: 4.2 }, { p: [-9, 5, -8], s: [14, 1.6], c: '#ff3a3a', i: 3.0 }, { p: [-13, 4, 6], s: [8, 5], c: '#a55cff', i: 2.2 }, { p: [12, 4, 8], s: [8, 3], c: '#ffc27a', i: 1.4 }],
    key: { c: '#dfe6ff', i: 1.5, p: [5, 9, 6] }, rim: { c: '#c05cff', i: 3.4, p: [-7, 3.5, -6] }, bloom: 0.26, exposure: 1.1, clay: '#b8b8be' },
  { id: 'rua', name: 'Rua noturna', note: 'Asfalto molhado, letreiros ao fundo', city: true, grain: true,
    top: '#05070f', horizon: '#22315a', bottom: '#03040a', floor: '#14171d', floorRough: 0.34, reflect: 0.36, platform: false, glow: '#ffffff',
    ambient: '#070a14', boxes: [{ p: [0, 9, 1], s: [12, 4], c: '#cfe0ff', i: 4.5 }, { p: [-12, 3, 8], s: [10, 1.2], c: '#ff3fd0', i: 2.4 }, { p: [12, 3.5, -9], s: [10, 1.2], c: '#39d8ff', i: 2.4 }, { p: [-13, 2.5, -7], s: [6, 3], c: '#ffb45a', i: 1.4 }],
    key: { c: '#dfe9ff', i: 1.5, p: [4, 9, 6] }, rim: { c: '#ff3fd0', i: 4, p: [-7, 3, -6] }, bloom: 0.24, exposure: 1.1, clay: '#b8b8be' },
  { id: 'ponte', name: 'Ponte estaiada', note: 'Tabuleiro de ponte na hora azul: torres, estais, postes de luz quente e a cidade do outro lado da água', ponte: true, skyline: -14, floorY: -9, fog: [45, 175],
    top: '#060a1c', horizon: '#34406f', bottom: '#04060e', floor: '#070b16', floorRough: 0.12, reflect: 0.6, platform: false, glow: '#ffffff', hemi: 0.3,
    ambient: '#141b36', boxes: [{ p: [0, 12, 0], s: [22, 10], c: '#5a6aa8', i: 1.2 }, { p: [9, 5.5, 6.5], s: [1.2, 0.5], c: '#ffd9a0', i: 26 }, { p: [-9, 5.5, -6.5], s: [1.2, 0.5], c: '#ffd9a0', i: 26 }, { p: [-14, 3, 2], s: [8, 5], c: '#ff9a5a', i: 0.9 }],
    key: { c: '#ffe2b8', i: 1.5, p: [8, 7, 5] }, rim: { c: '#ffb070', i: 20, p: [-9, 6, -6.5] }, bloom: 0.3, exposure: 1.1, clay: '#b8b8be' },
  { id: 'drift', name: 'Pista de drift', note: 'Pátio de asfalto à noite com marcas de pneu, cones, barreira de pneus e torres de refletor', drift: true, grain: true, fog: [22, 95],
    top: '#04050a', horizon: '#191c26', bottom: '#030304', floor: '#1b1c20', floorRough: 0.62, reflect: 0.1, platform: false, glow: '#ffffff', hemi: 0.42,
    ambient: '#0c0d12', boxes: [{ p: [14, 12, 12], s: [5, 3], c: '#f2f6ff', i: 15 }, { p: [-14, 12, -12], s: [5, 3], c: '#f2f6ff', i: 13 }, { p: [14, 12, -12], s: [5, 3], c: '#f2f6ff', i: 9 }, { p: [-14, 12, 12], s: [5, 3], c: '#ffd9b0', i: 8 }],
    key: { c: '#f2f6ff', i: 2.1, p: [9, 11, 8] }, rim: { c: '#f2f6ff', i: 34, p: [-12, 11, -11], a: 0.6 }, bloom: 0.3, exposure: 1.08, clay: '#b8b8be' },
  { id: 'pista', name: 'Autódromo', note: 'Reta dos boxes no fim de tarde: zebras, grid de largada, pórtico de luzes, mureta e arquibancada', pista: true, grain: true, fog: [55, 190],
    top: '#3464ac', horizon: '#f0c592', bottom: '#6d6252', floor: '#3a4d2c', floorRough: 0.95, reflect: 0, platform: false, glow: '#ffffff', hemi: 0.75,
    ambient: '#6a7f9e', boxes: [{ p: [0, 14, 0], s: [30, 16], c: '#9cc0f0', i: 2.4 }, { p: [-16, 4, 5], s: [9, 7], c: '#ffc88a', i: 5 }, { p: [14, 4, -8], s: [8, 6], c: '#cfe0ff', i: 1.2 }],
    key: { c: '#ffdcae', i: 3.1, p: [-10, 6.5, 5] }, rim: { c: '#ffc890', i: 10, p: [-9, 4, -6] }, bloom: 0.1, exposure: 1.0, clay: '#b8b8be' },
  { id: 'dojo', name: 'Dojo carmesim', note: 'Preto e vermelho, piso molhado',
    top: '#040203', horizon: '#35060b', bottom: '#020102', floor: '#070607', floorRough: 0.22, reflect: 0.5, platform: true, glow: '#ffffff',
    ambient: '#0a0405', boxes: [{ p: [0, 9, 0], s: [13, 4.5], c: '#ffffff', i: 7 }, { p: [-11, 2.6, 9], s: [11, 1.1], c: '#ff2a3a', i: 2.6 }, { p: [-13, 2.4, -6], s: [12, 1.1], c: '#ff1a2a', i: 2.2 }, { p: [12, 3, -9], s: [2.5, 6], c: '#ffd9c8', i: 2.5 }],
    key: { c: '#fff1ea', i: 1.6, p: [5, 9, 6] }, rim: { c: '#ff2030', i: 18, p: [-7, 3.2, -6] }, bloom: 0.28, exposure: 1.0, clay: '#b8b8be' },
  { id: 'ciclorama', name: 'Ciclorama branco', note: 'Fundo infinito, luz suave',
    top: '#e9e9ea', horizon: '#f6f6f6', bottom: '#dcdcdd', floor: '#ececec', floorRough: 0.6, reflect: 0.1, platform: false, glow: '#ffffff',
    ambient: '#8c8c90', boxes: [{ p: [0, 10, 0], s: [18, 9], c: '#ffffff', i: 5 }, { p: [-12, 4, 8], s: [6, 8], c: '#ffffff', i: 3 }, { p: [12, 4, -8], s: [6, 8], c: '#ffffff', i: 3 }],
    key: { c: '#ffffff', i: 2.2, p: [4, 10, 5] }, rim: { c: '#ffffff', i: 0, p: [-6, 4, -6] }, bloom: 0.08, exposure: 0.95, clay: '#c9c9cd' },
  { id: 'previz', name: 'Previz clay', note: 'Monocromático fosco para referência de câmera', mode: 'clay',
    top: '#3d0d22', horizon: '#c9809c', bottom: '#b06a86', floor: '#e3b1c4', floorRough: 0.95, reflect: 0, platform: true, glow: '#000000', slab: '#f1eff0',
    ambient: '#6a4a56', boxes: [{ p: [0, 10, 0], s: [20, 12], c: '#ffffff', i: 3.2 }, { p: [10, 5, 10], s: [8, 8], c: '#ffe8f0', i: 2 }],
    key: { c: '#ffffff', i: 2.0, p: [6, 10, 4] }, rim: { c: '#ffffff', i: 0, p: [-6, 4, -6] }, bloom: 0, exposure: 1.0, clay: '#e79cba' },
  { id: 'tunel', name: 'Túnel neon', note: 'Faixas ciano e magenta',
    top: '#02030a', horizon: '#081430', bottom: '#010208', floor: '#04050a', floorRough: 0.15, reflect: 0.68, platform: false, glow: '#ffffff',
    ambient: '#02040a', boxes: [{ p: [0, 7, 0], s: [22, 0.8], c: '#35e0ff', i: 10 }, { p: [0, 5, 9], s: [22, 0.6], c: '#ff2fd0', i: 9 }, { p: [0, 5, -9], s: [22, 0.6], c: '#35e0ff', i: 8 }, { p: [0, 9, 3], s: [10, 2], c: '#ffffff', i: 2.5 }],
    key: { c: '#bfe9ff', i: 0.9, p: [3, 9, 4] }, rim: { c: '#ff2fd0', i: 16, p: [-6, 2.5, 6] }, bloom: 0.4, exposure: 1.05, clay: '#b8b8be' },
  { id: 'hangar', name: 'Hangar frio', note: 'Concreto, luz branca de teto', grain: true,
    top: '#15181c', horizon: '#3a4048', bottom: '#101214', floor: '#2b2e33', floorRough: 0.5, reflect: 0.22, platform: false, glow: '#ffffff',
    ambient: '#1c2026', boxes: [{ p: [-5, 9, 0], s: [4, 12], c: '#dfeaff', i: 5 }, { p: [5, 9, 0], s: [4, 12], c: '#dfeaff', i: 5 }, { p: [14, 4, 0], s: [8, 5], c: '#cfdcff', i: 1.5 }],
    key: { c: '#eaf1ff', i: 1.8, p: [-4, 10, 5] }, rim: { c: '#9fc0ff', i: 12, p: [7, 3, -6] }, bloom: 0.2, exposure: 1.0, clay: '#b8b8be' },
  { id: 'poente', name: 'Pôr do sol', note: 'Horizonte laranja, luz rasante', grain: true,
    top: '#1a1030', horizon: '#ff8a3c', bottom: '#20120f', floor: '#1a1210', floorRough: 0.35, reflect: 0.35, platform: false, glow: '#ffffff',
    ambient: '#2a1a24', boxes: [{ p: [-14, 2.2, 0], s: [14, 4], c: '#ff8a3c', i: 6 }, { p: [0, 10, 0], s: [16, 8], c: '#6a6ab0', i: 1.3 }, { p: [10, 3, 8], s: [5, 5], c: '#ffb070', i: 1.5 }],
    key: { c: '#ffb070', i: 2.4, p: [-9, 3, 2] }, rim: { c: '#ff7a30', i: 14, p: [-8, 2, -4] }, bloom: 0.25, exposure: 1.0, clay: '#b8b8be' },
  { id: 'silhueta', name: 'Silhueta laranja', note: 'Estúdio preto com o fundo em brasa: o carro vira silhueta e um contorno de luz marca o chão em volta dele', fog: [22, 95],
    top: '#120703', horizon: '#ff7a1c', bottom: '#070302', floor: '#050505', floorRough: 0.3, reflect: 0.3, platform: true, glow: '#ffa040', slab: '#060606',
    ambient: '#1a0a04', boxes: [{ p: [-14, 3, 0], s: [16, 7], c: '#ff7a1c', i: 5 }, { p: [14, 3, 0], s: [16, 7], c: '#ff7a1c', i: 3 }, { p: [0, 2.5, -14], s: [14, 5], c: '#ff6a10', i: 3 }],
    key: { c: '#ffb070', i: 0.22, p: [0, 10, 2] }, rim: { c: '#ff8a30', i: 30, p: [-8, 3, -6] }, hemi: 0.08, bloom: 0.4, exposure: 1.0, clay: '#b8b8be' },
  { id: 'vitrine', name: 'Vitrine preta', note: 'Uma única caixa de luz no teto',
    top: '#000000', horizon: '#050505', bottom: '#000000', floor: '#030303', floorRough: 0.18, reflect: 0.42, platform: false, glow: '#ffffff',
    ambient: '#000000', boxes: [{ p: [0, 8, 0], s: [11, 3], c: '#ffffff', i: 9 }],
    key: { c: '#ffffff', i: 0.6, p: [0, 10, 0.5] }, rim: { c: '#ffffff', i: 14, p: [-6, 2, -6] }, bloom: 0.25, exposure: 1.0, clay: '#b8b8be' },
];

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.localClippingEnabled = true; // troca de carros: varredura por plano de corte
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.03, 300);
    this.camera.position.set(6, 1.6, 5.2);
    this.pmrem = new THREE.PMREMGenerator(r);
    this.studio = JSON.parse(JSON.stringify(STUDIOS[0]));
    this.envRot = 0; this.mode = 'real'; this.car = null; this.w = 2; this.h = 2; this.dpr = 1;
    this.clayMats = {};
    this._buildStage();
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.after = new AfterimagePass(0); this.after.enabled = false; this.composer.addPass(this.after); // motion blur por acúmulo de quadros
    this.bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), 0.3, 0.35, 2.2);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.applyStudio();
  }

  _buildStage() {
    const s = this.scene;
    this.backdrop = new THREE.Mesh(new THREE.SphereGeometry(120, 48, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uMap: { value: null }, uUseMap: { value: 0 }, uRot: { value: 0 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP; uniform vec3 uTop,uHor,uBot; uniform sampler2D uMap; uniform float uUseMap,uRot;
        void main(){ vec3 d = normalize(vP); float h = d.y;
          vec3 c = mix(uHor, uTop, smoothstep(0.0, 0.5, h)); c = mix(c, uBot, smoothstep(0.0, -0.25, h));
          if(uUseMap > 0.5){ vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + 0.5 + uRot, asin(clamp(d.y,-1.0,1.0)) / 3.14159265 + 0.5); c = texture2D(uMap, uv).rgb; }
          gl_FragColor = vec4(c, 1.0); }`,
    }));
    this.backdrop.renderOrder = -10; s.add(this.backdrop);

    this.floor = new THREE.Mesh(new THREE.CircleGeometry(90, 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 0.3, metalness: 0, transparent: true }));
    this.floor.receiveShadow = true; s.add(this.floor);
    // grão de asfalto, para o chão ter o que mostrar quando o carro anda
    const tc = document.createElement('canvas'); tc.width = tc.height = 256; const tx = tc.getContext('2d'), id = tx.createImageData(256, 256); let sd = 11;
    for (let i = 0; i < 65536; i++) { sd = (sd * 16807) % 2147483647; const v = 150 + ((sd % 106)); id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
    tx.putImageData(id, 0, 0); tx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 40; i++) { sd = (sd * 16807) % 2147483647; tx.fillRect(sd % 256, (sd >> 8) % 256, 2, 2); }
    this.floorTex = new THREE.CanvasTexture(tc); this.floorTex.wrapS = this.floorTex.wrapT = THREE.RepeatWrapping; this.floorTex.repeat.set(90, 90); this.floorTex.colorSpace = THREE.SRGBColorSpace; this.floorTex.anisotropy = 8;
    this.mirror = new Reflector(new THREE.CircleGeometry(90, 72), { textureWidth: 1024, textureHeight: 1024, color: 0x8a8a8a, multisample: 2 });
    this.mirror.rotation.x = -Math.PI / 2; s.add(this.mirror);

    this.platform = new THREE.Group();
    this.slab = new THREE.Mesh(new THREE.BoxGeometry(1, 0.14, 1), new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: 0.28, metalness: 0.3 }));
    this.slab.position.y = -0.07; this.slab.receiveShadow = true; this.slab.castShadow = true;
    this.glowStrip = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 1), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveIntensity: 5 }));
    this.glowStrip.position.y = -0.085;
    this.platform.add(this.slab, this.glowStrip); s.add(this.platform);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x101010, 0.25); s.add(this.hemi);
    this.key = new THREE.DirectionalLight(0xffffff, 1.5); this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048); this.key.shadow.bias = -0.0004; this.key.shadow.normalBias = 0.02; this.key.shadow.radius = 5;
    const sc = this.key.shadow.camera; sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -5; sc.near = 0.5; sc.far = 40;
    s.add(this.key, this.key.target);
    this.rim = new THREE.SpotLight(0xff2030, 18, 30, 0.8, 0.8, 1.6); s.add(this.rim, this.rim.target);
    this.rim.target.position.set(0, 0.6, 0);

    // rua: duas fileiras de fachadas com letreiro e janelas, e prédios ao fundo. Só no cenário de rua.
    this.city = new THREE.Group(); this.city.visible = false; s.add(this.city);
    const wc = document.createElement('canvas'); wc.width = 64; wc.height = 128; const wx = wc.getContext('2d'); wx.fillStyle = '#000'; wx.fillRect(0, 0, 64, 128);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) if (rnd() < 0.22) { wx.fillStyle = rnd() < 0.7 ? '#ffd9a0' : '#bfe0ff'; wx.globalAlpha = 0.35 + rnd() * 0.65; wx.fillRect(x * 8 + 2, y * 8 + 2, 4, 5); }
    const winTex = new THREE.CanvasTexture(wc); winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping; winTex.magFilter = THREE.NearestFilter; winTex.colorSpace = THREE.SRGBColorSpace;
    const pal = [0xff3fd0, 0x39d8ff, 0xffb45a, 0x8a6bff, 0xff4a5a, 0x7dffb0];
    const block = (w, h, dd) => { const t = winTex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(w / 6)), Math.max(1, Math.round(h / 12))); t.offset.set(rnd(), rnd());
      return new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), new THREE.MeshStandardMaterial({ color: 0x0d111b, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.55 })); };
    this.street = []; this.streetLen = 168;
    for (const side of [-1, 1]) {
      let x = -this.streetLen / 2;
      while (x < this.streetLen / 2 - 4) {
        const w = 8 + rnd() * 8, h = 7 + rnd() * 9, dd = 8, g = new THREE.Group(), b = block(w, h, dd); b.position.y = h / 2 - 0.2; g.add(b);
        const sign = new THREE.Mesh(new THREE.BoxGeometry(w * (0.45 + rnd() * 0.35), 0.7 + rnd() * 0.5, 0.25), new THREE.MeshBasicMaterial({ color: new THREE.Color(pal[Math.floor(rnd() * pal.length)]).multiplyScalar(2.2) }));
        sign.position.set((rnd() - 0.5) * w * 0.15, 3.4 + rnd() * 1.2, -side * (dd / 2 + 0.15)); g.add(sign);
        if (rnd() < 0.4) { const blade = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3 + rnd() * 2, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(pal[Math.floor(rnd() * pal.length)]).multiplyScalar(2.2) })); blade.position.set(w * 0.4, 6, -side * (dd / 2 + 0.6)); g.add(blade); }
        const door = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.55, 2.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a8).multiplyScalar(0.07 + rnd() * 0.13) })); door.position.set(0, 1.3, -side * (dd / 2 + 0.02)); if (side > 0) door.rotation.y = Math.PI; g.add(door);
        g.position.set(x + w / 2, 0, side * (15 + dd / 2)); g.userData.x0 = x + w / 2; this.city.add(g); this.street.push(g); x += w + 0.6 + rnd() * 2.5;
      }
    }
    for (let i = 0; i < 34; i++) { const a = (i / 34) * Math.PI * 2 + rnd() * 0.1, R = 72 + rnd() * 22, h = 22 + rnd() * 34, t = block(8 + rnd() * 10, h, 8 + rnd() * 8); t.position.set(Math.cos(a) * R, h / 2 - 0.2, Math.sin(a) * R); t.rotation.y = rnd() * 3; this.city.add(t); }
    // prédios do fundo ficam num grupo próprio: o heliponto usa só eles, mais baixos
    this.towers = new THREE.Group(); this.towers.visible = false; s.add(this.towers);
    for (const t of this.city.children.slice()) if (t.isMesh) this.towers.add(t);
    // tubos de LED cruzados no teto
    this.tubes = new THREE.Group(); this.tubes.visible = false; s.add(this.tubes);
    const tubeM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3.2) });
    for (const [x, y, z, len, ry, rz] of [[-3, 6, 1, 9, 0.5, 0.05], [3, 6.4, -2, 8, -0.7, -0.04], [0, 5.6, 4, 10, 0.15, 0.03], [1, 7, -5, 7, -0.3, 0.06], [-5, 6.6, -3, 6, 1.2, 0], [5, 5.9, 3, 6, 1.0, -0.05], [0, 7.4, 0, 11, -1.1, 0.02]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 10).rotateZ(Math.PI / 2), tubeM); t.position.set(x, y, z); t.rotation.set(0, ry, rz); this.tubes.add(t);
    }
    // estacionamento coberto: pilares, teto baixo e calhas de luz
    this.pillars = new THREE.Group(); this.pillars.visible = false; s.add(this.pillars);
    const conc = new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.9 }), stripe = new THREE.MeshStandardMaterial({ color: 0xd9b020, roughness: 0.8 }), lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf4f8ff).multiplyScalar(2.6) });
    for (const px of [-21, -14, -7, 7, 14, 21, 0]) for (const pz of [-13, -5.2, 5.2, 13]) { if (px === 0 && Math.abs(pz) < 6) continue;
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.3, 0.55), conc); c.position.set(px, 1.65, pz); c.castShadow = true; c.receiveShadow = true; this.pillars.add(c);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.9, 0.57), stripe); b.position.set(px, 0.45, pz); this.pillars.add(b); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(70, 44).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.95 })); ceil.position.y = 3.3; this.pillars.add(ceil);
    for (const lx of [-17.5, -10.5, -3.5, 3.5, 10.5, 17.5]) for (const lz of [-9, 0, 9]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.22), lampM); l.position.set(lx, 3.24, lz); this.pillars.add(l); }
    this._pillarGap = [];
    for (const [px, pz, gap] of [[0, -5.2, 1], [0, 5.2, 1], [-28, -13, 0], [-28, -5.2, 0], [-28, 5.2, 0], [-28, 13, 0], [28, -13, 0], [28, -5.2, 0], [28, 5.2, 0], [28, 13, 0]]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.3, 0.55), conc); c.position.set(px, 1.65, pz); c.castShadow = true; this.pillars.add(c);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.9, 0.57), stripe); b.position.set(px, 0.45, pz); this.pillars.add(b); if (gap) { c.visible = b.visible = false; this._pillarGap.push(c, b); } }
    for (const lx of [-24.5, 24.5]) for (const lz of [-9, 0, 9]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.22), lampM); l.position.set(lx, 3.24, lz); this.pillars.add(l); }
    // heliponto: marcação pintada no piso (círculo e cruz, sem letra)
    const hc = document.createElement('canvas'); hc.width = hc.height = 1024; const hx2 = hc.getContext('2d'); hx2.strokeStyle = '#f2f2ee'; hx2.lineWidth = 26; hx2.beginPath(); hx2.arc(512, 512, 470, 0, Math.PI * 2); hx2.stroke();
    hx2.lineWidth = 12; hx2.strokeStyle = '#e8c63a'; hx2.beginPath(); hx2.arc(512, 512, 400, 0, Math.PI * 2); hx2.stroke(); hx2.fillStyle = '#f2f2ee'; for (let i = 0; i < 4; i++) { hx2.save(); hx2.translate(512, 512); hx2.rotate((i * Math.PI) / 2); hx2.fillRect(-10, 300, 20, 90); hx2.restore(); }
    const ht = new THREE.CanvasTexture(hc); ht.colorSpace = THREE.SRGBColorSpace; ht.anisotropy = 8;
    this.helipad = new THREE.Mesh(new THREE.PlaneGeometry(19, 19).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: ht, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); this.helipad.position.y = 0.006; this.helipad.visible = false; this.helipad.receiveShadow = true; s.add(this.helipad);
    // hangar hexagonal: módulos de teto repetidos (correm quando o carro anda), paredes e baias quentes
    this.hex = new THREE.Group(); this.hex.visible = false; s.add(this.hex); this.hexMods = []; this.hexLen = 15 * 7;
    const ledM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3) }), panelM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf4f6ff).multiplyScalar(1.15) });
    const hexRing = (R, th) => { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const a0 = (i / 6) * Math.PI * 2, a1 = ((i + 1) / 6) * Math.PI * 2, x0 = Math.cos(a0) * R, z0 = Math.sin(a0) * R, x1 = Math.cos(a1) * R, z1 = Math.sin(a1) * R;
      const b = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(x1 - x0, z1 - z0) + th, th, th), ledM); b.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); g.add(b); } return g; };
    for (let k = -3; k <= 3; k++) { const m = new THREE.Group(); const pn = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.05, 6), panelM); m.add(pn, hexRing(4.1, 0.07), hexRing(5.3, 0.07));
      for (const sz of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(9, 0.07, 0.07), ledM); l.position.set(0, -0.2, sz * 9.5); l.rotation.y = sz * 0.1; m.add(l); }
      m.position.set(k * 15, 5.5, 0); m.userData.x0 = k * 15; this.hex.add(m); this.hexMods.push(m); }
    const wallM = new THREE.MeshStandardMaterial({ color: 0x25272c, roughness: 0.9 }), warmM = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#1c1108'); g.addColorStop(0.5, '#6b3f1c'); g.addColorStop(1, '#a8672e'); x.fillStyle = g; x.fillRect(0, 0, 64, 128); x.fillStyle = 'rgba(0,0,0,.45)'; for (const sx of [0, 20, 42, 62]) x.fillRect(sx, 0, 2, 128); x.fillRect(0, 0, 64, 3); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(0xffffff).multiplyScalar(0.55) }); })(), spotM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc27a).multiplyScalar(3) });
    for (const sz of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(120, 7.4), wallM); w.position.set(0, 3.5, sz * 17); if (sz > 0) w.rotation.y = Math.PI; this.hex.add(w); }
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(120, 34).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.95 })); roof.position.y = 7.2; this.hex.add(roof); this.roofs = [roof, ceil];
    for (let i = -5; i <= 5; i++) { const bay = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 3.4), warmM); bay.position.set(i * 9, 1.7, -16.96); this.hex.add(bay);
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.9, 7.2, 0.9), wallM); col.position.set(i * 9 + 4.5, 3.6, -16.6); this.hex.add(col);
      for (const dx of [-2.2, 0, 2.2]) { const sp = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16).rotateX(Math.PI / 2), spotM); sp.position.set(i * 9 + dx, 3.38, -16.4); this.hex.add(sp); } }
    this.roofs = [ceil, roof];
    this._buildOutdoor(s, conc);
    this._buildAvenida(s);
    this._buildLoja(s);
    // facho de luz visível (estúdio GO-X): cone de névoa iluminada + ponto de luz no alto
    this.beam = new THREE.Group(); this.beam.visible = false; s.add(this.beam);
    const bc = document.createElement('canvas'); bc.width = 8; bc.height = 256; const bx = bc.getContext('2d'), bgd = bx.createLinearGradient(0, 0, 0, 256); bgd.addColorStop(0, 'rgba(255,255,255,1)'); bgd.addColorStop(0.25, 'rgba(255,255,255,.42)'); bgd.addColorStop(1, 'rgba(255,255,255,0)'); bx.fillStyle = bgd; bx.fillRect(0, 0, 8, 256);
    const beamTex = new THREE.CanvasTexture(bc);
    // a borda do cone some de lado (produto normal x vista), para o facho parecer névoa e não um triângulo recortado
    const beamMat = (op) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uOp: { value: op }, uCol: { value: new THREE.Color(0xcfe0ff) } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vA = uv.y; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'varying vec3 vN; varying vec3 vV; varying float vA; uniform float uOp; uniform vec3 uCol; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float a = pow(clamp(vA, 0.0, 1.0), 1.7); gl_FragColor = vec4(uCol, uOp * e * a); }' });
    for (const [rad, op] of [[4.8, 0.2], [3.0, 0.26], [1.5, 0.32]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(rad, 17, 48, 1, true).translate(0, -8.5, 0), beamMat(op)); c.renderOrder = 5; this.beam.add(c); }
    const fc = document.createElement('canvas'); fc.width = fc.height = 128; const fx = fc.getContext('2d'), fg = fx.createRadialGradient(64, 64, 2, 64, 64, 64); fg.addColorStop(0, 'rgba(255,255,255,1)'); fg.addColorStop(0.2, 'rgba(220,235,255,.7)'); fg.addColorStop(1, 'rgba(200,220,255,0)'); fx.fillStyle = fg; fx.fillRect(0, 0, 128, 128);
    const flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(fc), color: new THREE.Color(0xe6efff).multiplyScalar(2.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); flare.scale.set(3.2, 3.2, 1); this.beam.add(flare);
    // anel de névoa do pouso
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); this.ring.position.y = 0.03; this.ring.visible = false; s.add(this.ring);
    this._rc = new THREE.Raycaster();
    this.carRoot = new THREE.Group(); s.add(this.carRoot);
    this.fig = buildFigure(); this.figure = this.fig.root; this.figure.visible = false; s.add(this.figure);
    this.figClip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1e5); { const seen = new Set(); this.figure.traverse((o) => { if (o.isMesh) for (const mt of [].concat(o.material)) if (mt && !seen.has(mt)) { seen.add(mt); mt.clippingPlanes = [this.figClip]; } }); }
    this.figState = { pose: 'encostado', side: 1, along: 0, dist: 0, yaw: 0, at: null }; this.figSide = 1;
    this.dims = { L: 4.6, W: 1.95, H: 1.3 };
    // placas: peça 3D presa à frente e à traseira de qualquer carro, com a imagem na face
    this.plateFace = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.34, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.3 });
    this.plateEdge = new THREE.MeshStandardMaterial({ color: 0xb4b8be, roughness: 0.32, metalness: 0.85 });
    const pg = new THREE.BoxGeometry(0.01, 1, 1), e = this.plateEdge;
    this.plates = [1, -1].map((dir) => { const m = new THREE.Mesh(pg, [this.plateFace, e, e, e, e, e]); m.userData.dir = dir; m.userData.role = 'plate'; m.castShadow = true; m.visible = false; return m; });
    this.plateAspect = 3.22; this.plateCfg = { front: true, rear: true, fy: null, ry: null, size: 1, out: 0 }; this.plateOn = true;
    // luzes do carro: dois feixes de farol, o brilho vermelho da traseira e a luz de dentro. Andam com o carro
    this.lampRig = new THREE.Group(); this.lampRig.name = 'rig_luzes';
    this.beams = [1, -1].map(() => { const sp = new THREE.SpotLight(0xf2f6ff, 0, 30, 0.5, 0.8, 1.5); sp.visible = false; this.lampRig.add(sp, sp.target); return sp; });
    // brilho das lâmpadas: um disco de luz em cada farol e em cada lanterna, que só aparece para quem olha a lâmpada de frente
    { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.9)'); g.addColorStop(0.4, 'rgba(255,255,255,.28)'); g.addColorStop(0.7, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      this.glows = ['hl', 'hr', 'tl', 'tr'].map((k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: k[0] === 'h' ? 0xeaf2ff : 0xff2a1c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); sp.visible = false; sp.userData = { k, dir: k[0] === 'h' ? 1 : -1, on: 0 }; sp.renderOrder = 4; this.lampRig.add(sp); return sp; }); }
    this.tailGlow = new THREE.PointLight(0xff1a10, 0, 5.5, 2); this.tailGlow.visible = false; this.cabinLight = new THREE.PointLight(0xffe6c4, 0, 2.8, 2); this.cabinLight.visible = false; this.lampRig.add(this.tailGlow, this.cabinLight);
  }

  /* cenários externos: ponte, pista de drift e autódromo. Tudo o que fica na beira corre em módulos quando o carro anda */
  /* Avenida neon: pátio de concessionária à noite, montado para a câmera do menu. O grupo de fundo fica de frente
     para o ângulo do menu principal; o resto forma um anel de prédios para os outros ângulos terem o que mostrar. */
  _buildAvenida(s) {
    const A = (this.avenida = new THREE.Group()); A.visible = false; s.add(A);
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o }), glow = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false });
    const box = (g, w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
    let sd = 41; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const wc = document.createElement('canvas'); wc.width = 64; wc.height = 128; { const x = wc.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 64, 128); for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) if (rnd() < 0.24) { x.fillStyle = rnd() < 0.72 ? '#ffd9a0' : '#c7dcff'; x.globalAlpha = 0.25 + rnd() * 0.6; x.fillRect(i * 8 + 2, j * 8 + 2, 4, 5); } }
    const winT = new THREE.CanvasTexture(wc); winT.wrapS = winT.wrapT = THREE.RepeatWrapping; winT.colorSpace = THREE.SRGBColorSpace; winT.anisotropy = 4;
    const tower = (g, w, h, d, x, z, k = 0.6, base = 0x0c0e16) => { const t = winT.clone(); t.needsUpdate = true; t.repeat.set(Math.max(0.5, w / 17.6), Math.max(0.25, h / 50)); t.offset.set(rnd(), rnd()); return box(g, w, h, d, new THREE.MeshStandardMaterial({ color: base, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: k }), x, h / 2 - 0.2, z); };
    // faixas de vaga pintadas no asfalto, alinhadas com o carro
    const paint = new THREE.MeshBasicMaterial({ color: 0x8d9099, transparent: true, opacity: 0.2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const z of [-1.75, 1.75]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.1).rotateX(-Math.PI / 2), paint); l.position.set(0, 0.006, z); l.renderOrder = 2; A.add(l); }
    // fundo de frente para a câmera do menu principal
    const G = new THREE.Group(); G.rotation.y = Math.atan2(0.77, 0.63); A.add(G);
    const dark = M(0x101219), fascia = M(0x191b24, { roughness: 0.6 }), curb = M(0x2a2c33), pole = M(0x23252c, { metalness: 0.5, roughness: 0.5 });
    box(G, 32, 4.6, 9, dark, -3, 2.3, -15.5); box(G, 32.4, 0.9, 9.4, fascia, -3, 4.75, -15.5); box(G, 40, 0.16, 3.2, curb, -3, 0.08, -9.6);
    const glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.1, 0.13, 0.21), fog: false });
    for (let x = -15; x <= 9; x += 6) box(G, 3.4, 0.07, 0.5, glow(0xffe2b8, 2.2), x, 3.5, -13); box(G, 29, 2.9, 0.1, glass, -3, 1.75, -10.96);
    for (let x = -17.5; x <= 11.5; x += 2.9) box(G, 0.14, 3.1, 0.2, dark, x, 1.75, -10.9);
    box(G, 30, 0.12, 0.12, glow(0x7fb4ff, 2.4), -3, 4.25, -10.9);
    // letreiro em neon sobre a cobertura
    const nc = document.createElement('canvas'); nc.width = 2048; nc.height = 200; this._neonCv = nc;
    this.neonTex = new THREE.CanvasTexture(nc); this.neonTex.colorSpace = THREE.SRGBColorSpace; this.neonTex.anisotropy = 8;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(19, 19 * (200 / 2048)), new THREE.MeshBasicMaterial({ map: this.neonTex, transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide })); sign.position.set(1.2, 6.35, -11.4); G.add(sign);
    for (let x = -7; x <= 9.5; x += 3.3) box(G, 0.1, 1.2, 0.1, pole, x, 5.6, -11.5);
    box(G, 19.4, 0.08, 0.08, pole, 1.2, 5.38, -11.5);
    this.setNeon('ALTERA GARAGE');
    // prédio roxo à esquerda, com faixas verticais de neon
    tower(G, 13, 12, 10, -24, -13, 0.3, 0x130f22);
    for (let i = 0; i < 6; i++) box(G, 0.22, 10.5, 0.12, glow(i % 2 ? 0xb46bff : 0x7a5cff, 2.6), -29.2 + i * 2.1, 5.6, -7.9);
    box(G, 13.2, 0.3, 0.2, glow(0xff4fd8, 2.2), -24, 11.5, -7.9);
    // torre à direita
    tower(G, 10, 30, 10, 19, -22, 0.5); box(G, 6, 1.1, 0.3, glow(0x39d8ff, 2.2), 19, 29.4, -16.9);
    // postes com luz quente e fria
    for (const [x, z, c] of [[-11, -7.6, 0xffd6a0], [5, -7.6, 0xdfe8ff], [16, -3, 0xffd6a0], [-22, -4, 0xdfe8ff]]) { box(G, 0.16, 7.2, 0.16, pole, x, 3.6, z); box(G, 0.12, 0.12, 2.0, pole, x, 7.15, z + 1.0); box(G, 0.6, 0.12, 0.34, glow(c, 3.4), x, 7.05, z + 1.9); const h = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 8), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); h.position.set(x, 7.0, z + 1.9); G.add(h); }
    // lado oposto (o ângulo da Garagem): hotel alto com faixa âmbar e um bloco baixo com letreiro ciano
    tower(A, 9, 24, 9, -19, 20, 0.5, 0x12101a); box(A, 0.5, 14, 0.3, glow(0xffb04a, 2.4), -14.3, 13, 15.4); tower(A, 18, 5.5, 8, -4, 24, 0.25); box(A, 9, 0.8, 0.2, glow(0x39d8ff, 2.2), -4, 6.2, 19.9);
    for (const [x, z] of [[-9, 14], [5, 15]]) { box(A, 0.16, 7.2, 0.16, pole, x, 3.6, z); box(A, 0.6, 0.12, 0.34, glow(0xffd6a0, 3.2), x, 7.05, z - 0.4); }
    // anel de prédios ao longe, para todo ângulo ter fundo
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.2, r = 62 + rnd() * 34, w = 12 + rnd() * 12, h = 16 + rnd() * 38; const t = tower(A, w, h, w, Math.cos(a) * r, Math.sin(a) * r, 0.38); t.rotation.y = -a; }
    // dois fachos de holofote no céu
    for (const [x, z, rz] of [[-30, -34, 0.32], [-26, -36, -0.24]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(3.2, 70, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0.045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); c.position.set(x, 34, z); c.rotation.set(Math.PI, 0, rz); A.add(c); }
    // carro andando: o quarteirão inteiro corre para trás e volta pela frente (três cópias, uma a cada 160 m, escondidas pela neblina)
    const AS = new THREE.Group(); for (const ch of A.children.slice()) AS.add(ch); AS.userData.x0 = 0; A.add(AS); const items = [AS];
    for (const x0 of [160, 320]) { const c = AS.clone(); c.userData.x0 = x0; A.add(c); items.push(c); }
    this.scrollSets.push({ items, len: 480 });
  }
  /* texto do letreiro em neon da Avenida */
  setNeon(text) {
    if (!this._neonCv || this._neonText === text) return; this._neonText = text; const c = this._neonCv, x = c.getContext('2d'), t = String(text || '').toUpperCase().split('').join(' ');
    const draw = () => { x.clearRect(0, 0, c.width, c.height); let size = 150; const f = () => `800 ${size}px "Oxanium", "Arial Black", Arial, sans-serif`; x.font = f(); try { x.letterSpacing = '26px'; } catch (e) { /* sem espaçamento */ } while (x.measureText(t).width > c.width * 0.94 && size > 50) { size -= 6; x.font = f(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#ff2a2a'; x.shadowBlur = 26; x.fillStyle = '#ff3b3b'; x.fillText(t, c.width / 2, c.height / 2 + 6); x.shadowBlur = 8; x.fillStyle = '#ffd2c8'; x.globalAlpha = 0.85; x.fillText(t, c.width / 2, c.height / 2 + 6); x.globalAlpha = 1; x.shadowBlur = 0; this.neonTex.needsUpdate = true; };
    draw(); try { document.fonts.load('800 150px Oxanium', t).then(() => { if (this._neonText === text) draw(); }).catch(() => {}); } catch (e) { /* fonte que houver */ }
  }
  _buildOutdoor(s, conc) {
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o }), glow = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
    const box = (g, w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
    const tex = (w, h, draw, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    let sd = 23; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const asphalt = (x, w, h, base) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const v = 20 + Math.floor(rnd() * 46); x.fillStyle = `rgba(${v + 12},${v + 12},${v + 14},.5)`; x.fillRect(rnd() * w, rnd() * h, 2, 2); } };
    this.scrollSets = []; this.scrollTex = [];
    const mods = (group, period, n, make) => { const items = []; for (let k = -n; k <= n; k++) { const g = new THREE.Group(); make(g, k); g.position.x = k * period; g.userData.x0 = k * period; group.add(g); items.push(g); } this.scrollSets.push({ items, len: period * (n * 2 + 1) }); };
    const cyl = (g, a, b, r, m) => { const v = new THREE.Vector3().subVectors(b, a), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, v.length(), 6), m); c.position.copy(a).addScaledVector(v, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); g.add(c); };

    /* ---- ponte estaiada ---- */
    const P = (this.ponte = new THREE.Group()); P.visible = false; s.add(P);
    const deckT = tex(512, 512, (x, w, h) => { asphalt(x, w, h, '#1d1f24'); x.fillStyle = '#d9d9d2'; x.fillRect(0, 26, w, 7); x.fillRect(0, h - 33, w, 7); x.fillStyle = '#e0c040'; x.fillRect(0, h / 2 - 9, w, 5); x.fillRect(0, h / 2 + 4, w, 5); x.fillStyle = '#d9d9d2'; x.fillRect(0, h * 0.25, w * 0.45, 6); x.fillRect(0, h * 0.75 - 6, w * 0.45, 6); }, 30, 1);
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(360, 14).rotateX(-Math.PI / 2), M(0xffffff, { map: deckT, roughness: 0.55 })); deck.receiveShadow = true; P.add(deck); this.scrollTex.push({ tex: deckT, per: 12 });
    box(P, 360, 1.1, 14.6, M(0x23262d), 0, -0.58, 0);
    const railM = M(0x8a93a6, { metalness: 0.6, roughness: 0.4 }), stayM = new THREE.MeshStandardMaterial({ color: 0xcfd6e6, emissive: 0x8fa6ff, emissiveIntensity: 0.5, roughness: 0.5 }), warm = glow(0xffd9a0, 3.2), red = glow(0xff3020, 3);
    for (const z of [-6.9, 6.9]) { box(P, 360, 0.09, 0.09, railM, 0, 1.05, z); box(P, 360, 0.06, 0.06, railM, 0, 0.6, z); box(P, 360, 0.3, 0.5, M(0x2b2f37), 0, 0.15, z); }
    mods(P, 72, 2, (g) => {
      for (const z of [-7.9, 7.9]) { box(g, 1.5, 38, 1.5, conc, 0, 10, z).castShadow = true; box(g, 0.3, 0.3, 0.3, red, 0, 29.2, z);
        const zs = z > 0 ? 7.1 : -7.1; for (let i = 1; i <= 7; i++) for (const dir of [-1, 1]) cyl(g, new THREE.Vector3(0, 28 - i * 1.3, z), new THREE.Vector3(dir * i * 4.7, 1.05, zs), 0.05, stayM); }
      box(g, 1.2, 1.4, 17.3, conc, 0, 19, 0); box(g, 1.2, 1.2, 17.3, conc, 0, 27.5, 0);
      for (const lx of [-27, -9, 9, 27]) for (const z of [-6.9, 6.9]) { box(g, 0.14, 6.2, 0.14, railM, lx, 3.1, z); box(g, 0.1, 0.1, 1.5, railM, lx, 6.15, z - Math.sign(z) * 0.7); box(g, 0.5, 0.09, 0.3, warm, lx, 6.06, z - Math.sign(z) * 1.35); }
      for (let px = -33; px <= 33; px += 3) for (const z of [-6.9, 6.9]) box(g, 0.06, 1.05, 0.06, railM, px, 0.55, z);
    });

    /* ---- pista de drift ---- */
    const Dr = (this.drift = new THREE.Group()); Dr.visible = false; s.add(Dr);
    const markT = tex(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); x.lineCap = 'round';
      for (let i = 0; i < 46; i++) { const cx = w * (0.2 + rnd() * 0.6), cy = h * (0.2 + rnd() * 0.6), r = w * (0.08 + rnd() * 0.3), a0 = rnd() * 6.28, a1 = a0 + 0.7 + rnd() * 2.6, lw = 5 + rnd() * 6;
        for (const off of [0, 22 + rnd() * 6]) { x.strokeStyle = `rgba(4,4,5,${0.25 + rnd() * 0.5})`; x.lineWidth = lw; x.beginPath(); x.arc(cx, cy, r + off, a0, a1); x.stroke(); } } });
    markT.wrapS = markT.wrapT = THREE.ClampToEdgeWrapping;
    const marks = new THREE.Mesh(new THREE.PlaneGeometry(64, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: markT, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); marks.position.y = 0.005; marks.receiveShadow = true; Dr.add(marks);
    const coneG = new THREE.ConeGeometry(0.15, 0.48, 14).translate(0, 0.24, 0), coneM = M(0xff5a12, { roughness: 0.6 }), bandM = M(0xf2f2f0);
    for (let i = 0; i < 15; i++) { const a = -0.5 + i * 0.3, R = 8.6, c = new THREE.Mesh(coneG, coneM); c.position.set(Math.cos(a) * R + 2, 0, Math.sin(a) * R * 0.85 - 1); c.castShadow = true; Dr.add(c); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.108, 0.1, 14), bandM); b.position.copy(c.position).setY(0.27); Dr.add(b); box(Dr, 0.36, 0.03, 0.36, coneM, c.position.x, 0.015, c.position.z); }
    const tyres = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.33, 0.33, 0.23, 14), M(0xffffff, { roughness: 0.9 }), 3 * 78), tm = new THREE.Matrix4(), col = new THREE.Color(); let ti = 0;
    for (let i = 0; i < 78; i++) for (let j = 0; j < 3; j++) { tm.makeTranslation(-25.5 + i * 0.67 + (j % 2) * 0.33, 0.115 + j * 0.23, -15.5); tyres.setMatrixAt(ti, tm); tyres.setColorAt(ti, col.set(j === 2 && i % 6 < 3 ? 0xc81e1e : j === 2 ? 0xe8e8e4 : 0x0d0d0f)); ti++; }
    tyres.castShadow = true; Dr.add(tyres);
    for (let i = -8; i <= 8; i++) box(Dr, 2.9, 0.82, 0.5, M(i % 2 ? 0xc81e1e : 0xdedcd6, { roughness: 0.7 }), i * 3, 0.41, 16.5).castShadow = true;
    const flood = glow(0xf2f6ff, 3.4), steel = M(0x3a3d44, { metalness: 0.5, roughness: 0.5 });
    for (const [fxp, fzp] of [[22, 19], [-22, 19], [22, -19], [-22, -19]]) { box(Dr, 0.4, 14, 0.4, steel, fxp, 7, fzp); const pn = box(Dr, 3.4, 2, 0.25, steel, fxp, 14.4, fzp); pn.lookAt(0, 1, 0); for (let a = 0; a < 8; a++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.3, 12), flood); l.position.set(-1.2 + (a % 4) * 0.8, a < 4 ? 0.45 : -0.45, 0.14); pn.add(l); } }
    for (const [cxp, cc, cw] of [[-16, 0x1f3a5c, 12], [-2, 0x54585f, 12], [12, 0xb5551c, 6]]) box(Dr, cw, 2.6, 2.5, M(cc, { roughness: 0.7, metalness: 0.3 }), cxp, 1.3, -20).castShadow = true;

    /* ---- autódromo ---- */
    const T = (this.pista = new THREE.Group()); T.visible = false; s.add(T);
    const trackT = tex(512, 512, (x, w, h) => { asphalt(x, w, h, '#2b2c30'); const k = 30;
      for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#e9e7e0' : '#c4161c'; x.fillRect((i * w) / 4, 0, w / 4, k); x.fillRect((i * w) / 4, h - k, w / 4, k); }
      x.fillStyle = '#ecebe6'; x.fillRect(0, k + 6, w, 6); x.fillRect(0, h - k - 12, w, 6); x.fillStyle = 'rgba(8,8,9,.35)'; x.fillRect(0, h * 0.36, w, 26); x.fillRect(0, h * 0.58, w, 26); }, 50, 1);
    const track = new THREE.Mesh(new THREE.PlaneGeometry(400, 17).rotateX(-Math.PI / 2), M(0xffffff, { map: trackT, roughness: 0.7 })); track.position.y = 0.006; track.receiveShadow = true; T.add(track); this.scrollTex.push({ tex: trackT, per: 8 });
    const gridT = tex(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#f1f0ea'; x.lineWidth = 7; for (let i = 0; i < 5; i++) { const gx = 60 + i * 96, top = i % 2 === 0; x.beginPath(); x.moveTo(gx - 26, top ? 40 : 150); x.lineTo(gx, top ? 40 : 150); x.lineTo(gx, top ? 106 : 216); x.lineTo(gx - 26, top ? 106 : 216); x.stroke(); }
      for (let r = 0; r < 16; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? '#f1f0ea' : '#101012'; x.fillRect(w - 26 + c * 13, r * 16, 13, 16); } });
    gridT.wrapS = gridT.wrapT = THREE.ClampToEdgeWrapping;
    const wallM = M(0xdfddd6, { roughness: 0.7 }), postM = M(0x8c9096, { metalness: 0.5, roughness: 0.5 }), fenceT = tex(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.strokeStyle = 'rgba(190,196,204,.75)'; x.lineWidth = 2; for (let i = -64; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.moveTo(i + 64, 0); x.lineTo(i, 64); x.stroke(); } }, 40, 3);
    const fenceM = new THREE.MeshBasicMaterial({ map: fenceT, transparent: true, side: THREE.DoubleSide, depthWrite: false }), boards = [0x12a89a, 0xf1f0ea, 0xf2c200, 0x1b3f8f, 0xf1f0ea, 0xc4161c], standM = M(0x54585f), seatM = M(0x2a4f8a), grass = M(0x35502a, { roughness: 1 });
    mods(T, 80, 2, (g, k) => {
      box(g, 80, 1.05, 0.32, wallM, 0, 0.52, -10.2).castShadow = true; const f = new THREE.Mesh(new THREE.PlaneGeometry(80, 2.6), fenceM); f.position.set(0, 2.35, -10.2); g.add(f);
      for (let px = -40; px < 40; px += 5) box(g, 0.09, 2.7, 0.09, postM, px, 2.4, -10.2);
      for (let i = 0; i < 8; i++) box(g, 9.2, 0.95, 0.12, M(boards[(i + k + 12) % boards.length], { roughness: 0.6 }), -35 + i * 10, 0.5, 10.4);
      for (let r = 0; r < 6; r++) box(g, 80, 0.9, 1.5, r % 2 ? standM : seatM, 0, 1.6 + r * 0.9, 17 + r * 1.5); box(g, 80, 0.3, 12, standM, 0, 10.4, 21.5);
      for (const px of [-30, -10, 10, 30]) box(g, 0.45, 9.6, 0.45, standM, px, 5.6, 26.5);
      for (const px of [-20, 20]) { box(g, 0.3, 13, 0.3, postM, px, 6.5, -13); const l = box(g, 2.4, 1.1, 0.2, glow(0xfff4e0, 1.6), px, 13.2, -12.8); l.rotation.x = 0.5; }
      box(g, 80, 3.4, 9, M(0xd6d4cd, { roughness: 0.7 }), 0, 1.7, -19); box(g, 80, 0.25, 10, M(0x2b2f37), 0, 3.5, -18.6);
      for (let px = -36; px < 40; px += 8) box(g, 5.6, 2.5, 0.1, M(0x1b1d22, { roughness: 0.4 }), px, 1.35, -14.46);
      if (k === 0) { // largada: pórtico com as luzes e grid pintado
        for (const z of [-9.4, 9.4]) box(g, 0.5, 7, 0.5, postM, 9, 3.5, z).castShadow = true; box(g, 0.7, 0.9, 19.3, postM, 9, 7.2, 0);
        for (let i = 0; i < 5; i++) { box(g, 0.3, 1.3, 0.75, M(0x101114), 8.6, 6.1, -3 + i * 1.5); for (const yy of [6.4, 5.8]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.2, 14), red); l.position.set(8.44, yy, -3 + i * 1.5); l.rotation.y = -Math.PI / 2; g.add(l); } }
        const gr = new THREE.Mesh(new THREE.PlaneGeometry(48, 13).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: gridT, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); gr.position.set(-15.5, 0.012, 0); gr.receiveShadow = true; g.add(gr);
      }
    });
    for (const z of [-34, 44]) { const hl = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 400, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), M(0x2d4226, { roughness: 1 })); hl.scale.set(1, 0.16, 0.5); hl.position.set(0, -1, z + Math.sign(z) * 26); T.add(hl); }
  }

  /* loja GO-X da Raja Gabáglia, pelas medidas das notas do projeto 3D: loja de dois pavimentos em contêiner, torre, pista em anel,
     showroom com nível de eventos e eletroposto. Montada em coordenadas próprias (centro do prédio na origem) e levada até o carro em _placeLoja */
  _buildLoja(s) {
    const G = (this.loja = new THREE.Group()); G.visible = false; s.add(G);
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o }), glowM = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
    const B = (w, h, d, m, x, y, z, g = G) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
    const tex = (w, h, draw, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const flat = (w, d, m, x, y, z, g = G) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m); p.position.set(x, y, z); p.receiveShadow = true; g.add(p); return p; };
    const dec = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, ...o });
    // chapa de contêiner: nervuras verticais
    const rib = (hex) => tex(64, 8, (x, w, h) => { x.fillStyle = hex; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 8) { x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(i, 0, 3, h); x.fillStyle = 'rgba(255,255,255,.1)'; x.fillRect(i + 4, 0, 2, h); } }, 16, 1);
    const black = M(0xffffff, { map: rib('#17181b'), roughness: 0.6, metalness: 0.3 }), yellow = M(0xffffff, { map: rib('#f0c010'), roughness: 0.55, metalness: 0.2 }), ylw = M(0xf2c200, { roughness: 0.5 }), conc = M(0x5a5d62, { roughness: 0.9 }), dark = M(0x16171a, { roughness: 0.6 }), corten = M(0x8f4a26, { roughness: 0.85 }), wood = M(0x8a5a34, { roughness: 0.7 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fb4c0, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.24, depthWrite: false }), warm = (this.lojaWarm = new THREE.MeshBasicMaterial({ color: 0xffd9a0 })), led = (this.lojaLed = new THREE.MeshBasicMaterial({ color: 0xffffff }));
    // anel polar: uv corre com o ângulo, para a zebra acompanhar a curva
    const ring = (r0, r1, m, rep = 1, y = 0.006) => { const N = 120, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a); pos.push(c * r0, 0, sn * r0, c * r1, 0, sn * r1); uv.push((i / N) * rep, 0, (i / N) * rep, 1); if (i < N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const me = new THREE.Mesh(g, m); me.position.y = y; me.receiveShadow = true; G.add(me); return me; };
    const zebra = tex(32, 8, (x) => { x.fillStyle = '#e9e7e0'; x.fillRect(0, 0, 32, 8); x.fillStyle = '#c4161c'; x.fillRect(0, 0, 16, 8); });
    const zm = dec(zebra, { side: THREE.DoubleSide });
    ring(0, 10.5, M(0x4c4f54, { roughness: 0.92, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }), 1, 0.004); ring(10.5, 10.86, zm, 70); ring(13.46, 13.82, zm, 88);
    ring(10.86, 13.46, M(0x1c1d20, { roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }), 1, 0.005);

    /* ---- loja ---- */
    // térreo de vidro com montantes, núcleo de serviços à direita
    for (const z of [-4.5, 4.5]) { B(17.4, 2.95, 0.05, glass, 0, 1.48, z).castShadow = false; for (let x = -8.7; x <= 8.71; x += 2.9) B(0.09, 2.95, 0.12, dark, x, 1.48, z); }
    B(0.05, 2.95, 9, glass, -8.7, 1.48, 0).castShadow = false; B(3.2, 2.95, 8.9, dark, 7.1, 1.48, 0);
    const plank = tex(256, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { const v = 96 + ((i * 37) % 40); x.fillStyle = `rgb(${v + 40},${v},${v - 40})`; x.fillRect(0, (i * h) / 8, w, h / 8 - 2); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(((i * 97) % w), (i * h) / 8, 2, h / 8); } }, 5, 6);
    flat(14.1, 8.9, dec(plank, { roughness: 0.5 }), -1.65, 0.007, 0);
    const ceilT = tex(256, 256, (x, w, h) => { x.fillStyle = '#d6a800'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.lineJoin = 'miter'; for (const cx of [70, 128, 186]) { x.beginPath(); x.moveTo(cx - 22, 84); x.lineTo(cx + 14, 128); x.lineTo(cx - 22, 172); x.stroke(); } }, 4, 3);
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(14.1, 8.9).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: ceilT })); cl.position.set(-1.65, 2.9, 0); G.add(cl);
    for (const x of [-5.8, -2.9, 0, 2.9]) for (const z of [-4.3, 4.3]) { B(0.22, 2.95, 0.22, dark, x, 1.48, z); B(0.03, 2.6, 0.03, led, x, 1.5, z - Math.sign(z) * 0.125).castShadow = false; }
    // recepção: painel de tela amarela e balcão preto com moldura amarela
    B(0.1, 2.5, 3.2, ylw, 4.9, 1.25, -1.8); B(0.75, 1.05, 2.5, dark, 4.2, 0.53, -1.8); B(0.8, 0.06, 2.56, ylw, 4.2, 1.08, -1.8);
    // lounge: quatro poltronas de couro e mesa de centro; biombo com TV do lado da torre
    const leather = M(0x6a3c20, { roughness: 0.5 }); for (const [ax, az] of [[-6.6, 2.2], [-5.0, 2.2], [-6.6, 0.4], [-5.0, 0.4]]) { B(0.8, 0.42, 0.8, leather, ax, 0.3, az); B(0.8, 0.5, 0.16, leather, ax, 0.7, az + (az > 1 ? 0.36 : -0.36)); }
    B(0.9, 0.34, 0.9, wood, -5.8, 0.17, 1.3); B(0.16, 2.5, 4, dark, -7.9, 1.25, -1.6); B(0.04, 1.0, 1.8, glowM(0x8fb6ff, 0.9), -7.8, 1.5, -1.6).castShadow = false;
    // 2º pavimento: contêiner preto, módulo central mais fundo, banda de janelas, brises e letreiro
    B(17.6, 0.25, 9.2, conc, 0, 3.08, 0); B(17.4, 2.9, 9, black, 0, 4.65, 0); B(6, 2.9, 11.4, black, 2.72, 4.65, 0); B(17.6, 0.2, 9.2, dark, 0, 6.2, 0); B(6.2, 0.2, 11.6, dark, 2.72, 6.2, 0);
    for (const sz of [-1, 1]) { B(8.3, 1.5, 0.06, warm, -4.5, 4.75, sz * 4.53).castShadow = false; B(5.9, 1.5, 0.06, warm, 2.72, 4.75, sz * 5.73).castShadow = false; }
    const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 2.6, 0.34), ylw, 80), q = new THREE.Quaternion(), mt = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1); let fi = 0;
    for (const sz of [-1, 1]) for (let x = -8.5; x <= 5.6; x += 0.42) { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.55 * sz); mt.compose(new THREE.Vector3(x, 4.7, sz * ((x > -0.3 ? 5.7 : 4.5) + 0.34)), q, one); fins.setMatrixAt(fi++, mt); }
    fins.count = fi; fins.castShadow = true; G.add(fins);
    const signT = tex(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '800 118px "Oxanium", "Arial Black", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GOX', w / 2, h / 2 + 6); });
    { const im = new Image(); im.onload = () => { const c = signT.image, x = c.getContext('2d'), k = Math.min((c.width * 0.94) / im.width, (c.height * 0.86) / im.height), w = im.width * k, h = im.height * k; x.clearRect(0, 0, c.width, c.height); x.drawImage(im, (c.width - w) / 2, (c.height - h) / 2, w, h); signT.needsUpdate = true; }; im.src = LOGO_GOX; } // logotipo enviado pelo cliente
    this.lojaSign = new THREE.MeshBasicMaterial({ map: signT, transparent: true, color: new THREE.Color(0xffffff).multiplyScalar(1.5), depthWrite: false });
    for (const sz of [-1, 1]) { const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.83, 1.46), this.lojaSign); sg.position.set(-3.6, 4.75, sz * 5.16); if (sz < 0) sg.rotation.y = Math.PI; G.add(sg); }
    // cobertura: lanternim de vidro e o contêiner amarelo
    B(5.6, 0.8, 4.6, warm, 2.72, 6.7, 0).castShadow = false; B(6, 0.16, 5, dark, 2.72, 7.18, 0); B(6.06, 2.59, 2.44, yellow, -4.4, 7.6, -0.6);
    // torre preta com o X nas quatro faces
    B(2.3, 12.5, 2.3, black, -7.75, 6.25, 3.5);
    const xT = tex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); x.lineCap = 'butt'; x.lineWidth = 24; x.strokeStyle = '#ffffff'; x.beginPath(); x.moveTo(22, 20); x.lineTo(106, 108); x.stroke(); x.strokeStyle = '#f2c200'; x.beginPath(); x.moveTo(106, 20); x.lineTo(22, 108); x.stroke(); });
    const xM = new THREE.MeshBasicMaterial({ map: xT, transparent: true, depthWrite: false });
    for (let k = 0; k < 4; k++) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), xM), a = (k * Math.PI) / 2; pl.position.set(-7.75 + Math.sin(a) * 1.17, 11.1, 3.5 + Math.cos(a) * 1.17); pl.rotation.y = a; G.add(pl); }
    // contêineres em balanço nas duas pontas, por cima da pista; pilares por dentro da zebra
    B(4.17, 2.59, 2.44, yellow, -10.78, 4.5, 0); B(4.17, 2.59, 2.44, black, 10.78, 4.5, 0.8); B(0.05, 2.1, 2, warm, 12.88, 4.5, 0.8).castShadow = false;
    for (const [px, pz] of [[-10.4, -1.1], [-10.4, 1.1], [10.4, -0.3], [10.4, 1.9]]) B(0.14, 3.2, 0.14, dark, px, 1.6, pz);

    /* ---- showroom com nível de eventos ---- */
    const sz0 = -22;
    flat(22.3, 8.1, M(0x4a4c50, { roughness: 0.3, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.007, sz0);
    B(22.3, 3.5, 0.2, black, 0, 1.75, sz0 - 4.05); for (const ex of [-11.15, 11.15]) B(0.2, 3.5, 8.1, black, ex, 1.75, sz0); B(22.3, 0.24, 8.1, wood, 0, 3.6, sz0);
    B(22.3, 3.4, 0.05, glass, 0, 1.7, sz0 + 4.05).castShadow = false; for (const px of [-11.15, -6.5, -1.85, 2.8, 7.45, 11.15]) B(0.3, 7.3, 0.3, corten, px, 3.65, sz0 + 4.1);
    B(3, 0.95, 1.1, M(0x2a2c30, { roughness: 0.25, metalness: 0.3 }), 0.5, 0.48, sz0 - 1); B(5, 2.3, 0.6, wood, 0.5, 1.15, sz0 - 3.6); for (const dx of [-0.9, 0, 0.9]) { const pd = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), warm); pd.position.set(0.5 + dx, 2.3, sz0 - 1); G.add(pd); }
    for (const bx of [-8.8, -4.2, 5.1, 9.7]) for (const bz of [-1.4, 1.4]) { const sp = new THREE.Mesh(new THREE.CircleGeometry(0.16, 14).rotateX(Math.PI / 2), led); sp.position.set(bx, 3.47, sz0 + bz); G.add(sp); }
    B(22.3, 3.4, 8.1, black, 0, 5.45, sz0 - 0.03); B(21.7, 2.7, 0.06, warm, 0, 5.4, sz0 + 4.04).castShadow = false; B(22.5, 0.2, 8.3, dark, 0, 7.25, sz0);

    /* ---- eletroposto: cobertura em V, pilar, carregadores e quiosque ---- */
    const px0 = 30, orange = M(0xe07a14, { roughness: 0.5 });
    for (const [sz, m] of [[-1, ylw], [1, orange]]) { const r = B(9.6, 0.18, 6.7, m, px0, 5.9, sz * 3.25); r.rotation.x = -sz * 0.21; const sf = B(9.4, 0.06, 6.5, wood, px0, 5.78, sz * 3.25); sf.rotation.x = -sz * 0.21; for (const lx of [-3, 0, 3]) { const l = B(0.06, 0.03, 6, led, px0 + lx, 5.72, sz * 3.25); l.rotation.x = -sz * 0.21; l.castShadow = false; } }
    for (const sg of [-1, 1]) { const v = B(0.45, 5.9, 0.7, ylw, px0 - 3.6 + sg * 1.05, 2.75, 0); v.rotation.z = -sg * 0.36; }
    for (const cx of [-1.6, 0.8, 3.2]) { B(0.42, 1.85, 0.3, M(0xf2f2f0, { roughness: 0.4 }), px0 + cx, 0.93, 0.6); B(0.3, 0.42, 0.02, glowM(0x58b8ff, 1.6), px0 + cx, 1.35, 0.76).castShadow = false; }
    B(3.4, 2.9, 3.0, yellow, px0 + 1.4, 1.45, -3.6); const kx = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), xM); kx.position.set(px0 - 0.31, 1.7, -3.6); kx.rotation.y = -Math.PI / 2; G.add(kx);
    const bayT = tex(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.fillStyle = '#e9e7e0'; x.fillRect(0, 0, 3, 64); x.fillRect(61, 0, 3, 64); x.fillRect(0, 0, 64, 3); }, 3, 1);
    flat(9, 5.2, dec(bayT, { transparent: true, depthWrite: false }), px0 + 0.8, 0.008, 3.7);
    // canteiro central com sebe e palmeiras; vagas do pátio
    flat(6, 13, M(0x2f4a26, { roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }), 20, 0.008, -2); B(5.2, 0.55, 1, M(0x254020, { roughness: 1 }), 20, 0.28, -6);
    const trunk = M(0x6a5a48, { roughness: 0.9 }), leaf = M(0x2f5a2a, { roughness: 0.8, side: THREE.DoubleSide }), frond = new THREE.ConeGeometry(0.42, 2.9, 4).translate(0, 1.45, 0);
    for (const [tx, tz, th] of [[18.6, -6, 6.4], [21.4, -3, 7], [19.2, 1.5, 6], [21, 4, 6.8], [15, 20, 6.2], [-4, 20, 6.6], [-14, 18, 6], [-20, -8, 6.4], [24, -14, 6.8], [36, 9, 6.2]]) {
      const pg = new THREE.Group(); pg.position.set(tx, 0, tz); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, th, 8), trunk); tr.position.y = th / 2; tr.castShadow = true; pg.add(tr);
      for (let k = 0; k < 9; k++) { const f = new THREE.Mesh(frond, leaf); f.scale.set(1, 1, 0.12); f.position.y = th - 0.1; f.rotation.set(0, (k / 9) * Math.PI * 2, 1.05 + (k % 3) * 0.22, 'YXZ'); f.castShadow = true; pg.add(f); } G.add(pg); }
    const slotT = tex(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.fillStyle = '#e9e7e0'; x.fillRect(0, 0, 3, 64); }, 7, 1); flat(18.2, 5, dec(slotT, { transparent: true, depthWrite: false }), 5, 0.008, 25);
    B(46, 1.5, 0.08, M(0x2b2e33, { roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.5 }), 6, 0.75, 29.5).castShadow = false;
  }
  /* volumes da loja que a câmera não pode atravessar (coordenadas da loja): [x0, x1, y0, y1, z0, z1] */
  static LOJA_BOXES = [[-8.7, 8.7, 0, 6.3, -5.0, 5.0], [-0.3, 5.75, 3.1, 7.3, -6.2, 6.2], [-8.9, -6.6, 0, 12.5, 2.35, 4.65], [-7.45, -1.35, 6.3, 8.9, -1.85, 0.65],
    [-12.87, -8.7, 3.2, 5.8, -1.22, 1.22], [8.7, 12.87, 3.2, 5.8, -0.42, 2.02], [-10.55, -10.25, 0, 3.2, -1.25, 1.25], [10.25, 10.55, 0, 3.2, -0.45, 2.05],
    [-11.3, 11.3, 0, 7.35, -26.15, -17.9], [25.2, 34.8, 5.0, 6.95, -6.7, 6.7], [29.7, 33.1, 0, 2.9, -5.1, -2.1], [25.1, 27.7, 0, 5.6, -0.5, 0.5]];
  static LOJA_PALMS = [[18.6, -6], [21.4, -3], [19.2, 1.5], [21, 4], [15, 20], [-4, 20], [-14, 18], [-20, -8], [24, -14], [36, 9]];
  /* tira a câmera de dentro da estrutura: empurra pelo caminho mais curto até ficar a uma folga de parede, teto, pilar e palmeira.
     Devolve true se precisou mexer. Fica desligado quando o carro está dentro de um dos prédios (salão, showroom) */
  /* o ponto cairia dentro de um volume da loja (com folga)? Mesmo teste do lojaAvoid, sem mexer no ponto: serve para planejar o percurso por fora */
  lojaHit(p, gap = 0.6) {
    if (!this.loja.visible || !this.lojaAvoidOn) return false;
    const q = this._lq || (this._lq = new THREE.Vector3()); q.copy(p); this.loja.worldToLocal(q);
    for (const b of Engine.LOJA_BOXES) if (q.x > b[0] - gap && q.x < b[1] + gap && q.y > b[2] - gap && q.y < b[3] + gap && q.z > b[4] - gap && q.z < b[5] + gap) return true;
    if (q.y < 9) for (const t of Engine.LOJA_PALMS) if (Math.hypot(q.x - t[0], q.z - t[1]) < 0.9 + (gap - 0.45)) return true;
    return false;
  }
  lojaAvoid(p, gap = 0.45) {
    if (!this.loja.visible || !this.lojaAvoidOn) return false;
    const q = this.loja.worldToLocal(p.clone()); let hit = false;
    for (let pass = 0; pass < 2; pass++) {
      for (const b of Engine.LOJA_BOXES) {
        const d = [q.x - (b[0] - gap), b[1] + gap - q.x, q.y - (b[2] - gap), b[3] + gap - q.y, q.z - (b[4] - gap), b[5] + gap - q.z];
        if (d.some((v) => v <= 0)) continue; hit = true;
        if (b[2] <= 0) d[2] = 1e9; // não empurra para baixo do chão
        const k = d.indexOf(Math.min(...d));
        if (k === 0) q.x = b[0] - gap; else if (k === 1) q.x = b[1] + gap; else if (k === 2) q.y = b[2] - gap; else if (k === 3) q.y = b[3] + gap; else if (k === 4) q.z = b[4] - gap; else q.z = b[5] + gap;
      }
      for (const t of Engine.LOJA_PALMS) { const dx = q.x - t[0], dz = q.z - t[1], r = Math.hypot(dx, dz); if (r < 0.9 && q.y < 9) { const k = 0.9 / (r || 1e-3); q.x = t[0] + dx * k; q.z = t[1] + dz * k; hit = true; } }
    }
    if (hit) { q.y = Math.max(0.08, q.y); p.copy(this.loja.localToWorld(q)); this.avoidN = (this.avoidN || 0) + 1; }
    return hit;
  }
  /* mapa completo da loja (gox-mapa.glb, saído do projeto GoX Loja Externa 3D): lote, loja por dentro e por fora, pista, eletroposto, showrooms,
     gradil, paisagismo e entorno, em metros. Entra no lugar da loja simplificada, que fica de reserva para quando o arquivo não vem.
     c = centro da pista e da loja · r = meio da faixa da pista · lot = limites do lote [x0, x1, z0, z1] */
  static MAPA = { c: [2.2, -26.5], r: 12.04, lot: [-20.7, 23.7, -52.8, 37.7] };
  lojaSpot(st = this.studio) { if (!st || !st.loja) return null; if (!this.lojaMapOn) return st.loja; const d = STUDIOS.find((x) => x.id === st.id); return st.mapa || (d && d.mapa) || { x: 14.24, z: -26.5, y: 0.025, a: -90, ring: true, night: !!st.loja.night }; }
  useLojaMap(root) {
    const G = this.loja; if (this.lojaMap) { G.remove(this.lojaMap); }
    this.lojaProc = G.children.filter((o) => o !== this.lojaMap); for (const o of this.lojaProc) o.visible = false;
    const M = (this.lojaMap = new THREE.Group()); M.name = 'loja_mapa'; M.add(root); G.add(M); this.lojaGlow = []; const seen = new Set();
    root.traverse((o) => {
      if (!o.isMesh) return; const m = o.material; o.receiveShadow = true; o.castShadow = !(m.transparent && m.opacity < 0.9) && !/glass|vidro|fence|gradil/i.test(m.name + o.name); o.frustumCulled = true;
      if (seen.has(m)) return; seen.add(m); m.envMapIntensity = 0.85;
      if (m.map) m.map.anisotropy = this.renderer.capabilities.getMaxAnisotropy(); if (m.normalMap) m.normalMap.anisotropy = 4;
      if (m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > 0.02) this.lojaGlow.push({ m, i: m.emissiveIntensity || 1 });
      if (m.transparent && m.opacity < 0.9) { m.depthWrite = false; m.roughness = Math.min(m.roughness, 0.12); m.envMapIntensity = 1.4; } // vidro: reflete o céu e não tapa o que está atrás
    });
    // luz de dentro, para a noite e para as cenas no interior: loja (térreo e 2º piso), os dois showrooms, posto e ponto de entrega
    const N = (this.lojaNight = new THREE.Group()); N.visible = false; M.add(N);
    for (const [x, y, z, c, i, d] of [[2.2, 2.4, -26.5, 0xffd9a8, 60, 16], [2.2, 5.6, -26.5, 0xffe2bd, 46, 14], [8, 2.4, -24.5, 0xffd9a8, 30, 11], [-3.5, 2.4, -28, 0xffd9a8, 30, 11], [17.4, 2.7, -1.2, 0xfff0dc, 64, 15], [2, 2.7, -46.6, 0xfff0dc, 64, 17], [-6, 2.7, -45.6, 0xfff0dc, 40, 13], [10, 2.7, -47.6, 0xfff0dc, 40, 13], [3, 4.3, 15.5, 0xffe9c4, 70, 16], [2.75, 3.1, -38.5, 0xffd08a, 26, 9], [2.2, 3.1, -14.5, 0xffd08a, 26, 9]]) {
      const l = new THREE.PointLight(c, i, d, 1.7); l.position.set(x, y, z); l.userData.i = i; N.add(l); }
    this.lojaMapOn = true; this.applyStudio();
  }
  /* ocupação do mapa completo em cubinhos (0,5 m no chão, 0,25 m de altura, até 16 m): feita uma vez, amostrando os triângulos de tudo o que
     fica acima do piso. Planejar percurso lançando raios contra 60 mil triângulos travava a cada troca de take; aqui é só consultar a grade */
  _mapVox() {
    if (this._vox) return this._vox; const [x0, x1, z0, z1] = Engine.MAPA.lot, pad = 14, C = 0.5, ox = x0 - pad, oz = z0 - pad, nx = Math.ceil((x1 - x0 + pad * 2) / C), nz = Math.ceil((z1 - z0 + pad * 2) / C), bits = new Uint32Array(nx * nz * 2);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), q = new THREE.Vector3(), M = this.lojaMap, inv = new THREE.Matrix4(); M.updateWorldMatrix(true, true); inv.copy(M.matrixWorld).invert(); const m4 = new THREE.Matrix4();
    const put = (p) => { if (p.y < 0.2 || p.y >= 16) return; const ix = Math.floor((p.x - ox) / C), iz = Math.floor((p.z - oz) / C); if (ix < 0 || iz < 0 || ix >= nx || iz >= nz) return; const k = Math.floor(p.y / 0.25); bits[(iz * nx + ix) * 2 + (k >> 5)] |= 1 << (k & 31); };
    M.traverse((o) => { if (!o.isMesh || !o.geometry.attributes.position) return; const pos = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count : pos.count; m4.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(m4); b.fromBufferAttribute(pos, idx ? idx.getX(i + 1) : i + 1).applyMatrix4(m4); c.fromBufferAttribute(pos, idx ? idx.getX(i + 2) : i + 2).applyMatrix4(m4);
        if (Math.max(a.y, b.y, c.y) < 0.2 || Math.min(a.x, b.x, c.x) > x1 + pad || Math.max(a.x, b.x, c.x) < x0 - pad || Math.min(a.z, b.z, c.z) > z1 + pad || Math.max(a.z, b.z, c.z) < z0 - pad) continue;
        const e1 = a.distanceTo(b), e2 = a.distanceTo(c), s1 = Math.min(160, Math.max(1, Math.ceil(e1 / 0.2))), s2 = Math.min(160, Math.max(1, Math.ceil(e2 / 0.2)));
        for (let u = 0; u <= s1; u++) for (let v = 0; v <= s2 - Math.floor((u * s2) / s1); v++) { const fu = u / s1, fv = v / s2; q.set(a.x + (b.x - a.x) * fu + (c.x - a.x) * fv, a.y + (b.y - a.y) * fu + (c.y - a.y) * fv, a.z + (b.z - a.z) * fu + (c.z - a.z) * fv); put(q); } } });
    return (this._vox = { ox, oz, nx, nz, C, bits, hit: (p) => { if (p.y < 0.2 || p.y >= 16) return false; const ix = Math.floor((p.x - ox) / C), iz = Math.floor((p.z - oz) / C); if (ix < 0 || iz < 0 || ix >= nx || iz >= nz) return false; const k = Math.floor(p.y / 0.25); return (bits[(iz * nx + ix) * 2 + (k >> 5)] & (1 << (k & 31))) !== 0; } });
  }
  /* altura do que existe num ponto do mapa (coordenadas do terreno), olhando de cima: 0 é piso, mais que isso é construção, carro ou copa */
  lojaRoof(x, z) { if (!this.lojaMapOn) return 0; const M = this.lojaMap; M.updateWorldMatrix(true, false); const o = new THREE.Vector3(x, 40, z).applyMatrix4(M.matrixWorld); this._rc.set(o, new THREE.Vector3(0, -1, 0)); this._rc.far = 80; this._rc.camera = this.camera;
    for (const h of this._rc.intersectObject(M, true)) { if (h.object.isMesh && !/Entorno/.test(h.object.name)) return 40 - h.distance; } return 0; }
  /* planta do lote vista de cima, para o mapa das fotos: uma imagem só, feita uma vez */
  lojaPlan(px = 520) {
    if (!this.lojaMapOn) return null; if (this._plan && this._plan.px === px) return this._plan;
    const [x0, x1, z0, z1] = Engine.MAPA.lot, pad = 3, w = x1 - x0 + pad * 2, h = z1 - z0 + pad * 2, W = Math.round(px), H = Math.round((px * h) / w), G = this.loja, kp = G.position.clone(), kr = G.rotation.y, vis = [this.carRoot.visible, this.figure.visible, this.backdrop.visible];
    G.position.set(0, 0, 0); G.rotation.y = 0; G.updateMatrixWorld(true); this.carRoot.visible = false; this.figure.visible = false; this.backdrop.visible = false;
    const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 1, 120); cam.position.set((x0 + x1) / 2, 60, (z0 + z1) / 2); cam.up.set(0, 0, -1); cam.lookAt((x0 + x1) / 2, 0, (z0 + z1) / 2); cam.updateMatrixWorld(true);
    const rt = new THREE.WebGLRenderTarget(W * 2, H * 2, { colorSpace: THREE.SRGBColorSpace }), r = this.renderer, fog = this.scene.fog, bg = this.scene.background; this.scene.fog = null; this.scene.background = new THREE.Color(0x15171b);
    r.setRenderTarget(rt); r.clear(); r.render(this.scene, cam); const buf = new Uint8Array(W * 2 * H * 2 * 4); r.readRenderTargetPixels(rt, 0, 0, W * 2, H * 2, buf); r.setRenderTarget(null); rt.dispose();
    this.scene.fog = fog; this.scene.background = bg; G.position.copy(kp); G.rotation.y = kr; G.updateMatrixWorld(true); [this.carRoot.visible, this.figure.visible, this.backdrop.visible] = vis;
    const big = document.createElement('canvas'); big.width = W * 2; big.height = H * 2; const bx = big.getContext('2d'), id = bx.createImageData(W * 2, H * 2);
    for (let y = 0; y < H * 2; y++) id.data.set(buf.subarray((H * 2 - 1 - y) * W * 8, (H * 2 - y) * W * 8), y * W * 8); bx.putImageData(id, 0, 0);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.getContext('2d').drawImage(big, 0, 0, W, H);
    return (this._plan = { px, url: cv.toDataURL('image/jpeg', 0.86), box: [x0 - pad, z0 - pad, w, h] });
  }
  /* leva a loja até o carro: o ponto escolhido vai para a origem e o rumo do carro naquele ponto vira +X */
  _placeLoja(sp) {
    const a = THREE.MathUtils.degToRad(sp.a || 0), c = Math.cos(a), sn = Math.sin(a), G = this.loja;
    G.rotation.y = a; G.position.set(-(sp.x * c + sp.z * sn), -(sp.y || 0), -(-sp.x * sn + sp.z * c)); G.updateMatrixWorld(true);
    const n = !!sp.night, inside = !!sp.in || this.studio.id === 'loja_salao' || this.studio.id === 'loja_showroom';
    if (this.lojaMapOn) { // mapa completo: quem cuida de não bater é o percurso planejado (raios contra a malha de verdade); as caixas eram da loja simplificada
      this.lojaAvoidOn = false; for (const g of this.lojaGlow) g.m.emissiveIntensity = g.i * (n ? 3.4 : inside ? 1.6 : 1);
      this.lojaNight.visible = n || inside; for (const l of this.lojaNight.children) l.intensity = l.userData.i * (n ? 1 : 0.3); return; }
    this.lojaAvoidOn = !Engine.LOJA_BOXES.some((b) => sp.x > b[0] && sp.x < b[1] && sp.z > b[4] && sp.z < b[5] && b[2] <= 0);
    this.lojaWarm.color.set(0xffd9a0).multiplyScalar(n ? 1.5 : inside ? 1.0 : 0.5); this.lojaLed.color.set(0xffffff).multiplyScalar(n || inside ? 2.4 : 1.2); this.lojaSign.color.set(0xffffff).multiplyScalar(n ? 3 : 1.25);
  }

  /* ---------- estúdio ---------- */
  applyStudio(p) {
    if (p) this.studio = JSON.parse(JSON.stringify(p));
    // mapa completo, ponto dentro de prédio: lá fora é dia de verdade (vê-se pelo vidro), então céu, sol e exposição são os do pátio; o que muda é a luz de dentro
    if (this.lojaMapOn && this.studio.loja) { const sp0 = this.lojaSpot(this.studio), d = STUDIOS.find((x) => x.id === 'loja_chegada'); if (sp0 && sp0.in && d) for (const k of ['top', 'horizon', 'bottom', 'floor', 'floorRough', 'reflect', 'glow', 'hemi', 'ambient', 'boxes', 'key', 'rim', 'bloom', 'exposure', 'fog', 'grain']) this.studio[k] = JSON.parse(JSON.stringify(d[k] ?? null)) ?? undefined; }
    const st = this.studio, u = this.backdrop.material.uniforms, C = (h) => new THREE.Color(h);
    u.uTop.value = C(st.top); u.uHor.value = C(st.horizon); u.uBot.value = C(st.bottom);
    const fg = st.fog || [30, 110]; this.scene.fog = new THREE.Fog(C(st.horizon).lerp(C(st.bottom), 0.4), fg[0], fg[1]);
    this.floor.material.color = C(st.floor); this.floor.material.roughness = st.floorRough;
    this.floor.material.opacity = 1 - st.reflect; this.floor.material.transparent = st.reflect > 0.01; this.floor.material.needsUpdate = true;
    this.mirror.visible = st.reflect > 0.01;
    this.floor.material.map = st.grain ? this.floorTex : null; this._drive = undefined; // refaz a esteira no cenário novo
    this.platform.visible = !!st.platform; this.city.visible = !!st.city; this.avenida.visible = !!st.avenida; this.towers.visible = !!(st.city || st.skyline); this.towers.position.y = st.skyline ? (st.skyline === true ? -34 : st.skyline) : 0;
    this.loja.visible = !!st.loja; { const sp = this.lojaSpot(st); if (sp) this._placeLoja(sp); this.ringInfo = sp && this.lojaMapOn ? (sp.ring ? { r: Engine.MAPA.r, side: -1 } : null) : st.ring || null; }
    this.ponte.visible = !!st.ponte; this.drift.visible = !!st.drift; this.pista.visible = !!st.pista; this.beam.visible = !!st.beam;
    this.tubes.visible = !!st.tubes; this.pillars.visible = !!st.pillars; this.helipad.visible = !!st.helipad; this.hex.visible = !!st.hex;
    const fy = st.platform ? -0.14 : st.floorY || 0;
    this.floor.position.y = fy; this.mirror.position.y = fy - 0.002;
    this.glowStrip.material.emissive = C(st.glow); this.glowStrip.visible = st.glow !== '#000000';
    this.slab.material.color = C(st.slab || '#17171a'); this.slab.material.roughness = st.slab ? 0.8 : 0.28;
    this.key.color = C(st.key.c); this.key.intensity = st.key.i;
    this.rim.color = C(st.rim.c); this.rim.intensity = st.rim.i; this.rim.angle = st.rim.a || 0.8;
    this.hemi.intensity = st.hemi ?? (st.id === 'ciclorama' || st.id === 'previz' ? 0.5 : 0.18);
    this.bloom.strength = st.bloom; this.bloom.enabled = st.bloom > 0.01;
    this.renderer.toneMappingExposure = st.exposure;
    this._placeLights(); this._buildEnv(); this._sizePlatform();
    { const full = !!(st.loja && this.lojaMapOn); this.floor.visible = !full; if (full) this.mirror.visible = false; } // no mapa completo o chão é o do terreno
    if (this.clayMats.body) this.clayMats.body.color = C(st.clay);
  }
  _rotY(p) { const c = Math.cos(this.envRot), s = Math.sin(this.envRot); return [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c]; }
  _placeLights() {
    const st = this.studio;
    this.key.position.set(...this._rotY(st.key.p)); this.key.target.position.set(0, 0.4, 0); if (st.loja && this.lojaMapOn) this.key.position.setLength(70);
    this.rim.position.set(...this._rotY(st.rim.p));
    if (st.beam) { const b = this._rotY(st.beam); this.beam.position.set(b[0], b[1], b[2]); const dir = new THREE.Vector3(-b[0], 0.3 - b[1], -b[2]).normalize(); this.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); this.beam.children[3].quaternion.identity(); }
  }
  /* gira as luzes do cenário para a contraluz ficar atrás e à esquerda de onde a câmera está */
  aimLights(camPos, aim = [0, 0, 0]) {
    const p0 = this.studio.beam || this.studio.rim.p, fx = aim[0] - camPos[0], fz = aim[2] - camPos[2], n = Math.hypot(fx, fz) || 1, f = [fx / n, fz / n], r = [-f[1], f[0]];
    const L = [f[0] * 6 - r[0] * 6.5, f[1] * 6 - r[1] * 6.5]; this.setEnvRotation(Math.atan2(L[1], L[0]) - Math.atan2(p0[2], p0[0])); return this.envRot;
  }
  _buildEnv() {
    const st = this.studio, es = new THREE.Scene(), cache = (this._envCache = this._envCache || new Map());
    // os ambientes ficam guardados por cenário: trocar de cenário num corte seco não refaz o mapa de luz
    const key = this.backplate ? null : JSON.stringify([st.ambient, st.floor, st.boxes, +this.envRot.toFixed(3)]);
    if (key && cache.has(key)) { this.scene.environment = cache.get(key); return; }
    if (this._bpEnv) { this._bpEnv.dispose(); this._bpEnv = null; }
    if (this.backplate) { this._envTex = this._bpEnv = this.pmrem.fromEquirectangular(this.backplate).texture; }
    else {
      es.add(new THREE.Mesh(new THREE.BoxGeometry(60, 30, 60), new THREE.MeshBasicMaterial({ color: st.ambient, side: THREE.BackSide })));
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(st.floor).multiplyScalar(0.6) })); fl.position.y = -0.5; es.add(fl);
      for (const b of st.boxes) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(b.s[0], b.s[1]), new THREE.MeshBasicMaterial({ color: new THREE.Color(b.c).multiplyScalar(b.i), side: THREE.DoubleSide }));
        m.position.set(...this._rotY(b.p)); m.lookAt(0, 0.5, 0); es.add(m);
      }
      this._envTex = this.pmrem.fromScene(es, 0.02).texture; cache.set(key, this._envTex);
      es.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      if (cache.size > 12) { const k0 = cache.keys().next().value, t0 = cache.get(k0); cache.delete(k0); if (t0 !== this._envTex) t0.dispose(); }
    }
    this.scene.environment = this._envTex;
  }
  _neutral() {
    if (this._neutralTex) return this._neutralTex;
    const es = new THREE.Scene(), add = (p, sz, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sz[0], sz[1]), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0.5, 0); es.add(m); };
    es.add(new THREE.Mesh(new THREE.BoxGeometry(60, 30, 60), new THREE.MeshBasicMaterial({ color: 0x1b1b1d, side: THREE.BackSide })));
    add([0, 10, 0], [16, 6], 4); add([-12, 4, 9], [7, 7], 2.2); add([12, 4, -9], [7, 7], 2.2); add([13, 3, 8], [5, 6], 1.4); add([-13, 3, -8], [5, 6], 1.4);
    return (this._neutralTex = this.pmrem.fromScene(es, 0.02).texture);
  }
  /* carro andando: o chão e o fundo é que correm, o carro e a câmera ficam no lugar */
  setDrive(dist) {
    if (dist === this._drive) return; this._drive = dist;
    // estúdio sem textura no piso ganha o grão enquanto o carro anda, para o chão mostrar o movimento
    { const mv = dist !== 0, want = this.studio.grain || mv ? this.floorTex : null; if (this.floor.material.map !== want) { this.floor.material.map = want; this.floor.material.needsUpdate = true; } this.pillars.position.x = -(((dist % 7) + 7) % 7); for (const m of this._pillarGap) m.visible = mv; }
    this.floorTex.offset.x = (dist / 2) % 1; const L = this.streetLen;
    for (const g of this.street) g.position.x = ((((g.userData.x0 - dist) % L) + L * 1.5) % L) - L / 2;
    const H = this.hexLen; for (const m of this.hexMods) m.position.x = ((((m.userData.x0 - dist) % H) + H * 1.5) % H) - H / 2;
    this.tubes.position.x = -((dist % 24) - 12) * (dist ? 1 : 0);
    for (const ss of this.scrollSets) for (const g of ss.items) g.position.x = ((((g.userData.x0 - dist) % ss.len) + ss.len * 1.5) % ss.len) - ss.len / 2;
    for (const t of this.scrollTex) t.tex.offset.x = (dist / t.per) % 1;
  }
  poseObj(o, p) { const D = THREE.MathUtils.degToRad; o.rotation.order = 'YZX'; o.position.set(p.x || 0, p.y || 0, p.z || 0); o.rotation.set(D(p.roll || 0), D(p.yaw || 0), D(p.pitch || 0)); }
  /* movimento do próprio carro: posição, guinada, mergulho e rolagem. null devolve ao ponto de origem */
  setCarPose(p) {
    const r = this.carRoot;
    if (!p) { if (this._posed) { this._posed = false; r.position.set(0, 0, 0); r.rotation.set(0, 0, 0); this._placeLights(); this.setRing(-1); } return; }
    this._posed = true; r.rotation.order = 'YZX'; const D = THREE.MathUtils.degToRad;
    r.position.set(p.x || 0, p.y || 0, p.z || 0); r.rotation.set(D(p.roll || 0), D(p.yaw || 0), D(p.pitch || 0));
    // a luz principal acompanha o carro, para a sombra não ficar para trás
    const k = this._rotY(this.studio.key.p); this.key.position.set(k[0] + r.position.x, k[1], k[2] + r.position.z); this.key.target.position.set(r.position.x, 0.4, r.position.z);
  }
  /* carro caindo do céu: tira o teto dos cenários cobertos enquanto dura o take */
  /* motion blur: 0 desliga. A força é corrigida pela taxa de quadros; cutBlur() zera o rastro no corte seco */
  setBlur(amount, dt = 1 / 60) { const on = amount > 0.01; if (on && !this.after.enabled) this._cut = true; this.after.enabled = on; if (on) { this.after.uniforms.damp.value = this._cut ? 0 : Math.min(0.97, Math.pow(amount, Math.max(0.3, Math.min(3, dt * 60)))); this._cut = false; } }
  cutBlur() { this._cut = true; }
  setOpenSky(on) { if (on === this._open) return; this._open = on; for (const r of this.roofs) r.visible = !on; }
  setRing(u) { const on = u >= 0 && u < 1; this.ring.visible = on; if (on) { const sc = 1.5 + u * 6; this.ring.scale.set(sc, 1, sc); this.ring.material.opacity = 0.3 * (1 - u) * (1 - u); } }
  setEnvRotation(rad) { this.envRot = rad; this.backdrop.material.uniforms.uRot.value = -rad / (Math.PI * 2); this._placeLights(); this._buildEnv(); }
  setBackplate(tex) {
    if (this.backplate) this.backplate.dispose();
    this.backplate = tex || null; const u = this.backdrop.material.uniforms;
    if (tex) { tex.colorSpace = THREE.SRGBColorSpace; tex.mapping = THREE.EquirectangularReflectionMapping; tex.wrapS = THREE.RepeatWrapping; u.uMap.value = tex; u.uUseMap.value = 1; }
    else { u.uMap.value = null; u.uUseMap.value = 0; }
    this._buildEnv();
  }
  _sizePlatform() {
    const { L, W } = this.dims, a = L + 1.7, b = W + 1.9;
    this.slab.scale.set(a, 1, b); this.glowStrip.scale.set(a + 0.03, 1, b + 0.03);
    const full = !!(this.studio && this.studio.loja && this.lojaMapOn), sc = this.key.shadow.camera, r = full ? 30 : Math.max(L, W) * 0.85 + 1, ms = full ? 4096 : 2048; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.far = full ? 150 : 40; sc.updateProjectionMatrix();
    if (this.key.shadow.mapSize.x !== ms) { this.key.shadow.mapSize.set(ms, ms); if (this.key.shadow.map) { this.key.shadow.map.dispose(); this.key.shadow.map = null; } } this.key.shadow.radius = full ? 2.5 : 5; this.key.shadow.normalBias = full ? 0.035 : 0.02;
  }

  /* ---------- carro e figura ---------- */
  setCar(car) {
    this.carRoot.clear(); this.car = car;
    if (car) { this.carRoot.add(car.group); this.dims = car.dims; this.carRoot.add(...this.plates, this.lampRig); }
    this._sizePlatform(); this.placeFigure(); this.placePlates(); this.setMode(this.mode);
  }
  /* põe os feixes, o brilho traseiro e a luz interna nos lugares deste carro. pos = centros das lâmpadas achadas (ou nada: usa os cantos);
     st = { head, tail, cabin, beam, k, cabinColor }. Luz apagada sai da cena (não pesa no desenho) */
  setCarLights(pos = {}, st = {}) {
    const { L, W, H } = this.dims, k = st.k == null ? 1 : st.k, real = this.mode === 'real', p = pos || {};
    const hl = p.hl || (p.hr ? [p.hr[0], p.hr[1], -p.hr[2]] : [L / 2 - 0.14, H * 0.48, W * 0.33]), hr = p.hr || [hl[0], hl[1], -hl[2]];
    [hl, hr].forEach((q, i) => { const sp = this.beams[i], z = Math.sign(q[2] || (i ? -1 : 1)) * Math.max(Math.abs(q[2]), W * 0.2); sp.position.set(Math.min(q[0] + 0.1, L / 2 + 0.05), Math.max(0.35, q[1]), z); sp.target.position.set(q[0] + 11, 0.05, z * 1.25); sp.intensity = st.head && st.beam && real ? 46 * k : 0; sp.visible = sp.intensity > 0; sp.color.set(st.warm ? 0xffdca6 : 0xf2f6ff); });
    for (const g of this.glows) if (g.userData.dir > 0) g.material.color.set(st.warm ? 0xffdfae : 0xeaf2ff);
    const t = p.tl && p.tr ? [(p.tl[0] + p.tr[0]) / 2, (p.tl[1] + p.tr[1]) / 2] : p.tl || p.tr || [-L / 2 + 0.1, H * 0.55];
    this.tailGlow.position.set(Math.max(t[0] - 0.45, -L / 2 - 0.5), Math.max(0.35, t[1]), 0); this.tailGlow.intensity = st.tail && st.beam && real ? 2.6 * k : 0; this.tailGlow.visible = this.tailGlow.intensity > 0;
    // discos de brilho: só onde a lâmpada foi achada no modelo
    for (const sp of this.glows) { const u = sp.userData, q = p[u.k] || (p[u.k[0] + (u.k[1] === 'l' ? 'r' : 'l')] ? [p[u.k[0] + (u.k[1] === 'l' ? 'r' : 'l')][0], p[u.k[0] + (u.k[1] === 'l' ? 'r' : 'l')][1], -p[u.k[0] + (u.k[1] === 'l' ? 'r' : 'l')][2]] : null), on = q && real && (u.dir > 0 ? st.head : st.tail);
      u.on = on ? k : 0; sp.visible = !!on; if (q) { sp.position.set(q[0] + u.dir * 0.04, q[1], q[2]); const sz = (u.dir > 0 ? 0.34 : 0.26) * Math.sqrt(k); sp.scale.set(sz, sz, 1); } }
    if (this.car && this.car._roofY == null) { const kp = this.carRoot.position.clone(), kr = this.carRoot.rotation.clone(); this.carRoot.position.set(0, 0, 0); this.carRoot.rotation.set(0, 0, 0); this.carRoot.updateWorldMatrix(true, true); this.car._roofY = this.surfaceY(-L * 0.04, 0); this.carRoot.position.copy(kp); this.carRoot.rotation.copy(kr); this.carRoot.updateWorldMatrix(true, true); }
    const roof = this.car && this.car._roofY > 0.6 ? this.car._roofY : H; // teto medido no meio da cabine (antena e bagageiro não contam)
    this.cabinLight.position.set(-L * 0.03, Math.max(0.6, Math.min(roof - 0.2, 1.35)), 0); this.cabinLight.color.set(st.cabinColor || '#ffe6c4'); this.cabinLight.intensity = st.cabin && real ? 1.9 * k : 0; this.cabinLight.visible = this.cabinLight.intensity > 0;
  }
  /* mede a carroceria por raio: lateral, frente/traseira e altura da superfície */
  _hit(o, d) { if (!this.car) return null; this._rc.set(o, d); this._rc.far = 14; const h = this._rc.intersectObject(this.car.group, true); return h.length ? h[0].point : null; }
  /* até onde a câmera pode se afastar do ponto de mira, na direção pedida, sem bater em nada do cenário (poste, palmeira, parede, totem).
     Quatro raios: o do centro, dois de lado e um por cima, para a câmera passar com folga e não só sem atravessar. Carro, figura e chão não contam */
  clearDist(aim, pos) {
    const a = new THREE.Vector3(aim[0], aim[1], aim[2]), p = new THREE.Vector3(pos[0], pos[1], pos[2]), dir = p.clone().sub(a), len = dir.length(); if (len < 0.2) return Infinity; dir.multiplyScalar(1 / len);
    if (this.lojaMapOn && this.loja.visible) { // mapa completo: marcha pela grade de ocupação, no sistema do terreno
      const V = this._mapVox(), inv = (this._vinv || (this._vinv = new THREE.Matrix4())).copy(this.lojaMap.matrixWorld).invert(), A = a.clone().applyMatrix4(inv), P = p.clone().applyMatrix4(inv), D = P.clone().sub(A).normalize(), sd = new THREE.Vector3(-D.z, 0, D.x); if (sd.lengthSq() < 1e-6) sd.set(1, 0, 0); sd.normalize();
      let best = Infinity; const t = new THREE.Vector3(), end = len + 0.7;
      for (const [sx, sy] of [[0, 0], [0.45, 0], [-0.45, 0], [0, 0.4]]) for (let s = 0.9; s <= Math.min(end, best); s += 0.2) { const w = Math.min(1, s / len); t.copy(A).addScaledVector(D, s).addScaledVector(sd, sx * w); t.y += sy * w; if (V.hit(t)) { best = Math.min(best, s); break; } }
      return best; }
    const side = new THREE.Vector3(-dir.z, 0, dir.x); if (side.lengthSq() < 1e-6) side.set(1, 0, 0); side.normalize();
    const skip = new Set([this.carRoot, this.figure, this._hl, this.mark, this.lampRig]), list = this.scene.children.filter((o) => o.visible && !skip.has(o) && !o.isLight && !o.isCamera && !o.isSprite && !o.isLine);
    const seen = (o) => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
    let best = Infinity; const q = new THREE.Vector3(), d2 = new THREE.Vector3();
    for (const [sx, sy] of [[0, 0], [0.5, 0], [-0.5, 0], [0, 0.4]]) {
      q.copy(p).addScaledVector(side, sx); q.y += sy; d2.copy(q).sub(a); const l2 = d2.length(); d2.multiplyScalar(1 / l2);
      this._rc.set(a, d2); this._rc.far = l2 + 0.7; this._rc.camera = this.camera; // sprites do cenário pedem a câmera para o raio
      for (const h of this._rc.intersectObjects(list, true)) {
        const o = h.object, m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!o.isMesh || h.point.y < 0.14 || !seen(o) || !m || m.visible === false || (m.transparent && m.opacity < 0.12) || h.distance < 0.5) continue; // chão, zebra, peça escondida ou invisível
        best = Math.min(best, (h.distance * len) / l2); break;
      }
    }
    // na loja: a câmera também não entra nas zonas de onde o desvio em tempo real a empurraria (era o empurrão que parecia batida)
    if (this.loja.visible && this.lojaAvoidOn) { const end = Math.min(len + 0.7, best + 0.6); for (let s = 0.6; s <= end; s += 0.2) { q.copy(a).addScaledVector(dir, s); if (this.lojaHit(q)) { best = Math.min(best, s + 0.4); break; } } }
    return best;
  }
  sideZ(x, y, s) { const p = this._hit(new THREE.Vector3(x, y, s * 6), new THREE.Vector3(0, 0, -s)); return p ? Math.abs(p.z) : this.dims.W / 2; }
  endX(y, z, dir) { const p = this._hit(new THREE.Vector3(dir * 8, y, z), new THREE.Vector3(-dir, 0, 0)); return p ? p.x : (dir * this.dims.L) / 2; }
  surfaceY(x, z) { const p = this._hit(new THREE.Vector3(x, 6, z), new THREE.Vector3(0, -1, 0)); return p ? p.y : this.dims.H * 0.6; }
  /* pose + âncora em volta do carro. along (-1..1) desliza ao longo do carro, dist afasta, yaw gira o corpo */
  placeFigure(st = {}) {
    if (typeof st === 'number') st = { side: st };
    const f = (this.figState = { ...this.figState, ...st }), pose = POSES.find((p) => p.id === f.pose) || POSES[0], fig = this.fig, at = f.at || pose.at, al = THREE.MathUtils.clamp(f.along + (pose.along || 0), -1.2, 1.6), { L, W, H } = this.dims, hx = L / 2, hz = W / 2, s = f.side >= 0 ? 1 : -1, PI = Math.PI;
    this.figSide = s; this.carRoot.updateWorldMatrix(true, true);
    fig.setPose(pose, s < 0);
    let x = 0, y = 0, z = 0, yaw = 0; const out = s > 0 ? 0 : PI;
    fig.setCube(0); this.figOnCar = at === 'emcima' || at === 'dentro'; this.figClip.constant = at === 'dentro' ? -0.19 : 1e5; // sentado dentro: as pernas não aparecem por baixo do carro
    switch (at) {
      case 'porta': { x = L * 0.04 + al * hx * 0.8; z = s * (this.sideZ(x, 0.9, s) + (pose.gap ?? 0.4) + f.dist); yaw = pose.face === 'car' ? out + PI : (s * PI) / 2; break; }
      case 'frente': { x = this.endX(0.6, 0, 1) + 0.8 + f.dist; z = s * al * hz * 0.8; yaw = PI / 2; break; }
      case 'frente34': { x = hx + 0.3 + f.dist * 0.7 + al * 0.6; z = s * (hz + 0.55 + f.dist * 0.7); yaw = PI / 2 - 0.5 * s; break; }
      case 'capo': case 'traseira': {
        const dir = at === 'capo' ? 1 : -1; z = s * al * hz * 0.6; const edge = this.endX(0.62, z, dir), top = this.surfaceY(edge - dir * 0.3, z);
        if (top > 0.98) { x = this.endX(0.92, z, dir) + dir * 0.12; fig.fitSeat(0.9); } else { x = edge - dir * 0.1; fig.fitSeat(Math.max(0.5, Math.min(0.92, top + 0.07))); }
        x += dir * f.dist; yaw = (dir * PI) / 2; break; }
      case 'roda': { x = hx * 0.62 + 0.12 + al * 0.5; z = s * (hz + 0.62 + f.dist); yaw = PI / 2 - 0.9 * s; break; }
      case 'longe': { x = hx * 0.2 + al * hx; z = s * (hz + 2.0 + f.dist * 2); yaw = pose.face === 'car' ? out + PI : out; if (pose.cube) { fig.fitSeat(0.56); fig.setCube(0.47); } break; }
      case 'emcima': { x = -L * 0.08 + al * hx * 0.5; z = 0; yaw = PI / 2; y = this.surfaceY(x, 0); break; } // em pé no teto
      case 'dentro': { x = -L * 0.05; z = -W * 0.2; yaw = PI / 2; fig.seatAt(Math.max(0.14, Math.min(H * 0.3, H - 1.02))); break; } // teto baixo: senta mais fundo para a cabeça não furar o teto
      default: { x = -L * 0.1 + al * hx * 0.8; z = s * (this.sideZ(x, 0.9, s) + (pose.lean ? 0.13 : 0.42) + f.dist); yaw = out; }
    }
    fig.root.position.set(x, y, z); fig.root.rotation.set(0, yaw + THREE.MathUtils.degToRad(f.yaw || 0), 0); this.figBase = { p: fig.root.position.clone(), y: fig.root.rotation.y }; this._carried = false;
    return pose;
  }
  /* ---------- placa ---------- */
  /* face: canvas com a arte · bump: canvas em cinza (claro = relevo) · orm: canvas com rugosidade (G) e metal (B), ou null */
  setPlateImage(face, bump, orm) {
    const f = this.plateFace, tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    for (const k of ['map', 'bumpMap', 'roughnessMap', 'metalnessMap']) if (f[k]) { f[k].dispose(); f[k] = null; }
    f.map = tex(face, true); if (bump) { f.bumpMap = tex(bump); f.bumpScale = 2.2; }
    if (orm) { f.roughnessMap = tex(orm); f.metalnessMap = f.roughnessMap; f.roughness = 1; f.metalness = 1; f.clearcoat = 0; } else { f.roughness = 0.34; f.metalness = 0; f.clearcoat = 0.5; }
    f.needsUpdate = true; this.plateAspect = THREE.MathUtils.clamp(face.width / face.height, 1.2, 6); this.placePlates();
  }
  /* altura do rebaixo da placa traseira: lê o perfil da traseira no meio do carro e procura um trecho quase vertical e liso, da altura de uma placa,
     com um beiral logo acima (a régua das luzes de placa) ou um degrau embaixo. Sem rebaixo claro devolve null e vale a altura padrão. Uma vez por carro */
  _plateSpot(h, dir = -1) {
    const car = this.car; if (!car) return null;
    // 1) o modelo já traz uma placa com nome de placa: a nova vai por cima dela (vale para a dianteira e para a traseira)
    if (!car._named) {
      const RX = /licen[sc]e|number.?plate|manufacturer.?plate|plat.?nomor|kennzeichen|matr[ií]cula|(^|[^a-z])(placa|plate|plaque)s?([^a-z]|$)/i, nm = { f: null, r: null }, b = new THREE.Box3(), z = new THREE.Vector3(), c = new THREE.Vector3(), L = this.dims.L;
      car.group.traverse((o) => {
        if (!o.isMesh) return; const name = (o.name || '') + ' ' + ((o.parent && o.parent.name) || '') + ' ' + [].concat(o.material).map((m) => (m && m.name) || '').join(' '); if (!RX.test(name)) return;
        b.setFromObject(o); if (b.isEmpty()) return; b.getSize(z); b.getCenter(c);
        if (z.z < 0.2 || z.z > 0.78 || z.y < 0.06 || z.y > 0.36 || z.x > 0.3 || Math.abs(c.z) > 0.16 || Math.abs(c.x) < L * 0.3 || c.y < 0.15) return; // do tamanho de uma placa, no meio e numa das pontas
        const k = c.x > 0 ? 'f' : 'r'; if (!nm[k] || z.z * z.y > nm[k].a) nm[k] = { y: +c.y.toFixed(3), a: z.z * z.y };
      });
      car._named = nm;
    }
    const named = car._named[dir > 0 ? 'f' : 'r']; if (named) return named.y; if (dir > 0) return null;
    // 2) traseira sem placa no modelo: procura o rebaixo da placa no perfil
    if (car._spot !== undefined) return car._spot;
    car._spot = null; const { H, L } = this.dims, step = 0.025, y0 = 0.28, y1 = Math.min(1.3, H * 0.74), P = [];
    for (let y = y0; y <= y1; y += step) { const p = this._hit(new THREE.Vector3(-9, y, 0), new THREE.Vector3(1, 0, 0)); P.push(p && p.x < -L * 0.3 ? -p.x : null); } // quanto a traseira avança (m) em cada altura
    let best = null;
    for (let i = 0; i < P.length; i++) {
      if (P[i] === null) continue; let j = i; while (j + 1 < P.length && P[j + 1] !== null && Math.abs(P[j + 1] - P[j]) <= 0.011) j++;
      const run = (j - i) * step;
      if (run >= 0.11 && run <= 0.42) {
        let lip = 0, ledge = 0; for (let k = j + 1; k <= Math.min(P.length - 1, j + 4); k++) if (P[k] !== null) lip = Math.max(lip, P[k] - P[j]); for (let k = i - 1; k >= Math.max(0, i - 4); k--) if (P[k] !== null) ledge = Math.max(ledge, P[k] - P[i]);
        const depth = lip >= 0.012 && ledge >= 0.012 ? Math.min(lip, ledge) + 0.02 : lip >= 0.015 ? lip * 0.6 : 0, yc = y0 + ((i + j) / 2) * step;
        if (depth > 0 && (!best || depth > best.depth)) best = { depth, y: yc, lo: y0 + i * step, hi: y0 + j * step };
      }
      i = j;
    }
    if (!best) return null;
    // a placa cabe no trecho? então centra nele; se o trecho é mais alto, encosta no beiral de cima
    let y = best.hi - best.lo > h + 0.08 ? best.hi - h / 2 - 0.03 : best.y;
    const c0 = this._hit(new THREE.Vector3(-9, y, 0), new THREE.Vector3(1, 0, 0)); if (!c0) return null;
    for (const z of [-0.19, 0.19]) { const q = this._hit(new THREE.Vector3(-9, y, z), new THREE.Vector3(1, 0, 0)); if (!q || Math.abs(q.x - c0.x) > 0.05) return null; } // não é plano na largura da placa: não é rebaixo de placa
    return (car._spot = +y.toFixed(3));
  }
  /* mede a superfície do carro por raio e encosta a placa nela, com a mesma inclinação. Devolve as alturas usadas */
  placePlates(cfg) {
    if (cfg) this.plateCfg = { front: true, rear: true, fy: null, ry: null, size: 1, out: 0, ...cfg };
    const c = this.plateCfg, out = { fy: 0, ry: 0 }; if (!this.car) return out;
    const { H } = this.dims, w = 0.5 * (c.size || 1), h = w / this.plateAspect, cl = THREE.MathUtils.clamp, r = this.carRoot;
    const kp = r.position.clone(), kr = r.rotation.clone(); r.position.set(0, 0, 0); r.rotation.set(0, 0, 0); r.updateWorldMatrix(true, true);
    for (const m of this.plates) {
      const dir = m.userData.dir, on = this.plateOn && (dir > 0 ? c.front : c.rear) && this.plateFace.map; m.visible = false;
      const spot = (dir > 0 ? c.fy : c.ry) == null ? this._plateSpot(h, dir) : null, auto = spot ?? (dir > 0 ? cl(H * 0.2 + 0.12, 0.3, 0.55) : cl(H * 0.34 + 0.13, 0.48, 0.95)), y = (dir > 0 ? c.fy : c.ry) ?? auto; out[dir > 0 ? 'fy' : 'ry'] = y;
      if (!on) continue;
      // três alturas, três larguras: fica com o ponto mais saliente de cada linha, para não afundar em grade vazada
      const row = (yy) => { let best = null; for (const z of [-w * 0.36, 0, w * 0.36]) { const p = this._hit(new THREE.Vector3(dir * 9, yy, z), new THREE.Vector3(-dir, 0, 0)); if (p && (best === null || p.x * dir > best * dir)) best = p.x; } return best; };
      const xm = row(y), xt = row(y + h * 0.45), xb = row(y - h * 0.45);
      let x = xm ?? xt ?? xb ?? (dir * this.dims.L) / 2, tilt = 0;
      if (xt !== null && xb !== null) { tilt = cl(Math.atan2(xt - xb, h * 0.9), -0.42, 0.42); const mid = (xt + xb) / 2; if (mid * dir > x * dir) x = mid; }
      m.scale.set(1, h, w); m.position.set(x + dir * (0.007 + (c.out || 0)), y, 0); m.rotation.set(0, dir > 0 ? 0 : Math.PI, -dir * tilt); m.visible = true;
    }
    r.position.copy(kp); r.rotation.copy(kr); r.updateWorldMatrix(true, true);
    return out;
  }
  /* marca da skin como letreiro aceso atrás do carro, virado para a câmera do menu; o piso espelhado devolve o reflexo. null tira */
  setFloorMark(canvas, width = 3.2) {
    if (!this.mark) { this.mark = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.92, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide })); this.mark.rotation.y = Math.atan2(0.77, 0.63); this.mark.renderOrder = 3; this.scene.add(this.mark); }
    const m = this.mark; if (!canvas || this.studio.loja || this.studio.avenida) { m.visible = false; return; }
    if (m.userData.src !== canvas) { if (m.material.map) m.material.map.dispose(); const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.material.map = t; m.material.needsUpdate = true; m.userData.src = canvas; }
    const { L } = this.dims, c = new THREE.Color(this.studio.horizon || this.studio.floor), lum = c.r * 0.3 + c.g * 0.59 + c.b * 0.11, h = (width * canvas.height) / canvas.width;
    m.material.color.set(lum > 0.35 ? 0x101012 : 0xffffff); m.scale.set(width, h, 1); m.position.set(-L * 0.5 - 2.45, (this.studio.platform ? -0.14 : this.studio.floorY || 0) + 1.9 + h / 2, -1.75); m.visible = true;
  }
  /* troca de carros: moldura de luz que corre pelo carro no ponto da varredura. x é a posição ao longo do carro; null tira */
  setScan(x, d, color = '#ffffff') {
    if (x == null) { if (this.scan) this.scan.visible = false; return; }
    if (!this.scan) {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
      g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(3.5, 3.5, 121, 121);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      this.scan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); this.scan.renderOrder = 6;
    }
    const m = this.scan; if (m.parent !== this.carRoot) this.carRoot.add(m);
    m.material.color.set(color); m.position.set(x, d.H / 2 + 0.02, 0); m.scale.set(1, d.H + 0.3, d.W + 0.45); m.visible = true;
  }
  /* clique na tela -> nó do carro debaixo do cursor (para marcar peças à mão) */
  pickCar(clientX, clientY) {
    if (!this.car) return null; const r = this.canvas.getBoundingClientRect(), nd = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this._rc.setFromCamera(nd, this.camera); this._rc.far = 200; const h = this._rc.intersectObject(this.car.group, true); return h.length ? h[0].object : null;
  }
  setHighlight(obj) {
    if (this._hl) { this.scene.remove(this._hl); this._hl.geometry.dispose(); this._hl = null; }
    if (!obj) return; const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return;
    this._hl = new THREE.Box3Helper(b, new THREE.Color(0xffe23a)); this._hl.material.depthTest = false; this._hl.renderOrder = 20; this.scene.add(this._hl);
  }
  /* quem está em cima ou dentro do carro vai junto quando o carro anda de verdade. null devolve ao lugar */
  figCarry(p) {
    const b = this.figBase, r = this.fig.root; if (!b) return;
    if (!p) { if (this._carried) { r.position.copy(b.p); r.rotation.y = b.y; this._carried = false; } return; }
    const yw = THREE.MathUtils.degToRad(p.yaw || 0); r.position.copy(b.p).applyAxisAngle(new THREE.Vector3(0, 1, 0), yw).add(new THREE.Vector3(p.x || 0, p.y || 0, p.z || 0)); r.rotation.y = b.y + yw; this._carried = true;
  }
  figureHead() { return this.fig.headWorld().toArray(); }
  figureChest() { return this.fig.chestWorld().toArray(); }

  /* realista / clay / aramado: troca materiais do carro e da figura */
  setMode(mode) {
    this.mode = mode;
    if (!this.clayMats.body) {
      this.clayMats = {
        body: new THREE.MeshStandardMaterial({ color: this.studio.clay, roughness: 0.85 }),
        dark: new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.8 }),
        glass: new THREE.MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.35 }),
        red: new THREE.MeshStandardMaterial({ color: 0xd8423c, roughness: 0.7 }),
        wire: new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true }),
      };
    }
    const cm = this.clayMats, pick = (role) => mode === 'wire' ? cm.wire : ({ tire: cm.dark, rim: cm.dark, disc: cm.dark, trim: cm.dark, caliper: cm.dark, glass: cm.glass, taillight: cm.red }[role] || cm.body);
    const swap = (root, roleOf) => root.traverse((o) => {
      if (!o.isMesh || o.userData.decal) return;
      if (o.userData.orig === undefined) o.userData.orig = o.material;
      if (mode === 'real') { o.material = o.userData.orig; return; }
      const om = o.userData.orig;
      o.material = Array.isArray(om) ? om.map((m, i) => pick(roleOf(o, m, i))) : pick(roleOf(o, om, 0));
    });
    if (this.car) swap(this.car.group, (o, m, i) => this.car.roleOf(o, m, i));
    this.fig.clay = mode !== 'real'; this.fig.logo.visible = this.fig.uniform && mode === 'real';
    this.figure.traverse((o) => { if (o.userData.decal) o.userData.skip = true; });
    swap(this.figure, () => 'figure');
    const pm = mode === 'real' ? [this.plateFace, this.plateEdge] : mode === 'wire' ? [cm.wire, cm.wire] : [cm.dark, cm.dark];
    for (const m of this.plates) m.material = [pm[0], pm[1], pm[1], pm[1], pm[1], pm[1]];
  }
  /* depois de trocar materiais originais (pintura), realinha o cache do modo */
  refreshMaterials() { if (this.car) this.car.group.traverse((o) => { if (o.isMesh) delete o.userData.orig; }); this.setMode(this.mode); }

  /* ---------- render ---------- */
  setSize(w, h, dpr = 1) {
    this.w = w; this.h = h; this.dpr = dpr;
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(dpr); this.composer.setSize(w, h);
    this.camera.aspect = w / h; this._applyShift(); this.camera.updateProjectionMatrix();
  }
  setShift(s, sy = 0) { if (Math.abs(s - (this.shift || 0)) < 0.0005 && Math.abs(sy - (this.shiftY || 0)) < 0.0005) return; this.shift = s; this.shiftY = sy; this._applyShift(); this.camera.updateProjectionMatrix(); }
  _applyShift() { const w = this.w * this.dpr, h = this.h * this.dpr, s = this.shift || 0, sy = this.shiftY || 0; if (Math.abs(s) > 0.001 || Math.abs(sy) > 0.001) this.camera.setViewOffset(w, h, -s * w, -sy * h, w, h); else if (this.camera.view) this.camera.clearViewOffset(); }
  render() {
    // o brilho de cada lâmpada some quando ela é vista de lado ou por trás
    if (this.glows && this.glows[0].parent) { const f = this._gf || (this._gf = new THREE.Vector3()), w = this._gw || (this._gw = new THREE.Vector3()); f.set(1, 0, 0).transformDirection(this.carRoot.matrixWorld);
      for (const sp of this.glows) { if (!sp.visible) continue; sp.getWorldPosition(w); w.subVectors(this.camera.position, w).normalize(); const d = w.dot(f) * sp.userData.dir, a = Math.max(0, Math.min(1, (d - 0.02) / 0.5)); sp.material.opacity = a * a * (3 - 2 * a) * Math.min(1, sp.userData.on); } }
    this.composer.render();
  }

  /* Captura fora do tamanho da tela: muda o buffer, renderiza, copia para um canvas 2D e restaura */
  snapshot(w, h, setCam, opts = {}) {
    const cam = this.camera, keep = { shift: this.shift || 0, shiftY: this.shiftY || 0, w: this.w, h: this.h, dpr: this.dpr, pos: cam.position.clone(), quat: cam.quaternion.clone(), fov: cam.fov, near: cam.near };
    const hide = [];
    if (opts.clean) {
      // folha de referência: luz neutra de estúdio, sem contraluz colorida nem brilho, para a cor sair fiel
      for (const o of [this.backdrop, this.floor, this.mirror, this.platform, this.figure, this.rim, this.city, this.towers, this.tubes, this.pillars, this.helipad, this.hex, this.ring, this.ponte, this.drift, this.pista, this.beam, this.loja, this.avenida]) if (o.visible) { o.visible = false; hide.push(o); }
      this._bg = this.scene.background; this.scene.background = new THREE.Color(opts.bg || '#050505'); this._fog = this.scene.fog; this.scene.fog = null;
      keep.env = this.scene.environment; keep.bloom = this.bloom.enabled; keep.exp = this.renderer.toneMappingExposure; keep.kc = this.key.color.clone(); keep.ki = this.key.intensity;
      this.scene.environment = this._neutral(); this.bloom.enabled = false; this.renderer.toneMappingExposure = 1; this.key.color.set(0xffffff); this.key.intensity = 1.4;
    }
    keep.after = this.after.enabled; this.after.enabled = false; keep.mark = this.mark && this.mark.visible; if (this.mark) this.mark.visible = false; if (this._hl) this._hl.visible = false;
    this.shift = 0; this.shiftY = 0; this.setSize(w, h, 1); setCam(cam); cam.updateProjectionMatrix(); this.render();
    const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(this.canvas, 0, 0, w, h);
    if (opts.clean) { hide.forEach((o) => (o.visible = true)); this.scene.background = this._bg; this.scene.fog = this._fog; this.scene.environment = keep.env; this.bloom.enabled = keep.bloom; this.renderer.toneMappingExposure = keep.exp; this.key.color.copy(keep.kc); this.key.intensity = keep.ki; }
    cam.position.copy(keep.pos); cam.quaternion.copy(keep.quat); cam.fov = keep.fov; cam.near = keep.near;
    this.shift = keep.shift; this.shiftY = keep.shiftY; this.setSize(keep.w, keep.h, keep.dpr); this.render(); this.after.enabled = keep.after; this._cut = true; if (this.mark) this.mark.visible = !!keep.mark; if (this._hl) this._hl.visible = true;
    return out;
  }
}
````

## `src/camera.js`

````js
// Câmera: movimentos por keyframe (posição, mira, roll, lente) relativos às dimensões do carro
import * as THREE from 'three';

export const ASPECTS = { '9:16': [9, 16], '16:9': [16, 9], '1:1': [1, 1], '4:5': [4, 5], '21:9': [21, 9] };
export function fovFor(mm, aspect) { const half = aspect >= 1 ? 12 : 18; return THREE.MathUtils.radToDeg(2 * Math.atan(half / mm)); }

/* Cada movimento: build(d) devolve keyframes { t (0..1), p, a, roll (graus), f (mm) }.
   d = { L, W, H, hx, hz, head:[x,y,z] }. O carro aponta para +X, chão em y=0. */
const K = (t, p, a, f = 35, roll = 0) => ({ t, p, a, f, roll });
const ring = (n, R, y, aim, a0, a1, f) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1), a = a0 + (a1 - a0) * u; return K(u, [Math.cos(a) * R, y, Math.sin(a) * R], aim, f); });

/* passeio do menu: os ângulos de cada seção (os mesmos do menu), um atrás do outro, com a câmera contornando o carro entre eles.
   O percurso sai de uma função contínua e vai para o take já em amostras densas (15 por segundo): assim a velocidade sobe e desce sem degrau.
   Cada parada segura 1,1 s com um leve avanço; cada passagem dura conforme o tamanho do arco (2,2 a 4,8 s), saindo e chegando devagar.
   Antes eram 8 chaves por passagem, com 1,6 s para qualquer distância: a câmera dava trancos e chicotes de até 10 m/s */
export const tourInfo = () => menuTour.last || null;
export const MENU_STOPS = ['Menu principal', 'Garagem', 'Oficina', 'Rodas', 'Estúdio', 'Exportar', 'Opções', 'Menu principal'];
function menuTour(d) {
  const { L, H, W } = d, hx = L / 2, hz = W / 2, sm = (t) => t * t * (3 - 2 * t), sm2 = (t) => t * t * t * (t * (t * 6 - 15) + 10), HOLD = 1.1, RATE = 15, mix = (a, b, e) => a + (b - a) * e;
  const stops = [[[1, 0.1, 0.8], L * 0.98, [0.3, H * 0.44, 0], 24, -5], [[1, 0.09, -0.95], L * 1.38, [0.1, H * 0.4, 0], 28, 8], [[0.85, 0.5, 0.8], L * 1.5, [0.2, H * 0.4, 0], 32, 6], [[0.45, 0.1, 1], 2.7, [hx * 0.62, 0.38, hz], 40, -4],
    [[-0.8, 0.14, 1], L * 2.0, [0, H * 0.45, 0], 24, -4], [[0.06, 0.035, 1], L * 1.75, [0, H * 0.5, 0], 35, 0], [[1, 1.15, 0.2], L * 0.74, [hx * 0.5, H * 0.55, 0], 28, 9]];
  stops.push(stops[0]);
  const sp = stops.map(([dir, dist, aim, mm, roll]) => { const n = Math.hypot(...dir); return { r: dist, el: Math.asin(dir[1] / n), az: Math.atan2(dir[2], dir[0]), aim, mm, roll }; });
  const DRIFT = 0.03; for (let i = 1; i < sp.length; i++) { const from = sp[i - 1].az + DRIFT; let dz = sp[i].az - from; while (dz > Math.PI) dz -= Math.PI * 2; while (dz < -Math.PI) dz += Math.PI * 2; sp[i].az = from + dz; } // sempre pelo lado mais curto
  const at = (q) => [q.aim[0] + q.r * Math.cos(q.el) * Math.cos(q.az), q.aim[1] + q.r * Math.sin(q.el), q.aim[2] + q.r * Math.cos(q.el) * Math.sin(q.az)];
  const segs = [];
  for (let i = 0; i < sp.length; i++) {
    const a = sp[i], a2 = { ...a, r: a.r * 0.965, az: a.az + DRIFT };
    segs.push({ T: HOLD, hold: i, f: (u) => { const e = sm(u); return { ...a, r: mix(a.r, a2.r, e), az: mix(a.az, a2.az, e) }; } });
    if (i === sp.length - 1) break;
    const b = sp[i + 1], q = (e) => ({ r: mix(a2.r, b.r, e), el: mix(a2.el, b.el, e), az: mix(a2.az, b.az, e), aim: a2.aim.map((v, j) => mix(v, b.aim[j], e)), mm: mix(a2.mm, b.mm, e), roll: mix(a2.roll, b.roll, e) });
    let arc = 0, pp = at(q(0)); for (let k = 1; k <= 12; k++) { const p = at(q(k / 12)); arc += Math.hypot(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]); pp = p; }
    segs.push({ T: Math.max(2.2, Math.min(4.8, 1.4 + 0.33 * arc * (4.5 / L))), f: (u) => q((sm(u) + sm2(u)) / 2) });
  }
  const pts = []; let t = 0;
  for (const s of segs) { const n = Math.max(2, Math.round(s.T * RATE)); for (let k = 0; k < n; k++) pts.push({ t: t + (s.T * k) / n, q: s.f(k / n), hold: s.hold }); t += s.T; }
  pts.push({ t, q: segs[segs.length - 1].f(1), hold: sp.length - 1 });
  // desvio do cenário: a cada 0,2 s do percurso mede até onde dá para ir sem bater em poste, palmeira ou parede (com 0,6 m de folga).
  // Onde não cabe, a câmera passa por dentro, mais perto do carro, e o aperto é espalhado pelos vizinhos para não dar tranco
  menuTour.last = { dur: +t.toFixed(1), tight: 1, n: 0 };
  if (d.clear) {
    const STEP = 3, idx = []; for (let i = 0; i < pts.length; i += STEP) idx.push(i); if (idx[idx.length - 1] !== pts.length - 1) idx.push(pts.length - 1);
    const lim = idx.map((i) => { const q = pts[i].q, free = d.clear(q.aim, at(q)) - 0.6; return free >= q.r ? 1 : Math.max(Math.min(1, Math.max(1.6, q.r * 0.42) / q.r), free / q.r); });
    for (let pass = 0; pass < 2; pass++) for (let j = 0; j + 1 < idx.length; j++) if (pts[idx[j]].hold != null && pts[idx[j]].hold === pts[idx[j + 1]].hold) lim[j] = lim[j + 1] = Math.min(lim[j], lim[j + 1]); // a parada inteira usa o mesmo aperto
    if (lim.some((v) => v < 0.999)) {
      let f = lim.slice(); const hd = (j) => pts[idx[j]].hold != null;
      for (let pass = 0; pass < 16; pass++) f = f.map((v, j) => Math.min(lim[j], hd(j) ? v : (f[Math.max(0, j - 1)] + v * 2 + f[Math.min(f.length - 1, j + 1)]) / 4));
      pts.forEach((p, i) => { const j = Math.min(idx.length - 2, Math.floor(i / STEP)), u = Math.min(1, (i - idx[j]) / (idx[j + 1] - idx[j])), k = mix(f[j], f[j + 1], sm(u)); if (k < 0.999) p.q = { ...p.q, r: p.q.r * k }; });
      menuTour.last = { dur: +t.toFixed(1), tight: +Math.min(...f).toFixed(3), n: f.filter((v) => v < 0.999).length };
    }
  }
  return pts.map(({ t: tt, q }) => K(tt / t, at(q), q.aim, q.mm, q.roll));
}

export const MOVES = [
  { id: 'menu_tour', group: 'Órbita', name: 'Passeio do menu', dur: 35, dense: true, lens: 24, ease: 'linear', novar: true, token: 'menu tour',
    desc: 'Os ângulos de cada seção do menu em sequência (menu, garagem, oficina, rodas, estúdio, exportar, opções), com a câmera contornando o carro entre eles.',
    build: (d) => menuTour(d),
    cam: () => 'Camera: one continuous shot around a parked car, no cuts. It holds seven framings for a little over a second each and glides slowly around the car between them, easing in and out of every move: low front three-quarter with a tilted horizon; the opposite front three-quarter from further back; high three-quarter looking down at the paint; close on the front wheel; wide low rear three-quarter showing the location; ground-level side profile; high and close over the hood. It ends back on the first framing.' },
  { id: 'orbita360', group: 'Órbita', name: 'Órbita 360°', dur: 10, lens: 40, token: 'orbit',
    desc: 'Volta completa na altura do capô, distância constante.',
    build: (d) => ring(13, d.L * 1.35, d.H * 0.85, [0, d.H * 0.45, 0], 0.6, 0.6 + Math.PI * 2, 40),
    cam: (d) => `Camera: one phase and no others. The camera circles the car once at a constant ${(d.L * 1.35).toFixed(1)} m from its center, at hood height, always aimed at the middle of the car. The car fills about half of the frame width for the whole clip. Constant speed, no speed ramps, no push in, no tilt.` },
  { id: 'arcobaixo', group: 'Órbita', name: 'Arco rasante 180°', dur: 8, lens: 28, token: 'low arc',
    desc: 'Meia volta colada no chão, da frente até a traseira.',
    build: (d) => ring(8, d.L * 1.05, 0.28, [0, d.H * 0.42, 0], 0.35, 0.35 + Math.PI, 28),
    cam: (d) => `Camera: one phase and no others. The camera travels a half circle around the car at knee height, ${(d.L * 1.05).toFixed(1)} m from its center, starting at the front three-quarter and ending at the rear three-quarter, always aimed at the car. Wide lens, the floor close to the lens.` },
  { id: 'pushin', group: 'Eixo', name: 'Push-in frontal', dur: 6, lens: 50, token: 'push in',
    desc: 'Aproximação reta no eixo da lente até a grade.',
    build: (d) => [K(0, [d.hx + d.L * 1.7, d.H * 0.62, d.W * 0.9], [d.hx * 0.5, d.H * 0.5, 0], 50), K(1, [d.hx + d.L * 0.42, d.H * 0.55, d.W * 0.24], [d.hx * 0.7, d.H * 0.5, 0], 50)],
    cam: (d) => `Camera: one phase and no others. A single straight push in along the lens axis, from ${(d.L * 1.7).toFixed(1)} m in front of the car to ${(d.L * 0.42).toFixed(1)} m from the grille, at headlight height, slightly to the right of the car's axis. The move ends with the front of the car filling the frame.` },
  { id: 'pullback', group: 'Eixo', name: 'Pull-back revelação', dur: 7, lens: 35, token: 'pull back',
    desc: 'Sai do macro no emblema e abre até o plano geral.',
    build: (d) => [K(0, [d.hx + 0.45, d.H * 0.52, 0.05], [d.hx - 0.2, d.H * 0.5, 0], 35), K(0.45, [d.hx + d.L * 0.6, d.H * 0.7, d.W * 0.5], [d.hx * 0.4, d.H * 0.48, 0], 35), K(1, [d.hx + d.L * 1.5, d.H * 1.25, d.W * 1.5], [0, d.H * 0.4, 0], 35)],
    cam: (d) => `Camera: one phase and no others. It starts as an extreme macro on the nose of the car, the frame 100% filled with paint and badge, then retreats in one continuous pull back to a wide shot ${(d.L * 1.5).toFixed(1)} m away where the whole car occupies about half of the frame width.` },
  { id: 'grua', group: 'Grua', name: 'Grua subindo', dur: 8, lens: 30, token: 'crane up',
    desc: 'Sobe do chão até um plano alto, olhando o carro.',
    build: (d) => [K(0, [d.hx + d.L * 0.55, 0.25, d.W * 1.3], [0, d.H * 0.45, 0], 30), K(0.5, [d.hx + d.L * 0.7, d.H * 1.4, d.W * 1.5], [0, d.H * 0.4, 0], 30), K(1, [d.hx + d.L * 0.5, d.H * 3.4, d.W * 1.2], [0, d.H * 0.2, 0], 30)],
    cam: (d) => `Camera: one phase and no others. A crane rise from floor level at the front three-quarter up to ${(d.H * 3.4).toFixed(1)} m high, always aimed at the car, ending in a high angle that shows the hood and roof from above.` },
  { id: 'rasante', group: 'Eixo', name: 'Travelling lateral', dur: 7, lens: 35, token: 'tracking',
    desc: 'Desliza paralelo à lateral, da traseira à frente.',
    build: (d) => [K(0, [-d.hx - 0.9, 0.42, d.hz + 2.3], [-d.hx + 0.3, d.H * 0.42, 0], 35), K(0.5, [0, 0.42, d.hz + 2.3], [0.4, d.H * 0.42, 0], 35), K(1, [d.hx + 0.9, 0.42, d.hz + 2.3], [d.hx - 0.1, d.H * 0.42, 0], 35)],
    cam: (d) => `Camera: one phase and no others. A lateral tracking move parallel to the side of the car, 2.3 m away, at wheel-arch height, travelling from the rear bumper to the front bumper at constant speed. The camera stays parallel to the body the whole time.` },
  { id: 'topdown', group: 'Grua', name: 'Top-down com giro', dur: 8, lens: 35, token: 'top down',
    desc: 'Vista de cima descendo e girando 90°.',
    build: (d) => [K(0, [0.02, d.L * 2.0, 0.01], [0, 0, 0], 35, 0), K(0.5, [0.02, d.L * 1.55, 0.01], [0, 0, 0], 35, 45), K(1, [0.02, d.L * 1.2, 0.01], [0, 0, 0], 35, 90)],
    cam: () => `Camera: one phase and no others. The camera looks straight down at the roof from directly above the car, descends slowly and rotates 90 degrees around its own lens axis while it descends. The car stays centered in frame.` },
  { id: 'macrofarol', group: 'Detalhe', name: 'Macro roda → farol', dur: 6, lens: 60, token: 'macro sweep',
    desc: 'Varredura curta da roda dianteira até o farol.',
    build: (d) => [K(0, [d.hx * 0.62 - 0.1, 0.36, d.hz + 0.75], [d.hx * 0.62, 0.36, d.hz], 60), K(0.5, [d.hx * 0.9 + 0.3, 0.5, d.hz + 0.7], [d.hx * 0.82, 0.5, d.hz * 0.8], 60, -6), K(1, [d.hx + 0.75, d.H * 0.6, d.hz * 0.9], [d.hx * 0.9, d.H * 0.52, d.hz * 0.55], 60)],
    cam: () => `Camera: one phase and no others. An extreme macro that starts with the front wheel filling the frame, then slides forward and up along the fender and ends on the headlight, lens almost touching the paint the whole time. No wide view at any point.` },
  { id: 'lanterna', group: 'Detalhe', name: 'Varredura da lanterna', dur: 5, lens: 70, token: 'tail light sweep',
    desc: 'Macro que cruza a traseira de um lado ao outro.',
    build: (d) => [K(0, [-d.hx - 0.7, d.H * 0.62, d.hz * 1.15], [-d.hx, d.H * 0.6, d.hz * 0.7], 70, 8), K(1, [-d.hx - 0.7, d.H * 0.62, -d.hz * 1.15], [-d.hx, d.H * 0.6, -d.hz * 0.7], 70, -8)],
    cam: () => `Camera: one phase and no others. An extreme macro that slides sideways across the rear of the car, following the tail light bar from one corner to the other at constant speed, 0.7 m from the surface. The frame is filled with the tail light and paint only.` },
  { id: 'hero', group: 'Travada', name: 'Hero 3/4 travada', dur: 5, lens: 50, token: 'locked',
    desc: 'Câmera imóvel no três-quartos dianteiro.',
    build: (d) => [K(0, [d.hx + d.L * 0.75, d.H * 0.72, d.W * 1.65], [0.2, d.H * 0.42, 0], 50)],
    cam: (d) => `Camera: the camera is rigidly locked off on sticks for the whole clip, ${(d.L * 1.1).toFixed(1)} m from the car at the front three-quarter, at mirror height. Nothing in the frame moves except light and reflections. No push in, no drift, no handheld wobble.` },
  { id: 'interior', group: 'Detalhe', name: 'Cockpit', dur: 6, lens: 18, token: 'interior pan',
    desc: 'De dentro da cabine, do volante ao painel central. Exige modelo com interior.',
    build: (d) => [K(0, [-d.L * 0.06, d.H * 0.74, -d.W * 0.2], [d.L * 0.2, d.H * 0.62, -d.W * 0.2], 18), K(1, [-d.L * 0.06, d.H * 0.74, d.W * 0.02], [d.L * 0.2, d.H * 0.58, d.W * 0.08], 18)],
    cam: () => `Camera: one phase and no others. The camera is inside the cabin at the driver's eye height, looking at the steering wheel and instrument cluster, and pans slowly to the center console. Wide lens, the whole dashboard readable.` },
  { id: 'fpv', group: 'FPV', name: 'Voo FPV completo', dur: 20, lens: 20, token: 'fpv tour', aspect: '9:16',
    desc: 'Take único: geral → roda → capô → lateral → traseira → teto → figura → lanterna → cabine → geral.',
    build: (d) => {
      const { L, W, H, hx, hz } = d, h = d.head, s = d.side;
      return [
        K(0.00, [hx + L * 1.2, H * 3.3, s * W * 2.6], [0, 0.2, 0], 20, 0),
        K(0.06, [hx * 0.62 + 0.5, 0.42, s * (hz + 1.0)], [hx * 0.62, 0.36, s * hz], 20, 8 * s),
        K(0.11, [hx * 0.62 + 0.15, 0.38, s * (hz + 0.5)], [hx * 0.62, 0.36, s * hz], 20, 14 * s),
        K(0.17, [hx + 0.55, H * 0.75, s * hz * 0.9], [hx * 0.88, H * 0.55, s * hz * 0.5], 20, -12 * s),
        K(0.23, [hx + 0.6, 0.3, -s * 0.1], [hx - 0.3, H * 0.45, s * 0.1], 20, 20 * s),
        K(0.29, [hx * 0.5, H * 0.8, s * (hz + 0.55)], [0, H * 0.62, s * hz * 0.9], 20, -18 * s),
        K(0.35, [-hx * 0.9, H * 1.25, s * (hz + 0.35)], [-hx * 0.75, H * 0.75, 0], 20, 22 * s),
        K(0.41, [-hx * 0.2, H + 0.75, -s * 0.15], [hx * 0.2, H * 0.8, 0], 20, -10 * s),
        K(0.46, [hx + 0.4, H + 1.0, s * 0.3], [hx * 0.7, H * 0.5, 0], 20, 16 * s),
        K(0.52, [h[0] + 0.7, h[1] + 0.05, h[2] + s * 0.9], h, 24, 0),
        K(0.57, [h[0] + 0.1, h[1] - 0.02, h[2] + s * 0.5], h, 24, 0),
        K(0.62, [-hx * 0.2, H * 0.6, s * (hz + 2.0)], [0, H * 0.45, 0], 20, 10 * s),
        K(0.68, [-hx - 0.9, 0.45, s * hz * 0.6], [-hx + 0.1, H * 0.6, 0], 20, -16 * s),
        K(0.74, [-hx - 0.45, H * 0.66, s * hz * 0.7], [-hx, H * 0.62, -s * hz * 0.2], 20, 24 * s),
        K(0.79, [-hx - 0.5, H * 0.64, -s * hz * 0.6], [-hx, H * 0.6, 0], 20, -8 * s),
        K(0.84, [-hx * 0.5, H * 0.72, s * (hz + 1.6)], [0, H * 0.5, 0], 20, 0),
        K(0.89, [hx * 0.05, H * 0.86, s * (hz + 0.35)], [hx * 0.3, H * 0.66, 0], 18, -14 * s),
        K(0.93, [-L * 0.04, H * 0.76, -s * W * 0.1], [L * 0.22, H * 0.6, -s * W * 0.12], 18, 0),
        K(0.96, [hx * 0.3, H * 1.3, s * (hz + 1.4)], [0, H * 0.4, 0], 20, 10 * s),
        K(1.00, [hx + L * 1.1, H * 2.8, s * W * 2.4], [0, 0.2, 0], 20, 0),
      ];
    },
    cam: () => `Camera: one single continuous FPV drone flight with no cuts. It dives from a high wide shot to the front wheel, skims the fender and headlight, passes low across the nose, slides along the door and mirror, climbs over the rear, crosses the roof, drops to the figure's head, pulls away, sweeps the tail light bar, enters the cabin through the side window, exits and rises back to the opening wide shot. The camera banks into every turn. Constant forward motion, never stops.` },
  { id: 'fpv_mergulho', group: 'FPV', name: 'Mergulho e rasante', dur: 8, lens: 18, token: 'fpv dive', aspect: '9:16',
    desc: 'Cai de cima, raspa a lateral na altura da roda e sobe atrás do carro.',
    build: ({ L, W, H, hx, hz, side: s }) => [K(0, [hx + L * 0.9, H * 4, s * W * 1.2], [hx * 0.3, 0.3, 0], 18), K(0.22, [hx + 1.4, H * 1.1, s * hz * 1.6], [hx * 0.6, 0.4, s * hz * 0.5], 18, 12 * s), K(0.4, [hx * 0.7, 0.32, s * (hz + 0.7)], [0, 0.38, s * hz], 18, -14 * s), K(0.6, [-hx * 0.4, 0.3, s * (hz + 0.6)], [-hx * 0.9, 0.4, s * hz * 0.8], 18, -8 * s), K(0.8, [-hx - 0.9, 0.5, s * hz * 0.5], [-hx * 0.6, H * 0.5, 0], 18, 16 * s), K(1, [-hx - 2.6, H * 1.6, -s * hz * 0.6], [0, H * 0.4, 0], 18)],
    cam: () => `Camera: one continuous FPV drone dive with no cuts. It drops from 5 m above the nose, levels out at wheel height, skims the whole side of the car 0.6 m from the body from front wheel to rear wheel, then climbs behind the tail and turns back to face the car. The camera banks into each turn. Forward motion never stops.` },
  { id: 'fpv_sobrevoo', group: 'FPV', name: 'Sobrevoo capô ao teto', dur: 7, lens: 16, token: 'fpv flyover', aspect: '9:16',
    desc: 'Sai do chão na frente, sobe pelo capô, cruza o teto e desce pela traseira.',
    build: ({ H, hx, side: s }) => [K(0, [hx + 2.4, 0.18, s * 0.3], [hx, 0.4, 0], 16), K(0.25, [hx + 0.7, 0.5, s * 0.15], [hx * 0.5, H * 0.6, 0], 16, 6 * s), K(0.45, [hx * 0.55, H * 0.62 + 0.45, 0], [0, H * 0.9, 0], 16, -5 * s), K(0.62, [0, H + 0.5, 0], [-hx * 0.6, H * 0.8, 0], 16, 4 * s), K(0.8, [-hx * 0.7, H * 0.8 + 0.45, 0], [-hx * 0.9, H * 0.5, 0], 16, -6 * s), K(1, [-hx - 1.8, 0.5, -s * 0.4], [-hx * 0.3, H * 0.5, 0], 16)],
    cam: () => `Camera: one continuous FPV flight with no cuts. It starts with the lens on the floor 2.4 m in front of the car, climbs the nose, glides 0.4 m above the hood, the windshield and the roof along the car's centerline, then drops behind the tail and ends low, looking back at the rear. Constant forward speed, slight banking.` },
  { id: 'fpv_roda', group: 'FPV', name: 'Roda a roda', dur: 7, lens: 18, token: 'fpv wheel run', aspect: '9:16',
    desc: 'Macro na roda dianteira, corre colado à soleira até a roda traseira e fecha na lanterna.',
    build: ({ H, hx, hz, side: s }) => [K(0, [hx * 0.62 + 0.9, 0.36, s * (hz + 0.9)], [hx * 0.62, 0.36, s * hz], 18, 10 * s), K(0.2, [hx * 0.62, 0.34, s * (hz + 0.42)], [hx * 0.3, 0.36, s * hz], 18), K(0.5, [0, 0.3, s * (hz + 0.38)], [-hx * 0.5, 0.36, s * hz], 18, -6 * s), K(0.75, [-hx * 0.62, 0.36, s * (hz + 0.45)], [-hx * 0.9, 0.4, s * hz * 0.9], 18, 8 * s), K(0.9, [-hx - 0.5, 0.5, s * hz * 0.9], [-hx, H * 0.58, s * hz * 0.2], 18, 14 * s), K(1, [-hx - 0.75, H * 0.62, 0], [-hx, H * 0.6, -s * hz * 0.3], 18)],
    cam: () => `Camera: one continuous low FPV run with no cuts. Extreme close on the front wheel, then the camera slides along the sill 0.4 m from the body at hub height, passes the rear wheel, swings around the rear corner and ends as a macro on the tail light. Never rises above the door handle.` },
  { id: 'fpv_janela', tight: true, group: 'FPV', name: 'Pela janela', dur: 9, lens: 16, token: 'fpv through cabin', aspect: '9:16',
    desc: 'Entra pela janela, cruza o painel e sai pelo outro lado até a frente do carro. Exige interior.',
    build: ({ L, W, H, hx, hz, side: s }) => [K(0, [hx * 0.2, H * 1.6, s * (hz + 3.2)], [0, H * 0.6, 0], 18), K(0.22, [hx * 0.05, H * 0.82, s * (hz + 0.9)], [0, H * 0.7, 0], 18, -8 * s), K(0.4, [-L * 0.02, H * 0.76, s * hz * 0.55], [L * 0.15, H * 0.62, -s * W * 0.05], 16), K(0.55, [-L * 0.05, H * 0.74, -s * W * 0.05], [L * 0.22, H * 0.6, -s * W * 0.15], 16, 6 * s), K(0.68, [-L * 0.02, H * 0.76, -s * hz * 0.9], [hx * 0.25, H * 0.72, -s * hz], 16, -6 * s), K(0.82, [hx * 0.2, H * 0.6, -s * (hz + 0.9)], [hx * 0.62, 0.4, -s * hz], 18, 8 * s), K(0.92, [hx + 1.6, H * 0.6, -s * hz * 0.8], [hx, H * 0.45, 0], 18), K(1, [hx + 2.4, H * 0.7, 0], [hx * 0.3, H * 0.45, 0], 18)],
    cam: () => `Camera: one continuous FPV flight with no cuts. It approaches the side of the car, enters the cabin through the open side window, sweeps across the dashboard and steering wheel, exits through the opposite window, runs forward past the mirror and front wheel and ends in front of the car facing the grille.` },
  { id: 'fpv_espiral', group: 'FPV', name: 'Espiral subindo', dur: 10, lens: 18, token: 'fpv spiral', aspect: '9:16',
    desc: 'Volta e meia em torno do carro, subindo da roda até quase a vista de cima.',
    build: ({ L, H, side: s }) => Array.from({ length: 13 }, (_, i) => { const u = i / 12, a = 0.5 + u * Math.PI * 3 * s, R = L * (1.05 - 0.5 * u); return K(u, [Math.cos(a) * R, 0.3 + u * u * L * 1.5, Math.sin(a) * R], [0, H * 0.4 * (1 - u), 0], 18, 9 * s); }),
    cam: () => `Camera: one continuous FPV spiral with no cuts. The camera circles the car one and a half times while climbing steadily from wheel height to 6 m, the radius tightening, always aimed at the car, ending almost straight above the roof. Constant bank toward the car, constant speed.` },
  { id: 'fpv_figura', group: 'FPV', name: 'Do personagem ao carro', dur: 8, lens: 22, token: 'fpv subject to car', aspect: '9:16', figure: true,
    desc: 'Começa no rosto do manequim, contorna a figura e termina baixo na frente do carro.',
    build: ({ H, hx, hz, side: s, head: h }) => [K(0, [h[0] + 0.55, h[1], h[2] + s * 0.5], h, 24), K(0.2, [h[0] - 0.3, h[1] + 0.15, h[2] + s * 0.9], h, 22, 8 * s), K(0.45, [-hx * 0.6, H * 0.9, s * (hz + 1.8)], [0, H * 0.5, 0], 20, -10 * s), K(0.7, [hx * 0.4, 0.4, s * (hz + 1.6)], [hx * 0.5, 0.4, s * hz * 0.5], 18, 6 * s), K(1, [hx + 2.2, 0.3, s * 0.6], [hx * 0.3, H * 0.45, 0], 18)],
    cam: () => `Camera: one continuous FPV flight with no cuts. It starts as a close-up on the figure's face, arcs around the head, pulls away along the side of the car, drops to wheel height and ends 2 m in front of the car, low, facing the grille.` },
  { id: 'fpv_passagem', group: 'FPV', name: 'Passagem rasante', dur: 6, lens: 16, token: 'fpv flyby', aspect: '9:16',
    desc: 'Vem de longe pela frente, passa rente à lateral e vira para olhar o carro por trás.',
    build: ({ L, H, hx, hz, side: s }) => [K(0, [hx + L * 2.4, 0.5, s * 0.4], [hx, 0.5, 0], 16), K(0.35, [hx + 1.2, 0.35, s * hz * 0.9], [hx * 0.5, 0.45, s * hz * 0.6], 16, -10 * s), K(0.55, [0, 0.5, s * (hz + 0.5)], [-hx * 0.8, 0.5, s * hz], 16, -18 * s), K(0.75, [-hx - 0.8, 0.7, s * (hz + 0.3)], [-hx * 0.4, H * 0.5, 0], 16, 10 * s), K(1, [-hx - L * 1.2, H * 1.3, -s * 0.3], [0, H * 0.4, 0], 16)],
    cam: () => `Camera: one continuous fast FPV fly-by with no cuts. It races in low from 11 m in front of the car, passes within half a meter of the front fender and door at mirror height, clears the tail, then banks hard and turns back to face the rear of the car as it climbs away.` },
  { id: 'fpv_perseguicao', group: 'FPV', name: 'Perseguição: do asfalto ao teto', dur: 12, lens: 12, token: 'fpv chase', aspect: '9:16', drive: 1, vib: 0.5, ease: 'linear', pose: 'noteto',
    desc: 'O carro anda. A câmera vem rasante por trás, passa colada na roda traseira e na dianteira, dá a volta pela frente, sobe pelo capô até o teto, contorna quem está lá em cima e mergulha de volta para o asfalto à frente.',
    build: ({ L, H, hx, hz, side: s }) => [K(0, [-hx - L * 2.2, 0.25, s * 0.6], [-hx, 0.5, 0], 14), K(0.14, [-hx - 0.9, 0.22, s * (hz + 0.5)], [-hx * 0.62, 0.35, s * hz], 12, -12 * s), K(0.28, [hx * 0.62 + 0.3, 0.3, s * (hz + 0.75)], [hx * 0.62, 0.36, s * hz * 0.6], 12, -18 * s),
      K(0.42, [hx + 2.4, 0.5, s * 0.9], [hx, H * 0.5, 0], 14, 8 * s), K(0.55, [hx + 1.6, H + 0.9, 0.2 * s], [0, H + 0.6, 0], 14), K(0.7, [0.6, H + 1.9, s * 1.6], [-L * 0.08, H + 1.0, 0], 16, -10 * s),
      K(0.82, [-L * 0.08 - 0.9, H + 1.75, -s * 0.5], [hx, H + 0.9, 0], 16, 6 * s), K(0.92, [hx + L * 0.8, H * 0.9, 0], [hx + L * 3, 0.4, 0], 14), K(1, [hx + L * 2.4, 0.12, s * 0.3], [hx + L * 5, 0.1, 0], 12)],
    cam: () => `Camera: one continuous FPV chase with no cuts, ultra-wide lens with barrel distortion, heavy motion blur on the road. The car drives forward at constant speed the whole time. The camera starts skimming the asphalt 10 m behind the car, catches up, passes within half a metre of the spinning rear wheel, then the front wheel, banking hard; it swings out ahead of the car and turns back to face the grille; it climbs over the hood to roof height, circles the person standing on the roof at arm's length, passes behind their shoulder looking forward down the road, then dives ahead of the car back to the asphalt. Constant banking in the turns, no hover, no stops.` },
  { id: 'fpv_drift_ref', tight: true, novar: true, group: 'FPV', name: 'Drift: órbita, cabine e subida', dur: 14, lens: 16, token: 'fpv drift chase', aspect: '9:16', ease: 'linear', vib: 0.4, act: 'car_anel_drift', studio0: 'loja', hideFig: true,
    desc: 'Take contínuo tirado da referência de 06/10, com o carro fazendo drift na pista em anel da Loja GO-X: a câmera persegue por trás, vem pela lateral de fora, atravessa a cabine de janela a janela, sai pelo lado de dentro, contorna a frente rente ao chão e sobe até a vista de cima. O trajeto desvia da estrutura da loja.',
    build: ({ L, H, hx, hz }) => [K(0, [-hx - 3.2, 1.9, 2.4], [0, H * 0.5, 0], 18), K(0.14, [-hx * 0.3, 1.2, hz + 2.2], [0, H * 0.55, 0], 18, 8), K(0.28, [hx * 0.2, H * 0.8, hz + 0.9], [0, H * 0.62, 0], 16, 4),
      K(0.4, [-0.05 * L, H * 0.74, 0], [-L * 0.02, H * 0.7, -hz * 0.6], 14), K(0.5, [-0.02 * L, H * 0.76, -hz - 0.45], [0.3 * L, H * 0.55, -hz * 0.2], 16, -6), K(0.62, [hx + 1.6, 0.45, -0.6], [hx * 0.3, H * 0.45, 0], 14, 6),
      K(0.74, [hx + 2.2, 0.5, 1.4], [0, H * 0.5, 0], 16), K(0.86, [hx * 0.4, H + 2.2, 2.6], [0, H * 0.4, 0], 18, -5), K(1, [-hx * 0.6, H + 9.5, 4.5], [hx * 0.5, 0, 0], 20)],
    cam: () => `Camera: one continuous FPV drone take with no cuts, wide lens, flown around a car that is drifting the whole time; every position is relative to the moving car. It starts chasing 3 m behind and to the outside, slides forward along the outer side at door height, tightens toward the side window, passes through the cabin from window to window at head height, exits on the inner side, drops and sweeps around the nose 0.5 m off the ground, comes back to the outer front quarter, then climbs fast and pulls away to a high view looking down on the car and its tyre marks. Banking in every turn, constant fine vibration, heavy motion blur on the ground. The drone never touches the car or the building: it stays under the overhanging containers and outside the pillars.` },
  { id: 'fpv_entrar', tight: true, novar: true, group: 'FPV', name: 'Entrando pela porta', dur: 7, lens: 16, token: 'fpv enter cabin', aspect: '9:16', ease: 'suave', hideFig: true,
    desc: 'A porta do motorista já está aberta. A câmera vem por trás do carro, contorna a porta, entra na cabine e pousa na altura dos olhos de quem dirige, olhando para o volante. Precisa de modelo com porta separada e interior.',
    build: ({ L, W, H, hx, hz }) => [K(0, [-hx * 0.9, H * 1.0, -(hz + 3.0)], [0, H * 0.6, -hz], 20), K(0.4, [-L * 0.2, H * 0.82, -(hz + 1.3)], [L * 0.02, H * 0.66, -hz * 0.3], 18, -5), K(0.7, [-L * 0.1, H * 0.76, -(hz + 0.3)], [L * 0.1, H * 0.66, -W * 0.15], 16, 3), K(1, [-L * 0.04, H * 0.74, -W * 0.2], [L * 0.35, H * 0.64, -W * 0.18], 16)],
    parts: () => ({ doorFL: 1 }),
    cam: () => `Camera: one continuous FPV move with no cuts. It approaches the open driver's door from the rear quarter, curves around the door edge, glides in through the door opening and settles at the driver's eye height inside the cabin, looking forward over the steering wheel at the dashboard. Slow, smooth deceleration into the final position; slight bank in the curve.\nCar: parked, driver's door open at about 60 degrees for the whole shot.` },
  { id: 'rig_roda', group: 'Rig', name: 'Rig na roda dianteira', dur: 3, lens: 16, token: 'wheel rig', aspect: '9:16', drive: 15, vib: 1, ease: 'linear',
    desc: 'Câmera presa ao carro, rente ao chão à frente da roda, olhando para trás pela lateral, com o quadro inclinado. O carro anda e o chão corre.',
    build: ({ hx, hz, side }) => { const s = -side; return [K(0, [hx * 0.62 + 0.44, 0.22, s * (hz + 0.34)], [hx * 0.62 - 0.03, 0.36, s * (hz - 0.05)], 16, -14 * s)]; },
    cam: () => `Camera: hard-mounted to the car on a low rig just ahead of the front wheel, 0.2 m off the ground, looking back along the side of the car, tilted about 14 degrees. The car drives forward at constant speed; the front wheel fills most of the frame and spins, the road surface streaks past under the lens and the background slides by. The camera never moves relative to the car. Constant high-frequency vibration from speed and road surface, not a smooth drone move. No orbit, no push in, no handheld wobble.` },
  { id: 'rig_traseira', group: 'Rig', name: 'Rig na roda traseira', dur: 3, lens: 16, token: 'rear wheel rig', aspect: '9:16', drive: 15, vib: 1, ease: 'linear',
    desc: 'Câmera presa atrás da roda traseira, olhando para a frente pela lateral.',
    build: ({ hx, hz, side }) => { const s = -side; return [K(0, [-hx * 0.62 - 0.44, 0.22, s * (hz + 0.34)], [-hx * 0.62 + 0.03, 0.36, s * (hz - 0.05)], 16, 12 * s)]; },
    cam: () => `Camera: hard-mounted to the car on a low rig just behind the rear wheel, 0.2 m off the ground, looking forward along the side of the car, tilted about 12 degrees. The car drives forward at constant speed; the rear wheel fills most of the frame and spins, the road rushes away behind the lens. The camera never moves relative to the car. Constant high-frequency vibration from speed and road surface. No orbit, no push in.` },
  { id: 'rig_braco', group: 'Rig', name: 'Rig de braço lateral', dur: 4, lens: 20, token: 'side arm rig', aspect: '16:9', drive: 15, vib: 0.6, ease: 'linear',
    desc: 'Braço preso ao carro, a um metro e meio da porta, baixo, pegando o três-quartos dianteiro em movimento.',
    build: ({ H, hx, hz, side }) => { const s = -side; return [K(0, [hx * 0.9, 0.38, s * (hz + 1.5)], [-hx * 0.1, H * 0.42, s * hz * 0.3], 20, -4 * s)]; },
    cam: () => `Camera: hard-mounted to the car on a side arm 1.5 m out from the front door, 0.4 m off the ground, aimed back at the front three-quarter of the car. The car drives forward at constant speed and stays locked at the same size and position in frame while the road and background rush past. Wheels spinning. Fine vibration from speed. No orbit, no push in, no drift.` },
  { id: 'car_queda', group: 'Carro', name: 'Queda do céu', dur: 4, lens: 24, token: 'car drop', aspect: '9:16', ease: 'linear', hideFig: true, ring: 0.5,
    desc: 'O carro já vem caindo de cima e de lado, acelera, pousa com a frente tocando primeiro e a suspensão cede uma vez. Câmera travada.',
    build: ({ L, W, H, hx }) => [K(0, [hx + L * 1.45, 0.42, W * 2.3], [-L * 0.1, H * 1.9, 0], 24)],
    car: (u, { L, W }) => { const T = 0.5; if (u < T) { const q = u / T; return { x: -L * 0.5 * (1 - q), z: -W * 0.7 * (1 - q), y: 8.5 * (1 - q * q), pitch: -7 * (1 - q), roll: 4 * (1 - q), yaw: -14 * (1 - q) }; } const t = (u - T) * 4; return { pitch: -1.6 * Math.exp(-6 * t) * Math.cos(11 * t), y: 0 }; },
    cam: () => `Camera: locked static wide shot at wheel height, no push in, no handheld wobble.\nCar: real gravity. The car is already falling on the first frame, a small silhouette high in the upper part of the frame, headlights on. It accelerates continuously on a diagonal toward the centre of the floor, never hovers, never floats, never pauses. Impact at half the clip: the front wheels touch a fraction before the rear, the suspension gives a few centimetres in one damped sink, a low ring of fine haze bursts outward across the floor and fades. Then the car sits perfectly still.` },
  { id: 'car_entrada', group: 'Carro', name: 'Entrada em cena', dur: 5, lens: 35, token: 'car drives in', aspect: '16:9', ease: 'linear', hideFig: true,
    desc: 'O carro vem de fora do quadro, desacelera e para na marca com um mergulho de freio.',
    build: ({ L, W, H, hx }) => [K(0, [hx + L * 0.9, 0.7, W * 1.9], [0, H * 0.45, 0], 35)],
    car: (u, { L }) => { const e = 1 - Math.pow(1 - Math.min(1, u / 0.8), 3), D = L * 4.2, t = Math.max(0, u - 0.74) * 5; return { x: -D * (1 - e), dist: D * e, pitch: u > 0.5 && u < 0.8 ? -1.3 * Math.sin(((u - 0.5) / 0.3) * Math.PI) : u >= 0.8 ? 0.7 * Math.exp(-5 * t) * Math.sin(10 * t) : 0 }; },
    cam: (d) => `Camera: locked static shot at the front three-quarter, lens 0.7 m off the ground, no camera movement at all.\nCar: it enters from the far left background, driving forward toward its mark, wheels turning, decelerating smoothly over ${(d.L * 4.2).toFixed(0)} m. It brakes to a stop at the centre of the frame, the nose dipping once under braking and settling. From then on the car is completely still.` },
  { id: 'car_saida', group: 'Carro', name: 'Saída de cena', dur: 4, lens: 28, token: 'car drives off', aspect: '16:9', ease: 'linear', hideFig: true,
    desc: 'Parado, o carro arranca com a traseira baixando e some para a frente. Câmera travada atrás.',
    build: ({ L, W, H, hx }) => [K(0, [-hx - L * 0.7, 0.55, W * 1.1], [hx * 0.6, H * 0.45, 0], 28)],
    car: (u, { L }) => { const q = Math.max(0, u - 0.12) / 0.88, D = L * 7 * q * q; return { x: D, dist: D, pitch: q > 0 ? 1.4 * Math.sin(Math.min(1, q * 2.2) * Math.PI) : 0 }; },
    cam: () => `Camera: locked static shot from the rear three-quarter, low, no camera movement.\nCar: it holds still for half a second, then accelerates hard straight ahead, the rear squatting as it launches, wheels spinning, and drives away from the camera until it is small in the distance. Tail lights on.` },
  { id: 'car_avanco', group: 'Carro', name: 'Avanço na câmera', dur: 5, lens: 24, token: 'car creeps forward', aspect: '16:9', ease: 'linear', hideFig: true,
    desc: 'Câmera rente ao chão na frente; o carro avança devagar até o para-choque encher o quadro.',
    build: ({ H, hx }) => [K(0, [hx + 0.95, 0.22, 0.55], [hx - 0.4, H * 0.5, 0], 24, 4)],
    car: (u) => { const D = 2.8; return { x: -D * (1 - u), dist: D * u }; },
    cam: () => `Camera: locked on the floor in front of the car, lens 0.2 m off the ground, looking up at the grille, slightly tilted, no camera movement.\nCar: it creeps forward at walking pace straight toward the lens, about 3 m in total, headlights on, until the bumper and headlights fill the frame. Wheels turning slowly. No acceleration, no bounce.` },
  { id: 'car_giro180', group: 'Carro', name: 'Meia volta', dur: 8, lens: 50, token: 'car half turn', aspect: '16:9', ease: 'suave', hideFig: true,
    desc: 'O carro gira meia volta sobre o próprio eixo, da frente três-quartos até a traseira. Câmera travada.',
    build: ({ L, W, H }) => [K(0, [L * 1.15, H * 0.8, W * 1.35], [0, H * 0.45, 0], 50)],
    car: (u) => ({ yaw: 205 * u }),
    cam: () => `Camera: rigidly locked off at the front three-quarter, mirror height, no camera movement.\nCar: it rotates slowly in place on a turntable, half a turn at constant speed, from the front three-quarter through the full side profile to the rear three-quarter, ending with the tail light bar facing the camera. The floor and background do not move.` },
  { id: 'car_giro360', group: 'Carro', name: 'Giro 360° no lugar', dur: 10, lens: 28, token: 'car full spin', aspect: '16:9', ease: 'linear', hideFig: true,
    desc: 'Uma volta completa do carro no lugar, com a câmera baixa e aberta.',
    build: ({ L, W, H }) => [K(0, [L * 1.25, 0.45, W * 1.2], [0, H * 0.42, 0], 28)],
    car: (u) => ({ yaw: 360 * u }),
    cam: () => `Camera: locked static wide shot, lens 0.45 m off the ground, no camera movement.\nCar: it rotates one full turn in place at constant speed, showing front, side, rear and the other side, and returns exactly to the opening view. The floor and background do not move; reflections slide across the paint.` },
  { id: 'car_passa', group: 'Carro', name: 'Passa e vai embora', dur: 6, lens: 35, token: 'car drive by', aspect: '16:9', ease: 'linear', hideFig: true, follow: true,
    desc: 'O carro vem, passa perto da câmera e segue; a câmera gira no tripé acompanhando.',
    build: ({ L, W, H }) => [K(0, [L * 0.3, 0.9, W * 2.6], [0, H * 0.45, 0], 35)],
    car: (u, { L }) => { const D = L * 6.5; return { x: -D * 0.42 + D * u, dist: D * u }; },
    cam: () => `Camera: fixed on a tripod at the side of the path, 0.9 m high; the only camera motion is a smooth pan that keeps the car centred. No travel, no zoom.\nCar: it drives in from the left at constant speed, passes within a few metres of the camera in full side profile, wheels turning, and continues away to the right showing its rear three-quarter and tail lights.` },
  { id: 'car_esterco', group: 'Carro', name: 'Esterçando as rodas', dur: 5, lens: 50, token: 'steering wheels', aspect: '16:9', ease: 'linear', hideFig: true,
    desc: 'Carro parado; as rodas dianteiras viram para um lado, para o outro e voltam. Câmera baixa na roda.',
    build: ({ H, hx, hz }) => [K(0, [hx * 0.62 + 2.0, 0.4, hz + 1.5], [hx * 0.62, 0.36, hz * 0.6], 50)],
    car: (u) => ({ steer: 32 * Math.sin(u * Math.PI * 2) * Math.min(1, u * 6) }),
    cam: () => `Camera: locked low at the front corner of the car, lens at hub height, the front wheel large in frame. No camera movement.\nCar: parked. The front wheels steer fully to one side, then fully to the other, then return to centre, one slow continuous sweep. The body does not move.` },
  { id: 'car_derrapa', group: 'Carro', name: 'Derrapagem em arco', dur: 6, lens: 28, token: 'car slide', aspect: '16:9', ease: 'linear', hideFig: true, follow: true,
    desc: 'O carro contorna a câmera em arco, de lado, com a traseira solta.',
    build: ({ H }) => [K(0, [0, 1.0, 0], [5, H * 0.45, 0], 28)],
    car: (u, { L }) => { const R = L * 1.7, a = -0.7 + u * Math.PI * 1.15; return { x: Math.cos(a) * R, z: Math.sin(a) * R, yaw: -THREE.MathUtils.radToDeg(a) - 90 - 28, head: -THREE.MathUtils.radToDeg(a) - 90, roll: -2.5, dist: R * u * Math.PI * 1.15, steer: -24 }; },
    cam: (d) => `Camera: fixed at the centre of the arc, 1 m high; the only camera motion is a pan that keeps the car centred.\nCar: it circles the camera on a ${(d.L * 1.7).toFixed(0)} m radius in a controlled slide, the body angled about 30 degrees into the turn, front wheels counter-steered, rear wheels spinning, a thin trail of haze off the rear tyres. Constant speed.` },
  { id: 'car_anel', group: 'Carro', name: 'Volta na pista em anel', dur: 12, lens: 28, token: 'ring lap', aspect: '16:9', ease: 'linear', hideFig: true, follow: true,
    desc: 'O carro dá uma volta completa em círculo e volta ao ponto de partida. Na Loja GO-X é a pista em anel: ele some por trás do prédio e reaparece. Câmera no tripé, acompanhando.',
    build: ({ L, H, ring }) => { const R = (ring && ring.r) || Math.max(8, L * 2), sd = (ring && ring.side) || -1; return [K(0, [L * 1.1, 1.5, -sd * (R * 0.42 + 3)], [0, H * 0.45, 0], 28)]; },
    car: (u, { L, ring }) => { const R = (ring && ring.r) || Math.max(8, L * 2), sd = (ring && ring.side) || -1, a = u * Math.PI * 2; return { x: R * Math.sin(a), z: sd * R * (1 - Math.cos(a)), yaw: -sd * THREE.MathUtils.radToDeg(a), roll: sd * 1.2, dist: R * a, steer: -sd * 9 }; },
    cam: (d) => { const R = (d.ring && d.ring.r) || Math.max(8, d.L * 2); return `Camera: fixed on a tripod just outside the circuit, 1.5 m high; the only camera motion is a smooth pan that keeps the car centred. No travel, no zoom.\nCar: it drives one full lap of a circular track of ${R.toFixed(0)} m radius at constant speed, turning left all the way, wheels turning, passing behind the building at the far side and returning exactly to its starting point.`; } },
  { id: 'car_anel_drift', group: 'Carro', name: 'Drift na pista em anel', dur: 9, lens: 24, token: 'ring drift', aspect: '16:9', ease: 'linear', hideFig: true, follow: true,
    desc: 'A mesma volta, de lado: a frente aponta para dentro da curva, rodas contra-esterçadas, do começo ao fim. Câmera baixa no tripé, acompanhando.',
    build: ({ L, H, ring }) => { const R = (ring && ring.r) || Math.max(8, L * 2), sd = (ring && ring.side) || -1; return [K(0, [L * 0.9, 0.6, -sd * (R * 0.3 + 2.6)], [0, H * 0.45, 0], 24)]; },
    car: (u, { L, ring }) => { const R = (ring && ring.r) || Math.max(8, L * 2), sd = (ring && ring.side) || -1, a = u * Math.PI * 2, k = Math.min(1, u * 8) * Math.min(1, (1 - u) * 8); return { x: R * Math.sin(a), z: sd * R * (1 - Math.cos(a)), yaw: -sd * (THREE.MathUtils.radToDeg(a) + 24 * k), head: -sd * THREE.MathUtils.radToDeg(a), roll: sd * 2.6 * k, dist: R * a * 1.4, steer: sd * 26 * k }; },
    cam: (d) => { const R = (d.ring && d.ring.r) || Math.max(8, d.L * 2); return `Camera: fixed low on a tripod just outside the circuit, 0.6 m high; the only camera motion is a pan that keeps the car centred.\nCar: one full lap of a ${R.toFixed(0)} m radius circle in a sustained drift, the body held about 25 degrees into the turn, front wheels counter-steered, rear wheels spinning with a steady trail of tyre smoke, returning to its starting point and straightening up.`; } },
  { id: 'car_portas', group: 'Carro', name: 'Abrindo as portas', dur: 5, lens: 28, token: 'doors opening', aspect: '16:9', ease: 'suave', hideFig: true,
    desc: 'Carro parado; as portas abrem juntas, devagar, e ficam abertas. Câmera alta de frente, em arco curto. Precisa de modelo com portas separadas.',
    build: ({ L, W, H }) => [K(0, [L * 1.05, H * 1.25, W * 0.9], [0, H * 0.5, 0], 28), K(1, [L * 1.05, H * 1.25, -W * 0.9], [0, H * 0.5, 0], 28)],
    car: () => ({}), parts: (u) => ({ doors: Math.min(1, Math.max(0, (u - 0.12) / 0.55)) }),
    cam: () => `Camera: slow short arc in front of the car, slightly above roof height, keeping the whole car in frame.\nCar: parked. Both front doors swing open together on their front hinges, slowly and evenly, to about 60 degrees, and stay open. Nothing else moves.` },
  { id: 'car_malas', group: 'Carro', name: 'Abrindo o porta-malas', dur: 5, lens: 35, token: 'trunk opening', aspect: '16:9', ease: 'suave', hideFig: true,
    desc: 'Câmera baixa no três-quartos traseiro; a tampa sobe e a câmera avança para dentro do porta-malas.',
    build: ({ L, W, H, hx }) => [K(0, [-hx - L * 0.75, H * 0.75, W * 0.95], [-hx * 0.8, H * 0.55, 0], 35), K(1, [-hx - L * 0.4, H * 0.85, W * 0.45], [-hx * 0.7, H * 0.55, 0], 35)],
    car: () => ({}), parts: (u) => ({ trunk: Math.min(1, Math.max(0, (u - 0.1) / 0.5)) }),
    cam: () => `Camera: starts low at the rear three-quarter and dollies in slowly toward the luggage opening.\nCar: parked. The rear lid rises smoothly on its top hinges until fully open and stays open.` },
  { id: 'car_capo', group: 'Carro', name: 'Abrindo o capô', dur: 5, lens: 35, token: 'hood opening', aspect: '16:9', ease: 'suave', hideFig: true,
    desc: 'De frente, um pouco de cima; o capô levanta e a câmera sobe junto.',
    build: ({ L, W, H, hx }) => [K(0, [hx + L * 0.6, H * 0.9, W * 0.5], [hx * 0.6, H * 0.6, 0], 35), K(1, [hx + L * 0.5, H * 1.5, W * 0.3], [hx * 0.5, H * 0.65, 0], 35)],
    car: () => ({}), parts: (u) => ({ hood: Math.min(1, Math.max(0, (u - 0.1) / 0.5)) }),
    cam: () => `Camera: in front of the car, rising slowly while tilting down to keep the front lid in frame.\nCar: parked. The front lid lifts smoothly on its rear hinges until fully open and stays open.` },
  { id: 'rig_frente', group: 'Rig', name: 'Tracking frontal', dur: 5, lens: 35, token: 'front tracking', aspect: '16:9', drive: 16, vib: 0.5, ease: 'linear',
    desc: 'Câmera à frente do carro, recuando na mesma velocidade: o carro vem para a lente e o chão corre.',
    build: ({ H, hx }) => [K(0, [hx + 3.4, 0.5, 0.25], [hx, H * 0.48, 0], 35)],
    cam: () => `Camera: travelling backward directly ahead of the car at exactly the car's speed, lens 0.5 m off the ground, so the car stays locked at the same size, head-on, filling most of the frame width. The ground rushes toward and under the lens; the background slides past on both sides. Fine vibration from speed. No zoom, no pan, no orbit.` },
  { id: 'rig_tras', group: 'Rig', name: 'Tracking traseiro baixo', dur: 5, lens: 24, token: 'rear tracking', aspect: '16:9', drive: 16, vib: 0.5, ease: 'linear',
    desc: 'Câmera baixa atrás e ao lado, na mesma velocidade do carro; as luzes do teto passam por cima.',
    build: ({ H, hx, hz, side }) => { const s = -side; return [K(0, [-hx - 1.9, 0.38, s * (hz + 1.5)], [hx * 0.1, H * 0.5, 0], 24, -3 * s)]; },
    cam: () => `Camera: travelling alongside and slightly behind the car at exactly its speed, lens 0.4 m off the ground at the rear three-quarter, so the car stays locked at the same size and position. Rear wheels spinning, tail lights on. The floor streaks under the lens and the ceiling lights sweep overhead from front to back. Fine vibration from speed. No zoom, no orbit.` },
  { id: 'troca_ref', group: 'Troca', name: 'Chega, o carro muda e entra', dur: 10, lens: 35, token: 'car transformation walk-up', aspect: '16:9', ease: 'linear', figure: true, novar: true, swap: 'ref',
    desc: 'Take contínuo tirado da referência de 06/10 ("mudança de carros"). O personagem vem andando para a câmera com o carro atrás; a câmera recua, contorna baixo até o três-quartos do lado do motorista e termina no perfil. No caminho o carro vira outro e troca de pintura; a porta abre, o personagem entra e a porta fecha.',
    build: ({ L, H, hx, hz }) => [K(0, [hx + 4.6, 1.2, -0.25], [hx + 0.8, 1.05, -0.1], 35), K(0.24, [hx + 5.6, 1.0, -1.0], [hx * 0.6, 0.85, -0.3], 35), K(0.44, [hx + 3.0, 0.72, -(hz + 2.9)], [hx * 0.1, H * 0.48, -0.1], 32), K(0.64, [hx * 0.7, 0.78, -(hz + 4.2)], [0, H * 0.5, 0], 35), K(0.84, [0.25, 0.85, -(hz + 4.9)], [0, H * 0.5, 0], 40), K(1, [0, 0.85, -(hz + 5.1)], [0, H * 0.48, 0], 40)],
    sw: (n) => (n < 3 ? [0.3] : Array.from({ length: n - 1 }, (_, k) => 0.2 + (0.38 * k) / (n - 2))),
    fig: [{ t: 0, pose: 'andando', at: 'frente' }, { t: 0.14, arrive: 0.3, pose: 'andando', at: 'frente34' }, { t: 0.3, arrive: 0.54, pose: 'macaneta', at: 'porta', along: -0.12, dist: 0.25 }, { t: 0.74, arrive: 0.86, pose: 'volante', at: 'dentro', walk: false }],
    parts: (u) => ({ doorFL: smooth(Math.min(1, Math.max(0, (u - 0.58) / 0.12))) * (1 - smooth(Math.min(1, Math.max(0, (u - 0.9) / 0.08)))) }),
    cam: () => `Camera: one continuous take with no cuts. It starts in front of the car at chest height, facing a person who walks toward the lens with the car parked behind them. It pulls back slowly, then arcs low around the nose to the front three-quarter on the driver's side and keeps sliding until it settles on the full side profile, 5 m from the car, lens 0.85 m off the ground. Constant speed, no shake.\nSubject: walks from the front of the car around the nose to the driver's door, opens it, sits in behind the wheel, and the door closes. The last second is the closed car in side profile.` },
  { id: 'troca_orbita', group: 'Troca', name: 'Órbita: um carro por trecho', dur: 12, lens: 35, token: 'orbit car change', aspect: '16:9', ease: 'linear', swap: true,
    desc: 'Volta completa baixa em velocidade constante. A cada trecho da volta o carro vira o próximo da fila, sem a câmera parar.',
    build: (d) => ring(13, d.L * 1.4, d.H * 0.7, [0, d.H * 0.45, 0], 0.6, 0.6 + Math.PI * 2, 35),
    cam: (d) => `Camera: one continuous orbit with no cuts, circling the car once at a constant ${(d.L * 1.4).toFixed(1)} m from its centre, just below hood height, always aimed at the middle of the car. Constant speed, no push in.` },
  { id: 'troca_push', group: 'Troca', name: 'Push in: muda chegando perto', dur: 8, lens: 35, token: 'push in car change', aspect: '16:9', ease: 'linear', swap: true,
    desc: 'A câmera avança devagar do plano aberto até o três-quartos fechado. O carro vai mudando enquanto ela chega.',
    build: ({ L, W, H, hx }) => [K(0, [hx + L * 1.5, 1.15, W * 2.5], [0, H * 0.45, 0], 35), K(1, [hx + L * 0.42, 0.72, W * 1.15], [hx * 0.25, H * 0.45, 0], 35)],
    cam: () => `Camera: one slow continuous push in with no cuts, from a wide front three-quarter view 8 m away down to a tight front three-quarter 2.5 m away, dropping from chest height to headlight height. Constant speed.` },
  { id: 'troca_chicote', group: 'Troca', name: 'Chicote: sai do quadro e volta outro', dur: 6, lens: 35, token: 'whip pan car change', aspect: '16:9', ease: 'linear', swap: true, swfx: 'corte', novar: true,
    desc: 'Câmera no tripé no três-quartos. Ela chicoteia para fora do carro e volta: quando volta, é outro carro. Um chicote por troca, alternando o lado.',
    build: ({ L, W, H, hx, sw: n = 3 }) => {
      const p = [hx + L * 0.7, 0.95, W * 1.9], a = [0, H * 0.45, 0], ks = [K(0, p, a, 35)], dx = a[0] - p[0], dz = a[2] - p[2];
      for (let k = 1; k < n; k++) { const t = k / n, s = k % 2 ? 1 : -1, g = s * 1.35, away = [p[0] + dx * Math.cos(g) - dz * Math.sin(g), a[1] + 0.2, p[2] + dx * Math.sin(g) + dz * Math.cos(g)], q = (e) => [p[0] + e, p[1], p[2]]; ks.push(K(t - 0.07, q(0.003 * k), a, 35), K(t, q(0.006 * k), away, 35, 6 * s), K(t + 0.07, q(0.009 * k), a, 35)); }
      ks.push(K(1, [p[0] + 0.03, p[1], p[2]], a, 35)); return ks; },
    sw: (n) => Array.from({ length: n - 1 }, (_, k) => (k + 1) / n),
    cam: () => `Camera: fixed on a tripod at the front three-quarter, 1 m high. It holds on the car, then whip-pans hard off it until the car leaves frame and whips straight back to the same framing; this repeats once for every car change, alternating left and right. Full motion blur streaks during each whip. No travel, no zoom.` },
  { id: 'troca_andando', group: 'Troca', name: 'Andando: muda em movimento', dur: 8, lens: 28, token: 'tracking car change', aspect: '16:9', ease: 'linear', swap: true, drive: 14, vib: 0.4,
    desc: 'O carro anda. A câmera acompanha do lado do motorista e escorrega do três-quartos dianteiro até o perfil; o carro muda sem parar de andar.',
    build: ({ H, hx, hz }) => [K(0, [hx + 1.6, 0.5, -(hz + 3.2)], [0, H * 0.45, 0], 28), K(1, [-hx * 0.4, 0.62, -(hz + 3.4)], [0, H * 0.45, 0], 28)],
    cam: () => `Camera: tracking alongside the car at exactly its speed on the driver's side, lens 0.5 m off the ground, sliding slowly from the front three-quarter back to the full side profile. The car drives forward at constant speed the whole time, wheels spinning, the ground and background streaming past. Fine vibration from speed.` },
  { id: 'reveal', group: 'Grua', name: 'Revelação por baixo', dur: 6, lens: 24, token: 'reveal',
    desc: 'Nasce rente ao chão atrás da plataforma e sobe revelando o carro.',
    build: (d) => [K(0, [d.hx + 2.6, 0.06, d.W * 0.8], [d.hx, 0.3, 0], 24), K(0.6, [d.hx + 2.3, 0.5, d.W * 1.0], [0.3, d.H * 0.42, 0], 24), K(1, [d.hx + 2.2, d.H * 0.85, d.W * 1.25], [0, d.H * 0.42, 0], 24)],
    cam: () => `Camera: one phase and no others. It starts with the lens almost on the floor, 2.5 m in front of the car, the floor filling the lower half of the frame, then rises slowly to hood height revealing the whole front of the car.` },
];

const smooth = (t) => t * t * (3 - 2 * t);
const EASES = { linear: (t) => t, suave: smooth, forte: (t) => smooth(smooth(t)) };

export class Take {
  constructor(keys, ease = 'suave') {
    this.keys = keys.slice().sort((a, b) => a.t - b.t); this.ease = EASES[ease] || smooth;
    const n = this.keys.length;
    if (n > 1) {
      this.pos = new THREE.CatmullRomCurve3(this.keys.map((k) => new THREE.Vector3(...k.p)), false, 'centripetal');
      this.aim = new THREE.CatmullRomCurve3(this.keys.map((k) => new THREE.Vector3(...k.a)), false, 'catmullrom', 0.35);
    }
    this._v = new THREE.Vector3(); this._a = new THREE.Vector3();
  }
  /* cam: PerspectiveCamera; t em 0..1; aspect para converter mm em fov */
  apply(cam, t, aspect, time = 0) {
    const ks = this.keys, n = ks.length; let roll, f;
    if (n === 1) { this._v.set(...ks[0].p); this._a.set(...ks[0].a); roll = ks[0].roll; f = ks[0].f; }
    else {
      const e = this.ease(THREE.MathUtils.clamp(t, 0, 1)), t0 = ks[0].t, t1 = ks[n - 1].t, tt = t0 + (t1 - t0) * e;
      let i = 0; while (i < n - 2 && tt > ks[i + 1].t) i++;
      const span = ks[i + 1].t - ks[i].t || 1, lt = THREE.MathUtils.clamp((tt - ks[i].t) / span, 0, 1), u = (i + lt) / (n - 1), sl = this.dense ? lt : smooth(lt); // take em amostras densas: lente e inclinação seguem retas entre amostras
      this.pos.getPoint(u, this._v); this.aim.getPoint(u, this._a);
      roll = ks[i].roll + (ks[i + 1].roll - ks[i].roll) * sl; f = ks[i].f + (ks[i + 1].f - ks[i].f) * sl;
    }
    if (this.shake) { // câmera na mão: respiração lenta do operador, não vibração
      const k = this.shake, w = (a, ph) => Math.sin(time * a + ph) * 0.6 + Math.sin(time * a * 2.3 + ph * 1.7) * 0.4;
      this._v.x += w(1.7, 0) * 0.012 * k; this._v.y += w(2.1, 1.3) * 0.016 * k; this._v.z += w(1.4, 2.1) * 0.012 * k;
      this._a.x += w(1.1, 0.7) * 0.02 * k; this._a.y += w(1.6, 2.9) * 0.024 * k; roll = (roll || 0) + w(0.9, 4.2) * 0.5 * k;
    }
    if (this.vib) { // vibração de alta frequência, de velocidade e piso (não é câmera na mão)
      const k = this.vib; this._v.y += Math.sin(time * 61) * 0.003 * k + Math.sin(time * 97) * 0.002 * k; this._v.z += Math.sin(time * 53 + 1) * 0.002 * k; roll = (roll || 0) + Math.sin(time * 71 + 2) * 0.25 * k;
    }
    cam.position.copy(this._v); cam.up.set(0, 1, 0); cam.lookAt(this._a); this._roll = roll || 0;
    if (roll) cam.rotateZ(THREE.MathUtils.degToRad(roll));
    this._f = f; cam.fov = fovFor(f, aspect); cam.updateProjectionMatrix();
  }
}

/* Distância para enquadrar a caixa do carro olhando de uma direção */
export function frameBox(cam, dims, dir, aim, aspect, mm, margin = 1.12, roll = 0) {
  const fov = fovFor(mm, aspect), th = Math.tan(THREE.MathUtils.degToRad(fov) / 2), tw = th * aspect;
  const d = new THREE.Vector3(...dir).normalize(), A = new THREE.Vector3(...aim);
  cam.position.copy(A).addScaledVector(d, 10); cam.up.set(0, 1, 0); cam.lookAt(A); if (roll) cam.rotateZ(roll); cam.updateMatrixWorld();
  const inv = new THREE.Matrix4().copy(cam.matrixWorld).invert(), v = new THREE.Vector3(); let need = 0.5;
  for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const sz of [-1, 1]) {
    // no espaço da câmera a 10 m da mira: z negativo à frente. Recuando para D, a profundidade vira -z + (D - 10)
    v.set(sx * dims.L / 2, sy * dims.H, sz * dims.W / 2).applyMatrix4(inv);
    need = Math.max(need, Math.abs(v.x) / tw + v.z + 10, Math.abs(v.y) / th + v.z + 10);
  }
  cam.position.copy(A).addScaledVector(d, need * margin); cam.lookAt(A); if (roll) cam.rotateZ(roll);
  cam.fov = fov; cam.updateProjectionMatrix();
}


/* ================= Planos medidos e combinações =================
   Um plano é descrito por: parte do carro, azimute (0 = frente, 90 = lateral, 180 = traseira),
   altura da lente, quanto da largura do quadro a parte ocupa, lente e movimento.
   As velocidades padrão são as medianas medidas na biblioteca de reels do projeto. */
/* variações de um mesmo voo: espelhado, rasante (baixo e perto), aberto (alto e longe) e reverso */
export const VARIANTS = [['Original', ''], ['Espelhado', 'Mirrored to the other side of the car: every left becomes right.'], ['Rasante', 'Flown lower and closer than described: heights about 0.6x, distances about 0.85x, skimming the ground.'], ['Aberto', 'Flown higher and wider than described: heights about 1.45x, distances about 1.3x.'], ['Reverso', 'Played in reverse: it starts at the end position described and flies the same path backwards.']];
export function applyVariant(keys, v) {
  if (!v) return keys; const c = (k, f) => ({ ...k, p: k.p.slice(), a: k.a.slice(), ...f(k) });
  if (v === 1) return keys.map((k) => ({ ...k, p: [k.p[0], k.p[1], -k.p[2]], a: [k.a[0], k.a[1], -k.a[2]], roll: -(k.roll || 0) }));
  if (v === 2) return keys.map((k) => ({ ...k, p: [k.p[0] * 0.86, Math.max(0.1, k.p[1] * 0.62), k.p[2] * 0.86] }));
  if (v === 3) return keys.map((k) => ({ ...k, p: [k.p[0] * 1.3, k.p[1] * 1.45 + 0.3, k.p[2] * 1.3] }));
  if (v === 4) return keys.slice().reverse().map((k) => ({ ...k, t: 1 - k.t, roll: -(k.roll || 0) }));
  return keys;
}
export const REEL = { bpm: 117, shots: 9, shotDur: 1.34, push: 0.048, pull: 0.058, lateral: 0.052, mix: { push: 0.46, pull: 0.21, truck: 0.09, arc: 0.04, lock: 0.06, combo: 0.14 } };
const PART_EN = { carro: 'car', frente: 'front of the car', grade: 'grille', farol: 'headlight', roda: 'front wheel', rodat: 'rear wheel', lateral: 'side of the car', porta: 'door', retrovisor: 'side mirror', teto: 'roof', traseira: 'rear of the car', lanterna: 'tail light', placa: 'rear plate', capo: 'hood', figura: 'face of the figure', corpo: 'figure', dupla: 'figure and the car together' };
export const PART_PT = { carro: 'carro inteiro', frente: 'frente', grade: 'grade', farol: 'farol', roda: 'roda dianteira', rodat: 'roda traseira', lateral: 'lateral', porta: 'porta', retrovisor: 'retrovisor', teto: 'teto', traseira: 'traseira', lanterna: 'lanterna', placa: 'placa', capo: 'capô', figura: 'rosto do personagem', corpo: 'personagem', dupla: 'personagem e carro' };
export const MOVE_PT = { push: 'push in', pull: 'pull out', truckR: 'truck à direita', truckL: 'truck à esquerda', pedUp: 'pedestal subindo', pedDown: 'pedestal descendo', arcR: 'arco à direita', arcL: 'arco à esquerda', tiltUp: 'tilt para cima', tiltDown: 'tilt para baixo', pan: 'panorâmica', zoomIn: 'zoom in', zoomOut: 'zoom out', crash: 'crash zoom', dollyZoom: 'dolly zoom', whip: 'whip pan', lock: 'travada', hand: 'câmera na mão', pushTruck: 'push in com truck' };
function partAim(part, d) {
  const { L, W, H, hx, hz, side: s } = d;
  return ({ carro: [0, H * 0.45, 0], frente: [hx * 0.9, H * 0.48, 0], grade: [hx, H * 0.4, 0], farol: [hx * 0.9, H * 0.52, s * hz * 0.6], roda: [hx * 0.62, 0.36, s * hz], rodat: [-hx * 0.62, 0.36, s * hz], lateral: [0, H * 0.45, s * hz], porta: [hx * 0.1, H * 0.5, s * hz], retrovisor: [hx * 0.2, H * 0.72, s * hz], teto: [-0.1, H, 0], traseira: [-hx * 0.92, H * 0.5, 0], lanterna: [-hx * 0.95, H * 0.6, s * hz * 0.5], placa: [-hx, H * 0.42, 0], capo: [hx * 0.55, H * 0.62, 0], figura: d.head, corpo: d.chest || d.head, dupla: d.chest ? [d.chest[0] * 0.5, H * 0.5, d.chest[2] * 0.5] : [0, H * 0.45, 0] })[part] || [0, H * 0.45, 0];
}
const partSize = (part, d) => ({ carro: d.L, frente: d.W, grade: d.W * 0.7, farol: 0.7, roda: 0.75, rodat: 0.75, lateral: d.L, porta: 1.4, retrovisor: 0.5, teto: d.L * 0.6, traseira: d.W, lanterna: 0.8, placa: 0.7, capo: d.W * 0.8, figura: 0.5, corpo: 1.1, dupla: d.L * 1.05 })[part] || d.L;
const halfW = (aspect) => (aspect >= 1 ? 18 : 12);

/* resolve a pose inicial e final de um plano; devolve keyframes + números para o prompt */
export function shotKeys(spec, d, dur, aspect = 16 / 9, k = 1) {
  const { part = 'carro', az = 35, h = 1.1, pct = 0.8, mm = 50, move = 'push' } = spec, s = d.side || 1;
  const A = new THREE.Vector3(...partAim(part, d)), S = partSize(part, d), frameW = S / pct;
  const D = Math.max(0.35, frameW / (2 * (halfW(aspect) / mm)));
  const pose = (azDeg, dist, hh) => { const a = THREE.MathUtils.degToRad(azDeg), el = Math.asin(THREE.MathUtils.clamp((hh - A.y) / dist, -0.95, 0.95)), c = Math.cos(el); return new THREE.Vector3(A.x + dist * c * Math.cos(a), Math.max(0.08, A.y + dist * Math.sin(el)), A.z + s * dist * c * Math.sin(a)); };
  const P0 = pose(az, D, h), right = new THREE.Vector3().subVectors(A, P0).cross(new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3(0, 1, 0);
  const lat = REEL.lateral * dur * frameW * k, arr = (v) => v.toArray(), out = { D0: D, D1: D, h, mm, f1: mm, lat, deg: 0, part, move, pct, az };
  let keys;
  const two = (p0, a0, p1, a1, f0 = mm, f1 = mm) => [K(0, arr(p0), arr(a0), f0), K(1, arr(p1), arr(a1), f1)];
  switch (move) {
    case 'pull': { out.D1 = D * (1 + REEL.pull * dur * k); keys = two(P0, A, pose(az, out.D1, h), A); break; }
    case 'truckR': case 'truckL': { const v = right.clone().multiplyScalar(move === 'truckR' ? lat : -lat); keys = two(P0, A, P0.clone().add(v), A.clone().add(v)); break; }
    case 'pedUp': case 'pedDown': { const v = up.clone().multiplyScalar((move === 'pedUp' ? 1 : -1) * Math.min(lat, P0.y - 0.1 + (move === 'pedUp' ? 9 : 0))); keys = two(P0, A, P0.clone().add(v), A.clone().add(v)); break; }
    case 'arcR': case 'arcL': { out.deg = Math.round(Math.min(120, 22 * dur * k)); const n = 5, sg = move === 'arcR' ? 1 : -1; keys = Array.from({ length: n }, (_, i) => K(i / (n - 1), arr(pose(az + (sg * out.deg * i) / (n - 1), D, h)), arr(A), mm)); break; }
    case 'tiltUp': case 'tiltDown': { const dy = 0.22 * frameW * (aspect >= 1 ? 9 / 16 : 16 / 9) * Math.min(1.4, k), a0 = A.clone().addScaledVector(up, move === 'tiltUp' ? -dy : dy); keys = two(P0, a0, P0, A); break; }
    case 'pan': { const a0 = A.clone().addScaledVector(right, -0.3 * frameW * Math.min(1.4, k)); keys = two(P0, a0, P0, A); break; }
    case 'zoomIn': { out.f1 = Math.round(mm * (1 + 0.12 * dur * k)); keys = two(P0, A, P0, A, mm, out.f1); break; }
    case 'zoomOut': { out.f1 = Math.max(14, Math.round(mm / (1 + 0.12 * dur * k))); keys = two(P0, A, P0, A, mm, out.f1); break; }
    case 'crash': { out.f1 = Math.round(mm * 2.6); const q = Math.min(0.5, 0.4 / dur); keys = [K(0, arr(P0), arr(A), mm), K(0.12, arr(P0), arr(A), mm), K(0.12 + q, arr(P0), arr(A), out.f1), K(1, arr(P0), arr(A), out.f1)]; break; }
    case 'dollyZoom': { out.D1 = D * 0.5; out.f1 = Math.round(mm * 0.5); keys = two(P0, A, pose(az, out.D1, h), A, mm, out.f1); break; }
    case 'whip': { const off = A.clone().sub(P0).applyAxisAngle(up, -1.25).add(P0), q = Math.min(0.5, 0.4 / dur); keys = [K(0, arr(P0), arr(off), mm), K(0.1, arr(P0), arr(off), mm), K(0.1 + q, arr(P0), arr(A), mm), K(1, arr(P0), arr(A), mm)]; break; }
    case 'lock': { keys = [K(0, arr(P0), arr(A), mm)]; break; }
    case 'pushTruck': { out.D1 = D / (1 + REEL.push * dur * k); const v = right.clone().multiplyScalar(lat * 0.7); keys = two(P0, A, pose(az, out.D1, h).add(v), A.clone().add(v)); break; }
    case 'hand': default: { out.D1 = D / (1 + REEL.push * dur * k); keys = two(P0, A, pose(az, out.D1, h), A); }
  }
  return { keys, info: out };
}

const azWord = (az) => { const a = ((az % 360) + 360) % 360, b = a > 180 ? 360 - a : a; return b < 15 ? 'straight in front' : b < 65 ? 'at the front three-quarter' : b < 115 ? 'square to the side' : b < 165 ? 'at the rear three-quarter' : 'straight behind'; };
/* frase em inglês no formato: mecanismo, números, velocidade, o que não muda, proibições dos movimentos vizinhos */
export function describeShot(i, dur) {
  const p = PART_EN[i.part] || 'car', n = (v) => v.toFixed(1), base = `The ${p} fills about ${Math.round(i.pct * 100)}% of the frame width; lens ${n(i.h)} m off the ground, ${azWord(i.az)}.`;
  const M = {
    push: `One continuous dolly in at constant speed, from ${n(i.D0)} m to ${n(i.D1)} m from the ${p}; field of view fixed. No zoom, no pan, no tilt, no rise.`,
    hand: `Handheld shoulder rig with slow operator breathing and small reframes, creeping in from ${n(i.D0)} m to ${n(i.D1)} m. Not stabilized, no gimbal float.`,
    pull: `One continuous dolly out at constant speed, from ${n(i.D0)} m to ${n(i.D1)} m from the ${p}; lens height never changes. No zoom, no crane, no drone pull-away.`,
    truckR: `Pure lateral travel to the right, ${n(i.lat)} m at constant speed, lens axis locked straight ahead. No pan, no arc, no zoom.`,
    truckL: `Pure lateral travel to the left, ${n(i.lat)} m at constant speed, lens axis locked straight ahead. No pan, no arc, no zoom.`,
    pedUp: `The whole camera rises straight up ${n(i.lat)} m at constant speed, lens level. No tilt, no zoom, no dolly.`,
    pedDown: `The whole camera sinks straight down ${n(i.lat)} m at constant speed, lens level. No tilt, no zoom, no dolly.`,
    arcR: `The camera arcs ${i.deg} degrees to the right around the ${p} on a constant ${n(i.D0)} m radius, keeping it centered at constant size. The car stays planted; no turntable effect, no zoom.`,
    arcL: `The camera arcs ${i.deg} degrees to the left around the ${p} on a constant ${n(i.D0)} m radius, keeping it centered at constant size. The car stays planted; no turntable effect, no zoom.`,
    tiltUp: `Camera position fixed; one smooth vertical rotation upward that lands on the ${p}. No travel, no crane, no zoom.`,
    tiltDown: `Camera position fixed; one smooth vertical rotation downward that lands on the ${p}. No travel, no crane, no zoom.`,
    pan: `Camera position fixed; one smooth horizontal rotation that lands on the ${p}. No travel, no arc, no zoom.`,
    zoomIn: `Locked camera; the only change is an even optical zoom in from ${i.mm} mm to ${i.f1} mm. No travel, no parallax.`,
    zoomOut: `Locked camera; the only change is an even optical zoom out from ${i.mm} mm to ${i.f1} mm. No travel, no parallax.`,
    crash: `Locked camera; hold, then one 0.4-second crash zoom in to ${i.f1} mm with a hard stop, then hold. No travel, no parallax.`,
    dollyZoom: `The camera dollies in from ${n(i.D0)} m to ${n(i.D1)} m while the lens zooms out in sync, so the ${p} keeps exactly the same size and the background stretches away.`,
    whip: `Hold off the subject, then one 0.4-second whip pan that lands on the ${p} and holds. A pure rotation; no travel.`,
    lock: `The camera is rigidly locked off for the whole shot. Nothing moves but light and reflections.`,
    pushTruck: `One continuous move: dolly in from ${n(i.D0)} m to ${n(i.D1)} m while drifting ${n(i.lat * 0.7)} m to the right, constant speed. No zoom.`,
  };
  return `${base} ${M[i.move] || M.push}`;
}

/* vocabulário extra para usar como take isolado (movimento 3x mais amplo que a mediana, para ler bem em 4 s) */
const G = (id, group, name, desc, spec, dur = 4) => ({ id, group, name, dur, lens: spec.mm || 50, token: id, desc, spec,
  build: (d, aspect) => shotKeys(spec, d, dur, aspect, 3).keys, cam: (d, aspect) => 'Camera: one phase and no others. ' + describeShot(shotKeys(spec, d, dur, aspect, 3).info, dur), shake: spec.move === 'hand' ? 1 : 0, ease: 'linear' });
MOVES.push(
  G('dolly_in', 'Dolly', 'Dolly in 3/4', 'Avanço reto em velocidade constante, lente fixa.', { part: 'carro', az: 35, h: 1.0, pct: 0.62, mm: 50, move: 'push' }),
  G('dolly_out', 'Dolly', 'Dolly out traseira', 'Recuo reto pela traseira, sem subir.', { part: 'traseira', az: 165, h: 0.9, pct: 0.75, mm: 50, move: 'pull' }),
  G('truck_d', 'Dolly', 'Truck à direita', 'Deslocamento lateral puro, eixo da lente travado.', { part: 'lateral', az: 90, h: 0.8, pct: 0.9, mm: 35, move: 'truckR' }),
  G('truck_e', 'Dolly', 'Truck à esquerda', 'O mesmo, para o outro lado.', { part: 'lateral', az: 90, h: 0.8, pct: 0.9, mm: 35, move: 'truckL' }),
  G('ped_up', 'Dolly', 'Pedestal subindo', 'A câmera sobe na vertical, lente nivelada.', { part: 'frente', az: 20, h: 0.5, pct: 0.7, mm: 50, move: 'pedUp' }),
  G('ped_down', 'Dolly', 'Pedestal descendo', 'A câmera desce na vertical até a altura da roda.', { part: 'frente', az: 20, h: 1.5, pct: 0.7, mm: 50, move: 'pedDown' }),
  G('arc_d', 'Órbita', 'Arco à direita', 'Trecho de órbita com raio e altura constantes.', { part: 'carro', az: 20, h: 1.0, pct: 0.7, mm: 40, move: 'arcR' }),
  G('arc_e', 'Órbita', 'Arco à esquerda', 'O mesmo arco, no sentido contrário.', { part: 'carro', az: 60, h: 1.0, pct: 0.7, mm: 40, move: 'arcL' }),
  G('tilt_up', 'Panorâmica', 'Tilt para cima', 'Câmera parada, rotação vertical da roda até o farol.', { part: 'farol', az: 40, h: 0.7, pct: 0.5, mm: 70, move: 'tiltUp' }),
  G('tilt_down', 'Panorâmica', 'Tilt para baixo', 'Câmera parada, rotação vertical do teto até a lateral.', { part: 'porta', az: 80, h: 1.3, pct: 0.6, mm: 70, move: 'tiltDown' }),
  G('pan', 'Panorâmica', 'Panorâmica', 'Câmera parada, rotação horizontal até o carro entrar no quadro.', { part: 'frente', az: 10, h: 1.0, pct: 0.6, mm: 50, move: 'pan' }),
  G('whip', 'Panorâmica', 'Whip pan', 'Chicote de 0,4 s que pousa no carro e segura.', { part: 'carro', az: 40, h: 1.0, pct: 0.7, mm: 40, move: 'whip' }, 3),
  G('zoom_in', 'Zoom', 'Zoom in', 'Só a lente fecha, sem paralaxe.', { part: 'frente', az: 25, h: 1.0, pct: 0.5, mm: 35, move: 'zoomIn' }),
  G('zoom_out', 'Zoom', 'Zoom out', 'Só a lente abre, a câmera não recua.', { part: 'farol', az: 35, h: 0.8, pct: 0.9, mm: 100, move: 'zoomOut' }),
  G('crash', 'Zoom', 'Crash zoom', 'Segura, fecha em 0,4 s e segura de novo.', { part: 'grade', az: 5, h: 0.7, pct: 0.3, mm: 35, move: 'crash' }, 3),
  G('dolly_zoom', 'Zoom', 'Dolly zoom', 'Avança e abre a lente junto: o carro fica do mesmo tamanho e o fundo estica.', { part: 'frente', az: 12, h: 0.9, pct: 0.6, mm: 85, move: 'dollyZoom' }, 5),
  G('handheld', 'Travada', 'Câmera na mão', 'Respiração do operador e pequenos reenquadramentos.', { part: 'carro', az: 50, h: 1.5, pct: 0.75, mm: 35, move: 'hand' }, 5),
);

/* gerador com semente, para repetir a mesma variação */
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const pickFrom = (r, list) => list[Math.floor(r() * list.length)];
const shuffle = (r, list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function sampleMove(r, mix = REEL.mix) { let x = r(); for (const [m, p] of Object.entries(mix)) { if ((x -= p) <= 0) return m === 'truck' ? (r() < 0.5 ? 'truckR' : 'truckL') : m === 'arc' ? (r() < 0.5 ? 'arcR' : 'arcL') : m === 'combo' ? 'pushTruck' : m; } return 'push'; }
const DETAILS = [['roda', 75, 0.4, 0.8, 85], ['farol', 35, 0.7, 0.75, 85], ['grade', 5, 0.6, 0.8, 70], ['lanterna', 150, 0.8, 0.75, 85], ['retrovisor', 60, 1.1, 0.6, 100], ['rodat', 105, 0.4, 0.8, 85], ['capo', 20, 1.5, 0.9, 50], ['placa', 180, 0.6, 0.6, 85], ['porta', 90, 0.9, 0.85, 70]];
const det = (name) => { const [part, az, h, pct, mm] = DETAILS.find((x) => x[0] === name); return { part, az, h, pct, mm }; };
const WIDE = [{ part: 'carro', az: 35, h: 1.0, pct: 0.62, mm: 35 }, { part: 'carro', az: 90, h: 0.8, pct: 0.8, mm: 50 }, { part: 'carro', az: 145, h: 1.0, pct: 0.62, mm: 35 }, { part: 'traseira', az: 180, h: 0.9, pct: 0.6, mm: 50 }, { part: 'frente', az: 0, h: 0.8, pct: 0.6, mm: 50 }, { part: 'carro', az: 40, h: 2.6, pct: 0.7, mm: 35 }, { part: 'carro', az: 25, h: 0.3, pct: 0.7, mm: 28 }];

/* Estilos: cada um devolve a lista de planos (parte, ângulo, movimento, duração em batidas) */
export const STYLES = [
  { id: 'beat', name: 'Detalhes no beat', ref: 'M03', k: 1.6, desc: 'Macros de detalhe cortando a cada duas batidas e um plano aberto no fim.',
    plan: (r) => [...shuffle(r, DETAILS.map((x) => x[0])).slice(0, 8).map((n) => ({ ...det(n), move: sampleMove(r), beats: 2 })), { ...WIDE[0], move: 'pull', beats: 4 }] },
  { id: 'catalogo', name: 'Catálogo', ref: 'M04', k: 1, desc: 'Vistas limpas na altura do olho, quase tudo push in lento, como nos reels de estúdio claro.',
    plan: (r) => { const mix = { push: 0.58, pull: 0.16, lock: 0.06, truck: 0.1, arc: 0.04, combo: 0.06 }; return [WIDE[0], WIDE[1], det('roda'), WIDE[2], WIDE[3], det('lanterna'), WIDE[4], det('farol'), WIDE[5]].map((v) => ({ ...v, move: sampleMove(r, mix), beats: 3 })); } },
  { id: 'revelacao', name: 'Revelação no escuro', ref: 'M01', k: 1.3, desc: 'Detalhes lentos, um de cada vez, até o carro inteiro aparecer.',
    plan: (r) => [...shuffle(r, ['farol', 'roda', 'lanterna', 'grade', 'retrovisor']).slice(0, 4).map((n, i) => ({ ...det(n), move: ['push', 'truckR', 'pull', 'truckL'][i], beats: 4 })), { ...WIDE[6], move: 'pedUp', beats: 4 }, { ...WIDE[0], move: 'pull', beats: 8 }] },
  { id: 'giro', name: 'Giro em volta do carro', ref: 'M06', k: 1.4, desc: 'Arcos encadeados no mesmo sentido, trocando de altura a cada corte.',
    plan: (r) => { const dir = r() < 0.5 ? 'arcR' : 'arcL', sg = dir === 'arcR' ? 1 : -1, a0 = Math.floor(r() * 6) * 30; return [0, 1, 2, 3, 4, 5].map((i) => ({ part: 'carro', az: a0 + sg * i * 60, h: [0.4, 1.2, 2.4][i % 3], pct: [0.8, 0.68, 0.6][i % 3], mm: [28, 40, 35][i % 3], move: dir, beats: 3 })); } },
  { id: 'acao', name: 'Ação e velocidade', ref: 'M11', k: 3, desc: 'Planos de uma batida, whip pans, crash zoom e câmera baixa.',
    plan: (r) => [{ ...WIDE[6], move: 'whip', beats: 2 }, ...shuffle(r, DETAILS.map((x) => x[0])).slice(0, 6).map((n) => ({ ...det(n), move: pickFrom(r, ['push', 'truckR', 'truckL', 'crash', 'arcR', 'hand']), beats: pickFrom(r, [1, 1, 2]) })), { ...WIDE[1], h: 0.3, move: 'truckR', beats: 2 }, { ...WIDE[4], move: 'crash', beats: 2 }, { ...WIDE[0], move: 'pull', beats: 3 }] },
  { id: 'marca', name: 'Filme de marca', ref: 'M13', k: 1, desc: 'Poucos planos longos: grua, dolly zoom, travelling e uma hero travada.',
    plan: (r) => [{ ...WIDE[6], move: 'pedUp', beats: 8 }, { part: 'frente', az: 10, h: 0.9, pct: 0.6, mm: 85, move: 'dollyZoom', beats: 8 }, { ...WIDE[1], move: r() < 0.5 ? 'truckR' : 'truckL', beats: 8 }, { ...det(pickFrom(r, ['farol', 'roda', 'lanterna'])), move: 'push', beats: 6 }, { ...WIDE[0], move: 'lock', beats: 6 }] },
  { id: 'corrida', name: 'Corrida: silhueta e pista', ref: 'take de 05/10', k: 1, aspect: '16:9', desc: 'Alterna o estúdio laranja em silhueta com a pista no fim de tarde: macros lentos de lanterna e roda, perfis parados com o contorno de luz no chão e planos colados no carro em movimento. Fecha no estúdio escuro, de frente e de trás.',
    plan: () => [
      { part: 'frente', az: 2, h: 0.45, pct: 0.4, mm: 85, move: 'push', beats: 8, studio: 'pista', drive: true },
      { part: 'frente', az: 0, h: 0.9, pct: 0.5, mm: 50, move: 'push', beats: 6, studio: 'silhueta' },
      { part: 'lanterna', az: 150, h: 0.7, pct: 0.9, mm: 100, move: 'truckR', beats: 6, studio: 'silhueta' },
      { part: 'lateral', az: 90, h: 0.6, pct: 0.8, mm: 50, move: 'truckL', beats: 8, studio: 'silhueta' },
      { part: 'roda', az: 70, h: 0.35, pct: 0.8, mm: 85, move: 'push', beats: 5, studio: 'pista', drive: true },
      { part: 'traseira', az: 180, h: 0.8, pct: 0.75, mm: 50, move: 'pedUp', beats: 6, studio: 'silhueta' },
      { part: 'retrovisor', az: 30, h: 1.0, pct: 0.6, mm: 35, move: 'hand', beats: 5, studio: 'pista', drive: true },
      { part: 'carro', az: 25, h: 0.5, pct: 0.7, mm: 35, move: 'pull', beats: 6, studio: 'pista', drive: true },
      { part: 'traseira', az: 165, h: 0.5, pct: 0.7, mm: 28, move: 'truckR', beats: 5, studio: 'pista', drive: true },
      { part: 'lateral', az: 100, h: 0.25, pct: 0.9, mm: 24, move: 'truckR', beats: 4, studio: 'pista', drive: true },
      { part: 'lateral', az: 90, h: 0.6, pct: 0.8, mm: 50, move: 'lock', beats: 5, studio: 'silhueta' },
      { part: 'carro', az: 20, h: 0.8, pct: 0.62, mm: 50, move: 'arcR', beats: 10, studio: 'vitrine' },
      { part: 'traseira', az: 180, h: 0.9, pct: 0.7, mm: 50, move: 'push', beats: 6, studio: 'vitrine' },
    ] },
  { id: 'sorteio', name: 'Sorteio pela biblioteca', ref: '81 reels', k: 1, desc: 'Nove planos sorteados pela distribuição medida: tipo de movimento, duração e alternância entre aberto e detalhe.',
    plan: (r) => { const out = [{ ...pickFrom(r, WIDE), move: sampleMove(r), beats: 3 }], ds = shuffle(r, DETAILS.map((x) => x[0])); for (let i = 1; i < REEL.shots - 1; i++) out.push({ ...(i % 3 === 0 ? pickFrom(r, WIDE) : det(ds[i % ds.length])), move: sampleMove(r), beats: pickFrom(r, [2, 2, 3, 3, 3, 4]) }); out.push({ ...WIDE[0], move: 'pull', beats: 4 }); return out; } },
  { id: 'driftloja', name: 'Drift na loja em FPV', ref: 'FPV + pista em anel', k: 1.4, fpv: true, aspect: '9:16', act: 'car_anel_drift', studio0: 'loja', desc: 'O carro faz uma volta de drift na pista em anel da Loja GO-X enquanto a câmera corta entre trechos de voo FPV e planos colados na roda e na traseira. A câmera viaja junto com o carro.',
    plan: () => [{ fpv: 'fpv_passagem', a: 0.05, b: 0.5, beats: 4 }, { part: 'roda', az: 70, h: 0.3, pct: 0.8, mm: 24, move: 'hand', beats: 3 }, { fpv: 'fpv_roda', a: 0.1, b: 0.6, beats: 4 }, { part: 'traseira', az: 165, h: 0.5, pct: 0.7, mm: 24, move: 'truckR', beats: 3 }, { fpv: 'fpv_mergulho', a: 0.2, b: 0.8, beats: 5 }, { part: 'carro', az: 30, h: 0.4, pct: 0.75, mm: 28, move: 'arcR', beats: 3 }, { fpv: 'fpv_espiral', a: 0.3, b: 0.9, beats: 6 }] },
  { id: 'fpvcortes', name: 'FPV em cortes', ref: 'FPV', k: 1, fpv: true, desc: 'Trechos de dois segundos de voos FPV diferentes, colados no beat.',
    plan: (r) => shuffle(r, MOVES.filter((m) => m.group === 'FPV' && m.id !== 'fpv_janela' && !m.figure).map((m) => m.id)).slice(0, 5).map((id) => { const a = 0.08 + r() * 0.5; return { fpv: id, a, b: Math.min(0.98, a + 0.3), beats: 4 }; }) },
];

export class Sequence {
  constructor(shots) { this.shots = shots; this.dur = shots.reduce((s, x) => s + x.dur, 0); let t = 0; for (const s of shots) { s.start = t; t += s.dur; } this.cur = 0; }
  get keys() { return this.shots.map((s) => ({ t: s.start / this.dur, f: s.take.keys[0].f })); }
  apply(cam, t, aspect) {
    const time = THREE.MathUtils.clamp(t, 0, 0.99999) * this.dur; let i = 0; while (i < this.shots.length - 1 && time >= this.shots[i + 1].start) i++;
    const s = this.shots[i], u = (time - s.start) / s.dur; this.cur = i; s.take.apply(cam, s.a + (s.b - s.a) * u, aspect, time);
  }
}
/* combinação montada pelo usuário: uma fila de movimentos inteiros (câmera, FPV, carro, rig), cada um com a sua duração, emendados com corte seco.
   O que cada movimento pede do carro (andar, manobra própria, portas, câmera presa nele) vale só durante o plano dele: o laço chama seek(t)
   no começo do quadro e lê car, drive, follow, ring, parts e hideFig como em qualquer take */
export class MoveSequence extends Sequence {
  constructor(shots) { super(shots); this._i = 0; this._u = 0; this.custom = true; }
  seek(t) { const time = THREE.MathUtils.clamp(t, 0, 0.99999) * this.dur; let i = 0; while (i < this.shots.length - 1 && time >= this.shots[i + 1].start) i++; this._i = i; this._u = (time - this.shots[i].start) / this.shots[i].dur; }
  get sh() { return this.shots[this._i]; }
  get car() { const s = this.sh; return s.mv.car ? (t, dd) => s.mv.car(this._u, dd) : null; }
  get drive() { return this.sh.mv.drive || 0; }
  get follow() { return !!this.sh.mv.follow; }
  get ring() { const s = this.sh, r = s.mv.ring; return r == null ? null : (s.start + r * s.dur) / this.dur; }
  get parts() { const s = this.sh; return s.mv.parts ? () => s.mv.parts(this._u) : null; }
  get hideFig() { return !!this.sh.mv.hideFig; }
  get planned() { return !!this.sh.planned; }
}
export function buildMoveSequence(items, d, aspect, plan) {
  const shots = [];
  for (const it of items) {
    const mv = MOVES.find((m) => m.id === it.move); if (!mv) continue; const keys = mv.build(d, aspect); if (!keys.length) continue;
    const dur = Math.max(0.5, Math.min(120, +it.dur || mv.dur)); let take = new Take(keys, mv.ease || 'suave'), planned = !!mv.dense; take.dense = !!mv.dense;
    if (plan) { const sk = plan(take, mv, dur); if (sk) { planned = true; if (sk.keys) { take = new Take(sk.keys, 'linear'); take.dense = true; } } }
    if (mv.shake) take.shake = mv.shake; if (mv.vib) take.vib = mv.vib;
    let text = mv.desc || mv.name; try { if (typeof mv.cam === 'function') text = String(mv.cam(d) || text).replace(/^Camera:\s*/, ''); } catch (e) { /* fica a descrição */ }
    shots.push({ take, a: 0, b: 1, dur, mv, planned, drive: !!mv.drive, studio: null, label: mv.name, pt: `${mv.group} · ${mv.name}`, text });
  }
  return shots.length ? new MoveSequence(shots) : null;
}
export function buildSequence(style, d, aspect, { seed = 1, bpm = REEL.bpm, k = 1, lens = 0 } = {}) {
  const r = rng(seed + style.id.length * 97), beat = 60 / bpm, plan = style.plan(r), side0 = d.side || 1;
  const shots = plan.map((p, i) => {
    const dur = p.beats * beat;
    if (p.fpv) { const mv = MOVES.find((m) => m.id === p.fpv); return { take: new Take(mv.build(d, aspect), 'linear'), a: p.a, b: p.b, dur, label: mv.name, text: `A two-second piece of an FPV drone flight (${mv.name}); constant forward motion, banking into turns.`, pt: `voo FPV · ${mv.name}` }; }
    // alterna o lado do carro entre planos para variar, mantendo o manequim do lado original
    const dd = { ...d, side: p.part === 'figura' ? side0 : (i % 4 === 3 ? -side0 : side0) }, res = shotKeys(lens ? { ...p, mm: lens } : p, dd, dur, aspect, (style.k || 1) * k), take = new Take(res.keys, 'linear');
    if (p.move === 'hand') take.shake = 1;
    return { take, a: 0, b: 1, dur, drive: !!p.drive, studio: p.studio || null, label: `${PART_PT[p.part]} · ${MOVE_PT[p.move]}`, text: (p.drive ? 'On the track, the car driving at constant speed, wheels spinning, ground and background streaming past. ' : p.studio ? 'In the studio, the car parked. ' : '') + describeShot(res.info, dur), pt: `${p.drive ? 'pista · ' : p.studio === 'silhueta' ? 'silhueta · ' : ''}${PART_PT[p.part]} · ${MOVE_PT[p.move]} · ${res.info.mm} mm` };
  });
  return new Sequence(shots);
}
export function describeSequence(seq) {
  const lines = seq.shots.map((s, i) => `Shot ${i + 1} (${s.start.toFixed(1)}–${(s.start + s.dur).toFixed(1)} s): ${s.text}`);
  const moving = seq.shots.some((s) => s.drive);
  return `Camera: ${seq.shots.length} shots joined by hard cuts, ${seq.dur.toFixed(1)} s in total. ${moving ? 'The car is parked and still in the studio shots and driving at constant speed in the track shots; inside each shot the camera moves at constant speed relative to the car.' : 'The car is parked and completely still in every shot; only the camera moves, at constant speed inside each shot.'}\n${lines.join('\n')}`;
}
````

## `src/figure.js`

````js
// Manequim articulado no padrão da biblioteca de poses da GO-X: corpo branco brilhante sem rosto,
// camiseta de tricô azul-marinho, calça preta, tênis branco. Olha para +Z; o lado esquerdo dele é +X.
// Rotações em graus; em X, negativo leva o membro para a frente.
import * as THREE from 'three';

const D = THREE.MathUtils.degToRad;
const DIM = { hip: 0.94, torso: 0.52, neck: 0.085, head: 0.1, sh: 0.2, upper: 0.3, fore: 0.27, hipw: 0.095, thigh: 0.45, shin: 0.44, foot: 0.25 };

/* arm: [frente/trás, giro, abre, cotovelo] · leg: [frente/trás, abre, joelho] · spine: [inclina, gira, tomba] · head: [baixa, vira] */
const A = (sx = 0, sy = 0, sz = 0, el = 0) => [sx, sy, sz, el], Lg = (hx = 0, hz = 0, kn = 0) => [hx, hz, kn];
const X = A(-22, -80, 8, -98), X2 = A(-34, -80, 8, -96), POCKET = A(12, 0, 9, -34), LOOSE = A(3, 0, 6, -6); // braços cruzados, mão no bolso, solto
/* campos de posição: at = âncora em volta do carro · along = deslocamento padrão ao longo do carro · gap = folga da lataria · cube = senta em um cubo */
export const POSES = [
  { id: 'encostado', name: 'Encostado na porta', ref: 'R25', at: 'lado', lean: true, en: 'leaning back against the side of the car, relaxed, arms loose',
    tilt: -7, armL: A(8, 0, 7, -12), armR: A(-6, 0, 7, -28), legL: Lg(-6, 3, 4), legR: Lg(-30, 3, 52), spine: [3, 0, 0], head: [0, 12] },
  { id: 'paralama', name: 'Encostado no para-lama, braços cruzados', ref: 'R16', at: 'lado', lean: true, along: 0.72, en: 'leaning back against the front fender with arms crossed and ankles crossed, looking off to the side',
    tilt: -8, armL: X, armR: X2, legL: Lg(-8, 3, 2), legR: Lg(-16, -7, 8), spine: [2, 0, 0], head: [0, 30] },
  { id: 'cotovelo', name: 'Cotovelo no carro', ref: 'R01', at: 'lado', lean: true, along: 0.7, en: 'leaning on the car with one elbow propped on the bodywork, other hand in the pocket, ankles crossed',
    tilt: -6, armL: POCKET, armR: A(38, 0, 42, -92), legL: Lg(-8, 3, 2), legR: Lg(-16, -7, 8), spine: [2, 0, 3], head: [0, 18] },
  { id: 'bolsosenc', name: 'Encostado, mãos nos bolsos', ref: 'R34', at: 'lado', lean: true, along: 0.2, en: 'leaning back against the car with both hands in the pockets, one knee bent, head turned away',
    tilt: -9, armL: POCKET, armR: POCKET, legL: Lg(-6, 3, 4), legR: Lg(-30, 3, 52), spine: [2, 0, 0], head: [0, -28] },
  { id: 'cruzados', name: 'Braços cruzados ao lado', ref: 'P02', at: 'lado', en: 'standing beside the car with arms crossed, weight on one leg',
    armL: X, armR: X2, legL: Lg(0, 4, 0), legR: Lg(-4, 6, 6), spine: [-2, 0, 0], head: [0, 0] },
  { id: 'frente', name: 'Braços cruzados à frente', ref: 'R36', at: 'frente', en: 'standing in front of the car, arms crossed, the car head-on behind',
    armL: X, armR: X2, legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [-2, 0, 0], head: [0, 0] },
  { id: 'capo', name: 'Sentado no capô', ref: 'R28', at: 'capo', seat: true, en: 'sitting back against the front edge of the hood with arms crossed',
    armL: X, armR: X2, legL: Lg(-38, 5, 34), legR: Lg(-50, 5, 62), spine: [4, 0, 0], head: [0, 0] },
  { id: 'capoolha', name: 'No capô, olhando para cima', ref: 'R32', at: 'capo', seat: true, en: 'leaning back on the front of the hood, one hand in the pocket, the other resting on the hood, looking up',
    armL: POCKET, armR: A(34, 0, 26, -8), legL: Lg(-36, 5, 30), legR: Lg(-48, 5, 58), spine: [-6, 0, 0], head: [-30, 0] },
  { id: 'debrucado', name: 'Debruçado no capô', ref: 'R09', at: 'porta', face: 'car', along: 0.62, gap: 0.24, en: 'bent forward over the hood from the side of the car, forearms crossed on the bodywork, looking at the camera',
    armL: A(-58, -62, 10, -92), armR: A(-66, -62, 10, -90), legL: Lg(14, 4, 0), legR: Lg(22, 4, 6), spine: [40, 0, 0], head: [-24, 0] },
  { id: 'bolsos', name: 'Mãos nos bolsos', ref: 'S01', at: 'lado', en: 'standing beside the car with both hands in the pockets',
    armL: POCKET, armR: POCKET, legL: Lg(0, 5, 0), legR: Lg(-3, 6, 4), spine: [-1, 0, 0], head: [0, -8] },
  { id: 'relogio', name: 'Olhando o relógio', ref: 'E06', at: 'lado', en: 'standing beside the car checking the wristwatch, head down',
    armL: A(-48, -62, 6, -104), armR: A(-40, -58, 6, -112), legL: Lg(0, 4, 0), legR: Lg(-3, 5, 4), spine: [4, 0, 0], head: [26, -14] },
  { id: 'apresenta', name: 'Apresentando o carro', ref: 'M03', at: 'frente34', en: 'standing at the front corner of the car, one open palm presenting it',
    armL: A(-8, 0, 72, -14), armR: POCKET, legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [0, 8, 0], head: [0, 20] },
  { id: 'aponta', name: 'Apontando para o carro', ref: 'M01', at: 'frente34', en: 'pointing at the car with one arm extended, other hand in the pocket',
    armL: A(-30, 0, 84, -4), armR: POCKET, legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [0, 10, 0], head: [0, 28] },
  { id: 'apontacam', name: 'Apontando para a câmera', ref: 'E3', at: 'longe', en: 'standing in front of the car pointing straight at the camera, other hand in the pocket',
    armL: POCKET, armR: A(-78, 0, 6, -8), legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [3, 0, 0], head: [4, 0] },
  { id: 'teto', name: 'Mão no teto', ref: 'R10', at: 'porta', en: 'standing at the door with one hand resting on the roof',
    armL: A(-20, 0, 104, -22), armR: A(10, 0, 8, -30), legL: Lg(0, 4, 0), legR: Lg(-10, 4, 18), spine: [0, 0, -4], head: [0, 24] },
  { id: 'macaneta', name: 'Abrindo a porta', ref: 'R14', at: 'porta', face: 'car', en: 'facing the door, one hand on the door handle',
    armL: A(-52, 0, 6, -30), armR: A(6, 0, 7, -16), legL: Lg(-10, 3, 8), legR: Lg(12, 3, 6), spine: [8, 0, 0], head: [10, 0] },
  { id: 'portamalas', name: 'Sentado no porta-malas', ref: 'R17', at: 'traseira', seat: true, en: 'sitting on the rear edge of the car, hands resting on the knees',
    armL: A(-34, 0, 8, -40), armR: A(-34, 0, 8, -40), legL: Lg(-62, 6, 66), legR: Lg(-52, 6, 50), spine: [10, 0, 0], head: [0, 0] },
  { id: 'agachado', name: 'Agachado na roda', ref: '', at: 'roda', crouch: true, en: 'crouching next to the front wheel, one forearm resting on the knee',
    armL: A(-58, 0, 6, -40), armR: A(-70, 0, 10, -22), legL: Lg(-104, 8, 132), legR: Lg(-88, 10, 128), spine: [22, 0, 0], head: [-10, 0] },
  { id: 'andando', name: 'Andando para a câmera', ref: 'E07', at: 'longe', en: 'walking away from the car toward the camera, one hand in the pocket',
    armL: A(22, 0, 6, -18), armR: A(8, 0, 8, -36), legL: Lg(-24, 2, 8), legR: Lg(20, 2, 26), spine: [-2, -4, 0], head: [0, 0] },
  { id: 'telefone', name: 'Andando ao telefone', ref: 'R31', at: 'longe', en: 'walking toward the camera talking on the phone, the other arm hanging as if carrying a bag',
    armL: A(-30, -40, 24, -148), armR: A(10, 0, 9, -10), legL: Lg(-24, 2, 8), legR: Lg(20, 2, 26), spine: [-2, 0, 0], head: [4, 8] },
  { id: 'chegando', name: 'Chegando no carro', ref: 'R02', at: 'longe', face: 'car', en: 'walking toward the car, seen from behind',
    armL: A(-20, 0, 6, -16), armR: A(22, 0, 6, -18), legL: Lg(20, 2, 26), legR: Lg(-24, 2, 8), spine: [-2, 4, 0], head: [0, 0] },
  { id: 'correndo', name: 'Correndo para o carro', ref: 'R27', at: 'longe', face: 'car', en: 'running toward the car, seen from behind',
    armL: A(-46, 0, 8, -92), armR: A(40, 0, 8, -84), legL: Lg(34, 2, 86), legR: Lg(-52, 2, 34), spine: [14, 0, 0], head: [-6, 0] },
  { id: 'costas', name: 'De costas, olhando o carro', ref: 'C04', at: 'longe', face: 'car', en: 'standing still with the back to the camera, looking at the car',
    armL: A(4, 0, 6, -8), armR: A(4, 0, 6, -8), legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [0, 0, 0], head: [0, 0] },
  { id: 'pensando', name: 'Sentado, mão no queixo', ref: 'R33', at: 'longe', cube: true, en: 'sitting on a low block, elbow on the knee and hand on the chin, thinking, the car behind',
    armL: A(-62, -24, 4, -128), armR: A(-42, -20, 6, -58), legL: Lg(-90, 7, 88), legR: Lg(-84, 9, 82), spine: [20, 0, 0], head: [6, -10] },
  { id: 'cubo', name: 'Sentado no cubo', ref: 'E2', at: 'longe', cube: true, en: 'sitting on a low block, forearms resting on the knees, the car behind',
    armL: A(-40, -14, 8, -46), armR: A(-40, -14, 8, -46), legL: Lg(-90, 9, 88), legR: Lg(-86, 9, 84), spine: [10, 0, 0], head: [0, 0] },
  { id: 'dedo', name: 'Dedo para cima', ref: 'M05', at: 'frente34', en: 'standing at the front corner of the car, one hand raised with the index finger up, making a point',
    armL: A(-24, 0, 34, -126), armR: LOOSE, legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [0, 6, 0], head: [0, 10] },
  { id: 'oferece', name: 'Duas palmas para cima', ref: 'M06', at: 'frente34', en: 'standing at the front corner of the car with both palms up in front of the body, offering',
    armL: A(-12, 24, 8, -88), armR: A(-12, 24, 8, -88), legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [2, 0, 0], head: [4, 0] },
  { id: 'aperto', name: 'Mão estendida', ref: 'M07', at: 'frente34', en: 'standing at the front corner of the car with one hand extended for a handshake',
    armL: LOOSE, armR: A(-52, 0, 6, -26), legL: Lg(0, 5, 0), legR: Lg(-6, 5, 4), spine: [4, 0, 0], head: [0, 0] },
  { id: 'comemora', name: 'Punho fechado, comemorando', ref: 'M08', at: 'frente34', en: 'standing at the front corner of the car with one fist raised, celebrating',
    armL: LOOSE, armR: A(-28, 0, 58, -128), legL: Lg(0, 6, 0), legR: Lg(0, 6, 0), spine: [-3, 0, 0], head: [-6, 0] },
  { id: 'gola', name: 'Ajustando a gola', ref: 'P05', at: 'lado', en: 'standing beside the car adjusting the collar with one hand, the other hand in the pocket',
    armL: A(-50, -52, 10, -138), armR: POCKET, legL: Lg(0, 4, 0), legR: Lg(-3, 5, 4), spine: [0, 0, 0], head: [0, -10] },
  { id: 'maosjuntas', name: 'Mãos juntas à frente', ref: 'P03', at: 'lado', en: 'standing beside the car with hands clasped low in front of the body',
    armL: A(-20, -38, 5, -42), armR: A(-20, -38, 5, -42), legL: Lg(0, 5, 0), legR: Lg(0, 5, 0), spine: [0, 0, 0], head: [0, 0] },
  { id: 'noteto', name: 'Em pé no teto', ref: '', at: 'emcima', en: 'standing on the roof of the moving car with both arms raised, celebrating',
    armL: A(-18, 0, 126, -36), armR: A(-18, 0, 126, -36), legL: Lg(0, 12, 0), legR: Lg(0, 12, 0), spine: [-4, 0, 0], head: [-8, 0] },
  { id: 'volante', name: 'Ao volante', ref: 'R11', at: 'dentro', seat: true, en: 'sitting in the driver seat with one hand on the steering wheel',
    armL: A(-62, 0, 4, -34), armR: A(-30, 0, 8, -60), legL: Lg(-78, 4, 62), legR: Lg(-74, 4, 56), spine: [-12, 0, 0], head: [0, 0] },
  { id: 'solto', name: 'Em pé, braços soltos', ref: 'C01', at: 'lado', en: 'standing beside the car, arms loose at the sides',
    armL: LOOSE, armR: LOOSE, legL: Lg(0, 4, 0), legR: Lg(0, 4, 0), spine: [0, 0, 0], head: [0, 0] },
];

/* malha de tricô para o relevo da camiseta */
function knitTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 64, 64); x.lineWidth = 2.2; x.lineCap = 'round';
  for (let cx = 0; cx < 64; cx += 8) for (let cy = -4; cy < 68; cy += 6) { x.strokeStyle = '#c8c8c8'; x.beginPath(); x.moveTo(cx + 1, cy); x.lineTo(cx + 4, cy + 4); x.lineTo(cx + 7, cy); x.stroke(); x.strokeStyle = '#4a4a4a'; x.beginPath(); x.moveTo(cx, cy + 3); x.lineTo(cx, cy + 5); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function logoTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#c9cdd6'; x.font = '700 44px "Oxanium", "Barlow Semi Condensed", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('XGOX', 128, 35);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildFigure() {
  const knit = knitTexture();
  const M = {
    skin: new THREE.MeshPhysicalMaterial({ color: 0xf0f0f3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.14 }),
    top: new THREE.MeshStandardMaterial({ color: 0x18234a, roughness: 0.96, bumpMap: knit, bumpScale: 1.4 }),
    legs: new THREE.MeshStandardMaterial({ color: 0x0f0f12, roughness: 0.86 }), shoe: new THREE.MeshStandardMaterial({ color: 0xf5f5f3, roughness: 0.48 }),
    cube: new THREE.MeshStandardMaterial({ color: 0x161c2c, roughness: 0.55 }),
  };
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.userData.role = 'figure'; return m; };
  const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  /* segmento que desce a partir da junta: tronco de cone com as pontas arredondadas */
  const seg = (r0, r1, len, mat) => { const g = new THREE.Group(); g.add(at(mesh(new THREE.CylinderGeometry(r0, r1, len, 18, 1, true), mat), 0, -len / 2, 0), mesh(new THREE.SphereGeometry(r0, 18, 12), mat), at(mesh(new THREE.SphereGeometry(r1, 16, 10), mat), 0, -len, 0)); return g; };
  const J = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'XYZ'; parent.add(g); return g; };
  const V = (r, y) => new THREE.Vector2(r, y);
  const hips = J(body, 0, DIM.hip, 0);
  const pelvis = mesh(new THREE.SphereGeometry(1, 20, 14), M.legs); pelvis.scale.set(0.168, 0.135, 0.118); pelvis.position.y = -0.03; hips.add(pelvis);
  const spine = J(hips, 0, 0.04, 0);
  // tronco atlético: cintura fina, peito e ombros largos
  const torso = mesh(new THREE.LatheGeometry([V(0.02, -0.04), V(0.142, -0.035), V(0.152, 0), V(0.148, 0.1), V(0.168, 0.24), V(0.196, 0.35), V(0.2, 0.42), V(0.172, 0.485), V(0.08, 0.522), V(0.05, 0.532)], 30), M.top); torso.scale.set(1, 1, 0.64); spine.add(torso);
  knit.repeat.set(20, 14);
  const hem = mesh(new THREE.TorusGeometry(0.15, 0.011, 8, 30).rotateX(Math.PI / 2), M.top); hem.scale.set(1, 1, 0.64); hem.position.y = -0.03; spine.add(hem);
  const collar = mesh(new THREE.TorusGeometry(0.06, 0.011, 8, 24).rotateX(Math.PI / 2), M.top); collar.scale.set(1, 1, 0.8); collar.position.y = 0.525; spine.add(collar);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.084, 0.021), new THREE.MeshStandardMaterial({ map: logoTexture(), transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  logo.position.set(0.086, 0.372, 0.1165); logo.rotation.set(-0.06, 0.34, 0); logo.userData.decal = true; spine.add(logo);
  const neck = J(spine, 0, DIM.torso, 0); neck.add(at(mesh(new THREE.CylinderGeometry(0.047, 0.053, 0.13, 16), M.skin), 0, 0.04, 0));
  // cabeça em ovo: crânio largo, queixo estreito, sem rosto
  const head = J(neck, 0, DIM.neck + 0.115, 0);
  const egg = []; for (let i = 0; i <= 22; i++) { const t = (i / 22) * Math.PI, c = -Math.cos(t); egg.push(V(Math.max(0.0005, 0.094 * Math.sin(t) * (1 + 0.15 * c)), c * 0.128)); }
  const hm = mesh(new THREE.LatheGeometry(egg, 30), M.skin); hm.scale.set(0.96, 1, 1.1); hm.position.z = 0.008; head.add(hm);
  const limb = (side) => {
    const sh = J(spine, side * DIM.sh, DIM.torso - 0.065, 0);
    sh.add(mesh(new THREE.SphereGeometry(0.074, 18, 14), M.top)); // deltoide por baixo da manga
    const sleeve = seg(0.064, 0.058, 0.15, M.top); sh.add(sleeve); sh.add(at(mesh(new THREE.TorusGeometry(0.057, 0.008, 6, 20).rotateX(Math.PI / 2), M.top), 0, -0.155, 0));
    const bi = seg(0.053, 0.044, DIM.upper - 0.1, M.skin); bi.position.y = -0.1; sh.add(bi);
    const el = J(sh, 0, -DIM.upper, 0); el.add(seg(0.045, 0.031, DIM.fore, M.skin));
    const hand = mesh(new THREE.SphereGeometry(1, 14, 10), M.skin); hand.scale.set(0.04, 0.082, 0.021); hand.position.y = -DIM.fore - 0.07; el.add(hand);
    const thumb = mesh(new THREE.CapsuleGeometry(0.011, 0.04, 4, 8), M.skin); thumb.position.set(-side * 0.03, -DIM.fore - 0.05, 0.012); thumb.rotation.z = -side * 0.5; el.add(thumb);
    const hp = J(hips, side * DIM.hipw, -0.02, 0); hp.add(seg(0.09, 0.066, DIM.thigh, M.legs));
    const kn = J(hp, 0, -DIM.thigh, 0); kn.add(seg(0.064, 0.05, DIM.shin - 0.03, M.legs));
    const ft = J(kn, 0, -DIM.shin, 0);
    const shoe = mesh(new THREE.CapsuleGeometry(0.047, DIM.foot - 0.094, 6, 14).rotateX(Math.PI / 2), M.shoe); shoe.scale.set(1, 0.82, 1); shoe.position.set(0, 0.004, 0.068); ft.add(shoe);
    const sole = mesh(new THREE.CapsuleGeometry(0.049, DIM.foot - 0.098, 4, 12).rotateX(Math.PI / 2), M.shoe); sole.scale.set(1.03, 0.3, 1.03); sole.position.set(0, -0.03, 0.068); ft.add(sole);
    return { sh, el, hp, kn, ft };
  };
  const L = limb(1), R = limb(-1);
  const cube = mesh(new THREE.BoxGeometry(0.5, 1, 0.5), M.cube); cube.receiveShadow = true; cube.visible = false; root.add(cube);
  const fig = { root, body, hips, spine, neck, head, L, R, M, logo, cube, pose: null, uniform: true };

  fig.setPose = (p0, mirror = fig.mirror, legScale = 1) => {
    fig.pose = p0; fig.mirror = !!mirror;
    // espelhado: troca os lados e inverte giros, para o gesto apontar para o carro dos dois lados
    const p = mirror ? { ...p0, armL: p0.armR, armR: p0.armL, legL: p0.legR, legR: p0.legL, spine: [p0.spine[0], -p0.spine[1], -p0.spine[2]], head: [p0.head[0], -p0.head[1]] } : p0;
    const sc = (l) => [l[0] * legScale, l[1], l[2] * legScale];
    const arm = (j, a, side) => { j.sh.rotation.set(D(a[0]), D(a[1]) * side, D(a[2]) * side); j.el.rotation.set(D(a[3]), 0, 0); };
    const leg = (j, l, side) => { j.hp.rotation.set(D(l[0]), 0, D(l[1]) * side); j.kn.rotation.set(D(l[2]), 0, 0); j.ft.rotation.set(D(-l[0] - l[2]) * 0.55, 0, 0); };
    arm(L, p.armL, 1); arm(R, p.armR, -1); leg(L, sc(p.legL), 1); leg(R, sc(p.legR), -1);
    spine.rotation.set(D(p.spine[0]), D(p.spine[1]), D(p.spine[2])); neck.rotation.set(D(p.head[0]), D(p.head[1]), 0);
    body.rotation.set(D(p.tilt || 0), 0, 0); hips.position.y = DIM.hip; body.position.set(0, 0, 0);
    // apoia no chão: sobe ou desce o corpo até o pé mais baixo tocar y = 0
    root.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), v = new THREE.Vector3(); let low = Infinity;
    for (const j of [L, R]) { j.ft.getWorldPosition(v).applyMatrix4(inv); low = Math.min(low, v.y - 0.046); }
    body.position.y = -low; fig.hipLocalY = hips.position.y - low;
  };
  /* para sentar: põe o quadril numa altura dada, mantendo os pés onde a pose os deixar */
  fig.seatAt = (y) => { body.position.y += y - fig.hipLocalY; fig.hipLocalY = y; };
  /* dobra mais ou menos as pernas até o quadril ficar na altura do assento, com os pés no chão */
  fig.fitSeat = (y) => { let lo = 0.15, hi = 2.4; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; fig.setPose(fig.pose, fig.mirror, m); if (fig.hipLocalY > y) lo = m; else hi = m; } };
  /* cubo de apoio para as poses sentadas longe do carro; 0 esconde */
  fig.setCube = (h) => { cube.visible = h > 0; if (h > 0) { cube.scale.y = h; cube.position.set(0, h / 2, -0.04); } };
  fig.headWorld = () => { root.updateWorldMatrix(true, true); return head.getWorldPosition(new THREE.Vector3()); };
  fig.chestWorld = () => { root.updateWorldMatrix(true, true); return spine.localToWorld(new THREE.Vector3(0, DIM.torso * 0.55, 0)); };
  /* uniforme oficial (tricô marinho, calça preta) ou manequim todo branco */
  fig.setUniform = (on) => { fig.uniform = !!on; M.top.color.set(on ? 0x18234a : 0xececef); M.top.roughness = on ? 0.96 : 0.4; M.top.bumpMap = on ? knit : null; M.top.needsUpdate = true; M.legs.color.set(on ? 0x0f0f12 : 0xececef); M.legs.roughness = on ? 0.86 : 0.4; logo.visible = !!on && !fig.clay; };
  fig.setPose(POSES[0]);
  return fig;
}
````

## `src/cars.js`

````js
// Carros: conceitos procedurais (formas genéricas originais) + normalização de GLB importado
import * as THREE from 'three';

/* ---------- utilidades ---------- */
function hermite(keys) {
  const n = keys.length, m = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) m.push((keys[1][1] - keys[0][1]) / (keys[1][0] - keys[0][0]));
    else if (i === n - 1) m.push((keys[n - 1][1] - keys[n - 2][1]) / (keys[n - 1][0] - keys[n - 2][0]));
    else m.push(((keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]) + (keys[i][1] - keys[i - 1][1]) / (keys[i][0] - keys[i - 1][0])) / 2);
  }
  return (x) => {
    if (x <= keys[0][0]) return keys[0][1];
    if (x >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0; while (x > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (x - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * keys[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}
const sgnpow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

/* Superfície por seções: anéis ao longo do comprimento, faces separadas por papel (pintura, vidro, luz...) */
function loft(stations, M, section, classify, roles) {
  const N = stations.length, pos = new Float32Array((N * M + 2) * 3);
  for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) {
    const p = section(stations[i], (k / M) * Math.PI * 2);
    pos.set(p, (i * M + k) * 3);
  }
  const c0 = N * M, c1 = N * M + 1, avg = (i) => {
    let x = 0, y = 0, z = 0;
    for (let k = 0; k < M; k++) { x += pos[(i * M + k) * 3]; y += pos[(i * M + k) * 3 + 1]; z += pos[(i * M + k) * 3 + 2]; }
    return [x / M, y / M, z / M];
  };
  pos.set(avg(0), c0 * 3); pos.set(avg(N - 1), c1 * 3);
  const buckets = roles.map(() => []);
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < M; k++) {
    const a = i * M + k, b = i * M + (k + 1) % M, c = (i + 1) * M + k, d = (i + 1) * M + (k + 1) % M;
    const am = ((k + 0.5) / M) * Math.PI * 2, sm = (stations[i] + stations[i + 1]) / 2;
    const r = roles.indexOf(classify(sm, Math.sin(am), Math.cos(am)));
    buckets[r < 0 ? 0 : r].push(a, c, b, b, c, d);
  }
  for (let k = 0; k < M; k++) {
    buckets[0].push(c0, k, (k + 1) % M);
    buckets[0].push(c1, (N - 1) * M + (k + 1) % M, (N - 1) * M + k);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const idx = []; let off = 0;
  buckets.forEach((b, r) => { if (b.length) { g.addGroup(off, b.length, r); for (const v of b) idx.push(v); off += b.length; } else g.addGroup(off, 0, r); });
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* ---------- materiais por papel ---------- */
export function makeRoleMaterials() {
  return {
    paint: new THREE.MeshPhysicalMaterial({ color: 0x7a0c16, metalness: 0.7, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.03 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x06080b, metalness: 0.2, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.96 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x0b0b0d, metalness: 0.35, roughness: 0.42 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.88 }),
    rim: new THREE.MeshStandardMaterial({ color: 0x101012, metalness: 0.9, roughness: 0.28 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0xc1121f, metalness: 0.3, roughness: 0.4 }),
    disc: new THREE.MeshStandardMaterial({ color: 0x6d6f73, metalness: 0.9, roughness: 0.45 }),
    headlight: new THREE.MeshStandardMaterial({ color: 0xdfe8ff, emissive: 0xdfe8ff, emissiveIntensity: 3.2, roughness: 0.2 }),
    taillight: new THREE.MeshStandardMaterial({ color: 0x3a0000, emissive: 0xff1418, emissiveIntensity: 3.0, roughness: 0.3 }),
    plate: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }),
  };
}

/* ---------- especificações dos conceitos ---------- */
export const CONCEPTS = [
  { id: 'ronin', name: 'RONIN GT', cls: 'Cupê GT · motor dianteiro', power: 620, accel: 3.4, weight: 1720, paint: '#7a0c16',
    L: 4.62, W: 1.94, clr: 0.12, wr: 0.345, ax: [0.185, 0.8], e: 0.42, nose: 0.5, tail: 0.62,
    deck: [[0, 0.78], [0.06, 0.86], [0.2, 0.9], [0.36, 0.88], [0.62, 0.86], [0.8, 0.8], [0.93, 0.71], [1, 0.6]],
    wid: [[0, 0.9], [0.18, 1], [0.45, 0.95], [0.8, 1], [1, 0.93]],
    cab: [0.1, 0.6], roof: [[0.1, 0.83], [0.24, 1.2], [0.36, 1.3], [0.46, 1.27], [0.6, 0.82]], rf: [0.26, 0.47] },
  { id: 'kumo', name: 'KUMO RS', cls: 'Superesportivo · motor central', power: 810, accel: 2.7, weight: 1480, paint: '#e6e2d8', wing: true,
    L: 4.55, W: 2.0, clr: 0.1, wr: 0.34, ax: [0.2, 0.8], e: 0.44, nose: 0.42, tail: 0.6,
    deck: [[0, 0.8], [0.08, 0.88], [0.25, 0.9], [0.45, 0.84], [0.62, 0.8], [0.8, 0.78], [0.93, 0.66], [1, 0.5]],
    wid: [[0, 0.92], [0.2, 1], [0.5, 0.9], [0.8, 0.98], [1, 0.9]],
    cab: [0.26, 0.74], roof: [[0.26, 0.86], [0.4, 1.12], [0.5, 1.17], [0.58, 1.14], [0.74, 0.75]], rf: [0.4, 0.58] },
  { id: 'titan', name: 'TITAN X', cls: 'SUV · tração integral', power: 530, accel: 4.6, weight: 2380, paint: '#1c2a24',
    L: 4.85, W: 2.0, clr: 0.24, wr: 0.4, ax: [0.19, 0.8], e: 0.34, nose: 0.72, tail: 0.85,
    deck: [[0, 1.02], [0.05, 1.08], [0.3, 1.1], [0.6, 1.08], [0.78, 1.04], [0.94, 0.97], [1, 0.86]],
    wid: [[0, 0.95], [0.2, 1], [0.5, 0.97], [0.8, 1], [1, 0.95]],
    cab: [0.02, 0.7], roof: [[0.02, 1.04], [0.08, 1.62], [0.25, 1.74], [0.5, 1.72], [0.58, 1.62], [0.7, 1.04]], rf: [0.09, 0.56] },
  { id: 'volt', name: 'VOLT S', cls: 'Sedã elétrico · fastback', power: 680, accel: 3.1, weight: 2150, paint: '#c9ccd1',
    L: 4.8, W: 1.93, clr: 0.13, wr: 0.35, ax: [0.18, 0.82], e: 0.46, nose: 0.5, tail: 0.68,
    deck: [[0, 0.92], [0.06, 0.98], [0.3, 0.96], [0.6, 0.92], [0.8, 0.84], [0.94, 0.73], [1, 0.6]],
    wid: [[0, 0.9], [0.2, 1], [0.5, 0.96], [0.82, 1], [1, 0.9]],
    cab: [0.06, 0.7], roof: [[0.06, 0.94], [0.25, 1.34], [0.42, 1.42], [0.52, 1.38], [0.7, 0.87]], rf: [0.27, 0.53] },
  { id: 'brasa', name: 'BRASA 70', cls: 'Muscle · V8', power: 485, accel: 4.3, weight: 1790, paint: '#e0791a',
    L: 4.85, W: 1.92, clr: 0.15, wr: 0.35, ax: [0.19, 0.8], e: 0.3, nose: 0.6, tail: 0.66,
    deck: [[0, 0.84], [0.04, 0.9], [0.3, 0.92], [0.62, 0.92], [0.9, 0.88], [0.97, 0.83], [1, 0.76]],
    wid: [[0, 0.96], [0.2, 1], [0.5, 0.97], [0.8, 1], [1, 0.96]],
    cab: [0.14, 0.62], roof: [[0.14, 0.87], [0.3, 1.26], [0.4, 1.32], [0.5, 1.28], [0.62, 0.89]], rf: [0.31, 0.5] },
  { id: 'pico', name: 'PICO R', cls: 'Hot hatch · tração dianteira', power: 320, accel: 5.2, weight: 1390, paint: '#1747c9',
    L: 4.05, W: 1.8, clr: 0.13, wr: 0.32, ax: [0.17, 0.8], e: 0.4, nose: 0.56, tail: 0.75,
    deck: [[0, 0.98], [0.04, 1.02], [0.3, 1.0], [0.62, 0.96], [0.84, 0.9], [0.95, 0.8], [1, 0.68]],
    wid: [[0, 0.94], [0.2, 1], [0.5, 0.97], [0.8, 1], [1, 0.93]],
    cab: [0.01, 0.7], roof: [[0.01, 0.99], [0.05, 1.36], [0.25, 1.45], [0.48, 1.42], [0.7, 0.92]], rf: [0.07, 0.5] },
];

function plateTexture(text) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#0c0c0e'; x.fillRect(0, 0, 512, 128);
  x.strokeStyle = '#d8d8d8'; x.lineWidth = 6; x.strokeRect(6, 6, 500, 116);
  x.fillStyle = '#f2f2f2'; x.font = '700 78px "Barlow Semi Condensed", Arial, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText((text || 'ALTERA').toUpperCase().slice(0, 9), 256, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function buildWheel(R, w, mats, spokes) {
  const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin);
  const rr = R * 0.7;
  const prof = [[rr, -w / 2], [R - 0.035, -w / 2], [R, -w / 2 + 0.045], [R, w / 2 - 0.045], [R - 0.035, w / 2], [rr, w / 2]].map(p => new THREE.Vector2(p[0], p[1]));
  const tire = new THREE.Mesh(new THREE.LatheGeometry(prof, 40).rotateX(Math.PI / 2), mats.tire); tire.userData.role = 'tire';
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, w * 0.92, 40, 1, true).rotateX(Math.PI / 2), mats.rim); barrel.material.side = THREE.DoubleSide;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(rr - 0.008, 0.014, 8, 48), mats.rim); lip.position.z = w / 2 - 0.01;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.17, R * 0.2, 0.05, 20).rotateX(Math.PI / 2), mats.rim); hub.position.z = w / 2 - 0.05;
  spin.add(tire, barrel, lip, hub);
  for (let i = 0; i < spokes; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(rr - R * 0.1, 0.03, 0.028), mats.rim);
    const a = (i / spokes) * Math.PI * 2;
    s.position.set(Math.cos(a) * (rr + R * 0.1) / 2, Math.sin(a) * (rr + R * 0.1) / 2, w / 2 - 0.045); s.rotation.z = a;
    spin.add(s);
  }
  spin.children.forEach(m => { if (m !== tire) m.userData.role = 'rim'; });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(rr * 0.82, rr * 0.82, 0.03, 32).rotateX(Math.PI / 2), mats.disc); disc.position.z = w / 2 - 0.1; disc.userData.role = 'disc'; spin.add(disc);
  const cal = new THREE.Mesh(new THREE.BoxGeometry(rr * 0.75, rr * 0.32, 0.07), mats.caliper); cal.position.set(0, rr * 0.6, w / 2 - 0.09); cal.rotation.z = 0.5; cal.userData.role = 'caliper';
  const cg = new THREE.Group(); cg.rotation.z = -0.9; cg.add(cal); g.add(cg);
  g.userData.spin = spin;
  return g;
}

export function buildConcept(spec, plate) {
  const mats = makeRoleMaterials();
  mats.plate.map = plateTexture(plate);
  const { L, W, clr, wr, ax, e } = spec;
  const deck = hermite(spec.deck), wid = hermite(spec.wid), roof = hermite(spec.roof);
  const eT = 0.07, eN = 0.085, Ra = wr + 0.055;
  const er = (s) => {
    const u = Math.min(s / eT, 1), v = Math.min((1 - s) / eN, 1);
    return Math.max(0.03, Math.pow(1 - Math.pow(1 - u, 2.6), 1 / 2.6) * Math.pow(1 - Math.pow(1 - v, 2.6), 1 / 2.6));
  };
  // estações: uniformes + densas nas pontas + bordas das caixas de roda
  const st = new Set();
  for (let i = 0; i <= 130; i++) st.add(+(i / 130).toFixed(5));
  for (let i = 0; i <= 14; i++) { const q = Math.pow(i / 14, 2.4); st.add(+(q * eT).toFixed(5)); st.add(+(1 - q * eN).toFixed(5)); }
  for (const a of ax) for (const d of [-1, 1]) { const s = a + (d * Ra) / L; st.add(+(s - 0.0006).toFixed(5)); st.add(+(s + 0.0006).toFixed(5)); }
  const stations = [...st].sort((a, b) => a - b);

  const body = loft(stations, 72, (s, a) => {
    const x = (s - 0.5) * L, r = er(s), g = 0.34 + 0.66 * r;
    const ym = spec.tail + (spec.nose - spec.tail) * s;
    let yb = clr, yt = deck(s);
    for (const ap of ax) { const dx = x - (ap - 0.5) * L; if (Math.abs(dx) < Ra) yb = Math.max(yb, wr + Math.sqrt(Ra * Ra - dx * dx)); }
    yt = Math.max(yt, yb + 0.05);
    yt = ym + (yt - ym) * g; yb = ym + (yb - ym) * g;
    const hw = wid(s) * (W / 2) * r, yc = (yb + yt) / 2, hh = (yt - yb) / 2, sy = Math.sin(a), cz = Math.cos(a);
    return [x, yc + hh * sgnpow(sy, e), hw * sgnpow(cz, e) * (1 - 0.07 * Math.max(0, sy))];
  }, (s, sy, cz) => {
    const acz = Math.abs(cz);
    if (sy < -0.6) return 'trim';
    if (s > 0.925 && s < 0.99 && sy > 0.16 && sy < 0.5 && acz > 0.45 && acz < 0.985) return 'headlight';
    if (s > 0.955 && sy > -0.6 && sy < 0.06 && acz < 0.86) return 'trim';
    if (s < 0.045 && s > 0.004 && sy > 0.2 && sy < 0.42) return 'taillight';
    if (s < 0.03 && sy > -0.6 && sy < -0.2 && acz < 0.8) return 'trim';
    return 'paint';
  }, ['paint', 'trim', 'headlight', 'taillight']);
  const car = new THREE.Group();
  const bm = new THREE.Mesh(body, [mats.paint, mats.trim, mats.headlight, mats.taillight]); bm.userData.roles = ['paint', 'trim', 'headlight', 'taillight'];
  car.add(bm);

  // cabine: vidro com faixa de teto pintada e colunas pretas
  const [c0, c1] = spec.cab, cs = []; for (let i = 0; i <= 70; i++) cs.push(c0 + (c1 - c0) * (i / 70));
  const sB = (spec.rf[0] + spec.rf[1]) / 2;
  const cabin = loft(cs, 56, (s, a) => {
    const x = (s - 0.5) * L, yb = deck(s) - 0.05, yt = Math.max(roof(s), yb + 0.012);
    const hw = wid(s) * (W / 2) * 0.86, yc = (yb + yt) / 2, hh = (yt - yb) / 2, sy = Math.sin(a), cz = Math.cos(a);
    return [x, yc + hh * sgnpow(sy, 0.55), hw * sgnpow(cz, 0.5) * (1 - 0.2 * Math.max(0, sy))];
  }, (s, sy) => {
    if (s > spec.rf[0] && s < spec.rf[1]) { if (sy > 0.82) return 'paint'; if (sy > 0.66) return 'trim'; if (Math.abs(s - sB) < 0.012) return 'trim'; }
    return sy < -0.2 ? 'trim' : 'glass';
  }, ['glass', 'paint', 'trim']);
  const cm = new THREE.Mesh(cabin, [mats.glass, mats.paint, mats.trim]); cm.userData.roles = ['glass', 'paint', 'trim']; car.add(cm);

  // miolo escuro que fecha as caixas de roda
  const ww = wr * 0.8, innerHalf = W / 2 - ww - 0.06;
  const core = new THREE.Mesh(new THREE.BoxGeometry(L * 0.86, 0.5, innerHalf * 2), mats.trim); core.position.set(0, clr + 0.27, 0); core.userData.role = 'trim'; car.add(core);

  const wheels = [];
  ax.forEach((a, ai) => [-1, 1].forEach((side) => {
    const wh = buildWheel(wr, ww, mats, ai === 0 ? 10 : 10);
    wh.position.set((a - 0.5) * L, wr, side * (W / 2 - ww / 2 - 0.012));
    if (side < 0) wh.rotation.y = Math.PI;
    wh.userData.front = ai === 1; wh.userData.side = side;
    car.add(wh); wheels.push(wh);
  }));

  // retrovisores
  const ms = (spec.cab[1] - 0.06), mx = (ms - 0.5) * L, my = deck(ms) + 0.07;
  [-1, 1].forEach((side) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mats.trim); m.scale.set(0.11, 0.06, 0.09);
    m.position.set(mx, my, side * (wid(ms) * W / 2 * 0.9 + 0.07)); m.userData.role = 'trim'; car.add(m);
  });
  // aerofólio
  if (spec.wing) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.025, W * 0.86), mats.trim); wing.position.set(-L / 2 + 0.24, deck(0.06) + 0.2, 0); wing.rotation.z = 0.12; wing.userData.role = 'trim'; car.add(wing);
    [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.025), mats.trim); p.position.set(-L / 2 + 0.26, deck(0.06) + 0.1, s * W * 0.28); p.userData.role = 'trim'; car.add(p); });
  }
  // escapamentos
  [-1, 1].forEach((s) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 20, 1, true).rotateZ(Math.PI / 2), mats.disc); t.material.side = THREE.DoubleSide; t.position.set(-L / 2 + 0.07, clr + 0.11, s * W * 0.24); t.userData.role = 'disc'; car.add(t); });
  // placa traseira
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.115), mats.plate); pl.position.set(-L / 2 - 0.004 + L * eT * 0.02, spec.tail - 0.1, 0); pl.rotation.y = -Math.PI / 2; pl.userData.role = 'plate'; car.add(pl);
  // empurra a placa até a superfície traseira
  pl.position.x = -L / 2 + 0.012;

  car.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  car.userData.wheels = wheels; car.userData.mats = mats;
  return { group: car, mats, wheels, setPlate: (t) => { mats.plate.map.dispose(); mats.plate.map = plateTexture(t); mats.plate.needsUpdate = true; } };
}

/* ---------- GLB importado ---------- */
const ROLE_RX = [
  ['glass', /glass|window|windshield|windscreen|vidro|verre|glas/i],
  ['tire', /tire|tyre|rubber|pneu/i],
  ['caliper', /caliper|calliper|pin[çc]a/i],
  ['disc', /disc|rotor|brake(?![ _.-]?l(ight|amp))/i],
  ['rim', /(?<![pt])rims?(?![a-z])|wheel|alloy|roda|felge/i], // "primary" e "trim" não são roda
  ['headlight', /head.?l|farol|front.?light|drl/i],
  ['taillight', /tail|rear.?light|brake.?light|lantern/i],
  ['light', /light|lamp|emiss|(?<![a-z])leds?(?![a-z])/i], // "led" solto: "RewardRecycled" não é luz (era o que deixava a pintura de vários carros sem papel)
  ['light', /LED(?![a-z])/],
  ['paint', /paint|carpaint|car_paint|body|bodywork|carroc|exterior|coat|lack|kaross|main.?col|primary/i],
  ['interior', /interior|seat|leather|dash|carpet|alcantara|steering/i],
  ['trim', /plastic|carbon|trim|black|grill|chrome|metal/i],
];
export function guessRole(name, mat) {
  if (mat && (mat.transmission > 0 || (mat.transparent && mat.opacity < 0.85))) return 'glass';
  for (const [r, rx] of ROLE_RX) if (rx.test(name || '')) return r;
  return 'other';
}

export function analyzeModel(root) {
  let tris = 0; const mats = new Map(), tex = new Set(), area = new Map();
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], ab = new THREE.Vector3(), ac = new THREE.Vector3();
  root.updateWorldMatrix(true, true);
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true;
    const g = o.geometry, pos = g.attributes.position, idx = g.index, n = idx ? idx.count : pos.count;
    tris += n / 3;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    ms.forEach((m) => { if (!m) return; mats.set(m.uuid, m); for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) if (m[k]) tex.add(m[k].uuid); });
    // área aproximada por material (amostrada) para achar a pintura quando o nome não ajuda
    const groups = g.groups.length ? g.groups : [{ start: 0, count: n, materialIndex: 0 }];
    for (const gr of groups) {
      const m = ms[gr.materialIndex] || ms[0]; if (!m) continue;
      const step = Math.max(3, Math.floor(gr.count / 3 / 1500) * 3); let a = 0;
      for (let i = gr.start; i < gr.start + gr.count - 2; i += step) {
        for (let k = 0; k < 3; k++) { const vi = idx ? idx.getX(i + k) : i + k; v[k].fromBufferAttribute(pos, vi).applyMatrix4(o.matrixWorld); }
        a += ab.subVectors(v[1], v[0]).cross(ac.subVectors(v[2], v[0])).length() * 0.5 * (step / 3);
      }
      area.set(m.uuid, (area.get(m.uuid) || 0) + a);
    }
  });
  const roles = {}; let hasPaint = false;
  for (const m of mats.values()) { const r = guessRole(m.name, m); roles[m.uuid] = r; if (r === 'paint') hasPaint = true; }
  // faixa ou adesivo com nome de pintura (bem menor que a lataria e de outra cor) não acompanha a cor do carro
  { const pm = [...mats.values()].filter((m) => roles[m.uuid] === 'paint'), main = pm.reduce((a, b) => (!a || (area.get(b.uuid) || 0) > (area.get(a.uuid) || 0) ? b : a), null);
    if (main && main.color) for (const m of pm) { if (m === main || !m.color || (area.get(m.uuid) || 0) > 0.08 * (area.get(main.uuid) || 0)) continue;
      if (m.map || Math.abs(m.color.r - main.color.r) + Math.abs(m.color.g - main.color.g) + Math.abs(m.color.b - main.color.b) > 0.12) roles[m.uuid] = 'trim'; } }
  if (!hasPaint) {
    let best = null, ba = 0;
    for (const m of mats.values()) { if (!['other', 'trim'].includes(roles[m.uuid])) continue; const a = area.get(m.uuid) || 0; if (a > ba) { ba = a; best = m; } }
    if (best) roles[best.uuid] = 'paint';
  }
  return { tris: Math.round(tris), materials: [...mats.values()], textures: tex.size, roles, area };
}

/* Centraliza, apoia no chão, alinha o maior eixo horizontal com X e corrige escala fora do plausível */
export function normalizeModel(root) {
  const fit = new THREE.Group(), pre = new THREE.Group(); pre.add(root); fit.add(pre);
  let box = new THREE.Box3().setFromObject(pre, true), size = box.getSize(new THREE.Vector3()); // medida nos vértices
  if (size.z > size.x * 1.05) pre.rotation.y = Math.PI / 2;
  fit.updateWorldMatrix(true, true);
  box = new THREE.Box3().setFromObject(pre, true); size = box.getSize(new THREE.Vector3());
  const len = Math.max(size.x, size.z); let sc = 1;
  if (len < 2.4 || len > 7.5) sc = 4.5 / (len || 1);
  fit.scale.setScalar(sc);
  const c = box.getCenter(new THREE.Vector3());
  fit.position.set(-c.x * sc, -box.min.y * sc, -c.z * sc);
  return { fit, scale: sc };
}

export const FINISHES = {
  solida: { name: 'Sólida', metalness: 0.0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 0 },
  metalica: { name: 'Metálica', metalness: 0.72, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 0 },
  perolizada: { name: 'Perolizada', metalness: 0.45, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 0.7 },
  acetinada: { name: 'Acetinada', metalness: 0.55, roughness: 0.52, clearcoat: 0.25, clearcoatRoughness: 0.45, iridescence: 0 },
  fosca: { name: 'Fosca', metalness: 0.15, roughness: 0.78, clearcoat: 0, clearcoatRoughness: 0.5, iridescence: 0 },
  cromo: { name: 'Cromo', metalness: 1, roughness: 0.04, clearcoat: 0, clearcoatRoughness: 0, iridescence: 0 },
};
````

## `src/rig.js`

````js
// Peças móveis de um modelo importado: acha as quatro rodas pela geometria (sem depender de nome),
// separa rodas que vieram fundidas numa malha só, e monta portas, capô e porta-malas a partir dos nomes dos nós
// ou de marcações feitas à mão. Tudo em coordenadas do carro: frente em +X, chão em y = 0, lado esquerdo em -Z.
import * as THREE from 'three';

const RX_CALIPER = /calip|pin[çc]a|brembo|brake(?!.*(dis[ck]|rotor|light|lamp|lgh))/i;
const RX_LID = /hood|bonnet|cap[oô](?![a-z])|trunk|(^|[^a-z])boot(?![a-z]*h)|tail_?gate|lift_?gate|hatch(?!et)|deck_?lid|porta-?malas|bagageir|back_?door|rear_?door(?!_?[lr]\b)|engine_?(cover|lid)/i;
const RX_DOOR = /door|(^|[^a-z])porta(?!-?malas)|dvor/i;
const RX_NOT_DOOR = /under|sill|soleira|step|jamb|doorway|mirror/i;
export const PART_NAMES = { doorFL: 'Porta dianteira esquerda', doorFR: 'Porta dianteira direita', doorRL: 'Porta traseira esquerda', doorRR: 'Porta traseira direita', hood: 'Capô', trunk: 'Porta-malas' };
export const PART_MAX = { doorFL: 62, doorFR: 62, doorRL: 60, doorRR: 60, hood: 48, trunk: 68 };

const _v = new THREE.Vector3(), _m = new THREE.Matrix4();
const carMatrix = (o, inv) => _m.multiplyMatrices(inv, o.matrixWorld).clone();
function boxOf(nodes, inv) {
  const b = new THREE.Box3(), t = new THREE.Box3();
  for (const n of nodes) n.traverse((o) => { if (!o.isMesh || !o.geometry) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); t.copy(o.geometry.boundingBox).applyMatrix4(carMatrix(o, inv)); b.union(t); });
  return b;
}
const hasMesh = (n) => { let f = false; n.traverse((o) => { if (o.isMesh) f = true; }); return f; };

/* autovalores e autovetores de uma matriz simétrica 3×3 (Jacobi). vec[linha][coluna]: cada coluna é um autovetor */
function eig3(A) {
  const a = A.map((r) => r.slice()), v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let sweep = 0; sweep < 24; sweep++) {
    let p = 0, q = 1; if (Math.abs(a[0][2]) > Math.abs(a[p][q])) { p = 0; q = 2; } if (Math.abs(a[1][2]) > Math.abs(a[p][q])) { p = 1; q = 2; }
    if (Math.abs(a[p][q]) < 1e-12) break;
    const th = 0.5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]), c = Math.cos(th), s = Math.sin(th);
    for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
  }
  return { val: [a[0][0], a[1][1], a[2][2]], vec: v };
}

/* ---------- rodas ---------- */
function findWheels(group, dims, inv, report) {
  const { L, W } = dims, cand = [];
  group.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || !o.geometry || !o.geometry.attributes.position || o.userData.rigged) return;
    const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox();
    const M = carMatrix(o, inv), bb = new THREE.Box3().copy(g.boundingBox).applyMatrix4(M);
    if (bb.min.y > 0.95 || Math.max(Math.abs(bb.min.z), Math.abs(bb.max.z)) < W * 0.25) return; // alto demais ou no miolo do carro
    cand.push({ o, M, bb });
  });
  // estatística por quadrante (frente/trás × esquerda/direita) de cada malha candidata
  for (const c of cand) {
    const pos = c.o.geometry.attributes.position, n = pos.count, q = (c.q = new Uint8Array(n)), P = (c.pieces = [0, 1, 2, 3].map(() => ({ n: 0, min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9], sx: 0, sy: 0 })));
    for (let i = 0; i < n; i++) {
      _v.fromBufferAttribute(pos, i).applyMatrix4(c.M); const k = (_v.x >= 0 ? 0 : 2) + (_v.z >= 0 ? 0 : 1), p = P[k]; q[i] = k; p.n++; p.sx += _v.x; p.sy += _v.y;
      if (_v.x < p.min[0]) p.min[0] = _v.x; if (_v.x > p.max[0]) p.max[0] = _v.x; if (_v.y < p.min[1]) p.min[1] = _v.y; if (_v.y > p.max[1]) p.max[1] = _v.y; if (_v.z < p.min[2]) p.min[2] = _v.z; if (_v.z > p.max[2]) p.max[2] = _v.z;
    }
  }
  const radial = (c, k, cx, cy) => { const pos = c.o.geometry.attributes.position; let mx = 0; for (let i = 0; i < pos.count; i++) { if (c.q[i] !== k) continue; _v.fromBufferAttribute(pos, i).applyMatrix4(c.M); const d = Math.hypot(_v.x - cx, _v.y - cy); if (d > mx) mx = d; } return mx; };
  // pneu: peça redonda no plano XY, apoiada no chão, estreita em Z e colada à lateral
  const tyres = [null, null, null, null];
  for (const c of cand) for (let k = 0; k < 4; k++) {
    const p = c.pieces[k]; if (p.n < 24) continue;
    const dx = p.max[0] - p.min[0], dy = p.max[1] - p.min[1], dz = p.max[2] - p.min[2], cx = (p.min[0] + p.max[0]) / 2, cy = (p.min[1] + p.max[1]) / 2, big = Math.max(dx, dy);
    if (big < 0.42 || big > 1.1 || Math.abs(dx - dy) > 0.2 * big || dz < 0.09 || dz > 0.78 || p.min[1] > 0.09 || p.min[1] < -0.12) continue; // dz folgado: a roda pode vir esterçada no arquivo
    if (Math.max(Math.abs(p.min[2]), Math.abs(p.max[2])) < W * 0.36 || Math.abs(cx) < L * 0.14) continue;
    if (radial(c, k, cx, cy) > big * 0.56) continue; // quadrado não passa
    if (!tyres[k] || big > tyres[k].big) tyres[k] = { big, c: [cx, cy, (p.min[2] + p.max[2]) / 2], r: dy / 2, z0: p.min[2], z1: p.max[2], src: [c] };
  }
  // plano B: pneu modelado em fatias (bandas e flancos soltos). Junta as peças redondas com o mesmo centro, por quadrante
  for (let k = 0; k < 4; k++) {
    const cur = tyres[k], rings = [];
    for (const c of cand) { const p = c.pieces[k]; if (p.n < 24) continue; const dx = p.max[0] - p.min[0], dy = p.max[1] - p.min[1], cx = (p.min[0] + p.max[0]) / 2, cy = (p.min[1] + p.max[1]) / 2, big = Math.max(dx, dy);
      if (big < 0.3 || big > 1.1 || Math.abs(dx - dy) > 0.2 * big || p.max[2] - p.min[2] > 0.5 || p.min[1] > 0.25 || p.min[1] < -0.12 || Math.max(Math.abs(p.min[2]), Math.abs(p.max[2])) < W * 0.3 || Math.abs(cx) < L * 0.14) continue;
      if (radial(c, k, cx, cy) > big * 0.56) continue; rings.push({ cx, cy, big, dy, y0: p.min[1], z0: p.min[2], z1: p.max[2], c }); }
    if (cur) {
      // o que passou por pneu pode ser só o aro (redondo, largo e quase no chão) enquanto o pneu de verdade veio em fatias finas:
      // se há anel concêntrico bem maior apoiado no chão, a roda cresce até ele (Purosangue, rodas da frente)
      const con = rings.filter((b) => Math.abs(b.cx - cur.c[0]) < 0.05 && Math.abs(b.cy - cur.c[1]) < 0.09 && b.y0 < 0.09);
      if (!con.length) continue; const top = con.reduce((a, b) => (b.big > a.big ? b : a));
      if (top.big < cur.big * 1.1 || top.big > cur.big * 1.7) continue;
      const z0 = Math.min(cur.z0, ...con.map((r) => r.z0)), z1 = Math.max(cur.z1, ...con.map((r) => r.z1)); if (z1 - z0 > 0.5) continue;
      tyres[k] = { big: top.big, c: [cur.c[0], top.y0 + top.big / 2, (z0 + z1) / 2], r: top.big / 2, z0, z1, src: [...new Set([...cur.src, ...con.map((r) => r.c)])] }; report.grown = (report.grown || 0) + 1; continue;
    }
    if (rings.length < 3) continue;
    let best = null; for (const a of rings) { const g = rings.filter((b) => Math.abs(b.cx - a.cx) < 0.04 && Math.abs(b.cy - a.cy) < 0.04); if (!best || g.length > best.length) best = g; }
    if (best.length < 3) continue;
    // o pneu amassado no chão tem o centro um pouco acima do centro do aro: entra pelo mesmo eixo, com folga na altura.
    // Sem isso a "roda" ficava do tamanho do aro de dentro e nem o pneu nem os raios giravam (Purosangue, rodas da frente)
    const top0 = best.reduce((a, b) => (b.big > a.big ? b : a)), all = rings.filter((b) => Math.abs(b.cx - top0.cx) < 0.05 && Math.abs(b.cy - top0.cy) < 0.09);
    const top = all.reduce((a, b) => (b.big > a.big ? b : a)), z0 = Math.min(...all.map((r) => r.z0)), z1 = Math.max(...all.map((r) => r.z1));
    if (top.big < 0.42 || top.y0 > 0.09 || z1 - z0 < 0.09 || z1 - z0 > 0.5 || Math.max(Math.abs(z0), Math.abs(z1)) < W * 0.36) continue;
    tyres[k] = { big: top.big, c: [top0.cx, top0.cy, (z0 + z1) / 2], r: top.big / 2, z0, z1, src: [...new Set(all.map((r) => r.c))] }; report.sliced = (report.sliced || 0) + 1;
  }
  const found = tyres.filter(Boolean);
  if (found.length < 2) { report.wheels = 0; return []; }
  // eixo real de cada roda: a direção em que o pneu é mais estreito (componentes principais dos vértices). Com ele a roda que veio
  // esterçada no arquivo é endireitada, e a roda com cambagem gira em torno do próprio eixo em vez de bambolear em torno do Z do carro
  for (let k = 0; k < 4; k++) {
    const t = tyres[k]; if (!t) continue;
    Object.assign(t, { a: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0], s0: t.z0 - t.c[2], s1: t.z1 - t.c[2], psi: 0, gam: 0 });
    const pts = []; let tot = 0; for (const c of t.src) tot += c.pieces[k].n; const st = Math.max(1, Math.floor(tot / 5000));
    for (const c of t.src) { const pos = c.o.geometry.attributes.position; for (let i = 0; i < pos.count; i += st) { if (c.q[i] !== k) continue; _v.fromBufferAttribute(pos, i).applyMatrix4(c.M); pts.push(_v.x, _v.y, _v.z); } }
    const n = pts.length / 3; if (n < 40) continue;
    let mx = 0, my = 0, mz = 0; for (let i = 0; i < pts.length; i += 3) { mx += pts[i]; my += pts[i + 1]; mz += pts[i + 2]; } mx /= n; my /= n; mz /= n;
    const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (let i = 0; i < pts.length; i += 3) { const d = [pts[i] - mx, pts[i + 1] - my, pts[i + 2] - mz]; for (let r = 0; r < 3; r++) for (let q = r; q < 3; q++) C[r][q] += d[r] * d[q]; } C[1][0] = C[0][1]; C[2][0] = C[0][2]; C[2][1] = C[1][2];
    const { val, vec } = eig3(C), ord = [0, 1, 2].sort((x, y) => val[x] - val[y]); let a = [vec[0][ord[0]], vec[1][ord[0]], vec[2][ord[0]]];
    if (!(val[ord[0]] < val[ord[1]] * 0.6) || !(val[ord[1]] > val[ord[2]] * 0.55)) continue; // não é um disco: fica o eixo do carro
    if (a[2] < 0) a = a.map((x) => -x); if (a[2] < 0.72 || Math.abs(a[1]) > 0.3) continue;      // mais de ~44° de esterço ou ~17° de cambagem: leitura suspeita
    const h = Math.hypot(a[2], a[0]), e1 = [a[2] / h, 0, -a[0] / h], e2 = [a[1] * e1[2] - a[2] * e1[1], a[2] * e1[0] - a[0] * e1[2], a[0] * e1[1] - a[1] * e1[0]];
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, s0 = 1e9, s1 = -1e9;
    for (let i = 0; i < pts.length; i += 3) { const d = [pts[i] - mx, pts[i + 1] - my, pts[i + 2] - mz], u = d[0] * e1[0] + d[1] * e1[1] + d[2] * e1[2], v = d[0] * e2[0] + d[1] * e2[1] + d[2] * e2[2], w = d[0] * a[0] + d[1] * a[1] + d[2] * a[2]; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; if (w < s0) s0 = w; if (w > s1) s1 = w; }
    const du = u1 - u0, dv = v1 - v0, ds = s1 - s0; if (Math.abs(du - dv) > 0.1 * Math.max(du, dv) || ds < 0.08 || ds > 0.52) continue;
    // pneu amassado no chão: é mais largo que alto. O raio é o da largura e o eixo fica a um raio do topo (o meio da caixa ficaria abaixo do eixo
    // e o pneu, medido pela média, ficava de fora da roda: o aro esterçava e girava sozinho, com o pneu parado. Purosangue, rodas da frente)
    const flat = du - dv > 0.006, cu = (u0 + u1) / 2, cv = flat ? v1 - du / 2 : (v0 + v1) / 2, cs = (s0 + s1) / 2;
    Object.assign(t, { a, e1, e2, c: [mx + e1[0] * cu + e2[0] * cv + a[0] * cs, my + e1[1] * cu + e2[1] * cv + a[1] * cs, mz + e1[2] * cu + e2[2] * cv + a[2] * cs], r: flat ? du / 2 : (du + dv) / 4, s0: s0 - cs, s1: s1 - cs, psi: Math.atan2(a[0], a[2]), gam: Math.asin(Math.max(-1, Math.min(1, a[1]))) });
  }
  const rMed = found.map((t) => t.r).sort((a, b) => a - b)[found.length >> 1];
  const wheels = [];
  for (let k = 0; k < 4; k++) {
    const t = tyres[k]; if (!t || Math.abs(t.r - rMed) > rMed * 0.3) continue;
    // esterço (gira em Y) > cambagem (fixa) > giro (em torno do eixo real da roda)
    const steer = new THREE.Group(), tilt = new THREE.Group(), spin = new THREE.Group(); steer.name = 'rig_wheel_' + k; steer.position.set(t.c[0], t.c[1], t.c[2]); steer.rotation.y = t.psi; tilt.rotation.x = -t.gam; steer.add(tilt); tilt.add(spin); group.add(steer);
    steer.userData = { spin, tilt, side: k % 2 ? -1 : 1, front: k < 2, baseY: 0, r: t.r, spinSign: 1, rig: true, axis: [+THREE.MathUtils.radToDeg(t.psi).toFixed(1), +THREE.MathUtils.radToDeg(t.gam).toFixed(1)] };
    wheels.push({ k, t, steer, spin });
  }
  group.updateWorldMatrix(true, true);
  // medida de uma peça no cilindro da roda: raio máximo em torno do eixo, faixa ao longo do eixo e quanto o miolo dela foge do centro
  const fit = (c, k, t) => {
    const pos = c.o.geometry.attributes.position, a = t.a, cc = t.c; let rad = 0, s0 = 1e9, s1 = -1e9, su = 0, sv = 0, n = 0;
    for (let i = 0; i < pos.count; i++) { if (c.q[i] !== k) continue; _v.fromBufferAttribute(pos, i).applyMatrix4(c.M); const dx = _v.x - cc[0], dy = _v.y - cc[1], dz = _v.z - cc[2], w = dx * a[0] + dy * a[1] + dz * a[2], r2 = dx * dx + dy * dy + dz * dz - w * w; if (r2 > rad) rad = r2; if (w < s0) s0 = w; if (w > s1) s1 = w; su += dx * t.e1[0] + dy * t.e1[1] + dz * t.e1[2]; sv += dx * t.e2[0] + dy * t.e2[1] + dz * t.e2[2]; n++; }
    return { rad: Math.sqrt(Math.max(0, rad)), s0, s1, off: n ? Math.hypot(su / n, sv / n) : 0, ang: n ? Math.atan2(sv / n, su / n) : 0, n };
  };
  // tudo o que cabe dentro do cilindro de cada roda entra nela; o que está fora do eixo (pinça) esterça mas não gira
  // banda de rodagem em gomos: quando o pneu vem em dezenas de pedaços de arco, nenhum deles é redondo e a roda ficava do tamanho do que
  // sobrou (aro e flancos). Se há pedaços logo além do raio, todos colados na borda e dando a volta inteira, a roda cresce até eles
  for (const w of wheels) {
    const t = w.t, R = Math.hypot(t.r * 1.16, Math.max(-t.s0, t.s1) + 0.09) * 1.02, sec = new Set(); let top = 0;
    for (const c of cand) { const p = c.pieces[w.k]; if (!p.n || p.min[0] < t.c[0] - R || p.max[0] > t.c[0] + R || p.min[1] < t.c[1] - R || p.max[1] > t.c[1] + R || p.min[2] < t.c[2] - R || p.max[2] > t.c[2] + R) continue;
      const f = fit(c, w.k, t); if (f.rad <= t.r * 0.98 || f.rad > t.r * 1.15 || f.s0 < t.s0 - 0.09 || f.s1 > t.s1 + 0.09 || f.off < f.rad * 0.8) continue;
      sec.add(Math.floor(((f.ang + Math.PI) / (Math.PI * 2)) * 12) % 12); if (f.rad > top) top = f.rad; }
    if (sec.size >= 9 && top > t.r * 1.005) { t.r = top; w.steer.userData.r = top; report.tread = (report.tread || 0) + 1; }
  }
  let split = 0, pieces = 0; const pend = [];
  for (const c of cand) {
    const mine = [];
    for (const w of wheels) {
      const p = c.pieces[w.k], t = w.t; if (!p.n) continue;
      const R = Math.hypot(t.r * 1.04, Math.max(-t.s0, t.s1) + 0.09) * 1.02; // esfera que contém o cilindro: descarta de cara o que passa dela
      if (p.min[0] < t.c[0] - R || p.max[0] > t.c[0] + R || p.min[1] < t.c[1] - R || p.max[1] > t.c[1] + R || p.min[2] < t.c[2] - R || p.max[2] > t.c[2] + R) continue;
      const f = fit(c, w.k, t); if (f.rad > t.r * 1.04 || f.s0 < t.s0 - 0.09 || f.s1 > t.s1 + 0.09) { if (globalThis.__rigDbg && f.rad < t.r * 1.45 && w.k === 0) (report.dbg = report.dbg || []).push([c.o.name.slice(-22), (c.o.material && c.o.material.name || '').slice(-18), +f.rad.toFixed(3), +f.s0.toFixed(2), +f.s1.toFixed(2), +f.off.toFixed(3), f.n, p.min.map((v) => +v.toFixed(2)).join(','), p.max.map((v) => +v.toFixed(2)).join(',')]); continue; }
      const nm = (c.o.name || '') + ' ' + ((c.o.material && c.o.material.name) || '');
      mine.push({ w, fixed: RX_CALIPER.test(nm) || f.off > t.r * 0.22, cal: RX_CALIPER.test(nm), f });
    }
    if (!mine.length) continue;
    const used = c.pieces.filter((p) => p.n).length;
    if (used === 1) { pend.push({ o: c.o, ...mine[0] }); continue; } // decide depois: raio de roda solto também fica fora do eixo, como a pinça
    if (Array.isArray(c.o.material)) continue;
    // malha com mais de uma roda (ou roda + carroceria): reparte os triângulos por quadrante, sem copiar os vértices
    const g = c.o.geometry, idx = g.index, tri = idx ? idx.count / 3 : g.attributes.position.count / 3, buckets = new Map(mine.map((m) => [m.w.k, []])), rest = [];
    for (let i = 0; i < tri; i++) { const a = idx ? idx.getX(i * 3) : i * 3, b = idx ? idx.getX(i * 3 + 1) : i * 3 + 1, d = idx ? idx.getX(i * 3 + 2) : i * 3 + 2, bk = buckets.get(c.q[a]); (bk && c.q[b] === c.q[a] && c.q[d] === c.q[a] ? bk : rest).push(a, b, d); }
    for (const { w, fixed } of mine) {
      const ix = buckets.get(w.k); if (!ix.length) continue;
      const ng = new THREE.BufferGeometry(); for (const name in g.attributes) ng.setAttribute(name, g.attributes[name]); ng.setIndex(ix); ng.computeBoundingBox(); ng.computeBoundingSphere();
      const nm = new THREE.Mesh(ng, c.o.material); nm.name = (c.o.name || 'peca') + '_roda' + w.k; nm.castShadow = c.o.castShadow; nm.receiveShadow = c.o.receiveShadow; nm.userData = { ...c.o.userData, rigged: true };
      nm.position.copy(c.o.position); nm.quaternion.copy(c.o.quaternion); nm.scale.copy(c.o.scale); c.o.parent.add(nm); nm.updateWorldMatrix(true, false); (fixed ? w.steer : w.spin).attach(nm); pieces++;
    }
    const rg = new THREE.BufferGeometry(); for (const name in g.attributes) rg.setAttribute(name, g.attributes[name]); rg.setIndex(rest); rg.computeBoundingBox(); rg.computeBoundingSphere(); c.o.geometry = rg; if (!rest.length) c.o.visible = false; split++;
  }
  // peça fora do eixo: a pinça é uma só e fica num canto; raios, parafusos e furos se repetem em volta do eixo.
  // Modelo que traz cada raio como peça separada tinha a roda parada (só o pneu girava): o que se repete em volta gira
  for (const w of wheels) {
    const mine = pend.filter((q) => q.w === w), offc = mine.filter((q) => q.fixed && !q.cal);
    for (const q of offc) {
      const like = offc.filter((x) => Math.abs(x.f.off - q.f.off) < w.t.r * 0.09 && Math.abs(x.f.n - q.f.n) <= Math.max(4, 0.25 * Math.max(x.f.n, q.f.n)));
      if (like.length < 3) continue; const an = like.map((x) => x.f.ang).sort((a, b) => a - b); let gap = an[0] + Math.PI * 2 - an[an.length - 1]; for (let i = 1; i < an.length; i++) gap = Math.max(gap, an[i] - an[i - 1]);
      if (gap < 3.5) q.round = true;                                                                    // espalhadas em volta (maior vão abaixo de 200°)
    }
    for (const q of mine) { (q.fixed && !q.round ? w.steer : w.spin).attach(q.o); q.o.userData.rigged = true; pieces++; }
    report.spokes = (report.spokes || 0) + offc.filter((q) => q.round).length;
  }
  // roda que veio esterçada no arquivo: endireita (as peças já estão presas ao grupo, giram junto em torno do centro da roda)
  let straight = 0; for (const w of wheels) { if (Math.abs(w.t.psi) > 0.044) { w.steer.rotation.y = 0; straight++; } w.steer.userData.baseY = w.steer.rotation.y; }
  if (straight) report.straightened = straight; report.axes = wheels.map((w) => w.steer.userData.axis);
  for (const c of cand) { c.q = null; c.pieces = null; }
  report.wheels = wheels.length; report.wheelR = +rMed.toFixed(3); report.wheelPieces = pieces; report.split = split;
  return wheels.map((w) => w.steer);
}

/* ---------- portas, capô e porta-malas ---------- */
function hinge(type, box) {
  const c = box.getCenter(new THREE.Vector3()), s = c.z >= 0 ? 1 : -1;
  if (type === 'hood') return { p: [box.min.x, box.max.y, c.z], axis: 'z', sign: 1 };                 // dobradiça atrás, junto ao para-brisa
  if (type === 'trunk') return { p: [box.max.x, box.max.y, c.z], axis: 'z', sign: -1 };                // dobradiça na frente, no alto
  return { p: [box.max.x, c.y, s > 0 ? box.min.z + (box.max.z - box.min.z) * 0.35 : box.max.z - (box.max.z - box.min.z) * 0.35], axis: 'y', sign: s }; // porta: eixo vertical na borda da frente
}
function findParts(group, dims, inv, manual, report) {
  const { L, W } = dims, byPath = new Map(); group.traverse((o) => { if (o.userData.p) byPath.set(o.userData.p, o); });
  const sets = {}, add = (type, n) => (sets[type] = sets[type] || []).push(n), taken = new Set(), skip = new Set();
  // marcações feitas à mão valem primeiro
  for (const mk of manual || []) { const n = byPath.get(mk.path); if (!n) continue; taken.add(n); n.traverse((o) => skip.add(o)); if (mk.type !== 'none') add(mk.type, n); }
  const named = { lid: [], door: [] };
  const walk = (n, cls) => {
    if (skip.has(n) || n.userData.rig) return;
    const nm = n.name || ''; let mine = cls;
    if (!cls && nm && hasMesh(n)) { if (RX_LID.test(nm)) mine = 'lid'; else if (RX_DOOR.test(nm) && !RX_NOT_DOOR.test(nm)) mine = 'door'; if (mine) { named[mine].push(n); return; } } // só o nó mais alto que casa
    for (const ch of n.children) walk(ch, mine);
  };
  walk(group, null);
  // nome que cobre o carro inteiro não serve (há modelos em que tudo se chama "boot")
  { const long = named.lid.filter((n) => { const b = boxOf([n], inv); return !b.isEmpty() && b.max.x - b.min.x > L * 0.55; }).length; if (named.lid.length > 3 && long >= Math.max(2, named.lid.length * 0.25)) { report.ignored = named.lid.length; named.lid = []; } } // várias "tampas" do comprimento do carro: o nome não quer dizer tampa
  for (const n of named.lid) { const b = boxOf([n], inv), cx = (b.min.x + b.max.x) / 2; if (b.isEmpty() || b.max.x - b.min.x > L * 0.55) continue; if (cx > L * 0.1) add('hood', n); else if (cx < -L * 0.1) add('trunk', n); }
  const doors = named.door.map((n) => ({ n, b: boxOf([n], inv) })).filter((d) => !d.b.isEmpty() && d.b.max.x - d.b.min.x < L * 0.5 && d.b.max.z - d.b.min.z < W * 0.36 && d.b.min.z * d.b.max.z > 0 && Math.min(Math.abs(d.b.min.z), Math.abs(d.b.max.z)) > W * 0.12); // porta fica inteira de um lado, longe do meio; peça larga demais não é porta
  if (doors.length) {
    // uma ou duas fileiras: separa pela posição ao longo do carro
    const big = doors.filter((d) => d.b.max.x - d.b.min.x > 0.5), xs = (big.length ? big : doors).map((d) => (d.b.min.x + d.b.max.x) / 2), lo = Math.min(...xs), hi = Math.max(...xs), two = hi - lo > 0.6, mid = (lo + hi) / 2;
    for (const d of doors) { const cx = (d.b.min.x + d.b.max.x) / 2, cz = (d.b.min.z + d.b.max.z) / 2; add('door' + (two && cx < mid ? 'R' : 'F') + (cz >= 0 ? 'R' : 'L'), d.n); }
  }
  const flips = {}; for (const mk of manual || []) if (mk.flip) flips[mk.type] = true;
  const parts = [];
  for (const type of Object.keys(PART_NAMES)) {
    const nodes = (sets[type] || []).filter(hasMesh); if (!nodes.length) continue;
    const box = boxOf(nodes, inv); if (box.isEmpty()) continue;
    const kind = type.startsWith('door') ? 'door' : type, h = hinge(kind, box);
    if (flips[type]) { if (kind === 'door') h.p[0] = box.min.x, h.sign = -h.sign; else if (kind === 'hood') h.p[0] = box.max.x, h.sign = -1; else h.p[0] = box.min.x, h.sign = 1; }
    const pivot = new THREE.Group(); pivot.name = 'rig_' + type; pivot.userData.rig = true; pivot.position.set(...h.p); group.add(pivot); pivot.updateWorldMatrix(true, false);
    for (const n of nodes) pivot.attach(n);
    parts.push({ id: type, name: PART_NAMES[type], pivot, axis: h.axis, sign: h.sign, max: THREE.MathUtils.degToRad(PART_MAX[type]), v: 0, target: 0, size: box.getSize(new THREE.Vector3()).toArray().map((x) => +x.toFixed(2)), count: nodes.length });
  }
  report.parts = parts.map((p) => p.id);
  return parts;
}

/* tira o que não é o carro: objetos soltos ao lado (capa, suporte, cenário de vitrine) e o plano de chão ou de sombra embaixo.
   Roda antes de medir o modelo; devolve quantas malhas saíram */
export function pruneExtras(root) {
  root.updateWorldMatrix(true, true); const out = { extra: 0, floor: 0 }, ms = [];
  // caixa medida nos vértices (por amostra): a caixa da geometria girada incha e esconde um plano inclinado no arquivo
  root.traverse((o) => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return; const g = o.geometry, pos = g.attributes.position, st = Math.max(1, Math.floor(pos.count / 4000)), b = new THREE.Box3(); for (let i = 0; i < pos.count; i += st) b.expandByPoint(_v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld)); if (!b.isEmpty()) ms.push({ o, b, n: (g.index ? g.index.count : pos.count) / 3 }); });
  if (ms.length < 3) return out;
  // cenário que veio junto (fundo de estúdio, piso de vitrine): a caixa que guarda quase todos os vértices é o carro; malha muito maior que ela sai
  { const xs = [], ys = [], zs = []; for (const m of ms) { const pos = m.o.geometry.attributes.position, st = Math.max(1, Math.floor(pos.count / 600)); for (let i = 0; i < pos.count; i += st) { _v.fromBufferAttribute(pos, i).applyMatrix4(m.o.matrixWorld); xs.push(_v.x); ys.push(_v.y); zs.push(_v.z); } }
    const q = (a, f) => { const b = Float64Array.from(a).sort(); return b[Math.min(b.length - 1, Math.max(0, Math.round((b.length - 1) * f)))]; };
    const cx = q(xs, 0.99) - q(xs, 0.01), cy = q(ys, 0.99) - q(ys, 0.01), cz = q(zs, 0.99) - q(zs, 0.01), plan = Math.max(cx, cz);
    if (plan > 0) { let n = 0; for (const m of ms) { const z = m.b.getSize(new THREE.Vector3()); if (Math.max(z.x, z.z) > plan * 1.6 || z.y > Math.max(cy * 2.2, plan * 0.9)) { m.kill = true; n++; } }
      if (n && n < ms.length * 0.5) { for (const m of ms) if (m.kill) { m.o.removeFromParent(); out.scene = (out.scene || 0) + 1; } const keep = ms.filter((m) => !m.kill); ms.length = 0; ms.push(...keep); } } }
  if (ms.length < 3) return out;
  const all = new THREE.Box3(); for (const m of ms) all.union(m.b); const span = all.getSize(new THREE.Vector3()), pad = Math.max(span.x, span.y, span.z) * 0.012;
  // conjuntos de malhas que se tocam; o carro é o conjunto com mais triângulos
  const par = ms.map((_, i) => i), find = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, grow = ms.map((m) => m.b.clone().expandByScalar(pad));
  for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) if (grow[i].intersectsBox(ms[j].b)) { const a = find(i), b = find(j); if (a !== b) par[a] = b; }
  const sets = new Map(); ms.forEach((m, i) => { const r = find(i), st = sets.get(r) || { n: 0, b: new THREE.Box3(), list: [] }; st.n += m.n; st.b.union(m.b); st.list.push(m); sets.set(r, st); });
  const main = [...sets.values()].sort((a, b) => b.n - a.n)[0], keep = main.b.clone().expandByScalar(pad * 2);
  for (const st of sets.values()) { if (st === main || keep.intersectsBox(st.b)) continue; for (const m of st.list) { m.o.removeFromParent(); m.gone = true; out.extra++; } }
  // plano deitado, do tamanho do carro ou maior, encostado embaixo: chão de vitrine ou sombra pintada
  const car = new THREE.Box3(); for (const m of ms) if (!m.gone) car.union(m.b); const cs = car.getSize(new THREE.Vector3()), tall = Math.max(cs.x, cs.z);
  for (const m of ms) { if (m.gone) continue; const z = m.b.getSize(new THREE.Vector3()); if (z.y < tall * 0.012 && z.x > cs.x * 0.7 && z.z > cs.z * 0.7 && m.b.min.y < car.min.y + cs.y * 0.04) { m.o.removeFromParent(); out.floor++; } }
  return out;
}

/* a frente está em +X? Vota pelos nomes das peças e pelos materiais de farol e lanterna.
   Devolve 2 (o modelo veio de ré: virar meia volta), 0 (está certo) ou null (sem pista suficiente) */
export function guessFront(root, roles = {}) {
  root.updateWorldMatrix(true, true);
  const RF = /(^|[^a-z])(hood|bonnet|cap[oô]|head.?light|headlamp|farol|grill|windshield|wind.?screen|front.?bumper|bumper.?front)/i, RR = /(^|[^a-z])(trunk|tail.?gate|tail.?light|taillamp|rear.?light|lanterna|rear.?bumper|bumper.?rear|exhaust|spoiler|diffuser)/i;
  const f = [], r = [], b = new THREE.Box3(), c = new THREE.Vector3(), all = new THREE.Box3().setFromObject(root), mid = (all.min.x + all.max.x) / 2, L = all.max.x - all.min.x || 1;
  root.traverse((o) => {
    if (!o.isMesh) return; let nm = ''; for (let q = o, k = 0; q && k < 3; q = q.parent, k++) nm += ' ' + (q.name || '');
    const role = [].concat(o.material).map((m) => roles[m && m.uuid]).find((x) => x === 'headlight' || x === 'taillight');
    const front = RF.test(nm) || role === 'headlight', rear = RR.test(nm) || role === 'taillight'; if (front === rear) return;
    b.setFromObject(o); if (b.isEmpty()) return; (front ? f : r).push((b.getCenter(c).x - mid) / L);
  });
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  if (f.length && r.length) { const d = avg(f) - avg(r); return Math.abs(d) < 0.2 ? null : d < 0 ? 2 : 0; }
  if (f.length) { const a = avg(f); return Math.abs(a) < 0.18 ? null : a < 0 ? 2 : 0; }
  if (r.length) { const a = avg(r); return Math.abs(a) < 0.18 ? null : a > 0 ? 2 : 0; }
  return null;
}

/* marca cada nó com o caminho dele na árvore original, para as marcações manuais sobreviverem ao recarregar */
export function tagPaths(root) { const go = (n, p) => { n.userData.p = p; n.children.forEach((c, i) => go(c, p + '/' + i)); }; go(root, 'r'); }

export function autoRig(group, dims, manual) {
  const report = { wheels: 0, parts: [] }; group.updateWorldMatrix(true, true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  let wheels = [], parts = [];
  try { parts = findParts(group, dims, inv, manual, report); group.updateWorldMatrix(true, true); } catch (e) { report.partsError = String(e.message || e); }
  try { wheels = findWheels(group, dims, inv, report); } catch (e) { report.wheelsError = String(e.message || e); }
  return { wheels, parts, report };
}
export function setPart(part, t) { part.v = t; part.pivot.rotation[part.axis] = part.sign * part.max * t; }
````

## `src/lamps.js`

````js
// Luzes de um modelo importado: acha os faróis, as lanternas e as luzes de dentro (telas, luz ambiente) pelos nomes dos materiais,
// pelo que o arquivo já traz de emissivo e pelo lugar de cada peça no carro. Cada modelo organiza as luzes de um jeito:
// alguns têm um material por lâmpada; outros têm um material só ("Light") para o carro inteiro, e aí a frente acende branca
// e a traseira vermelha. Tudo em coordenadas do carro: frente em +X, chão em y = 0.
import * as THREE from 'three';

const RX_SIG = /signal|indicat|blink|turn.?(sig|l(ight|amp))|(^|[^a-z])seta|pisca|hazard|pantul|sign?_?l(igh)?t?(_|$)/i;                // setas: ficam apagadas
const RX_REV = /revers|rev.?l(ight|amp)|(^|[^a-z])rev([^a-z]|$)|plate.?l(ight|amp)|licen[cs]e/i;                                      // ré e luz de placa
const RX_HEAD = /head.?l(ight|amp)|hedlight|headlights?|low.?beam|high.?beam|running.?l|front.?(led|l(ight|amp))|led.?l(ight|amp)|xenon|farol|fog.?l/i;
const RX_TAIL = /tail.?l|tai?lights?|br(ea|a)ke?[ _.-]?l(ight|amp)|stop.?l(ight|amp)|rear.?_?l(ight|amp)|lantern/i;
const RX_GEN = /(^|[^a-z])lights?([^a-z]|$)|light[a-z]?(_|$)|light.?map|(^|[^a-z])lamps?([^a-z]|$)|(^|[^a-z])leds?([^a-z]|$)|drl|emiss|emit|glow|neon/i;
const RX_SCREEN = /screen|display|lcd|gauge|cluster|dash.?clock|(^|[^a-z])gps|navi|infotain|(^|[^a-z])hud([^a-z]|$)/i;
const RX_NOT = /leather|paint|plastic|metal|carpet|wood|alu|chrome|rubber|fabric|stitch|black|dark|brake.?(dis[ck]|pad|rotor|hub|cal)|badge|logo|emblem/i; // "aluminium_light", "black_lights": peça, não lâmpada
const RX_REFL = /reflector|reflex/i;

const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
const reddish = (c) => c[0] > 0.12 && c[1] < c[0] * 0.32 && c[2] < c[0] * 0.32;
const whitish = (c) => { const mx = Math.max(...c), mn = Math.min(...c); return mx > 0.05 && mn / mx > 0.38; };
const norm = (c) => { const mx = Math.max(...c, 1e-6); return c.map((v) => v / mx); };

/* o que este material é, só pelo nome e pelo que o arquivo diz dele. info: { color, emis, emisMap, map, clear (vidro), n, span }
   cfg = listas conferidas à mão (models/index.json › lights); role = papel escolhido pelo usuário em Oficina › Materiais */
export function lampBase(name, node, info, cfg, role, auto) {
  const own = lum(info.emis) > 0.02 || info.emisMap;
  if (cfg) {
    if ((cfg.none || []).includes(name)) return null;
    const h = (cfg.head || []).includes(name), t = (cfg.tail || []).includes(name);
    if (h && t) return 'gen'; if (h) return 'head'; if (t) return 'tail'; if ((cfg.cabin || []).includes(name)) return 'cabin';
  }
  if (role === 'headlight') return 'head'; if (role === 'taillight') return 'tail'; if (role === 'light') return 'gen';
  if (role && !['other', 'trim', 'interior', 'glass'].includes(role)) return null;                    // o usuário disse que é pintura, roda, pneu, pinça ou disco
  if (info.clear && !reddish(info.color) && !own) return null;                                         // lente transparente por cima da lâmpada (a que já vem acesa no arquivo vale)
  if (RX_SIG.test(name)) return null;
  if (RX_HEAD.test(name) && !RX_NOT.test(name)) return !own && !info.map && lum(info.color) < 0.2 && info.span > 0.5 ? null : 'head'; // "headlight" escuro e espalhado pelo carro é a carcaça
  if (RX_TAIL.test(name) && !RX_NOT.test(name)) return 'tail';
  if (RX_REV.test(name)) return null;
  if (['paint', 'rim', 'tire', 'caliper', 'disc'].includes(auto)) return null;                         // pintura, roda, pneu, pinça, disco: nunca ("brakelight" já passou acima)
  if (RX_REFL.test(name)) return reddish(info.color) ? 'tail' : null;
  if (own) return 'emis';
  if (RX_SCREEN.test(name) && !RX_NOT.test(name) && info.map) return 'screen';                         // mostrador sem textura acenderia chapado
  if (RX_GEN.test(name) && !RX_NOT.test(name)) return 'gen';
  if (node && info.span < 0.45 && !RX_NOT.test(name) && !RX_SIG.test(node) && !RX_REV.test(node)) { if (RX_HEAD.test(node) && /light|lamp|led|beam/i.test(node) && !/tail|rear|back/i.test(node)) return info.map || lum(info.color) > 0.5 ? 'head' : null; }
  if (auto !== 'interior' && reddish(info.color) && info.color[0] > 0.45 && !RX_NOT.test(name) && info.n < 30000) return 'red';   // sem nome de luz, mas vermelho: vale se estiver na ponta de trás
  return null;
}

/* o que acende em cada pedaço: zone = 'F' (frente), 'R' (traseira) ou 'M' (meio); cabin = o pedaço está dentro da cabine.
   Devolve { role, color, map } ou null */
export function lampResolve(base, zone, info, cabin, name = '', warm = false) {
  const own = lum(info.emis) > 0.02 ? norm(info.emis) : null, tex = info.emisMap ? 'emis' : info.map ? 'map' : null, WHITE = warm ? [1, 0.84, 0.62] : [0.92, 0.96, 1], RED = [1, 0.035, 0.02]; // warm = lâmpada halógena dos clássicos
  if (base === 'cabin') return { role: 'cabin', color: own || [1, 1, 1], map: tex };
  if (base === 'head') return zone === 'F' ? { role: 'head', color: own && whitish(own) ? own : WHITE, map: tex } : null;
  if (base === 'tail') return zone === 'R' ? { role: 'tail', color: info.emisMap ? own || [1, 1, 1] : own && reddish(own) ? own : RED, map: tex } : null;
  if (base === 'red') return zone === 'R' ? { role: 'tail', color: RED, map: null } : null;
  if (base === 'lensH') return zone === 'F' ? { role: 'head', color: WHITE, map: null, k: 0.5 } : null;   // sem lâmpada achada: acende a própria lente
  if (base === 'lensT') return zone === 'R' ? { role: 'tail', color: RED, map: null, k: 0.7 } : null;
  if (base === 'gen') return zone === 'F' ? { role: 'head', color: WHITE, map: tex } : zone === 'R' ? { role: 'tail', color: info.emisMap ? [1, 1, 1] : RED, map: tex } : null;
  if (base === 'screen') return zone === 'M' || cabin ? { role: 'cabin', color: own || (tex ? [1, 1, 1] : [0.62, 0.78, 1]), map: tex } : null;
  if (base === 'emis') {
    const c = own || [1, 1, 1];
    if (zone === 'F') return info.emisMap || whitish(c) ? { role: 'head', color: info.emisMap && !own ? [1, 1, 1] : whitish(c) ? c : WHITE, map: info.emisMap ? 'emis' : null } : null; // âmbar ou vermelho na frente: seta
    if (zone === 'R') return info.emisMap ? { role: 'tail', color: c, map: 'emis' } : reddish(c) ? { role: 'tail', color: c, map: null } : RX_GEN.test(name) ? { role: 'tail', color: RED, map: null } : null; // branco atrás: ré ou placa
    return cabin ? { role: 'cabin', color: c, map: info.emisMap ? 'emis' : null } : null;
  }
  return null;
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
function texAvg(tex) {
  try { const im = tex && tex.image; if (!im || typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = c.height = 12; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 12, 12);
    const d = x.getImageData(0, 0, 12, 12).data; let r = 0, g = 0, b = 0, w = 0; for (let i = 0; i < d.length; i += 4) { const l = d[i] + d[i + 1] + d[i + 2]; if (l < 90) continue; r += d[i] * l; g += d[i + 1] * l; b += d[i + 2] * l; w += l * 255; } return w ? [r / w, g / w, b / w] : null; } catch (e) { return null; }
}
const infoOf = (m, n, span) => ({ color: m.color ? m.color.toArray() : [1, 1, 1], emis: m.emissive ? m.emissive.toArray().map((v) => v * (m.emissiveIntensity > 0 ? 1 : 0)) : [0, 0, 0], emisMap: !!m.emissiveMap, map: !!m.map,
  clear: (m.transmission || 0) > 0.05 || (m.transparent && m.opacity < 0.9), n, span });

/* monta as luzes do carro: reparte as malhas de luz em frente, meio e traseira e dá a cada pedaço um material próprio, que acende e apaga.
   group = grupo do carro (frente em +X), dims = { L, W, H }, roles = papel por uuid de material, meta = { roles (por nome), lights } */
export function buildLamps(group, dims, roles, meta = {}) {
  const { L, W, H } = dims, FX0 = L * 0.28, warm = !!(meta.lights && meta.lights.warm), out = { mats: [], head: 0, tail: 0, cabin: 0, list: { head: [], tail: [], cabin: [] }, pos: { hl: null, hr: null, tl: null, tr: null } };
  group.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), M = new THREE.Matrix4();
  const acc = { hl: [0, 0, 0, 0], hr: [0, 0, 0, 0], tl: [0, 0, 0, 0], tr: [0, 0, 0, 0] }, clones = new Map(), todo = [];
  group.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.attributes.position && !Array.isArray(o.material) && o.material && !o.userData.lamp && !o.userData.rigged) todo.push(o); }); // peça de roda não é luz
  // extensão de cada material ao longo do carro (para separar a lâmpada da carcaça que leva o mesmo nome)
  const ext = new Map(), bb = new THREE.Box3();
  for (const o of todo) { const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); bb.copy(g.boundingBox).applyMatrix4(M.multiplyMatrices(inv, o.matrixWorld)); const e = ext.get(o.material.uuid) || { x0: 1e9, x1: -1e9, n: 0 }; e.x0 = Math.min(e.x0, bb.min.x); e.x1 = Math.max(e.x1, bb.max.x); e.n += (g.index ? g.index.count : g.attributes.position.count) / 3; ext.set(o.material.uuid, e); }
  const cloneOf = (m, r) => { const key = m.uuid + r.role + r.color.join() + r.map + (r.k || 1); let c = clones.get(key); if (c) return c;
    c = m.clone(); c.name = m.name; c.emissive = new THREE.Color(...r.color); if ((m.transmission || 0) > 0.05) { c.transmission = 0; c.transparent = true; c.opacity = 0.75; c.depthWrite = false; } else if (m.transparent && m.opacity < 0.55) c.opacity = 0.6; // vidro quase invisível não mostraria a luz
    if (r.role === 'tail' && !r.map && c.color && c.color.g > 0.3) c.color.setRGB(0.22, 0.01, 0.01);                // lente ou peça clara que vira lanterna: base vermelho-escura, senão a luz sai rosa if (r.map === 'map') c.emissiveMap = m.map; else if (r.map !== 'emis') c.emissiveMap = null;
    c.userData = { ...m.userData, lamp: r.role, lampSrc: m.name, lampK: r.k || 1 }; delete c.userData.o; roles[c.uuid] = r.role === 'head' ? 'headlight' : r.role === 'tail' ? 'taillight' : 'light';
    clones.set(key, c); out.mats.push(c); out[r.role]++; out.list[r.role].push(m.name); return c; };
  const off = new Set();
  const run = (pick) => { for (const o of todo) {
    if (o.userData.lamp) continue;
    const m = o.material, e = ext.get(m.uuid), info = infoOf(m, e.n, (e.x1 - e.x0) / L);
    if (meta.lights && (meta.lights.albedo || []).includes(m.name)) { info.emisMap = false; info.emis = [0, 0, 0]; }  // mapa emissivo fraco: acende pela textura de cor
    let node = ''; for (let q = o, k = 0; q && k < 2; q = q.parent, k++) node += ' ' + (q.name || '');
    if (lum(info.emis) > 0.02 || info.emisMap) off.add(m);                                               // o que o arquivo traz aceso e não é farol, lanterna nem tela fica apagado (setas, ré)
    const base = pick(m.name || '', node, info, roles[m.uuid]); if (!base) continue; const FX = base === 'red' && !info.clear ? L * 0.37 : FX0;
    M.multiplyMatrices(inv, o.matrixWorld); const g = o.geometry, pos = g.attributes.position, idx = g.index, tri = (idx ? idx.count : pos.count) / 3, bk = { F: [], M: [], R: [], C: [] }, cen = { F: [0, 0, 0, 0, 0, 0, 0, 0], R: [0, 0, 0, 0, 0, 0, 0, 0] };
    for (let i = 0; i < tri; i++) {
      const ia = idx ? idx.getX(i * 3) : i * 3, ib = idx ? idx.getX(i * 3 + 1) : i * 3 + 1, ic = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
      _a.fromBufferAttribute(pos, ia).applyMatrix4(M); _b.fromBufferAttribute(pos, ib).applyMatrix4(M); _c.fromBufferAttribute(pos, ic).applyMatrix4(M);
      const x = (_a.x + _b.x + _c.x) / 3, y = (_a.y + _b.y + _c.y) / 3, z = (_a.z + _b.z + _c.z) / 3, zone = x > FX ? 'F' : x < -FX ? 'R' : 'M';
      const cab = zone === 'M' && Math.abs(z) < W * 0.4 && y > H * 0.22 && y < H * 0.95;
      (zone === 'M' && cab ? bk.C : bk[zone]).push(ia, ib, ic);
      if (zone !== 'M' && y < H * 0.78) { const s = cen[zone], k = z >= 0 ? 0 : 4; s[k] += x; s[k + 1] += y; s[k + 2] += z; s[k + 3]++; } // a luz de freio do teto não puxa o centro para cima
    }
    const res = { F: bk.F.length ? lampResolve(base, 'F', info, false, m.name, warm) : null, R: bk.R.length ? lampResolve(base, 'R', info, false, m.name, warm) : null, M: null, C: bk.C.length ? lampResolve(base, 'M', info, true, m.name, warm) : null };
    if (base === 'emis' && res.C && bk.C.length > tri * 1.5) { if (res.F) res.F = { ...res.F, role: 'cabin' }; if (res.R) res.R = { ...res.R, role: 'cabin' }; } // material de interior que chega às pontas: tudo é luz de dentro
    if (res.R && res.R.role === 'tail' && res.R.map === 'emis') { const av = texAvg(m.emissiveMap); if (av && !reddish(av)) res.R = { ...res.R, color: [1, 0.035, 0.02] }; }  // mapa emissivo cinza: a lanterna sai vermelha pela cor
    const lit = ['F', 'R', 'C'].filter((k) => res[k]); if (!lit.length) continue;
    for (const k of ['F', 'R']) if (res[k] && res[k].role !== 'cabin') { const s = cen[k], r = res[k].role === 'head' ? 'h' : 't'; for (const [of2, side] of [[0, 'l'], [4, 'r']]) { const a = acc[r + side]; a[0] += s[of2]; a[1] += s[of2 + 1]; a[2] += s[of2 + 2]; a[3] += s[of2 + 3]; } }
    const parts = ['F', 'M', 'R', 'C'].filter((k) => bk[k].length);
    if (parts.length === 1) { o.material = cloneOf(m, res[parts[0]]); o.userData.lamp = res[parts[0]].role; continue; }
    // malha que atravessa o carro: um pedaço por zona, sem copiar os vértices. O que não acende fica com o material original
    const rest = []; for (const k of parts) {
      if (!res[k]) { rest.push(...bk[k]); continue; }
      const ng = new THREE.BufferGeometry(); for (const nm in g.attributes) ng.setAttribute(nm, g.attributes[nm]); ng.setIndex(bk[k]); ng.computeBoundingBox(); ng.computeBoundingSphere();
      const nm = new THREE.Mesh(ng, cloneOf(m, res[k])); nm.name = (o.name || 'luz') + '_' + res[k].role; nm.castShadow = o.castShadow; nm.receiveShadow = o.receiveShadow; nm.userData = { ...o.userData, lamp: res[k].role };
      nm.position.copy(o.position); nm.quaternion.copy(o.quaternion); nm.scale.copy(o.scale); o.parent.add(nm);
    }
    const rg = new THREE.BufferGeometry(); for (const nm in g.attributes) rg.setAttribute(nm, g.attributes[nm]); rg.setIndex(rest); rg.computeBoundingBox(); rg.computeBoundingSphere(); o.geometry = rg; if (!rest.length) o.visible = false;
  } };
  run((name, node, info, auto) => lampBase(name, node, info, meta.lights, (meta.roles || {})[name], auto));
  // nenhum farol (ou nenhuma lanterna) achado: acende a lente transparente que leva nome de luz
  if (!out.head || !out.tail) { const needH = !out.head, needT = !out.tail; run((name, node, info) => (!info.clear || RX_SIG.test(name) ? null : needH && (RX_HEAD.test(name) || RX_GEN.test(name)) ? 'lensH' : needT && (RX_TAIL.test(name) || (RX_GEN.test(name) && !needH)) ? 'lensT' : null)); }
  out.off = [...off]; out.warm = warm; out.gain = (meta.lights && meta.lights.gain) || null; // ganho por carro: { head, tail, cabin }, para lâmpada pequena ou atrás de lente escura
  for (const k of ['hl', 'hr', 'tl', 'tr']) { const a = acc[k]; if (a[3] > 0) out.pos[k] = [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; }
  for (const k of ['head', 'tail', 'cabin']) out.list[k] = [...new Set(out.list[k])];
  return out;
}

/* acende e apaga. st = { head, tail, cabin, k } com k = intensidade (1 = normal) */
export function setLamps(lamps, st) {
  if (!lamps) return; const k = st.k == null ? 1 : st.k, I = { head: st.head ? 3.2 * k : 0, tail: st.tail ? 1.9 * k : 0, cabin: st.cabin ? 1.5 * k : 0 };
  for (const m of lamps.mats) m.emissiveIntensity = I[m.userData.lamp] * (m.emissiveMap ? (m.userData.lamp === 'head' ? 1.9 : 1.4) : 1) * (m.userData.lampK || 1) * ((lamps.gain && lamps.gain[m.userData.lamp]) || 1); // com textura a luz sai pelo desenho da lâmpada, que é mais escuro
  for (const m of lamps.off || []) m.emissiveIntensity = 0;
}
````

## `src/export3d.js`

````js
// Exporta o que está montado (carro, cenário, personagem, luzes e a câmera do take) como GLB,
// para abrir em Blender, Unreal, Cinema 4D, Spline, three.js ou subir em ferramentas de cena 3D.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const shader = (o) => [].concat(o.material || []).some((m) => m && (m.isShaderMaterial || m.isRawShaderMaterial));

/* cópia enxuta de uma árvore: mesma geometria e material, sem userData (que guarda referências internas) */
function copyTree(src, omit, map, st) {
  if (!src.visible || omit.has(src) || src.isLight || src.isSprite || src.isCamera) return null;
  if (src.isReflector) { src.updateWorldMatrix(true, false); st.floorY = new THREE.Vector3().setFromMatrixPosition(src.matrixWorld).y; return null; }
  let dst;
  if (src.isMesh || src.isLine || src.isPoints) {
    if (shader(src) || !src.geometry || !src.geometry.attributes.position || !src.geometry.attributes.position.count) return null;
    if (src.isInstancedMesh) { dst = new THREE.InstancedMesh(src.geometry, src.material, src.count); dst.instanceMatrix = src.instanceMatrix; if (src.instanceColor) dst.instanceColor = src.instanceColor; }
    else if (src.isMesh) dst = new THREE.Mesh(src.geometry, src.material);
    else if (src.isLineSegments) dst = new THREE.LineSegments(src.geometry, src.material);
    else if (src.isLine) dst = new THREE.Line(src.geometry, src.material);
    else dst = new THREE.Points(src.geometry, src.material);
    st.meshes++;
  } else dst = new THREE.Object3D();
  dst.name = (src.name || '').replace(/[\[\]\.:\/]/g, '_');
  if (src.matrixAutoUpdate) { dst.position.copy(src.position); dst.quaternion.copy(src.quaternion); dst.scale.copy(src.scale); } else src.matrix.decompose(dst.position, dst.quaternion, dst.scale);
  map.set(src, dst);
  for (const ch of src.children) { const c = copyTree(ch, omit, map, st); if (c) dst.add(c); }
  return dst;
}

/* luz com a orientação que o glTF espera: o nó aponta -Z para o alvo */
function copyLights(scene, root) {
  const g = new THREE.Object3D(); g.name = 'AG_Luzes'; const p = new THREE.Vector3(), t = new THREE.Vector3(), m = new THREE.Matrix4(); let n = 0;
  scene.traverseVisible((o) => {
    if (!(o.isDirectionalLight || o.isSpotLight || o.isPointLight) || !(o.intensity > 0)) return;
    o.updateWorldMatrix(true, false); p.setFromMatrixPosition(o.matrixWorld);
    const node = new THREE.Object3D(); node.name = 'AG_Luz_' + ++n; node.position.copy(p);
    let l;
    if (o.isPointLight) l = new THREE.PointLight(o.color, o.intensity, o.distance, o.decay);
    else { o.target.updateWorldMatrix(true, false); t.setFromMatrixPosition(o.target.matrixWorld); node.quaternion.setFromRotationMatrix(m.lookAt(p, t, new THREE.Vector3(0, 1, 0))); l = o.isSpotLight ? new THREE.SpotLight(o.color, o.intensity, o.distance, o.angle, o.penumbra, o.decay) : new THREE.DirectionalLight(o.color, o.intensity); l.target.position.set(0, 0, -1); l.add(l.target); }
    l.name = node.name + '_fonte'; node.add(l); g.add(node);
  });
  if (n) root.add(g); return n;
}

const moved = (arr, n, eps = 1e-5) => { for (let i = n; i < arr.length; i++) if (Math.abs(arr[i] - arr[i % n]) > eps) return true; return false; };
function fixQuats(q) { for (let i = 4; i < q.length; i += 4) { if (q[i] * q[i - 4] + q[i + 1] * q[i - 3] + q[i + 2] * q[i - 2] + q[i + 3] * q[i - 1] < 0) { q[i] = -q[i]; q[i + 1] = -q[i + 1]; q[i + 2] = -q[i + 2]; q[i + 3] = -q[i + 3]; } } return q; }

/**
 * engine: o motor · o.car / o.set / o.figure / o.lights: o que entra
 * o.anim: { fps, cam: {p: number[], q: number[], fov, aspect}, nodes: [{ obj, name, p?: number[], q?: number[] }] } amostrado quadro a quadro
 * devolve { blob, stats }
 */
export async function exportGLB(engine, o = {}) {
  const root = new THREE.Scene(); root.name = 'AlteraGarage'; const map = new Map(), st = { meshes: 0, floorY: null, lights: 0, tracks: 0 };
  const omit = new Set([engine.backdrop, engine.ring, engine.scan, engine._hl, ...(o.omit || [])].filter(Boolean));
  if (!o.mark && engine.mark) omit.add(engine.mark);
  const setG = new THREE.Object3D(); setG.name = 'AG_Cenario';
  for (const ch of engine.scene.children) {
    if (ch === engine.carRoot) { if (o.car !== false) { const c = copyTree(ch, omit, map, st); if (c) { c.name = 'AG_Carro'; root.add(c); } } }
    else if (ch === engine.figure) { if (o.figure) { const c = copyTree(ch, omit, map, st); if (c) { c.name = 'AG_Personagem'; root.add(c); } } }
    else if (o.set !== false) { const c = copyTree(ch, omit, map, st); if (c) setG.add(c); }
  }
  if (o.set !== false) {
    if (st.floorY != null) { const f = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: new THREE.Color(engine.studio.floor || '#101012'), roughness: 0.28, metalness: 0.15 })); f.name = 'AG_Piso'; f.position.y = st.floorY; setG.add(f); st.meshes++; }
    if (setG.children.length) root.add(setG);
  }
  if (o.lights !== false) st.lights = copyLights(engine.scene, root);
  const clips = [];
  if (o.anim && o.anim.cam) {
    const a = o.anim, n = a.cam.p.length / 3, times = new Float32Array(n); for (let i = 0; i < n; i++) times[i] = i / a.fps;
    const cam = new THREE.PerspectiveCamera(a.cam.fov, a.cam.aspect, 0.05, 600); cam.name = 'AG_Camera_Take'; cam.position.fromArray(a.cam.p); cam.quaternion.fromArray(a.cam.q); root.add(cam);
    const tracks = [new THREE.VectorKeyframeTrack('AG_Camera_Take.position', times, a.cam.p), new THREE.QuaternionKeyframeTrack('AG_Camera_Take.quaternion', times, fixQuats(a.cam.q.slice()))];
    for (const nd of a.nodes || []) {
      const dst = nd.obj === engine.carRoot ? root.getObjectByName('AG_Carro') : nd.obj === engine.figure ? root.getObjectByName('AG_Personagem') : map.get(nd.obj); if (!dst) continue;
      if (nd.name) dst.name = nd.name; if (!dst.name) continue;
      if (nd.p && moved(nd.p, 3)) tracks.push(new THREE.VectorKeyframeTrack(dst.name + '.position', times, nd.p));
      if (nd.q && moved(nd.q, 4)) tracks.push(new THREE.QuaternionKeyframeTrack(dst.name + '.quaternion', times, fixQuats(nd.q.slice())));
    }
    st.tracks = tracks.length; clips.push(new THREE.AnimationClip('Take', -1, tracks));
  }
  root.updateMatrixWorld(true);
  // o exportador avisa no console a cada atributo que ajusta; são avisos de rotina e não devem aparecer para quem usa
  const warn = console.warn; console.warn = (...a) => { if (!String(a[0]).includes('GLTFExporter')) warn.apply(console, a); };
  let buf; try { buf = await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: true, animations: clips, maxTextureSize: o.maxTex || 2048 }); } finally { console.warn = warn; }
  return { blob: new Blob([buf], { type: 'model/gltf-binary' }), stats: st };
}

/* roteiro para o Blender: depois de importar o GLB, acerta quadros, formato e a lente quadro a quadro (o glTF não anima a lente) */
export function blenderScript(data, glbName) {
  return `# Altera Garage -> Blender
# 1) File > Import > glTF 2.0 e escolha ${glbName}
# 2) Abra este arquivo na aba Scripting e clique em Run Script
import bpy, math
FPS = ${data.fps}
RES = (${data.width}, ${data.height})
FOV = [${data.frames.map((f) => f.fov.toFixed(3)).join(', ')}]  # campo de visao vertical, em graus, um valor por quadro

sc = bpy.context.scene
sc.render.fps = FPS
sc.render.resolution_x, sc.render.resolution_y = RES
sc.frame_start, sc.frame_end = 0, len(FOV) - 1
cam = next((o for o in bpy.data.objects if o.type == 'CAMERA' and 'AG_Camera_Take' in (o.name + (o.parent.name if o.parent else ''))), None)
if cam is None:
    cam = next((o for o in bpy.data.objects if o.type == 'CAMERA'), None)
if cam is None:
    raise SystemExit('Importe o GLB antes de rodar este script.')
sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'
for i, deg in enumerate(FOV):
    cam.data.angle_y = math.radians(deg)
    cam.data.keyframe_insert('lens', frame=i)
print('Camera do take pronta:', cam.name, len(FOV), 'quadros a', FPS, 'fps')
`;
}
````

## `src/exporter.js`

````js
// Exportação: folhas de referência, ZIP sem compressão, gravação de take, prompt
import * as THREE from 'three';
import { frameBox, fovFor } from './camera.js';

/* ---------- salvar arquivo: capacidade do visualizador quando existe, link de download caso contrário ---------- */
let dlCap;
export async function saveFile(filename, data) {
  const blob = data instanceof Blob ? data : new Blob([data]);
  try {
    if (dlCap === undefined) dlCap = window.claude && window.claude.use ? await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]) : null;
    if (dlCap) { await dlCap.save({ filename, data: blob }); return 'ok'; }
  } catch (e) { if (e && e.code === 'declined') return 'recusado'; if (e && e.code === 'rate_limited') return 'aguarde'; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 20000);
  return 'ok';
}
export const canvasBlob = (c, type = 'image/png', q) => new Promise((r) => c.toBlob(r, type, q));

/* ---------- ZIP (método 0, sem compressão) ---------- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xffffffff; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
export async function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = []; let off = 0;
  for (const f of files) {
    const data = f.data instanceof Uint8Array ? f.data : typeof f.data === 'string' ? enc.encode(f.data) : new Uint8Array(await f.data.arrayBuffer());
    const name = enc.encode(f.name), crc = crc32(data), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, 0, true); h.setUint16(12, 0x21, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name); off += 30 + name.length + data.length;
  }
  const cs = central.reduce((s, p) => s + p.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
/* lê ZIPs gerados aqui (entradas sem compressão) */
export async function readZip(blob) {
  const buf = new Uint8Array(await blob.arrayBuffer()), dv = new DataView(buf.buffer), dec = new TextDecoder(), out = {};
  let p = buf.length - 22; while (p >= 0 && dv.getUint32(p, true) !== 0x06054b50) p--;
  if (p < 0) throw new Error('ZIP inválido');
  const n = dv.getUint16(p + 10, true); let c = dv.getUint32(p + 16, true);
  for (let i = 0; i < n; i++) {
    const method = dv.getUint16(c + 10, true), size = dv.getUint32(c + 20, true), nl = dv.getUint16(c + 28, true), xl = dv.getUint16(c + 30, true), cl = dv.getUint16(c + 32, true), lo = dv.getUint32(c + 42, true);
    const name = dec.decode(buf.subarray(c + 46, c + 46 + nl));
    if (method === 0) { const lnl = dv.getUint16(lo + 26, true), lxl = dv.getUint16(lo + 28, true), s = lo + 30 + lnl + lxl; out[name] = buf.subarray(s, s + size); }
    c += 46 + nl + xl + cl;
  }
  return out;
}

/* ---------- folhas de referência ---------- */
const lookCam = (p, a, mm, aspect, near) => (cam) => { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...a); cam.fov = fovFor(mm, aspect); if (near) cam.near = near; };

export function sheetAngles(engine, bg) {
  const d = engine.dims, W = 1536, H = 1024, out = document.createElement('canvas'); out.width = W; out.height = H;
  const x = out.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  const aim = [0, d.H * 0.46, 0];
  const cells = [
    { r: [0, 0, 768, 372], dir: [0, 0.05, 1] }, { r: [768, 0, 768, 372], dir: [1, 0.3, 0.85] },
    { r: [0, 372, 384, 272], dir: [1, 0.12, 0] }, { r: [384, 372, 384, 272], dir: [-1, 0.3, 0.8] }, { r: [768, 372, 384, 272], dir: [-1, 0.12, 0] }, { r: [1152, 372, 384, 272], dir: [-1, 0.32, -0.85] },
    { r: [384, 644, 768, 380], dir: [0.0001, 1, 0], top: true },
  ];
  for (const c of cells) {
    const [cx, cy, cw, ch] = c.r;
    const img = engine.snapshot(cw * 2, ch * 2, (cam) => frameBox(cam, d, c.dir, c.top ? [0, 0, 0] : aim, cw / ch, 70, 1.1, c.top ? Math.PI / 2 : 0), { clean: true, bg });
    x.drawImage(img, cx, cy, cw, ch);
  }
  return out;
}

export function closeupShots(d) {
  const { L, W, H } = d, hx = L / 2, hz = W / 2;
  return [
    ['roda', [hx * 0.62 + 0.3, 0.42, hz + 1.25], [hx * 0.62, 0.36, hz]],
    ['frente', [hx + 1.35, H * 0.72, 0.2], [hx - 0.1, H * 0.5, 0]],
    ['teto', [-0.2, H + 1.5, hz + 0.9], [-0.1, H * 0.95, 0]],
    ['difusor', [-hx - 1.15, 0.32, 0.8], [-hx, 0.32, 0.2]],
    ['farol', [hx + 0.95, H * 0.62, hz * 0.9 + 0.6], [hx * 0.9, H * 0.5, hz * 0.6]],
    ['lanterna', [-hx - 1.05, H * 0.75, hz + 0.4], [-hx * 0.95, H * 0.6, hz * 0.45]],
    ['retrovisor', [hx * 0.3 + 1.0, H * 0.86, hz + 1.0], [hx * 0.15, H * 0.72, hz]],
    ['porta', [hx * 0.25, H * 0.52, hz + 1.25], [hx * 0.25, H * 0.46, hz]],
    ['entrada-de-ar', [hx + 1.0, 0.32, -hz * 0.9 - 0.4], [hx * 0.95, 0.32, -hz * 0.4]],
  ];
}
export function interiorShots(d) {
  const { L, W, H } = d;
  return [
    ['volante', [-L * 0.1, H * 0.74, -W * 0.2], [L * 0.2, H * 0.62, -W * 0.2]],
    ['console', [-L * 0.08, H * 0.8, 0], [L * 0.12, H * 0.45, 0]],
    ['bancos', [L * 0.14, H * 0.78, 0], [-L * 0.12, H * 0.5, 0]],
    ['painel', [-L * 0.1, H * 0.72, W * 0.2], [L * 0.2, H * 0.6, 0]],
    ['porta', [-L * 0.02, H * 0.7, W * 0.05], [0, H * 0.55, -W * 0.5]],
    ['encosto', [L * 0.1, H * 0.76, W * 0.2], [-L * 0.12, H * 0.6, -W * 0.2]],
    ['geral', [-L * 0.2, H * 0.82, 0], [L * 0.25, H * 0.55, 0]],
    ['teto', [-L * 0.05, H * 0.6, 0], [L * 0.02, H * 1.2, 0]],
    ['soleira', [L * 0.02, H * 0.55, -W * 0.3], [L * 0.02, H * 0.2, -W * 0.5]],
  ];
}
export function sheetGrid(engine, shots, { mm = 60, bg = '#050505', clean = true, near } = {}) {
  const W = 1536, H = 1024, cw = 512, ch = Math.round(H / 3), out = document.createElement('canvas'); out.width = W; out.height = H;
  const x = out.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  const singles = [];
  shots.forEach(([name, p, a], i) => {
    const img = engine.snapshot(cw * 2, ch * 2, lookCam(p, a, mm, cw / ch, near), { clean, bg });
    x.drawImage(img, (i % 3) * cw + 1, Math.floor(i / 3) * ch + 1, cw - 2, ch - 2); singles.push({ name, canvas: img });
  });
  return { sheet: out, singles };
}

/* ---------- gravação ---------- */
export function pickMime() {
  if (!window.MediaRecorder) return null;
  for (const m of ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']) if (MediaRecorder.isTypeSupported(m)) return m;
  return null;
}
export function startRecorder(canvas, fps, mbps) {
  const mime = pickMime(); if (!mime || !canvas.captureStream) return null;
  const stream = canvas.captureStream(fps), chunks = [];
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: mbps * 1e6 });
  rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  const done = new Promise((res) => { rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(new Blob(chunks, { type: mime.split(';')[0] })); }; });
  rec.start(250);
  return { stop: () => { rec.stop(); return done; }, ext: mime.startsWith('video/mp4') ? 'mp4' : 'webm' };
}

/* ---------- prompt no formato de referências posicionais ---------- */
export function buildPrompt(o) {
  const refs = []; let n = 0; const tag = (k) => `<<<image_${k}>>>`;
  const add = (on, label) => { if (!on) return null; n++; refs.push(`${tag(n)} ${label}`); return n; };
  const subj = (o.subject || '').trim();
  add(o.base, `base scene (car${subj ? ', ' + subj : ''}, studio, everything)`);
  add(o.angles, 'car seen from all angles');
  add(o.closeups, 'car close-up');
  add(o.interior, 'car interior');
  add(o.subjectRef && subj, subj);
  if (o.video) refs.push('<<<video_1>>> the camera movement to copy');
  const scene = `the ${o.color || ''} car${subj ? `, ${subj} ${o.subjectAction || 'next to it'}` : ''}, the ${o.studio || 'studio'}`.replace(/\s+/g, ' ');
  const lines = [`REFS: ${refs.join(' · ')}.`, ''];
  if (o.video && o.cuts) lines.push(`Copy the exact camera movement and the exact cuts of <<<video_1>>>, shot for shot, and apply them to our scene from the images — ${scene}. Render it photoreal. Keep every cut on the same frame as the reference.`);
  else if (o.video) lines.push(`Copy the exact camera movement of <<<video_1>>> and apply it to our scene from the images — ${scene}. Render it photoreal. No cuts, just one single continuous camera movement from start to finish.`);
  else if (o.cuts) lines.push(`A sequence of shots of our scene from the images — ${scene}. Render it photoreal. Hard cuts only, no dissolves.`);
  else lines.push(`One single continuous take of our scene from the images — ${scene}. Render it photoreal. No cuts.`);
  if (o.camBlock) lines.push('', o.camBlock);
  if (o.light) lines.push('', `Light: ${o.light}`);
  const bans = [o.cuts ? 'no dissolves' : 'no cuts', 'no extra cars', 'no duplicated car', 'no text overlays', 'no logos added', 'no handheld wobble'];
  if (o.video && subj) bans.push('no people other than the one in the images');
  lines.push('', `Forbidden: ${bans.join(', ')}.`);
  return lines.join('\n');
}
````

## `src/gltftex.js`

````js
// Texturas embutidas no GLB decodificadas direto dos bytes, sem passar por endereços blob:
// (alguns ambientes bloqueiam fetch e <img> com blob:, e o modelo inteiro deixava de abrir).
import * as THREE from 'three';

const FILT = { 9728: THREE.NearestFilter, 9729: THREE.LinearFilter, 9984: THREE.NearestMipmapNearestFilter, 9985: THREE.LinearMipmapNearestFilter, 9986: THREE.NearestMipmapLinearFilter, 9987: THREE.LinearMipmapLinearFilter };
const WRAP = { 33071: THREE.ClampToEdgeWrapping, 33648: THREE.MirroredRepeatWrapping, 10497: THREE.RepeatWrapping };

function dataUriToBlob(uri) {
  const m = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(uri); if (!m) return null;
  if (!m[2]) return new Blob([decodeURIComponent(m[3])], { type: m[1] || 'image/png' });
  const bin = atob(m[3]), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new Blob([u8], { type: m[1] || 'image/png' });
}

export function inlineTextures(parser) {
  const json = parser.json, cache = new Map(); let failed = 0;
  const bitmap = (si) => {
    if (cache.has(si)) return cache.get(si);
    const src = json.images[si]; let blobP = null;
    if (src.bufferView !== undefined) blobP = parser.getDependency('bufferView', src.bufferView).then((buf) => new Blob([buf], { type: src.mimeType || 'image/png' }));
    else if (src.uri && /^data:/i.test(src.uri)) { const b = dataUriToBlob(src.uri); blobP = b ? Promise.resolve(b) : null; }
    const p = blobP ? blobP.then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })) : null;
    cache.set(si, p); return p;
  };
  return {
    name: 'ALTERA_inline_textures',
    get failed() { return failed; },
    loadTexture(index) {
      if (typeof createImageBitmap === 'undefined') return null;
      const def = json.textures[index], ext = def.extensions || {};
      const si = (ext.EXT_texture_webp && ext.EXT_texture_webp.source) ?? (ext.EXT_texture_avif && ext.EXT_texture_avif.source) ?? def.source;
      const src = si === undefined ? null : json.images && json.images[si];
      if (!src || ext.KHR_texture_basisu || /ktx2|basis/i.test(src.mimeType || '')) return null; // formatos que o carregador padrão trata
      const p = bitmap(si); if (!p) return null;
      return p.then((img) => {
        const t = new THREE.Texture(img), s = (json.samplers || [])[def.sampler] || {};
        t.flipY = false; t.name = def.name || src.name || '';
        t.magFilter = FILT[s.magFilter] || THREE.LinearFilter; t.minFilter = FILT[s.minFilter] || THREE.LinearMipmapLinearFilter;
        t.wrapS = WRAP[s.wrapS] || THREE.RepeatWrapping; t.wrapT = WRAP[s.wrapT] || THREE.RepeatWrapping;
        t.needsUpdate = true; parser.associations.set(t, { textures: index });
        return t;
      }).catch(() => { failed++; return null; }); // textura ilegível: o modelo abre sem ela
    },
  };
}
````

## `src/plate.js`

````js
// Placa padrão GO-X (imagem enviada pelo cliente, recortada). Fica embutida para o arquivo continuar único.
export const PLATE_GOX = 'data:image/jpeg;base64,…(dados omitidos)…';
````

## `src/refs.js`

````js
// Miniaturas da biblioteca de referências de pose da GO-X (imagens do cliente), para reconhecer cada cena e pose no menu.
export const REF_THUMBS = {
  'r01': 'data:image/webp;base64,…(dados omitidos)…',
  'r03': 'data:image/webp;base64,…(dados omitidos)…',
  'r04': 'data:image/webp;base64,…(dados omitidos)…',
  'r05': 'data:image/webp;base64,…(dados omitidos)…',
  'r07': 'data:image/webp;base64,…(dados omitidos)…',
  'r08': 'data:image/webp;base64,…(dados omitidos)…',
  'r09': 'data:image/webp;base64,…(dados omitidos)…',
  'r10': 'data:image/webp;base64,…(dados omitidos)…',
  'r11': 'data:image/webp;base64,…(dados omitidos)…',
  'r15': 'data:image/webp;base64,…(dados omitidos)…',
  'r16': 'data:image/webp;base64,…(dados omitidos)…',
  'r17': 'data:image/webp;base64,…(dados omitidos)…',
  'r25': 'data:image/webp;base64,…(dados omitidos)…',
  'r27': 'data:image/webp;base64,…(dados omitidos)…',
  'r28': 'data:image/webp;base64,…(dados omitidos)…',
  'r29': 'data:image/webp;base64,…(dados omitidos)…',
  'r30': 'data:image/webp;base64,…(dados omitidos)…',
  'r31': 'data:image/webp;base64,…(dados omitidos)…',
  'r32': 'data:image/webp;base64,…(dados omitidos)…',
  'r33': 'data:image/webp;base64,…(dados omitidos)…',
  'r34': 'data:image/webp;base64,…(dados omitidos)…',
  'r36': 'data:image/webp;base64,…(dados omitidos)…',
  'r37': 'data:image/webp;base64,…(dados omitidos)…',
  'e1': 'data:image/webp;base64,…(dados omitidos)…',
  'e2': 'data:image/webp;base64,…(dados omitidos)…',
  'e3': 'data:image/webp;base64,…(dados omitidos)…',
  'e4': 'data:image/webp;base64,…(dados omitidos)…',
  'r02': 'data:image/webp;base64,…(dados omitidos)…',
  'r14': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m03': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m07': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-e07': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m05': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-s01': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-p02': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m08': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-p03': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m01': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-e06': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-m06': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-c04': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-c01': 'data:image/webp;base64,…(dados omitidos)…',
  'pose-p05': 'data:image/webp;base64,…(dados omitidos)…',
};
````

## `src/logo.js`

````js
// Logo Videomaker do Futuro (arquivo do cliente), branca com transparência, para a skin de mesmo nome.
export const LOGO_VMF = 'data:image/png;base64,…(dados omitidos)…';
export const LOGO_VMF_RATIO = 2.1374;
````

## `src/goxlogo.js`

````js
/* marca GO-X enviada pelo Eduardo em 06/10: logotipo, ícone cheio e ícone em néon (brancos com transparência) */
export const LOGO_GOX = 'data:image/png;base64,…(dados omitidos)…';
export const ICON_GOX = 'data:image/png;base64,…(dados omitidos)…';
export const NEON_GOX = 'data:image/webp;base64,…(dados omitidos)…';
/* assinatura completa (ícone + GOX®), enviada em 06/10 à noite: é a que vai no canto, na vinheta e no letreiro */
export const LOCKUP_GOX = 'data:image/png;base64,…(dados omitidos)…';
````

## `multi.mjs`

````js
// node multi.mjs <w> <h> <steps.json>  — um navegador, várias capturas em sequência
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const [,, w = '1440', h = '900', file] = process.argv;
const steps = JSON.parse(readFileSync(file, 'utf8'));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' });
const errs = [];
await p.addInitScript(() => { window.__fast = true; });
if (process.env.NOBLOB) await p.addInitScript(() => { const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (x) => o(x).replace(/^blob:/, 'blob-request://'); });
p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.type() + ': ' + m.text().slice(0, 300)); });
p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 400)));
await p.goto(process.env.URL || 'file:///home/claude/garage/dist/altera-garage.html');
await p.waitForFunction('window.__ready===true', null, { timeout: 90000 });
for (const [name, js, wait = 1500] of steps) {
  try { const r = await p.evaluate(js); if (r !== undefined) console.log(name, '=>', JSON.stringify(r).slice(0, 400)); } catch (e) { errs.push(name + ' eval: ' + String(e).slice(0, 300)); }
  await p.waitForTimeout(wait);
  if (name.startsWith('-')) continue;
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => { window.__pause = true; setTimeout(r, 700); }))));
  await p.screenshot({ path: 't/' + name + '.png', timeout: 120000 });
  await p.evaluate(() => { window.__pause = false; });
}
console.log(errs.filter(e => !/fonts\.g|ERR_|Failed to load resource/.test(e)).slice(0, 14).join('\n') || 'no errors');
await b.close();
````

## `func.mjs`

````js
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl'] });
const ctx = await b.newContext({ viewport: { width: 760, height: 480 }, acceptDownloads: true });
const p = await ctx.newPage();
const errs = []; p.on('console', m => { if (m.type()==='error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text().slice(0,300)); }); p.on('pageerror', e => errs.push('pageerror: '+String(e).slice(0,400)));
await p.addInitScript(() => { window.__fast = true; });
await p.goto('file:///home/claude/garage/dist/altera-garage.html');
await p.waitForFunction('window.__ready===true', null, { timeout: 90000 });
await p.evaluate(() => window.AlteraGarage.setStudio('vitrine'));
let lastLog = Date.now(); const log = (...a) => { lastLog = Date.now(); console.log(...a); };
// vigia: se um passo ficar mais de 4 min sem responder, pausa o JavaScript da página e mostra onde ele está preso
const cdp = await ctx.newCDPSession(p); await cdp.send('Debugger.enable');
cdp.on('Debugger.paused', (ev) => { console.log('PRESO EM:', ev.callFrames.slice(0, 8).map((f) => `${f.functionName || '(anon)'} L${f.location.lineNumber + 1}:${f.location.columnNumber}`).join(' < ')); process.exit(3); });
setInterval(() => { if (Date.now() - lastLog > 720000) { console.log('sem resposta há 12 min, pausando…'); cdp.send('Debugger.pause').catch((e) => { console.log('pause falhou', String(e)); process.exit(4); }); lastLog = Date.now(); } }, 15000).unref();
// 1. importar GLB por arrastar
const b64 = readFileSync('test_car.glb').toString('base64');
const dt = await p.evaluateHandle((b64) => { const d = new DataTransfer(); d.items.add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], 'test_car.glb')); return d; }, b64);
await p.dispatchEvent('body', 'drop', { dataTransfer: dt });
await p.waitForFunction(() => window.AlteraGarage.list().some(c => c.kind === 'glb'), null, { timeout: 60000 });
await p.waitForTimeout(1500);
log('import:', JSON.stringify(await p.evaluate(() => { const c = window.AlteraGarage.list().find(c => c.kind === 'glb'); return { name: c.name, stats: c.stats, dims: [...document.querySelectorAll('.kv dd')].slice(0,3).map(d => d.textContent) }; })));
await p.evaluate(() => window.AlteraGarage.setPaint('#1747c9', 'perolizada'));
await p.evaluate(()=>new Promise(r=>setTimeout(()=>{window.__pause=true; setTimeout(r,400)},800)));
await p.screenshot({ path: 'f_import.png', timeout: 120000 }); await p.evaluate(() => { window.__pause = false; });
// 2. gravar um take curto
await p.evaluate(() => { window.__take = null; window.AlteraGarage.on('take', t => window.__take = t); window.AlteraGarage.play('rig_roda', { dur: 2 }); });
await p.evaluate(() => { window.AlteraGarage.open('takes', 'gravacao'); document.querySelector('[data-act=res][data-v="720"]').click(); });
const dl1 = p.waitForEvent('download', { timeout: 420000 }).catch(() => null);
await p.click('.recb');
await p.waitForFunction(() => window.__take, null, { timeout: 420000 });
const d1 = await dl1; log('take:', JSON.stringify(await p.evaluate(() => window.__take)), d1 ? d1.suggestedFilename() : 'sem download');
// 3. pacote de referências
await p.evaluate(() => window.AlteraGarage.open('exportar', 'refs'));
const dl2 = p.waitForEvent('download', { timeout: 240000 });
await p.click('[data-act=pack]');
const d2 = await dl2; await d2.saveAs('out_pack.zip'); log('pack:', d2.suggestedFilename());
// 4. prompt
await p.evaluate(() => { window.AlteraGarage.playStyle('beat', { seed: 3 }); document.querySelector('[data-act=item][data-v=exportar]'); }); await p.evaluate(() => window.AlteraGarage.open('exportar', 'prompt')); await p.click('[data-act=p-cam]');
writeFileSync('out_prompt.txt', await p.inputValue('#promptOut'));
// 5. biblioteca com modelos e reimportação
await p.evaluate(() => window.AlteraGarage.open('exportar', 'lib'));
const dl3 = p.waitForEvent('download', { timeout: 120000 });
await p.click('[data-act=libzip]');
const d3 = await dl3; await d3.saveAs('out_lib.zip'); log('lib:', d3.suggestedFilename());
log('styles:', JSON.stringify(await p.evaluate(() => window.AlteraGarage.styles().map(s => { const r = window.AlteraGarage.playStyle(s.id, { seed: 2 }); return s.id + ':' + r.length + 'pl/' + r.reduce((a, b) => a + b.dur, 0).toFixed(1) + 's'; }))));
log('moves:', await p.evaluate(() => { const m = window.AlteraGarage.moves(); const bad = []; for (const x of m) { try { window.AlteraGarage.play(x.id); } catch (e) { bad.push(x.id + ' ' + e.message); } } return m.length + ' movimentos, erros: ' + (bad.join('; ') || 'nenhum'); }));
log('cenarios:', await p.evaluate(() => { const bad = []; const ids = ['avenida','loja','loja_entrega','loja_chegada','loja_vitrine','loja_posto','loja_showroom','loja_salao','loja_noite','hex','gox','chumbo','tubos','azul','garagem','heliponto','rua','ponte','drift','pista','dojo','ciclorama','previz','tunel','hangar','poente','vitrine']; for (const id of ids) { try { window.AlteraGarage.setStudio(id); } catch (e) { bad.push(id + ' ' + e.message); } } return ids.length + ' cenarios, erros: ' + (bad.join('; ') || 'nenhum'); }));
log('poses:', await p.evaluate(() => { const g = window.AlteraGarage, ps = g.poses(), bad = []; g.open('estudio', 'personagem'); for (const x of ps) { try { g.setPose(x.id); } catch (e) { bad.push(x.id + ' ' + e.message); } } return ps.length + ' poses, erros: ' + (bad.join('; ') || 'nenhum'); }));
log('cenas:', await p.evaluate(async () => { const g = window.AlteraGarage, sc = g.scenes(), bad = [], t0 = performance.now(); for (const x of sc) { try { g.setScene(x.id); g.playScene(x.id); } catch (e) { bad.push(x.id + ' ' + e.message); } await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 60))); } return sc.length + ' cenas em ' + Math.round((performance.now() - t0) / 1000) + ' s, erros: ' + (bad.join('; ') || 'nenhum'); }));
log('placa:', JSON.stringify(await p.evaluate(async () => { const g = window.AlteraGarage; const a = await g.setPlate({ text: 'TESTE 01', style: 'metal' }); const b = await g.setPlate({ default: true }); g.setBlur(false); g.setDriving(true, 90); return [a.src, a.style, b.src]; })));
log('quadros:', await p.evaluate(() => { const g = window.AlteraGarage, bad = []; g.setDriving(false); g.setStudio('hex'); g.open('takes', 'movimento'); let n = 0; for (const x of g.moves()) { try { g.play(x.id); for (const t of [0, 0.31, 0.62, 0.93]) { const c = window.__frame(t, true); if (!c.every(Number.isFinite)) bad.push(x.id + ' NaN em ' + t); n++; } } catch (e) { bad.push(x.id + ' ' + e.message); } } for (const s of g.styles()) { try { g.playStyle(s.id); for (const t of [0.1, 0.5, 0.9]) { window.__frame(t, true); n++; } } catch (e) { bad.push(s.id + ' ' + e.message); } } return n + ' quadros, erros: ' + (bad.join('; ') || 'nenhum'); }));
log('troca:', JSON.stringify(await p.evaluate(async () => { const g = window.AlteraGarage, ids = g.list().map((c) => c.id), out = []; g.setStudio('hex'); g.open('takes', 'troca'); const p0 = g.list().find((c) => c.id === ids[1]).setup.paint;
  for (const fx of ['varredura', 'brilho', 'corte']) { g.setSwap({ stages: [{ car: ids[0] }, { car: ids[1] }, { car: ids[1], paint: '#e85a9b' }, { car: ids[ids.length - 1] }], fx, on: true }); for (const mv of g.moves().filter((m) => m.group === 'Troca')) { g.play(mv.id); await new Promise((r) => setTimeout(r, 400)); const seen = new Set(); for (let i = 0; i <= 60; i++) { window.__frame(i / 60, true); seen.add(g.swap().current); } out.push(fx[0] + ':' + mv.id.replace('troca_', '') + '=' + [...seen].sort().join('')); } }
  g.playStyle('beat'); const sq = new Set(); for (let i = 0; i <= 40; i++) { window.__frame(i / 40, true); sq.add(g.swap().current); } out.push('combo=' + [...sq].sort().join(''));
  g.setSwap({ on: false }); window.__frame(0.5, true); out.push('off=' + g.swap().on + '/' + g.swap().current, 'pintura intacta=' + (g.list().find((c) => c.id === ids[1]).setup.paint === p0)); return out; })));
await p.waitForTimeout(3000);
log(errs.join('\n') || 'no errors');
await b.close();
````

## `models/index.json`

````json
[
 {
  "file": "2016_custom_land_rover_range_rover_sport.glb",
  "name": "Range Rover Sport 2016",
  "brand": "Land Rover",
  "author": "Ken Davie",
  "license": "CC-BY-SA-4.0",
  "source": "https://sketchfab.com/3d-models/2016-custom-land-rover-range-rover-sport-54b717eea6ab44f9820736cbbc4dd566",
  "size": 14585976,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "head": 2.4
   }
  }
 },
 {
  "file": "2023_ferrari_sf90_xx_stradale.glb",
  "name": "SF90 XX Stradale",
  "brand": "Ferrari",
  "author": "Ddiaz Design",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/2023-ferrari-sf90-xx-stradale-2c80c667232544649328cf3589921bcd",
  "size": 6172640,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "none": [
    "phong1"
   ]
  }
 },
 {
  "file": "bmw_m4_f82.glb",
  "name": "M4 F82",
  "brand": "BMW",
  "author": "Black Snow",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188",
  "size": 5452724,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "corvette_stingray.glb",
  "name": "Corvette Stingray",
  "brand": "Chevrolet",
  "author": "Harri3D",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/corvette-stingray-edabade6d6074197ba73a52809e398a4",
  "size": 4959868,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "head": [
    "Light",
    "Glass.001"
   ],
   "tail": [
    "Light",
    "Glass.001",
    "Glass_Red"
   ]
  }
 },
 {
  "file": "ferrari_f40.glb",
  "name": "F40",
  "brand": "Ferrari",
  "author": "Black Snow",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/ferrari-f40-52a66c41cfcd4f999fb1b1c49bf24d70",
  "size": 2500644,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "warm": true
  }
 },
 {
  "file": "free_1975_porsche_911_930_turbo.glb",
  "name": "911 Turbo 930 1975",
  "brand": "Porsche",
  "author": "Lionsharp Studios",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/free-1975-porsche-911-930-turbo-8568d9d14a994b9cae59499f0dbed21e",
  "size": 6965472,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "warm": true
  }
 },
 {
  "file": "free_bmw_m3_e30.glb",
  "name": "M3 E30",
  "brand": "BMW",
  "author": "Martin Trafas",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/free-bmw-m3-e30-ac3c7013434e403e8faff87948caf422",
  "size": 3971584,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "warm": true
  }
 },
 {
  "file": "free_porsche_911_carrera_4s.glb",
  "name": "911 Carrera 4S",
  "brand": "Porsche",
  "author": "Karol Miklas",
  "license": "CC-BY-SA-4.0",
  "source": "https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf",
  "size": 5744216,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "head": 2.0
   }
  }
 },
 {
  "file": "land_rover_defender_110.glb",
  "name": "Defender 110",
  "brand": "Land Rover",
  "author": "meeww",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/land-rover-defender-110-5773ec04488b46148816b5f7a9f3f44f",
  "size": 7872208,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "warm": true,
   "tail": [
    "Material.009",
    "Material.007"
   ]
  }
 },
 {
  "file": "land_rover_defender_90_lowpoly.glb",
  "name": "Defender 90",
  "brand": "Land Rover",
  "author": "kekis69",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/land-rover-defender-90-lowpoly-88e5f30687ec4d508cebafa876e014d6",
  "size": 774700,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "warm": true
  }
 },
 {
  "file": "porsche_911.glb",
  "name": "911",
  "brand": "Porsche",
  "author": "Outlaw Games™",
  "license": "CC-BY-NC-4.0",
  "source": "https://sketchfab.com/3d-models/porsche-911-597734ea90bc472fb52d937feed3af14",
  "size": 1635052,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "porsche_gt3_rs.glb",
  "name": "911 GT3 RS",
  "brand": "Porsche",
  "author": "Black Snow",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/porsche-gt3-rs-e738eae819c34d19a31dd066c45e0f3d",
  "size": 4929340,
  "yaw": 0,
  "thumb": "…",
  "default": true
 },
 {
  "file": "tesla_2018_model_3.glb",
  "name": "Model 3",
  "brand": "Tesla",
  "author": "Ameer Studio",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/tesla-2018-model-3-5ef9b845aaf44203b6d04e2c677e444f",
  "size": 6186280,
  "yaw": 2,
  "thumb": "…",
  "lights": {
   "head": [
    "foglight_r",
    "foglight_l",
    "right_front_light",
    "left_front_light",
    "aluminium_light.0"
   ],
   "gain": {
    "head": 1.5
   }
  }
 },
 {
  "file": "tesla_cybertruck.glb",
  "name": "Cybertruck",
  "brand": "Tesla",
  "author": "hashikemu",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/tesla-cybertruck-657e71b3e2ad468196668e9c9df708fb",
  "size": 380196,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "tesla_roadster_2020.glb",
  "name": "Roadster 2020",
  "brand": "Tesla",
  "author": "metarex.4d",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/tesla-roadster-2020-1fbf29e297bd4a17ac39a00a378441d8",
  "size": 8223740,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "head": 1.5
   }
  }
 },
 {
  "file": "range_rover_sport_2018.glb",
  "name": "Range Rover Sport 2018",
  "brand": "Land Rover",
  "author": "diw3d",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/range-rover-sport-2018-d1fe581b3baf4af89275e9aa9a1392e2",
  "size": 4461472,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2019_porsche_718_boxster_t.glb",
  "name": "718 Boxster T 2019",
  "brand": "Porsche",
  "author": "Ddiaz Design",
  "license": "CC-BY-NC-SA-4.0",
  "source": "https://sketchfab.com/3d-models/2019-porsche-718-boxster-t-5ab56c0a7666450cabb59d5e44539a12",
  "size": 6026896,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "head": [
    "Light"
   ],
   "tail": [
    "Light"
   ],
   "albedo": [
    "Light"
   ],
   "gain": {
    "tail": 2.2
   }
  }
 },
 {
  "file": "porsche_718_boxster_spyder_rs.glb",
  "name": "718 Spyder RS",
  "brand": "Porsche",
  "author": "Mona x Supercars",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/porsche-718-boxster-spyder-rs-1a87f610bb854c6395ed8b03ba8e1965",
  "size": 5565476,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2020_porsche_macan.glb",
  "name": "Macan 2020",
  "brand": "Porsche",
  "author": "tonielpro520",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/2020-porsche-macan-14e73d3348d44fabb01ced4aa60c7db6",
  "size": 5016008,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "tail": 1.6
   }
  }
 },
 {
  "file": "2022_porsche_cayenne_turbo_gt.glb",
  "name": "Cayenne Turbo GT 2022",
  "brand": "Porsche",
  "author": "Ddiaz Design",
  "license": "CC-BY-NC-SA-4.0",
  "source": "https://sketchfab.com/3d-models/2022-porsche-cayenne-turbo-gt-74fbea5a4dfc4197839fdd2bf654369a",
  "size": 6203220,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2021_jeep_grand_commander_k8.glb",
  "name": "Grand Commander 2021",
  "brand": "Jeep",
  "author": "Ddiaz Design",
  "license": "CC-BY-NC-SA-4.0",
  "source": "https://sketchfab.com/3d-models/2021-jeep-grand-commander-k8-10ce4861ef62411183c185ca1998d1c2",
  "size": 4590120,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2023_audi_r8_coupe_v10_gt_rwd.glb",
  "name": "R8 V10 GT RWD 2023",
  "brand": "Audi",
  "author": "007",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/2023-audi-r8-coupe-v10-gt-rwd-351ad9c438fd49289d136e4679943f52",
  "size": 5343528,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "head": 1.6
   }
  }
 },
 {
  "file": "audi_r8.glb",
  "name": "R8",
  "brand": "Audi",
  "author": "wallon",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/audi-r8-e17e438f076f4427a58d93aa779edaed",
  "size": 4130916,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2023_bmw_3_series.glb",
  "name": "Série 3 2023",
  "brand": "BMW",
  "author": "solid3DDD",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/2023-bmw-3-series-82534fdddd7e46e4bdb202d6c1d3c0e7",
  "size": 6859928,
  "yaw": 2,
  "thumb": "…"
 },
 {
  "file": "2023_bmw_m2_g87_adro_carbon_fiber_aero_body_kit.glb",
  "name": "M2 G87 ADRO",
  "brand": "BMW",
  "author": "Ddiaz Design",
  "license": "CC-BY-4.0",
  "source": "https://sketchfab.com/3d-models/2023-bmw-m2-g87-adro-carbon-fiber-aero-body-kit-8cfd37cb5dd14596b88037f88293a96d",
  "size": 4152556,
  "yaw": 0,
  "thumb": "…"
 },
 {
  "file": "2023_ferrari_purosangue.glb",
  "name": "Purosangue 2023",
  "brand": "Ferrari",
  "author": "Ddiaz Design",
  "license": "CC-BY-NC-SA-4.0",
  "source": "https://sketchfab.com/3d-models/2023-ferrari-purosangue-541dc84c37174356a7b0efd44904593d",
  "size": 6497944,
  "yaw": 0,
  "thumb": "…",
  "lights": {
   "gain": {
    "tail": 2.4
   }
  }
 }
]
````
