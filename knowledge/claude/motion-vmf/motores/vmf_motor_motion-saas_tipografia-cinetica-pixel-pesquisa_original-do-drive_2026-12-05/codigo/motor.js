// MOTOR MOTION SAAS (VMF). Engenharia reversa das promos de produto do @auxestudios.co (Framer) e do @beemx.studio (Lovable),
// somada ao estudo do charchit.creates. Sem narração: a música manda no relógio. Cada cena dura um número de batidas,
// corta na batida e abre com chicote; frase curta + interface recriada em vetor + cursor agindo; silêncio antes da virada;
// logo no fim. Contrato do renderizador: window.total, window.renderAt(t) (função pura de t), window.eventos (som).
import { fundo } from './fundo.js';
import { blocosFuturo } from './futuro.js';
import { blocosAgente } from './agente.js';
import { blocosTipo } from './tipo.js';

const Q = new URLSearchParams(location.search);
const P = await (await fetch(Q.get('p') || 'planos/futurecut.json')).json();
const [W, H] = P.formato === '9:16' ? [1080, 1920] : [1920, 1080];
const U = Math.min(W, H) / 1080, VERT = H > W;
const BEAT = 60 / (P.bpm || 128);
const M = { nome: 'Produto', cor: '#E9F56A', cor2: '#111114', fundo: 'tecido', fonte: 'InterDisplay', ...(P.marca || {}) };
const PALETA = M.paleta || [M.cor, '#ffb347', '#7c8cff', '#ff6b8a', '#5ee0c8', '#1b1b20'];

// ---------- utilidades (tudo função de t, nada guardado entre quadros) ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const expoOut = (k) => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k));
const backOut = (k, s = 1.70158) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const inOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const px = (v) => `${(v * U).toFixed(2)}px`;
const ser = (t) => String(t ?? '').replace(/\*([^*]+)\*/g, '<em class="serifa">$1</em>');
const limpo = (t) => String(t ?? '').replace(/\*/g, '');
function h(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
function tf(el, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = 1, o = 1, blur = 0, skew = 0 } = {}) {
  el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) skewX(${skew.toFixed(3)}deg) scale(${(s * sx).toFixed(4)},${s.toFixed(4)})`;
  el.style.opacity = o.toFixed(3); el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
}

const palco = document.getElementById('palco'), mundo = document.getElementById('mundo'), curCam = document.getElementById('cursor-camada');
palco.style.width = W + 'px'; palco.style.height = H + 'px'; palco.style.setProperty('--destaque', M.destaque || M.cor);
document.getElementById('fundo').width = W; document.getElementById('fundo').height = H;
const FUNDO = fundo(document.getElementById('fundo'), M, U);

// ---------- linha do tempo em batidas ----------
let tt = 0;
const cenas = P.cenas.map((c, i) => { const dur = c.segundos ?? (c.batidas ?? 4) * BEAT; const o = { ...c, i, ini: tt, dur }; tt += dur; return o; });
export const total = +(tt + (P.cauda ?? 0)).toFixed(3);
const eventos = []; const ev = (t, tipo, forca = 1) => eventos.push({ t: +t.toFixed(3), tipo, forca });

// ---------- peças de interface recriadas em vetor ----------
const tinta = (c) => (c.fundo === 'escuro' || ((M.fundo === 'escuro' || M.fundo === 'futuro' || M.fundo === 'cromo') && c.fundo !== 'claro') ? (M.tintaClara || '#fff') : (M.tinta || '#0b0b0f'));
const marcaMini = (sz) => M.marcaImg ? `<img src="${M.marcaImg}" style="width:${sz}px;height:${sz}px;border-radius:${sz * 0.24}px;display:inline-block">` : `<span style="width:${sz}px;height:${sz}px;border-radius:${sz * 0.28}px;background:${M.cor};display:inline-block"></span>`;
const logoMini = (sz = 22) => `<span style="display:inline-flex;align-items:center;gap:${px(8)};font:${M.pesoLogo || 700} ${px(sz)} ${M.fonteLogo || 'Inter'}">${marcaMini(sz * U * 1.15)}${M.nome}</span>`;
function cartaoMidia(i, w, hh, item = {}) {   // card de conteúdo (produto, corte, tela): gradiente + legenda + selo
  const c1 = item.cor || PALETA[i % PALETA.length], c2 = item.cor2 || PALETA[(i + 2) % PALETA.length];
  return `<div style="position:relative;width:${w}px;height:${hh}px;border-radius:${px(14)};overflow:hidden;background:linear-gradient(${140 + i * 37}deg,${c1},${c2})">
    <div style="position:absolute;inset:0;background:radial-gradient(circle at ${30 + hash(i) * 40}% ${30 + hash(i + 3) * 30}%,rgba(255,255,255,.55),transparent 55%)"></div>
    ${item.imagem ? `<img src="${item.imagem}" style="position:absolute;left:12%;top:10%;width:76%;height:auto;filter:drop-shadow(0 12px 24px rgba(0,0,0,.35))">` : ''}
    ${item.titulo ? `<div style="position:absolute;left:8%;right:8%;bottom:9%;font:700 ${Math.max(10, w * 0.085)}px Inter;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.45)">${item.titulo}</div>` : ''}
    ${item.nota != null ? `<div style="position:absolute;right:7%;top:6%;padding:${px(4)} ${px(9)};border-radius:999px;background:#0b0b0f;color:${M.cor};font:700 ${Math.max(10, w * 0.075)}px Inter">${item.nota}</div>` : ''}
  </div>`;
}
function site(w, hh, opt = {}) {   // site/app de exemplo da marca: nav, título, cards
  const itens = opt.itens || P.itens || [{}, {}, {}];
  const n = Math.min(itens.length, opt.n || 3), cw = (w * 0.86 - (n - 1) * w * 0.025) / n, ch = opt.vertical ? cw * 16 / 9 : hh * 0.42;
  return `<div style="width:${w}px;height:${hh}px;background:#fafafa;color:#0b0b0f;position:relative;overflow:hidden">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:${hh * 0.04}px ${w * 0.07}px">${logoMini(hh * 0.035)}
      <div style="display:flex;gap:${w * 0.03}px;font:500 ${hh * 0.026}px Inter;color:#555">${(opt.links || ['Produto', 'Preços', 'Entrar']).map((l) => `<span>${l}</span>`).join('')}</div></div>
    <div style="padding:0 ${w * 0.07}px;font:700 ${hh * 0.075}px ${M.fonte};letter-spacing:-0.02em;line-height:1.02;max-width:${w * 0.55}px">${opt.titulo || P.titulo || M.nome}</div>
    <div class="cards" style="position:absolute;left:${w * 0.07}px;right:${w * 0.07}px;bottom:${hh * 0.07}px;display:flex;gap:${w * 0.025}px;align-items:flex-end">
      ${itens.slice(0, n).map((it, i) => `<div class="card" data-i="${i}" style="flex:none;transform-origin:50% 100%">${cartaoMidia(i, cw, ch, it)}</div>`).join('')}</div>
    ${opt.botao ? `<div class="botao chip" style="position:absolute;right:${w * 0.07}px;top:${hh * 0.15}px;padding:${hh * 0.022}px ${hh * 0.045}px;background:${M.botaoCor || '#2f6bff'};color:${M.botaoTexto || '#fff'};font-size:${hh * 0.03}px">${opt.botao}</div>` : ''}
  </div>`;
}
function janela(w, hh, inner, opt = {}) {
  return `<div class="janela" style="width:${w}px;height:${hh}px;left:${-w / 2}px;top:${-hh / 2}px">
    <div class="barra">${['#ff5f57', '#febc2e', '#28c840'].map((c) => `<span class="bola" style="background:${c}"></span>`).join('')}
      <div style="margin-left:${px(14)};flex:1;height:${px(22)};border-radius:${px(8)};background:#e9e9ee;font:500 ${px(12)} Inter;color:#888;display:flex;align-items:center;padding-left:${px(10)}">${opt.url || (M.site || M.nome.toLowerCase() + '.com')}</div></div>
    <div style="position:absolute;top:38px;left:0;right:0;bottom:0">${inner}</div></div>`;
}
function miniUI(i, w, hh) {      // telas variadas para a explosão (painel, lista, perfil, gráfico)
  const tipo = i % 4, c = PALETA[i % PALETA.length];
  let corpo = '';
  if (tipo === 0) corpo = `<div style="display:flex;gap:${w * 0.04}px;align-items:flex-end;height:${hh * 0.45}px;padding:0 ${w * 0.08}px">${[5, 8, 4, 9, 6, 10, 7].map((v, k) => `<div style="flex:1;height:${v * 9}%;border-radius:4px;background:${k === 5 ? c : '#e3e3ea'}"></div>`).join('')}</div>`;
  if (tipo === 1) corpo = [0, 1, 2, 3].map((k) => `<div style="display:flex;gap:8px;align-items:center;margin:${hh * 0.04}px ${w * 0.08}px"><div style="width:${hh * 0.1}px;height:${hh * 0.1}px;border-radius:50%;background:${PALETA[(i + k) % PALETA.length]}"></div><div class="linha" style="flex:1"></div></div>`).join('');
  if (tipo === 2) corpo = `<div style="margin:${hh * 0.05}px ${w * 0.08}px">${cartaoMidia(i, w * 0.84, hh * 0.45)}</div><div class="linha" style="margin:0 ${w * 0.08}px;width:60%"></div>`;
  if (tipo === 3) corpo = `<div style="margin:${hh * 0.06}px auto;width:${hh * 0.42}px;height:${hh * 0.42}px;border-radius:50%;background:conic-gradient(${c} 0 ${55 + hash(i) * 35}%,#ececf2 0)"></div>`;
  const escuro = hash(i + 9) < 0.35;
  return `<div style="width:${w}px;height:${hh}px;border-radius:${px(12)};overflow:hidden;background:${escuro ? '#141418' : '#fff'};box-shadow:0 18px 50px rgba(0,0,0,.35)">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:${hh * 0.06}px ${w * 0.08}px"><div class="linha" style="width:35%;background:${escuro ? '#2a2a33' : '#e4e4ea'}"></div><div style="width:${hh * 0.08}px;height:${hh * 0.08}px;border-radius:50%;background:${c}"></div></div>${corpo}</div>`;
}
const cursorSVG = (cor = '#0b0b0f', borda = '#fff') => `<svg width="${30 * U}" height="${30 * U}" viewBox="0 0 24 24"><path d="M3 2 L3 19 L8 14.5 L11.2 21.5 L14 20.3 L10.9 13.4 L17.5 13.4 Z" fill="${cor}" stroke="${borda}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
function cursorEl(cor, borda) { const c = h(`<div class="abs" style="left:0;top:0;transform-origin:0 0">${cursorSVG(cor, borda)}<div class="anel abs" style="left:${-22 * U}px;top:${-22 * U}px;width:${44 * U}px;height:${44 * U}px;border-radius:50%;border:${2.5 * U}px solid ${M.cor};opacity:0"></div></div>`); return c; }
// trilha do cursor: [{t, x, y, clique}] em tempo local e px do palco; anda em curva suave e afunda no clique
function poseCursor(el, kf, lt) {
  if (!kf || !kf.length) { el.style.opacity = 0; return; }
  let a = kf[0], b = kf[0];
  for (let i = 0; i < kf.length; i++) { if (kf[i].t <= lt) { a = kf[i]; b = kf[Math.min(i + 1, kf.length - 1)]; } }
  const k = a === b ? 0 : inOut(seg(lt, a.t, b.t)), arco = Math.sin(Math.PI * k) * 40 * U;
  const x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, k) - arco;
  const cl = kf.filter((f) => f.clique && lt >= f.t - 0.08 && lt < f.t + 0.45).pop();
  const aperto = cl ? 1 - 0.18 * Math.exp(-Math.pow((lt - cl.t) / 0.06, 2)) : 1;
  el.style.opacity = seg(lt, kf[0].t - 0.15, kf[0].t).toFixed(3);
  el.style.transform = `translate(${x}px,${y}px) scale(${aperto})`;
  const anel = el.querySelector('.anel');
  if (cl) { const r = seg(lt, cl.t, cl.t + 0.4); anel.style.opacity = ((1 - r) * 0.9).toFixed(3); anel.style.transform = `scale(${0.4 + 1.2 * expoOut(r)})`; } else anel.style.opacity = 0;
}
// texto com rastro (chicote): cópias atrás na direção do movimento, como o "An idea" do Framer
function rastro(el, n = 4) { const g = h(`<div class="abs" style="left:0;top:0;transform-style:preserve-3d"></div>`); const cs = []; for (let i = n; i >= 0; i--) { const c = el.cloneNode(true); c.style.position = 'absolute'; g.appendChild(c); cs.push(c); } return { g, cs: cs.reverse() }; }

// ---------- blocos de cena ----------
const BLOCOS = {
  // cursores coloridos de colaboração que escrevem a frase de abertura (Framer, 0-4 s)
  cursores(c) {
    const el = h(`<div class="cena"></div>`), pal = c.texto.split(' '), cores = c.cores || ['#ff4d4d', '#f5c400', '#3b5bff', '#20b26b'], nomes = c.nomes || ['Ana', 'Leo', 'Bia', 'Rui'], avs = c.avatares || [];
    const guia = h(`<div class="abs" style="inset:0;opacity:.0"><div class="abs" style="left:${W * 0.5}px;top:0;bottom:0;width:1px;background:rgba(0,0,0,.12)"></div><div class="abs" style="top:${H * 0.5}px;left:0;right:0;height:1px;background:rgba(0,0,0,.12)"></div><div class="abs" style="left:${W * 0.25}px;top:0;bottom:0;width:1px;background:rgba(0,0,0,.07)"></div><div class="abs" style="left:${W * 0.75}px;top:0;bottom:0;width:1px;background:rgba(0,0,0,.07)"></div></div>`);
    el.appendChild(guia);
    const tam = (c.tamanho || 64) * U, linha = h(`<div class="abs" style="left:0;top:${H / 2 - tam * 0.6}px;width:${W}px;text-align:center;font:${c.peso || 600} ${tam}px ${c.fonte || 'Inter'};letter-spacing:-0.03em;color:${tinta(c)};white-space:nowrap"></div>`); el.appendChild(linha);
    const spans = pal.map((w) => { const s = h(`<span style="display:inline-block;margin:0 ${tam * 0.12}px"></span>`); linha.appendChild(s); return s; });
    const curs = pal.map((w, i) => { const n = i % cores.length, k = cursorEl(cores[n], '#fff'); k.appendChild(h(`<div class="chip abs" style="left:${26 * U}px;top:${24 * U}px;padding:${3 * U}px ${10 * U}px ${3 * U}px ${avs[n] ? 3 * U : 10 * U}px;background:${cores[n]};color:#fff;font-size:${15 * U}px;white-space:nowrap">${avs[n] ? `<img src="${avs[n]}" style="width:${26 * U}px;height:${26 * U}px;border-radius:50%;background:#fff">` : ''}${nomes[n % nomes.length]}</div>`)); el.appendChild(k); return k; });
    const passo = Math.min(0.55, (c.dur * 0.7) / pal.length);
    const kfs = pal.map((w, i) => { const sx = hash(i + 1) * W, sy = (hash(i + 2) < 0.5 ? 0.12 : 0.85) * H; return [{ t: i * passo * 0.6, x: sx, y: sy }, { t: i * passo * 0.6 + passo, x: 0, y: H / 2 }, { t: c.dur, x: 0, y: H / 2 + 60 * U }]; });
    pal.forEach((w, i) => { const t0 = i * passo * 0.6 + passo; for (let j = 0; j < w.length; j++) ev(c.ini + t0 + j * 0.05, 'tecla', 0.6); });
    return { el, update(lt) {
      tf(guia, { o: 0.9 * seg(lt, 0.2, 0.8) * (1 - seg(lt, c.dur - 0.3, c.dur)) });
      pal.forEach((w, i) => { const t0 = i * passo * 0.6 + passo; spans[i].textContent = w.slice(0, Math.max(0, Math.floor((lt - t0) / 0.05) + 1) * (lt >= t0)); });
      pal.forEach((w, i) => { const r = spans[i].getBoundingClientRect(); const kf = kfs[i]; kf[1].x = kf[2].x = r.left + r.width; kf[1].y = r.top + tam * 0.1; kf[2].y = r.top + tam * 0.9; poseCursor(curs[i], kf, lt); });
    } };
  },
  // texto cinético grande: whip (chicote com rastro), digitar (com cursor de texto), subir (máscara), palavras (uma por batida)
  texto(c) {
    const el = h(`<div class="cena"></div>`), tam = (c.tamanho || 150) * U, cor = c.cor || tinta(c);
    const estilo = `font:${c.italico ? 'italic ' : ''}${c.peso || 700} ${tam}px ${c.fonte || M.fonte};letter-spacing:-0.035em;color:${cor};white-space:nowrap;line-height:1`;
    const caixa = h(`<div class="centro"></div>`); el.appendChild(caixa);
    const modo = c.modo || 'whip';
    if (modo === 'whip') {
      const base = h(`<div style="${estilo}">${ser(c.texto)}</div>`), R = rastro(base, 5); caixa.appendChild(R.g); ev(c.ini - 0.04, 'whoosh', 1); ev(c.ini + 0.3, 'impacto', 0.5);
      const xAt = (t) => (1 - expoOut(seg(t, 0, 0.42))) * W * 0.6;
      return { el, update(lt) {
        const w = R.cs[0].offsetWidth, hh = R.cs[0].offsetHeight, v = (xAt(lt - 1 / 60) - xAt(lt)) * 60;
        R.cs.forEach((s, i) => tf(s, { x: -w / 2 + xAt(lt) + (i ? v * 0.012 * i : 0), y: -hh / 2, o: i ? Math.min(0.35, v / 4000) / i : 1, skew: -Math.min(14, v / 400) }));
        tf(caixa, { x: W / 2, y: H / 2, s: 1 + 0.04 * seg(lt, 0.4, c.dur) });
      } };
    }
    if (modo === 'digitar') {
      c.texto = limpo(c.texto); const base = h(`<div style="${estilo}"><span class="t"></span><span class="caret" style="background:${cor}"></span></div>`); caixa.appendChild(base);
      const t0 = c.atraso ?? 0.1, dt = c.porLetra ?? 0.06; for (let j = 0; j < c.texto.length; j++) if (c.texto[j] !== ' ') ev(c.ini + t0 + j * dt, 'tecla', 0.8);
      return { el, update(lt) { const n = clamp(Math.floor((lt - t0) / dt) + 1, 0, c.texto.length); base.querySelector('.t').textContent = c.texto.slice(0, n);
        base.querySelector('.caret').style.opacity = n < c.texto.length || Math.floor(lt * 2.4) % 2 === 0 ? 1 : 0; tf(base, { x: -base.offsetWidth / 2, y: -base.offsetHeight / 2 }); tf(caixa, { x: W / 2, y: H / 2, s: 1 + 0.03 * seg(lt, 0, c.dur) }); } };
    }
    if (modo === 'subir') {
      const pals = c.texto.split(' '), base = h(`<div style="${estilo};display:flex;gap:${tam * 0.24}px">${pals.map((p) => `<span style="overflow:hidden;display:inline-block;padding:0 .05em .1em"><span style="display:inline-block">${ser(p)}</span></span>`).join('')}</div>`); caixa.appendChild(base);
      pals.forEach((p, i) => ev(c.ini + i * 0.07, 'pop', 0.5));
      return { el, update(lt) { [...base.children].forEach((s, i) => tf(s.firstChild, { y: (1 - expoOut(seg(lt, i * 0.07, i * 0.07 + 0.45))) * tam * 1.1 })); tf(base, { x: -base.offsetWidth / 2, y: -base.offsetHeight / 2 }); tf(caixa, { x: W / 2, y: H / 2, s: 1 + 0.035 * seg(lt, 0, c.dur) }); } };
    }
    // palavras: uma palavra por batida, cada uma entra com pop (Make it -> Yours)
    const pals = c.palavras || c.texto.split(' '), dur1 = c.dur / pals.length, base = h(`<div style="${estilo}"></div>`); caixa.appendChild(base);
    pals.forEach((p, i) => ev(c.ini + i * dur1, 'pop', 0.8));
    return { el, update(lt) { const i = clamp(Math.floor(lt / dur1), 0, pals.length - 1), k = seg(lt - i * dur1, 0, 0.25); base.innerHTML = ser(pals[i]);
      tf(base, { x: -base.offsetWidth / 2, y: -base.offsetHeight / 2, s: 0.82 + 0.18 * backOut(k), blur: (1 - k) * 8 }); tf(caixa, { x: W / 2, y: H / 2, s: 1 + 0.03 * seg(lt, 0, c.dur) }); } };
  },
  // janela de produto inclinada em 3D com o site da marca; o cursor pega um card
  janela(c) {
    const el = h(`<div class="cena"></div>`), w = W * (VERT ? 0.86 : 0.6), hh = w * 0.62, alvo = c.card ?? 1;
    const caixa = h(`<div class="centro"></div>`); el.appendChild(caixa); caixa.appendChild(h(janela(w, hh, site(w, hh - 38, { titulo: c.titulo, itens: c.itens }))));
    const cur = cursorEl(); el.appendChild(cur); const tC = c.dur * 0.5; ev(c.ini + tC, 'clique', 1); ev(c.ini, 'whoosh', 0.8);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.55));
      tf(caixa, { x: W / 2 + (VERT ? 0 : W * 0.04), y: H / 2 + (1 - e) * 220 * U, z: -600 * (1 - e), rx: lerp(14, 6, seg(lt, 0, c.dur)), ry: lerp(-26, -12, seg(lt, 0, c.dur)), o: e });
      const card = caixa.querySelectorAll('.card')[alvo]; const sobe = seg(lt, tC, tC + 0.3);
      if (card) { tf(card, { y: -40 * backOut(sobe) * U, z: 0, s: 1 + 0.06 * backOut(sobe) }); const r = card.getBoundingClientRect();
        poseCursor(cur, [{ t: 0.25, x: W * 0.95, y: H * 0.95 }, { t: tC, x: r.left + r.width * 0.55, y: r.top + r.height * 0.5 }, { t: c.dur, x: r.left + r.width * 0.6, y: r.top + r.height * 0.3 }], lt); }
    } };
  },
  // editor do produto: camadas, tela, estilos; o clique numa cor muda o destaque do site
  editor(c) {
    const el = h(`<div class="cena"></div>`), w = W * (VERT ? 0.92 : 0.74), hh = w * 0.58, pl = w * 0.17, pr = w * 0.2;
    const cores = c.cores || [M.cor, '#2f6bff', '#ff6b8a', '#111114'];
    const inner = `<div style="display:flex;height:100%">
      <div style="width:${pl}px;border-right:1px solid #eee;padding:${px(14)};font:500 ${px(13)} Inter;color:#666">${['Página', 'Topo', 'Título', 'Cards', 'Botão', 'Rodapé'].map((n, i) => `<div style="padding:${px(7)} ${px(8)};border-radius:${px(6)};margin-bottom:${px(4)};${i === 3 ? `background:${M.cor}33;color:#111` : ''}">▢ ${n}</div>`).join('')}</div>
      <div class="tela" style="flex:1;background:#f0f0f3;display:flex;align-items:center;justify-content:center"><div style="transform:scale(.92);box-shadow:0 10px 40px rgba(0,0,0,.08)">${site(w - pl - pr - 40, hh * 0.78, { titulo: c.titulo, itens: c.itens })}</div></div>
      <div style="width:${pr}px;border-left:1px solid #eee;padding:${px(16)};font:600 ${px(13)} Inter;color:#222">Estilos
        <div style="display:flex;gap:${px(10)};margin:${px(14)} 0">${cores.map((k, i) => `<div class="cor" data-i="${i}" style="width:${px(30)};height:${px(30)};border-radius:50%;background:${k};box-shadow:0 0 0 2px #fff,0 0 0 3px #ddd"></div>`).join('')}</div>
        ${[0.7, 0.45, 0.85].map((v) => `<div style="margin:${px(16)} 0 ${px(6)};font:500 ${px(11)} Inter;color:#999">Valor</div><div style="height:${px(6)};border-radius:3px;background:#eee;position:relative"><div style="width:${v * 100}%;height:100%;border-radius:3px;background:${M.botaoCor || '#2f6bff'}"></div></div>`).join('')}
        <div class="chip" style="margin-top:${px(30)};padding:${px(10)} ${px(18)};background:${M.botaoCor || '#2f6bff'};color:${M.botaoTexto || '#fff'};font-size:${px(13)}">${c.botao || 'Publicar'}</div></div></div>`;
    const caixa = h(`<div class="centro"></div>`); el.appendChild(caixa); caixa.appendChild(h(janela(w, hh, inner)));
    const cur = cursorEl(); el.appendChild(cur); const tC = c.dur * 0.42, escolha = c.escolha ?? 1; ev(c.ini + tC, 'clique', 1); ev(c.ini + tC + 0.05, 'pop', 0.7);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.5)); tf(caixa, { x: W / 2, y: H / 2, z: -300 * (1 - e), rx: lerp(8, 3, seg(lt, 0, c.dur)), ry: lerp(10, 4, seg(lt, 0, c.dur)), o: e, s: 1 + 0.05 * seg(lt, 0.5, c.dur) });
      const nova = lt >= tC ? cores[escolha] : PALETA[0];
      caixa.querySelectorAll('.card > div').forEach((d, i) => { if (i === 0) d.style.background = `linear-gradient(140deg,${nova},${PALETA[2]})`; });
      const bola = caixa.querySelectorAll('.cor')[escolha], r = bola.getBoundingClientRect();
      bola.style.boxShadow = lt >= tC ? `0 0 0 2px #fff,0 0 0 4px ${M.botaoCor || '#2f6bff'}` : '0 0 0 2px #fff,0 0 0 3px #ddd';
      poseCursor(cur, [{ t: 0.2, x: W * 0.55, y: H * 0.9 }, { t: tC, x: r.left + r.width / 2, y: r.top + r.height / 2, clique: true }, { t: c.dur, x: r.left - 120 * U, y: r.top + 160 * U }], lt);
    } };
  },
  // caixa de prompt: digita o pedido e clica em enviar (Lovable)
  prompt(c) {
    const el = h(`<div class="cena"></div>`), w = W * (VERT ? 0.88 : 0.58), hh = 124 * U;
    const caixa = h(`<div class="centro"><div class="pill abs" style="left:${-w / 2}px;top:${-hh / 2}px;width:${w}px;height:${hh}px;border-radius:${px(26)};background:#fff;box-shadow:0 30px 90px rgba(0,0,0,.18),0 0 0 ${2 * U}px rgba(0,0,0,.06);display:flex;align-items:center;padding:0 ${px(34)};font:500 ${px(40)} Inter;color:#111">
      <span class="t"></span><span class="caret" style="background:#111"></span>
      <div class="env abs" style="right:${px(20)};top:${px(28)};width:${px(68)};height:${px(68)};border-radius:50%;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font:700 ${px(26)} Inter">↑</div>
      <div class="brilho abs" style="inset:0;border-radius:${px(26)};background:linear-gradient(100deg,transparent 30%,${M.cor}88 50%,transparent 70%);background-size:300% 100%;opacity:0"></div></div>
      <div class="abs" style="left:${-w / 2 + 6 * U}px;top:${hh / 2 + 18 * U}px;display:flex;gap:${px(10)}">${(c.chips || ['+ Anexar', 'Temas']).map((k) => `<span class="chip" style="padding:${px(7)} ${px(14)};background:rgba(255,255,255,.75);font-size:${px(14)};color:#444">${k}</span>`).join('')}</div></div>`);
    el.appendChild(caixa); const cur = cursorEl(); el.appendChild(cur);
    const t0 = 0.35, dt = Math.min(0.055, (c.dur * 0.55) / c.texto.length), tC = Math.max(t0 + c.texto.length * dt + 0.2, c.dur * 0.72);
    for (let j = 0; j < c.texto.length; j++) if (c.texto[j] !== ' ') ev(c.ini + t0 + j * dt, 'tecla', 0.7);
    ev(c.ini + tC, 'clique', 1); ev(c.ini + tC + 0.08, 'whoosh', 0.6);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.45)); tf(caixa, { x: W / 2, y: H / 2 + (1 - e) * 120 * U, s: (0.9 + 0.1 * e) * (1 + 0.04 * seg(lt, 0, c.dur)), o: e });
      const n = clamp(Math.floor((lt - t0) / dt) + 1, 0, c.texto.length); caixa.querySelector('.t').textContent = c.texto.slice(0, n);
      caixa.querySelector('.caret').style.opacity = lt < tC && (n < c.texto.length || Math.floor(lt * 2.4) % 2 === 0) ? 1 : 0;
      const env = caixa.querySelector('.env'), r = env.getBoundingClientRect(), b = caixa.querySelector('.brilho'), sw = seg(lt, tC, tC + 0.6);
      b.style.opacity = sw > 0 && sw < 1 ? 1 : 0; b.style.backgroundPosition = `${100 - sw * 100}% 0`;
      poseCursor(cur, [{ t: 0.4, x: W * 0.8, y: H * 0.85 }, { t: tC, x: r.left + r.width / 2, y: r.top + r.height / 2, clique: true }, { t: c.dur, x: r.left + r.width, y: r.top + r.height * 1.6 }], lt);
    } };
  },
  // explosão de telas em 3D (as telas que o produto gera)
  explosao(c) {
    const el = h(`<div class="cena"></div>`), n = c.n || 18, cont = h(`<div class="centro"></div>`); el.appendChild(cont);
    const cards = [...Array(n)].map((_, i) => { const w = (220 + hash(i + 4) * 160) * U, hh = w * (0.62 + hash(i + 5) * 0.5); const k = h(`<div class="abs" style="left:${-w / 2}px;top:${-hh / 2}px">${miniUI(i, w, hh)}</div>`); cont.appendChild(k); return k; });
    const pos = cards.map((_, i) => { const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return { x: Math.cos(a) * r * 760 * U, y: y * 360 * U, z: Math.sin(a) * r * 520 * U }; });
    ev(c.ini, 'whoosh', 1.2); for (let i = 0; i < n; i += 3) ev(c.ini + 0.05 + i * 0.035, 'pop', 0.4);
    return { el, update(lt) {
      cards.forEach((k, i) => { const e = expoOut(seg(lt, 0.05 + i * 0.035, 0.6 + i * 0.035)), p = pos[i];
        tf(k, { x: p.x * e, y: p.y * e, z: lerp(-2400, p.z, e), ry: -lerp(0, 24, seg(lt, 0, c.dur)) * 0, o: seg(lt, i * 0.035, i * 0.035 + 0.15) }); });
      tf(cont, { x: W / 2, y: H / 2, ry: lerp(-14, 22, inOut(seg(lt, 0, c.dur))), rx: 6, s: 1 - 0.12 * seg(lt, c.dur * 0.6, c.dur) });
    } };
  },
  // grade de cards verticais com nota (cortes, posts, produtos) que entram em cascata
  grade(c) {
    const el = h(`<div class="cena"></div>`), itens = c.itens || P.itens || [], cols = c.colunas || (VERT ? 3 : 6), w = (c.largura || (VERT ? 260 : 200)) * U, hh = c.quadrado ? w * 1.18 : w * 16 / 9, gap = 24 * U;
    const cont = h(`<div class="centro"></div>`); el.appendChild(cont);
    const rows = Math.ceil(itens.length / cols), cards = itens.map((it, i) => { const k = h(`<div class="abs" style="left:${(i % cols - (cols - 1) / 2) * (w + gap) - w / 2}px;top:${(Math.floor(i / cols) - (rows - 1) / 2) * (hh + gap) - hh / 2}px">${cartaoMidia(i, w, hh, it)}</div>`); cont.appendChild(k); return k; });
    itens.forEach((_, i) => { if (i % 2 === 0) ev(c.ini + 0.08 + i * 0.06, 'pop', 0.6); });
    return { el, update(lt) {
      cards.forEach((k, i) => { const e = seg(lt, 0.08 + i * 0.06, 0.45 + i * 0.06); tf(k, { z: lerp(-500, 0, expoOut(e)), s: 0.6 + 0.4 * backOut(e), o: seg(e, 0, 0.3) }); });
      tf(cont, { x: W / 2, y: H / 2, rx: lerp(18, 8, seg(lt, 0, c.dur)), ry: lerp(-10, 10, inOut(seg(lt, 0, c.dur))), s: 0.95 + 0.07 * seg(lt, 0, c.dur) });
    } };
  },
  // todas as telas: desktop + celular inclinados (Every screen)
  telas(c) {
    const el = h(`<div class="cena"></div>`), w = W * (VERT ? 0.8 : 0.5), hh = w * 0.62, fw = (VERT ? 300 : 260) * U, fh = fw * 2.05;
    const desk = h(`<div class="centro"></div>`), fone = h(`<div class="centro"></div>`); el.append(desk, fone);
    desk.appendChild(h(janela(w, hh, site(w, hh - 38, { titulo: c.titulo, itens: c.itens }))));
    fone.appendChild(h(`<div class="abs" style="left:${-fw / 2}px;top:${-fh / 2}px;width:${fw}px;height:${fh}px;border-radius:${px(40)};background:#111;padding:${px(10)};box-shadow:0 40px 100px rgba(0,0,0,.35)"><div style="width:100%;height:100%;border-radius:${px(31)};overflow:hidden;background:#fafafa">${site(fw - 20 * U, fh - 20 * U, { titulo: c.titulo, itens: c.itens, n: 1, vertical: true, links: [] })}</div></div>`));
    ev(c.ini, 'whoosh', 0.8); ev(c.ini + 0.3, 'whoosh', 0.6);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.5)), f = backOut(seg(lt, 0.3, 0.75));
      tf(desk, { x: W * (VERT ? 0.5 : 0.42), y: H * (VERT ? 0.4 : 0.5), z: -400 * (1 - e), ry: lerp(20, 12, seg(lt, 0, c.dur)), rx: 6, o: e });
      tf(fone, { x: W * (VERT ? 0.62 : 0.74), y: H * (VERT ? 0.62 : 0.55) + (1 - f) * H * 0.7, z: 120, ry: lerp(-16, -8, seg(lt, 0, c.dur)), rx: 4, rz: -2, o: seg(lt, 0.3, 0.4) });
    } };
  },
  // publicar: zoom no botão, clique, selo "no ar" (Framer "Go live.", Lovable "Publish")
  publicar(c) {
    const el = h(`<div class="cena"></div>`), w = W * (VERT ? 0.9 : 0.62), hh = w * 0.62, botao = c.botao || 'Publicar', selo = c.selo || 'No ar';
    const caixa = h(`<div class="centro"></div>`); el.appendChild(caixa); caixa.appendChild(h(janela(w, hh, site(w, hh - 38, { titulo: c.titulo, itens: c.itens, botao }))));
    const cur = cursorEl(); el.appendChild(cur); const tC = c.dur * 0.5; ev(c.ini + tC, 'clique', 1.2); ev(c.ini + tC + 0.12, 'pop', 1); ev(c.ini + tC + 0.15, 'impacto', 0.6);
    const badge = h(`<div class="chip abs" style="padding:${px(8)} ${px(16)};background:#fff;color:#111;font-size:${px(18)};box-shadow:0 10px 30px rgba(0,0,0,.15)"><span style="width:${px(10)};height:${px(10)};border-radius:50%;background:#22c55e;display:inline-block"></span>${selo}</div>`); el.appendChild(badge);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.5)), z = 1 + 0.55 * inOut(seg(lt, 0.2, tC + 0.1));
      const b = caixa.querySelector('.botao'); const r0 = b.getBoundingClientRect();
      tf(caixa, { x: W / 2 - (z - 1) * w * 0.32, y: H / 2 + (z - 1) * hh * 0.28 + (1 - e) * 200 * U, z: -300 * (1 - e), rx: lerp(10, 4, seg(lt, 0, c.dur)), ry: lerp(-16, -6, seg(lt, 0, c.dur)), s: z, o: e });
      const k = seg(lt, tC, tC + 0.12); b.style.transform = `scale(${1 - 0.12 * Math.sin(Math.PI * k)})`; if (lt >= tC) b.textContent = c.botaoDepois || botao;
      const r = b.getBoundingClientRect(), bs = backOut(seg(lt, tC + 0.1, tC + 0.45), 2.4);
      tf(badge, { x: r.left - 10 * U, y: r.top - 70 * U, s: bs, o: seg(lt, tC + 0.1, tC + 0.2) });
      poseCursor(cur, [{ t: 0.15, x: W * 0.3, y: H * 0.95 }, { t: tC, x: r.left + r.width * 0.55, y: r.top + r.height * 0.55, clique: true }, { t: c.dur, x: r.left + r.width * 0.8, y: r.top + r.height * 1.8 }], lt);
    } };
  },
  // número grande que corre (12 cortes, 44 máquinas...)
  numero(c) {
    const el = h(`<div class="cena"></div>`), tam = (c.tamanho || 260) * U, cor = c.cor || tinta(c);
    const caixa = h(`<div class="centro" style="text-align:center"><div class="r" style="font:600 ${tam * 0.18}px Inter;color:${cor};opacity:.6;margin-bottom:${tam * 0.05}px">${c.legenda || ''}</div><div style="font:900 ${tam}px ${M.fonte};letter-spacing:-0.05em;color:${cor};line-height:.9;font-variant-numeric:tabular-nums"><span class="n"></span><span style="font-size:.4em;letter-spacing:0">${c.sufixo || ''}</span></div></div>`); el.appendChild(caixa);
    const dC = c.dur * 0.55; ev(c.ini, 'whoosh', 0.7); ev(c.ini + dC, 'impacto', 0.8);
    for (let k = 0; k < 8; k++) ev(c.ini + (k / 8) * dC, 'tecla', 0.35);
    return { el, update(lt) { const v = Math.round(lerp(c.de ?? 0, c.ate ?? 100, expoOut(seg(lt, 0, dC)))); caixa.querySelector('.n').textContent = v.toLocaleString('pt-BR');
      tf(caixa, { x: W / 2 - caixa.offsetWidth / 2, y: H / 2 - caixa.offsetHeight / 2, s: 0.85 + 0.15 * expoOut(seg(lt, 0, 0.4)) + 0.04 * seg(lt, dC, c.dur), blur: 10 * (1 - seg(lt, 0, 0.25)) }); } };
  },
  // logo: marca entra com overshoot, nome sai de trás dela, frase embaixo
  logo(c) {
    const el = h(`<div class="cena"></div>`), tam = (c.tamanho || 130) * U, cor = c.cor || tinta(c);
    const marca = M.marcaImg ? `<img src="${M.marcaImg}" style="width:${tam * 1.15}px;height:${tam * 1.15}px;display:block;filter:drop-shadow(0 ${tam * 0.12}px ${tam * 0.25}px rgba(0,0,0,.35))">` : M.marcaSVG ? M.marcaSVG : `<div style="width:${tam}px;height:${tam}px;border-radius:${tam * 0.26}px;background:${M.cor};display:flex;align-items:center;justify-content:center;font:900 ${tam * 0.6}px ${M.fonte};color:${M.cor2}">${M.inicial || M.nome[0]}</div>`;
    const caixa = h(`<div class="centro"><div style="display:flex;align-items:center;gap:${tam * 0.28}px"><div class="m" style="flex:none">${marca}</div><div style="overflow:hidden"><div class="nome" style="font:${M.pesoLogo || 800} ${tam * 0.82}px ${M.fonteLogo || M.fonte};letter-spacing:-0.04em;color:${cor};white-space:nowrap;padding-right:.05em">${M.nome}</div></div></div>
      <div class="tag" style="text-align:center;margin-top:${tam * 0.18}px;font:600 ${tam * 0.26}px Inter;letter-spacing:-0.01em;color:${cor};opacity:.85">${ser(c.tagline ?? M.tagline ?? '')}</div>${c.cta ? `<div style="text-align:center;margin-top:${tam * 0.22}px"><span class="cta chip" style="display:inline-flex;padding:${tam * 0.1}px ${tam * 0.22}px;background:${M.botaoCor || M.cor};color:${M.botaoTexto || '#111'};font-size:${tam * 0.2}px">${c.cta}</span></div>` : ''}</div>`); el.appendChild(caixa);
    ev(c.ini, 'impacto', 1); ev(c.ini + 0.3, 'whoosh', 0.6); if (c.cta) ev(c.ini + 1.2, 'pop', 0.9);
    return { el, update(lt) {
      const m = caixa.querySelector('.m'), nm = caixa.querySelector('.nome'), tg = caixa.querySelector('.tag');
      tf(m, { s: backOut(seg(lt, 0, 0.4), 2.2), rz: -25 * (1 - expoOut(seg(lt, 0, 0.5))) });
      tf(nm, { x: -(1 - expoOut(seg(lt, 0.3, 0.85))) * nm.offsetWidth * 1.05 });
      tf(tg, { y: (1 - expoOut(seg(lt, 0.7, 1.2))) * 20 * U, o: seg(lt, 0.7, 1.0) }); const cta = caixa.querySelector('.cta'); if (cta) tf(cta, { s: backOut(seg(lt, 1.2, 1.55), 2), o: seg(lt, 1.2, 1.3) });
      tf(caixa, { x: W / 2 - caixa.offsetWidth / 2, y: H / 2 - caixa.offsetHeight / 2, s: 1 + 0.035 * seg(lt, 0, c.dur) });
    } };
  },
};

Object.assign(BLOCOS, blocosAgente({ W, H, U, VERT, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash, ser, limpo, cursorEl, poseCursor, itens: P.itens || [], gatos: P.gatos }));
Object.assign(BLOCOS, blocosTipo({ W, H, U, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash }));
Object.assign(BLOCOS, blocosFuturo({ W, H, U, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash, ser, limpo }));

// rótulo pequeno no canto (Give it form.), opcional em qualquer cena
function rotulo(c) { const el = h(`<div class="abs" style="left:${70 * U}px;top:${60 * U}px;font:italic 600 ${46 * U}px InterDisplay;letter-spacing:-0.02em;color:${tinta(c)};overflow:hidden"><div>${ser(c.rotulo)}</div></div>`); return el; }

// ---------- monta as cenas ----------
for (const c of cenas) {
  const b = BLOCOS[c.tipo]; if (!b) throw new Error('bloco desconhecido: ' + c.tipo + ' (use ' + Object.keys(BLOCOS).join(', ') + ')');
  const obj = b(c); c.obj = obj; mundo.appendChild(obj.el);
  const escura = c.fundo === 'escuro' || ((M.fundo === 'escuro' || M.fundo === 'futuro' || M.fundo === 'cromo') && c.fundo !== 'claro'); obj.el.style.setProperty('--destaque', escura ? (M.destaqueEscuro || M.cor) : (M.destaqueClaro || M.cor));
  if (c.rotulo) { c.rot = rotulo(c); obj.el.appendChild(c.rot); ev(c.ini + 0.15, 'pop', 0.4); }
  if (c.silencioAntes) ev(c.ini, 'virada', 1);
}
await document.fonts.ready;
eventos.sort((a, b) => a.t - b.t);

// ---------- quadro no tempo t ----------
export function renderAt(t) {
  let atual = cenas[0]; for (const c of cenas) if (t >= c.ini) atual = c;
  const lt = t - atual.ini;
  for (const c of cenas) c.obj.el.style.visibility = c === atual ? 'visible' : 'hidden';
  atual.obj.update(lt);
  if (atual.rot) tf(atual.rot.firstChild, { y: (1 - expoOut(seg(lt, 0.15, 0.6))) * 60 * U });
  // entrada da cena: chicote (vem de lado com desfoque), zoom (vem de trás) ou corte seco; câmera sempre andando
  const ent = atual.entrada || (atual.i === 0 ? 'corte' : (P.entradaPadrao || 'chicote')), k = seg(lt, 0, 0.22);
  const dx = ent === 'chicote' ? (1 - expoOut(k)) * W * 0.18 * (atual.i % 2 ? -1 : 1) : 0, zs = ent === 'zoom' ? 1 + (1 - expoOut(k)) * 0.35 : 1;
  tf(mundo, { x: dx + Math.sin(t * 0.6) * 6 * U, y: Math.cos(t * 0.45) * 5 * U, s: zs, blur: ent === 'corte' ? 0 : (1 - k) * 14 * U, rz: Math.sin(t * 0.3) * 0.25 });
  const esc = (c) => (c.fundo === 'escuro' ? 1 : c.fundo === 'claro' ? 0 : M.fundo === 'escuro' ? 1 : 0);
  FUNDO.render(t, esc(atual), atual.i, atual);
}
window.renderAt = renderAt; window.total = total; window.eventos = { eventos, total, bpm: P.bpm || 128, estilo: P.estilo || (M.fundo === 'futuro' ? 'futuro' : 'batida'), cenas: cenas.map((c) => ({ tipo: c.tipo, ini: +c.ini.toFixed(3), dur: +c.dur.toFixed(3), silencioAntes: !!c.silencioAntes })) };
window.__dims = { W, H };
