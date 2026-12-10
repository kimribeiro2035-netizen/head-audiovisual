/* Motor de Retenção — motion tipográfico de retenção (estilo "vidro + trio tipográfico + lima").
   renderAt(t) desenha o quadro inteiro só a partir do tempo. O plano (JSON) descreve tudo.
   Coordenadas do plano: x e y em fração da tela (0–1); tamanhos em px num quadro 1080×1920. */
'use strict';
const W = 1080, H = 1920;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const cBg = mk(), cFr = mk(), cAcc = mk(), cSub = mk(), cTmp = mk(), cPes = mk();
let TEM_PESSOA = false;
let P = null, BASE = '', SPR = {}, IMG = {}, ELS = [];

// ------------------------------------------------------------------ tempo e curvas
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  lin: x => x, out: x => 1 - Math.pow(1 - x, 3), in: x => x * x * x,
  io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  expo: x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x),
  back: x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  quint: x => 1 - Math.pow(1 - x, 5),
};
const pr = (t, t0, d, e = 'out') => E[e](cl((t - t0) / (d || 1e-6)));
function kf(list, t, key, def) {
  const ks = (list || []).filter(k => k[key] !== undefined);
  if (!ks.length) return def;
  if (t <= ks[0].t) return ks[0][key];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (t <= b.t) return a[key] + (b[key] - a[key]) * E[b.e || 'io'](cl((t - a.t) / ((b.t - a.t) || 1e-6)));
  }
  return ks[ks.length - 1][key];
}
function rnd(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const X = x => x * W, Y = y => y * H;
function limaA(a) { const h = (M.lima || '#F8F945').replace('#', ''); const n = parseInt(h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }

// ------------------------------------------------------------------ marca
let M = { lima: '#F8F945', branco: '#FFFFFF', sans: '"Inter Tight"', script: '"Imperial Script"',
          peso_linha: 400, peso_grande: 700, espaco_linha: -0.045, espaco_grande: -0.06 };

// ------------------------------------------------------------------ sprites de texto
function fonteDe(el) {
  if (el.fonte === 'script') return `${M.estilo_script || ''} ${el.peso || M.peso_script || 400} ${el.tam}px ${M.script}`;
  const peso = el.peso || (el.fonte === 'grande' ? M.peso_grande : M.peso_linha);
  return `${peso} ${el.tam}px ${M.sans}`;
}
function espacoDe(el) {
  if (el.espaco !== undefined) return el.espaco * el.tam;
  if (el.fonte === 'script') return 0;
  return (el.fonte === 'grande' ? M.espaco_grande : M.espaco_linha) * el.tam;
}
function sprite(el) {
  const key = el._id;
  if (SPR[key]) return SPR[key];
  const g0 = cTmp.getContext('2d');
  if (el.largura_max && !el._ajustado) {  // cabe na largura: só encolhe se não couber
    el._ajustado = true; el.tam_original = el.tam;
    for (let i = 0; i < 40; i++) {
      g0.font = fonteDe(el); g0.letterSpacing = espacoDe(el) + 'px';
      const w = g0.measureText(el.texto).width + (el.ponto ? el.tam * 0.21 : 0);
      if (w <= el.largura_max * W) break; el.tam = Math.floor(el.tam * 0.97);
    }
  }
  g0.font = fonteDe(el); g0.letterSpacing = espacoDe(el) + 'px';
  const m = g0.measureText(el.texto);
  const tw = m.width, asc = Math.max(m.actualBoundingBoxAscent, el.tam * 0.75), desc = Math.max(m.actualBoundingBoxDescent, el.tam * 0.05);
  const glow = el.brilho || 0;
  const pad = Math.ceil(el.tam * 0.25 + glow * 2.5 + 30);
  const pontoR = el.ponto ? el.tam * 0.088 : 0;
  const pontoGap = el.tam * 0.035;
  const cw = Math.ceil(tw + 2 * pad + (el.ponto ? pontoGap + 2 * pontoR : 0));
  const ch = Math.ceil(asc + desc + 2 * pad);
  const c = mk(cw, ch), g = c.getContext('2d');
  g.font = fonteDe(el); g.letterSpacing = espacoDe(el) + 'px'; g.textBaseline = 'alphabetic';
  const bx = pad, by = pad + asc;
  // preenchimento
  let fill = el.cor === 'lima' ? M.lima : (el.cor || M.branco);
  const top = by - (el.fonte === 'grande' ? el.tam * 0.74 : asc);
  if (el.gradiente === 'cromo') {
    const gr = g.createLinearGradient(0, top, 0, by + desc * 0.2);
    gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.42, '#EDEDED'); gr.addColorStop(0.56, '#A9A9AB');
    gr.addColorStop(0.72, '#C9C9CB'); gr.addColorStop(1, '#8E8E90'); fill = gr;
  } else if (el.gradiente === 'branco_lima' || el.gradiente === 'lima_branco') {
    const gr = g.createLinearGradient(bx, 0, bx + tw, 0);
    const a = el.gradiente === 'branco_lima' ? '#FFFFFF' : M.lima, b = el.gradiente === 'branco_lima' ? M.lima : '#F4F7D0';
    gr.addColorStop(0, a); gr.addColorStop(0.35, a); gr.addColorStop(1, b); fill = gr;
  }
  // sombra escura para separar do fundo
  if (el.sombra !== false) {
    g.save(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = el.tam * 0.12; g.shadowOffsetY = el.tam * 0.03;
    g.fillStyle = 'rgba(0,0,0,0.9)'; g.fillText(el.texto, bx, by); g.restore();
  }
  if (glow) {
    g.save(); g.shadowColor = el.cor_brilho || limaA(0.55); g.shadowBlur = glow;
    g.fillStyle = fill; g.fillText(el.texto, bx, by); g.fillText(el.texto, bx, by); g.restore();
  }
  g.fillStyle = fill; g.fillText(el.texto, bx, by);
  const grosso = el.engrossar ?? (el.fonte === 'script' ? 0.016 : 0);
  if (grosso) { g.strokeStyle = fill; g.lineWidth = el.tam * grosso; g.lineJoin = 'round'; g.strokeText(el.texto, bx, by); }
  if (el.ponto) {
    g.save(); g.fillStyle = M.lima; g.shadowColor = limaA(0.6); g.shadowBlur = el.tam * 0.08;
    g.beginPath(); g.arc(bx + tw + pontoGap + pontoR, by - pontoR, pontoR, 0, Math.PI * 2); g.fill(); g.restore();
  }
  const inkAsc = m.actualBoundingBoxAscent, inkDesc = m.actualBoundingBoxDescent;
  const ink = mk(cw, ch), gi = ink.getContext('2d');
  gi.font = fonteDe(el); gi.letterSpacing = espacoDe(el) + 'px'; gi.fillStyle = '#fff'; gi.fillText(el.texto, bx, by);
  if (grosso) { gi.strokeStyle = '#fff'; gi.lineWidth = el.tam * grosso; gi.lineJoin = 'round'; gi.strokeText(el.texto, bx, by); }
  return (SPR[key] = { c, bx, by, tw, asc, desc, cw, ch, pad, inkAsc, inkDesc, ink });
}

// ------------------------------------------------------------------ cometa (traço branco que corre por um caminho)
// caminho: lista de pontos [x,y] em fração; vira uma curva Catmull-Rom medida por comprimento.
const _cam = {};
function caminho(pts) {
  const key = JSON.stringify(pts); if (_cam[key]) return _cam[key];
  const P = pts.map(p => [X(p[0]), Y(p[1])]), out = [];
  const n = P.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, n - 1)];
    for (let j = 0; j < 24; j++) {
      const s = j / 24, s2 = s * s, s3 = s2 * s;
      out.push([0, 1].map(q => 0.5 * ((2 * p1[q]) + (-p0[q] + p2[q]) * s + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * s2 + (-p0[q] + 3 * p1[q] - 3 * p2[q] + p3[q]) * s3)));
    }
  }
  out.push(P[n - 1]);
  const L = [0]; for (let i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  return (_cam[key] = { pts: out, L, tot: L[L.length - 1] });
}
function noCaminho(c, s) {
  const d = cl(s) * c.tot; let i = 1; while (i < c.L.length - 1 && c.L[i] < d) i++;
  const a = c.L[i - 1], b = c.L[i], k = (d - a) / ((b - a) || 1);
  return [c.pts[i - 1][0] + (c.pts[i][0] - c.pts[i - 1][0]) * k, c.pts[i - 1][1] + (c.pts[i][1] - c.pts[i - 1][1]) * k];
}
// u: 0 → cabeça no início; 1 → cabeça no fim; até 1+cauda a cauda termina de passar
function cometa(g, cam, u, larg = 16, cauda = 0.38) {
  if (u <= 0 || u >= 1 + cauda) return null;
  const s1 = Math.min(u, 1), s0 = Math.max(0, u - cauda), N = 34;
  g.save(); g.lineCap = 'round'; g.shadowColor = 'rgba(255,255,255,0.85)'; g.shadowBlur = 12;
  let prev = noCaminho(cam, s0);
  const fade = u > 1 ? 1 - (u - 1) / cauda : 1;
  for (let i = 1; i <= N; i++) {
    const s = s0 + (s1 - s0) * i / N, p = noCaminho(cam, s), k = i / N;
    g.strokeStyle = `rgba(255,255,255,${(0.1 + 0.9 * k) * fade})`; g.lineWidth = Math.max(0.6, larg * Math.pow(k, 1.5) * (0.5 + 0.5 * fade));
    g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(p[0], p[1]); g.stroke(); prev = p;
  }
  g.restore();
  return noCaminho(cam, s1);
}

// ------------------------------------------------------------------ texto (entrada / saída)
function desenhaTexto(g, el, t) {
  const ent = el.entrada || { tipo: 'corte' }, sai = el.saida || { tipo: 'corte' };
  const t0 = ent.t ?? el.de, ate = el.ate ?? 1e9;
  const dIn = ent.dur ?? 0.25, dOut = sai.dur ?? 0.25;
  if (t < t0 || t > ate + (sai.tipo === 'corte' ? 0 : dOut)) return;
  const sp = sprite(el);
  let ax = X(el.x), ay = Y(el.y);
  let left = el.alinhar === 'esquerda' ? ax : (el.alinhar === 'direita' ? ax - sp.tw : ax - sp.tw / 2);
  let alpha = 1, sx = 1, sy = 1, blur = 0, dx = 0, dy = 0, clipL = -1e9, clipR = 1e9, smear = 0, glitch = 0;
  const ue = cl((t - t0) / dIn), us = cl((t - ate) / dOut);
  // deriva (crescimento lento)
  if (el.deriva) { const k = 1 + el.deriva * Math.max(0, t - t0); sx *= k; sy *= k; }
  // entrada
  switch (ent.tipo) {
    case 'cometa': {
      // o texto aparece atrás da cabeça do cometa (no sentido em que ele anda)
      const pts = ent.caminho || [[(left + sp.tw) / W + 0.06, (ay - el.tam) / H], [(left - 0.02 * W) / W, (ay - el.tam * 0.5) / H]];
      const cam = caminho(pts); el._cam = cam;
      const u = (ent.curva_tempo ? E[ent.curva_tempo] : E.io)(ue) * (ent.alcance ?? 1);
      const ur = (ent.curva_tempo ? E[ent.curva_tempo] : E.io)(cl((t - t0 - (ent.atraso ?? 0)) / dIn)) * (ent.alcance ?? 1);
      const head = noCaminho(cam, ur), esq = pts[pts.length - 1][0] < pts[0][0];
      if (esq) clipL = head[0] - el.tam * 0.25; else clipR = head[0] + el.tam * 0.25;
      el._u = u;
      break; }
    case 'escrever': clipR = left + (sp.tw + el.tam * 0.3) * E[ent.curva || 'out'](ue) - el.tam * 0.12; alpha = cl(ue * 4); break;
    case 'slam': { const k = E.expo(ue); dx = -(1 - k) * (ent.dist ?? 0.5) * W; sx = sy = 1 + 0.18 * (1 - k); alpha = cl(ue * 5); break; }
    case 'zoom': { const k = E.out(ue); sx = sy = (ent.s0 ?? 1.7) - ((ent.s0 ?? 1.7) - 1) * k; blur = (ent.blur ?? 26) * (1 - k); alpha = cl(ue * 2.5); break; }
    case 'blur': { const k = E.out(ue); blur = (ent.blur ?? 28) * (1 - k); alpha = k; sx = sy = 1.06 - 0.06 * k; break; }
    case 'glitch': { glitch = 1 - ue; alpha = ue < 1 ? 0.85 : 1; const k = E.io(ue); dx = (ent.dx ?? 0) * W * (1 - k); dy = (ent.dy ?? 0) * H * (1 - k); break; }
    case 'pop': { const k = E.back(ue); sx = sy = Math.max(0.01, k); alpha = cl(ue * 4); break; }
    case 'move': { const k = E.io(ue); dx = (ent.dx ?? 0) * W * (1 - k); dy = (ent.dy ?? 0) * H * (1 - k);
      const s0 = ent.s0 ?? 1; sx = sy = s0 + (1 - s0) * k; break; }
    case 'sobe': { const k = E.out(ue); dy = (1 - k) * el.tam * 0.6; alpha = k; blur = 8 * (1 - k); break; }
    default: break;
  }
  // saída
  if (t > ate) switch (sai.tipo) {
    case 'smear': smear = E.in(us); alpha *= 1 - E.in(us); break;
    case 'blur': blur += (sai.blur ?? 30) * E.out(us); alpha *= sai.fade === false ? 1 : 1 - E.io(us); sx *= 1 + 0.08 * us; sy *= 1 + 0.08 * us; break;
    case 'glitch': glitch = us; alpha *= 1 - us; break;
    case 'encolhe': { const k = E.in(us); sx *= 1 - 0.4 * k; sy *= 1 - 0.4 * k; alpha *= 1 - k; blur += 6 * k; break; }
    case 'zoom': { const k = E.in(us); sx *= 1 + 0.6 * k; sy *= 1 + 0.6 * k; blur += 24 * k; alpha *= 1 - k; break; }
    default: alpha = 0;
  }
  if (alpha <= 0.002) return;
  // centro de escala = meio do texto
  const cx = left + sp.tw / 2, cy = ay - el.tam * 0.35;
  g.save();
  g.globalAlpha = alpha;
  if (clipR < 1e8 || clipL > -1e8) { g.beginPath(); g.rect(clipL, 0, clipR - clipL, H); g.clip(); }
  g.translate(cx + dx, cy + dy); g.scale(sx, sy); g.translate(-cx, -cy);
  const ox = left - sp.bx, oy = ay - sp.by;
  if (blur > 0.3) g.filter = `blur(${blur.toFixed(1)}px)`;
  if (glitch > 0.01) {
    const r = rnd(Math.floor(t * 30) * 7 + (el._n || 0) * 13);
    for (let i = 0; i < 3; i++) {
      g.globalAlpha = alpha * (i ? 0.45 : 1);
      g.drawImage(sp.c, ox + (r() - 0.5) * glitch * 160, oy + (r() - 0.5) * glitch * 10);
    }
    // fatias
    for (let i = 0; i < 4; i++) {
      const yy = r() * sp.ch, hh = 6 + r() * 24;
      g.drawImage(sp.c, 0, yy, sp.cw, hh, ox + (r() - 0.5) * glitch * 260, oy + yy, sp.cw, hh);
    }
  } else if (smear > 0.001) {
    // rastro horizontal tingido de lima
    const tg = cSub2();
    const n = 10;
    for (let i = n; i >= 0; i--) {
      const k = i / n;
      g.globalAlpha = alpha * (i === 0 ? 1 : 0.22 * (1 - k * 0.6));
      g.drawImage(tinta(sp, smear), ox + smear * W * (sai.dist ?? 0.55) - k * smear * 340, oy - smear * (sai.dy ?? 0) * H, sp.cw * (1 + smear * 1.5 * (1 - k)), sp.ch);
    }
  } else {
    g.drawImage(sp.c, ox, oy);
  }
  g.restore();
  // brilho na ponta da escrita
  if (ent.tipo === 'escrever' && ue < 1.4) {
    const k = (ent.brilho ?? 0.9) * (ue < 1 ? 1 : 1 - (ue - 1) / 0.4) * alpha;
    if (k > 0.01) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = k;
      g.beginPath(); g.rect(clipL, 0, clipR - clipL, H); g.clip();
      g.filter = 'blur(14px)'; g.drawImage(tinta(sp, 1), ox2(sp, left), ay - sp.by); g.restore(); }
  }
  // brilho que acende (camada somada e borrada)
  if (el.acende && t >= el.acende.t) {
    const k = E.io(cl((t - el.acende.t) / (el.acende.dur ?? 0.3))) * (el.acende.forca ?? 1) * alpha;
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = k * 0.7;
    g.translate(cx + dx, cy + dy); g.scale(sx, sy); g.translate(-cx, -cy);
    g.filter = `blur(${(el.acende.raio ?? 26) + blur}px)`; g.drawImage(tinta(sp, 1), ox2(sp, left), ay - sp.by);
    g.restore();
  }
  // cometa por cima, enquanto a cauda passa
  if (ent.tipo === 'cometa' && el._cam) {
    const dur = ent.dur ?? 0.25, cauda = ent.cauda ?? 0.38;
    const uc = (t - t0) / dur; // tempo linear: a cauda continua depois do texto pronto
    const u = uc <= 1 ? el._u : (ent.alcance ?? 1) + (uc - 1) * 1.2;
    cometa(g, el._cam, u, ent.larg ?? 15, cauda);
  }
}
const ox2 = (sp, left) => left - sp.bx;
let _cs2 = null; function cSub2() { return _cs2 || (_cs2 = mk(64, 64)); }
const _tint = {};
function tinta(sp, k) {
  const q = Math.round(k * 8) / 8, key = sp.c.width + 'x' + sp.c.height + ':' + q + ':' + sp.tw;
  if (_tint[key]) return _tint[key];
  const c = mk(sp.cw, sp.ch), g = c.getContext('2d');
  g.drawImage(sp.c, 0, 0); g.globalCompositeOperation = 'source-atop';
  g.fillStyle = limaA(Math.min(1, 1.1 * q)); g.fillRect(0, 0, sp.cw, sp.ch);
  return (_tint[key] = c);
}

// ------------------------------------------------------------------ formas
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); }

function vidro(g, bg, x, y, w, h, r, o) {
  const a = o.alpha ?? 1; if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  // sombra externa
  g.save(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 50; g.shadowOffsetY = 18;
  rr(g, x, y, w, h, r); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fill(); g.restore();
  // fundo refratado e fosco
  g.save(); rr(g, x, y, w, h, r); g.clip();
  g.filter = `blur(${o.fosco ?? 4}px) brightness(${o.luz ?? 1.18}) saturate(0.9)`;
  const pad = 40;
  g.drawImage(bg, x - pad, y - pad, w + 2 * pad, h + 2 * pad, x - pad, y - pad, w + 2 * pad, h + 2 * pad);
  g.filter = 'none';
  g.fillStyle = `rgba(255,255,255,${o.tinta ?? 0.05})`; g.fillRect(x, y, w, h);
  const gr = g.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, `rgba(255,255,255,${o.topo ?? 0.10})`); gr.addColorStop(0.35, 'rgba(255,255,255,0.02)'); gr.addColorStop(1, 'rgba(255,255,255,0.0)');
  g.fillStyle = gr; g.fillRect(x, y, w, h);
  // sombra interna
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 26; rr(g, x - 30, y - 30, w + 60, h + 60, r + 30);
  g.lineWidth = 60; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.stroke();
  g.restore();
  // borda de luz
  const gb = g.createLinearGradient(x, y, x + w * 0.4, y + h);
  gb.addColorStop(0, `rgba(255,255,255,${o.borda ?? 0.55})`); gb.addColorStop(0.45, 'rgba(255,255,255,0.10)'); gb.addColorStop(1, `rgba(255,255,255,${(o.borda ?? 0.55) * 0.45})`);
  g.strokeStyle = gb; g.lineWidth = o.borda_larg ?? 2.5; rr(g, x + 1, y + 1, w - 2, h - 2, r); g.stroke();
  g.restore();
}

function selo(g, cx, cy, R, k) {
  if (k <= 0) return;
  g.save(); g.translate(cx, cy); g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 10; g.fillStyle = '#FFFFFF';
  g.beginPath(); const n = 10;
  for (let i = 0; i <= n * 2; i++) {
    const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? R * 0.86 : R;
    i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.closePath(); g.lineJoin = 'round'; g.lineWidth = R * 0.18; g.strokeStyle = '#FFF'; g.fill(); g.stroke();
  g.shadowBlur = 0; g.strokeStyle = '#2A2A2A'; g.lineWidth = R * 0.2; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-R * 0.38, 0); g.lineTo(-R * 0.08, R * 0.3); g.lineTo(R * 0.42, -R * 0.28); g.stroke();
  g.restore();
}

function desenhaCelular(g, bg, el, t) {
  const ent = el.entrada || {}, t0 = ent.t ?? el.de, d = ent.dur ?? 0.25;
  if (t < t0 || t > el.ate + (el.corte ? 0 : 0.25)) return;
  if (el.corte && t >= el.ate) return;
  const ue = E.out(cl((t - t0) / d)), us = cl((t - el.ate) / 0.25);
  let x = el.x, y = el.y, w = el.w, h = el.h, r = el.r ?? 130, pil = 1, fosco = el.fosco ?? 3.5, tinta = el.tinta ?? 0.05, luz = el.luz ?? 1.16;
  const m = el.morph;
  if (m) {
    const k = E.io(cl((t - m.t) / (m.dur ?? 0.22)));
    x += (m.x ?? x) * 0 + ((m.x ?? el.x) - el.x) * k; y += ((m.y ?? el.y) - el.y) * k;
    w += ((m.w ?? el.w) - el.w) * k; h += ((m.h ?? el.h) - el.h) * k; r += ((m.r ?? r) - r) * k;
    pil = 1 - cl(k * 2.5); fosco += ((m.fosco ?? 16) - fosco) * k; tinta += ((m.tinta ?? 0.13) - tinta) * k; luz += ((m.luz ?? 1.25) - luz) * k;
  }
  const s0 = ent.s0 ?? 1.22; const s = (s0 + (1 - s0) * ue) * (1 - 0.1 * us);
  const cw = X(w) * s, ch = Y(h) * s, cx = X(x), cy = Y(y);
  const a = ue * (1 - us);
  vidro(g, bg, cx - cw / 2, cy - ch / 2, cw, ch, r * s, { alpha: a, fosco, tinta, luz, borda: el.borda ?? 0.5 });
  // pílula (ilha)
  if (el.pilula !== false && pil > 0.01) {
    const pw = 0.128 * W * s, ph = 34 * s, py = cy - ch / 2 + 0.032 * H * s;
    g.save(); g.globalAlpha = a * pil; g.shadowColor = 'rgba(255,255,255,0.7)'; g.shadowBlur = 18;
    rr(g, cx - pw / 2, py - ph / 2, pw, ph, ph / 2); g.fillStyle = '#F4F4F4'; g.fill(); g.restore();
  }
  if (el.selo) {
    const k = E.back(cl((t - el.selo.t) / 0.3));
    const sx_ = cx + cw * (el.selo.dx ?? 0.12), sy_ = cy + ch * (el.selo.dy ?? 0.2);
    const kp = el.selo.ponto ? E.io(cl((t - el.selo.ponto) / 0.12)) : 0;
    if (kp < 1) selo(g, sx_, sy_, el.selo.tam ?? 38, k * a * (1 - 0.6 * kp));
    if (kp > 0) { g.save(); g.globalAlpha = a; g.fillStyle = '#FFF'; g.shadowColor = 'rgba(255,255,255,0.8)'; g.shadowBlur = 12;
      g.beginPath(); g.arc(sx_, sy_, (el.selo.tam ?? 38) * 0.42, 0, 6.3); g.fill(); g.restore(); }
  }
}

function desenhaCarregando(g, el, t) {
  if (t < el.de || t > el.ate + 0.2) return;
  const n = el.n ?? 5, tam = el.tam ?? 62, gap = el.gap ?? 12, passo = el.passo ?? 0.07;
  const tot = n * tam + (n - 1) * gap, x0 = X(el.x) - tot / 2, y0 = Y(el.y) - tam / 2;
  const us = cl((t - el.ate) / 0.2);
  for (let i = 0; i < n; i++) {
    const ti = el.de + i * passo; if (t < ti) continue;
    const k = E.back(cl((t - ti) / 0.16)) * (1 - us);
    const on = cl((t - ti - (el.acende ?? 0.08)) / 0.06);
    const onda = 0.5 + 0.5 * Math.cos(2 * Math.PI * ((t - el.de) * (el.onda ?? 1.8) - i * 0.18));
    const lit = on * (0.35 + 0.65 * onda);
    g.save(); g.translate(x0 + i * (tam + gap) + tam / 2, y0 + tam / 2); g.scale(k, k);
    g.fillStyle = lit < 1 ? limaA(0.45 + 0.55 * lit) : M.lima; g.shadowColor = limaA(0.35); g.shadowBlur = 10;
    rr(g, -tam / 2, -tam / 2, tam, tam, tam * 0.16); g.fill(); g.restore();
  }
}

function desenhaCruz(g, el, t) {
  const d = el.voo ?? 0.28;
  if (t < el.de || t > el.ate + 0.15) return;
  const ue = E.out(cl((t - el.de) / d)), us = cl((t - el.ate) / 0.15);
  const off = el.vem_de || [0, 0];
  const bx = el.x, by = el.y;
  const x = X(bx + off[0] * (1 - ue)), y = Y(by + off[1] * (1 - ue));
  const base = el.forma === 'x' ? 45 : 0;
  const per = el.periodo ?? 0.5, k = (t - el.de) / per, step = Math.floor(k) + E.io(cl((k - Math.floor(k)) / 0.35));
  const ang = (base + (el.gira === false ? 0 : 45 * step) + (1 - ue) * 220 + (el.fase || 0)) * Math.PI / 180;
  const pul = 1 + 0.08 * Math.sin((t - el.de) * 6 + (el.fase || 0));
  const s = (el.tam ?? 100) * pul * (1 - E.in(us)) * (0.4 + 0.6 * ue);
  if (s < 1) return;
  const th = s * 0.3;
  g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = M.lima;
  g.shadowColor = limaA(0.45); g.shadowBlur = s * 0.15;
  rr(g, -s / 2, -th / 2, s, th, th / 2); g.fill(); rr(g, -th / 2, -s / 2, th, s, th / 2); g.fill();
  g.restore();
}

function desenhaCursor(g, el, t) {
  if (t < el.de || t > el.ate) return;
  const x = X(kf(el.pontos, t, 'x', 0.8)), y = Y(kf(el.pontos, t, 'y', 0.1));
  let s = el.tam ?? 58;
  for (const c of el.cliques || []) { const u = (t - c) / 0.16; if (u > 0 && u < 1) s *= 1 - 0.22 * Math.sin(u * Math.PI); }
  const a = Math.min(cl((t - el.de) / 0.12), cl((el.ate - t) / 0.12));
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate((el.giro ?? -18) * Math.PI / 180); g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 0.25 * 1; g.fillStyle = '#FFFFFF';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 1.0); g.lineTo(0.27, 0.76); g.lineTo(0.44, 1.12); g.lineTo(0.6, 1.05);
  g.lineTo(0.43, 0.7); g.lineTo(0.78, 0.7); g.closePath(); g.fill();
  g.restore();
}

function caminhoAnel(el) {
  if (el._pts) return el._pts;
  const r = rnd(el.semente || 7), n = el.lados ?? 9, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (r() - 0.5) * 0.3, k = 1 + (r() - 0.5) * (el.ruido ?? 0.2);
    pts.push([Math.cos(a) * k, Math.sin(a) * k]);
  }
  // Catmull-Rom fechado
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    for (let j = 0; j < 12; j++) {
      const s = j / 12, s2 = s * s, s3 = s2 * s;
      out.push([0, 1].map(q => 0.5 * ((2 * p1[q]) + (-p0[q] + p2[q]) * s + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * s2 + (-p0[q] + 3 * p1[q] - 3 * p2[q] + p3[q]) * s3)));
    }
  }
  out.push(out[0]); out.push(out[1]); out.push(out[2]);
  return (el._pts = out);
}
function desenhaAnel(g, el, t) {
  if (t < el.de || t > el.ate) return;
  const des = el.desenho ?? 0.2, u = E.out(cl((t - el.de) / des)), ug = E.out(cl((t - el.de) / (el.cresce ?? des)));
  const life = cl((t - el.de - des - (el.segura ?? 0.1)) / (el.ate - el.de - des - (el.segura ?? 0.1)));
  const a = Math.pow(1 - life, el.queda_alpha ?? 2), s = ((el.s0 ?? 1) + (1 - (el.s0 ?? 1)) * ug) * (1 + 0.06 * life);
  const pts = caminhoAnel(el), n = Math.max(2, Math.floor(pts.length * u));
  g.save(); g.globalAlpha = a * (el.alpha ?? 0.85);
  g.translate(X(el.x), Y(el.y)); g.rotate(((el.giro ?? 20) * (t - el.de) + (el.ang ?? -60)) * Math.PI / 180);
  g.scale(X(el.rx) * s, Y(el.ry) * s);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.restore();
  g.save(); g.globalAlpha = a * (el.alpha ?? 0.85);
  g.strokeStyle = el.cor || '#D9E03A'; g.lineWidth = (el.larg ?? 7) * (1 - 0.5 * life); g.lineCap = 'round'; g.lineJoin = 'round';
  g.shadowColor = limaA(0.5); g.shadowBlur = 16;
  if (life > 0.3) g.filter = `blur(${(life - 0.3) * 4}px)`;
  g.stroke(); g.restore();
}

function desenhaArcos(g, el, t) {
  const dIn = 0.3, dOut = el.saida_dur ?? 0.3;
  if (t < el.de || t > el.ate + dOut) return;
  const ue = E.out(cl((t - el.de) / dIn)), us = cl((t - el.ate) / dOut);
  const R = X(el.r) * (1.25 - 0.25 * ue) * (1 + 0.15 * us), ang = (el.ang ?? 42) * Math.PI / 180 * ue;
  const rot = ((el.a0 ?? -55) + (el.vel ?? 14) * (t - el.de)) * Math.PI / 180;
  g.save(); g.globalAlpha = (1 - us); g.strokeStyle = '#FFFFFF'; g.lineWidth = el.larg ?? 13; g.lineCap = 'round';
  g.shadowColor = 'rgba(255,255,255,0.45)'; g.shadowBlur = 12;
  if (us > 0) g.filter = `blur(${us * 14}px)`;
  for (const off of [0, Math.PI]) { g.beginPath(); g.arc(X(el.x), Y(el.y), R, rot + off - ang / 2, rot + off + ang / 2); g.stroke(); }
  g.restore();
}

function desenhaBolhas(g, el, t) {
  if (t < el.de || t > el.ate) return;
  for (const [i, b] of (el.itens || []).entries()) {
    const tb = b.t ?? el.de + i * 0.08; if (t < tb) continue;
    const k = E.back(cl((t - tb) / 0.3));
    const x = X(b.x) + Math.sin((t - tb) * 2.2 + i) * 4, y = Y(b.y) + Math.cos((t - tb) * 1.8 + i * 2) * 5 - (t - tb) * 6;
    const r = b.r * k;
    g.save(); g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = b.larg ?? 3.2;
    g.beginPath();
    for (let j = 0; j <= 24; j++) { const a = j / 24 * Math.PI * 2, rr2 = r * (1 + 0.07 * Math.sin(a * 3 + i + t * 3));
      j ? g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 1.08) : g.moveTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 1.08); }
    g.closePath(); g.stroke(); g.restore();
  }
}

function desenhaQueda(g, el, t) {
  if (t < el.de || t > el.ate) return;
  for (const [i, o] of (el.itens || []).entries()) {
    const t0 = o.t ?? el.de, d = o.dur ?? 0.45; const u = (t - t0) / d; if (u < 0 || u > 1) continue;
    const k = E.in(u), x = X(o.x0 + (o.x1 - o.x0) * u), y = Y(o.y0 + (o.y1 - o.y0) * k);
    const s = o.tam ?? 80;
    g.save(); g.translate(x, y); g.rotate((o.rot0 ?? 0) + (o.giro ?? 3) * u); g.globalAlpha = Math.min(1, (1 - u) * 3) * 0.9;
    g.filter = `blur(${o.blur ?? 3}px)`;
    rr(g, -s / 2, -s * 0.62, s, s * 1.24, s * 0.22); g.fillStyle = 'rgba(40,40,44,0.9)'; g.fill();
    g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.55)'; g.stroke();
    g.restore();
  }
}

// ------------------------------------------------------------------ fundo, holofote, topo
async function imagem(src) {
  if (IMG[src]) return IMG[src];
  const im = new Image(); im.src = src; await im.decode(); IMG[src] = im;
  const ks = Object.keys(IMG); if (ks.length > 12) delete IMG[ks[0]];
  return im;
}
async function desenhaFundo(g, t) {
  TEM_PESSOA = false;
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const f = (P.fundo || []).find(f => t >= f.de && t < f.ate) || (P.fundo || [])[0];
  if (!f) { g.restore(); return; }
  if (f.tipo === 'video') {
    const fps = P.fps || 30, i = Math.max(0, Math.round(((f.inicio || 0) + t - f.de) * fps));
    const nq = String(Math.min(i, (f.n || 1e9) - 1) + 1).padStart(5, '0');
    const im = await imagem(`${f.quadros}/f_${nq}.jpg`);
    const foco = kf(P.foco, t, 'blur', 0);
    const gr = f.grade || {};
    const filtro = `grayscale(${gr.cinza ?? 0.85}) contrast(${gr.contraste ?? 1.12}) brightness(${gr.brilho ?? 0.92})` + (foco > 0.3 ? ` blur(${foco}px)` : '');
    const zf = kf(f.zoom, t, 'z', 1);
    const tr = c => { c.translate(W / 2, H * 0.55); c.scale(zf, zf); c.translate(-W / 2, -H * 0.55); };
    g.filter = filtro; tr(g); g.drawImage(im, 0, 0, W, H);
    g.restore(); g.save();
    // pessoa recortada (para ficar NA FRENTE do cartão e dos textos marcados como atrás)
    if (f.mascaras && P.pessoa_na_frente !== false) {
      try {
        const mk_ = await imagem(`${f.quadros}/m_${nq}.png`);
        const gp = cPes.getContext('2d'); gp.save(); gp.clearRect(0, 0, W, H);
        gp.filter = filtro; tr(gp); gp.drawImage(im, 0, 0, W, H);
        gp.filter = foco > 0.3 ? `blur(${foco}px)` : 'none';
        gp.globalCompositeOperation = 'destination-in'; gp.drawImage(mk_, 0, 0, W, H); gp.restore();
        TEM_PESSOA = true;
      } catch (e) { TEM_PESSOA = false; }
    }
  } else if (f.tipo === 'grade_pontos') {
    const gl = g.createRadialGradient(X(f.gx ?? 0.5), Y(f.gy ?? 0.47), 0, X(f.gx ?? 0.5), Y(f.gy ?? 0.47), 0.55 * W);
    gl.addColorStop(0, f.cor_brilho || 'rgba(120,120,60,0.22)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,0.22)';
    const sx = f.passo_x ?? 0.112 * W, sy = f.passo_y ?? 123;
    for (let y = sy * 0.5; y < H; y += sy) for (let x = sx * 0.45; x < W; x += sx) { g.beginPath(); g.arc(x, y, 2.2, 0, 6.3); g.fill(); }
  } else if (f.tipo === 'cor') { g.fillStyle = f.cor; g.fillRect(0, 0, W, H); }
  else if (f.tipo === 'vidro') fundoVidro(g, f, t);
  g.restore();
}

function desenhaLuz(g, t) {
  // holofote
  const h = (P.holofote || []).find(h => t >= h.de && t < h.ate);
  if (h) {
    const k = kf(h.chaves, t, 'k', 1) * (h.forca ?? 1);
    if (k > 0.01) {
      g.save(); g.globalCompositeOperation = 'screen';
      const cx = X(h.x ?? 0.5);
      g.filter = 'blur(28px)';
      const gc = g.createLinearGradient(0, 0, 0, Y(0.72));
      gc.addColorStop(0, `rgba(255,255,255,${0.42 * k})`); gc.addColorStop(0.35, `rgba(235,235,235,${0.16 * k})`); gc.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gc; g.beginPath(); g.moveTo(cx - X(0.06), 0); g.lineTo(cx + X(0.06), 0); g.lineTo(cx + X(0.30), Y(0.72)); g.lineTo(cx - X(0.30), Y(0.72)); g.closePath(); g.fill();
      g.filter = 'blur(10px)';
      const gn = g.createLinearGradient(0, 0, 0, Y(0.18));
      gn.addColorStop(0, `rgba(255,255,255,${0.5 * k})`); gn.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gn; g.beginPath(); g.moveTo(cx - X(0.035), 0); g.lineTo(cx + X(0.035), 0); g.lineTo(cx + X(0.09), Y(0.18)); g.lineTo(cx - X(0.09), Y(0.18)); g.closePath(); g.fill();
      g.filter = 'blur(3px)'; g.fillStyle = `rgba(255,255,255,${0.9 * k})`; rr(g, cx - X(0.06), -10, X(0.12), 28, 8); g.fill();
      if (h.chao !== false) {
        g.filter = 'blur(30px)';
        const gp = g.createRadialGradient(cx, Y(h.chao_y ?? 0.80), 0, cx, Y(h.chao_y ?? 0.80), X(0.45));
        gp.addColorStop(0, `rgba(255,255,255,${0.30 * k})`); gp.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gp; g.save(); g.translate(cx, Y(h.chao_y ?? 0.8)); g.scale(1, 0.2); g.translate(-cx, -Y(h.chao_y ?? 0.8));
        g.beginPath(); g.arc(cx, Y(h.chao_y ?? 0.8), X(0.45), 0, 6.3); g.fill(); g.restore();
      }
      g.restore();
    }
  }
  // vinheta
  g.save();
  const gv = g.createRadialGradient(W / 2, H * 0.45, W * 0.35, W / 2, H * 0.45, H * 0.75);
  gv.addColorStop(0, 'rgba(0,0,0,0)'); gv.addColorStop(1, `rgba(0,0,0,${P.vinheta ?? 0.6})`);
  g.fillStyle = gv; g.fillRect(0, 0, W, H); g.restore();
}

function desenhaTopo(g, t) {
  const tp = P.topo; if (!tp) return;
  g.save(); g.fillStyle = 'rgba(255,255,255,0.95)'; g.font = `600 ${tp.tam ?? 27}px ${M.sans}`; g.letterSpacing = '0px';
  g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 6; g.textBaseline = 'middle';
  if (tp.nome) { g.textAlign = 'left'; g.fillText(tp.nome, X(tp.margem ?? 0.04), Y(tp.y ?? 0.096)); }
  if (tp.contador !== false) {
    const rest = Math.max(0, Math.floor(P.duracao - t - (tp.ajuste ?? 0.35)));
    g.textAlign = 'right'; g.font = `500 ${tp.tam ?? 27}px ${M.sans}`;
    g.fillText(`0:${String(rest).padStart(2, '0')}`, X(1 - (tp.margem ?? 0.04)), Y(tp.y ?? 0.096));
  }
  g.restore();
}

// ------------------------------------------------------------------ trio tipográfico (linha / script + complemento / grande)
function expandeTrio(tr, n) {
  const g = cTmp.getContext('2d');
  const tl = tr.tam?.linha ?? 68, ts = tr.tam?.script ?? 104, tg = tr.tam?.grande ?? 215;
  const x = tr.x ?? 0.49, y = tr.y ?? 0.251;
  const dy1 = tr.dy?.script ?? 0.037, dy2 = tr.dy?.grande ?? 0.12;
  const out = [];
  const base = (k, extra) => Object.assign({ tipo: 'texto', de: tr.de, ate: tr.ate, _id: `trio${n}_${k}` }, extra);
  const en = tr.entradas || {}, sa = tr.saidas || {};
  if (tr.linha) out.push(base('l', { texto: tr.linha, fonte: 'linha', tam: tl, x, y, entrada: en.linha, saida: sa.linha, ate: sa.linha?.t ?? tr.ate }));
  if (tr.script) {
    g.font = fonteDe({ fonte: 'script', tam: ts }); const ws = g.measureText(tr.script).width;
    g.font = `${M.peso_linha} ${tl}px ${M.sans}`; g.letterSpacing = (M.espaco_linha * tl) + 'px';
    const wc = tr.comp ? g.measureText(tr.comp).width : 0; g.letterSpacing = '0px';
    const gap = tr.comp ? tl * 0.18 : 0, tot = ws + gap + wc, l = X(x) - tot / 2;
    out.push(base('s', { texto: tr.script, fonte: 'script', cor: 'lima', tam: ts, x: l / W, y: y + dy1, alinhar: 'esquerda', sombra: true,
      entrada: en.script, saida: sa.script, ate: sa.script?.t ?? tr.ate }));
    if (tr.comp) out.push(base('c', { texto: tr.comp, fonte: 'linha', tam: tl, x: (l + ws + gap) / W, y: y + dy1, alinhar: 'esquerda',
      entrada: en.comp || en.script, saida: sa.comp || sa.script, ate: (sa.comp || sa.script)?.t ?? tr.ate }));
  }
  if (tr.grande) out.push(base('g', { texto: tr.grande, fonte: 'grande', tam: tg, x, y: y + dy2, ponto: tr.ponto !== false,
    gradiente: tr.gradiente || 'cromo', brilho: tr.brilho || 0, entrada: en.grande, saida: sa.grande, ate: sa.grande?.t ?? tr.ate }));
  const ks = { l: 'linha', s: 'script', c: 'comp', g: 'grande' };
  for (const o of out) { const k = ks[o._id.split('_')[1]]; if (tr.props?.[k]) Object.assign(o, tr.props[k]); }
  return out;
}

// ------------------------------------------------------------------ layout relativo (âncoras)
// caixa(id): bordas do texto já posicionado. ancora: {id, borda: esq|dir|centro, dx, dy} com dx/dy em
// unidades do tamanho da fonte do alvo (dy a partir da linha de base). Assim o desenho acompanha a palavra.
function caixa(id) {
  const el = ELS.find(e => e._id === id); if (!el) return null;
  const sp = sprite(el), ax = X(el.x);
  const esq = el.alinhar === 'esquerda' ? ax : (el.alinhar === 'direita' ? ax - sp.tw : ax - sp.tw / 2);
  const dir = esq + sp.tw + (el.ponto ? el.tam * 0.21 : 0);
  return { esq, dir, cx: (esq + dir) / 2, w: dir - esq, base: Y(el.y), tam: el.tam };
}
function ponto(an) {
  const b = caixa(an.id); if (!b) return null;
  const x = an.borda === 'esq' ? b.esq : an.borda === 'centro' ? b.cx : an.borda === 'u' ? b.esq + (an.u ?? 0) * b.w : b.dir;
  return [x + (an.dx ?? 0) * b.tam, b.base + (an.dy ?? 0) * b.tam];
}
function resolveAncoras() {
  for (const el of ELS) {
    const an = el.ancora;
    if (an) {
      const p = ponto(an);
      if (p) {
        if (el.tipo === 'texto') { el.x = p[0] / W; el.y = (p[1] + (el._dy || 0)) / H; }
        else { el.x = p[0] / W; el.y = p[1] / H; }
        if (el.tipo === 'bolhas') for (const b of el.itens) { const b0 = caixa(an.id); b.x = (p[0] + (b.dx ?? 0) * b0.tam) / W; b.y = (p[1] + (b.dy ?? 0) * b0.tam) / H; }
        if (el.tipo === 'anel' || el.tipo === 'arcos') { const b0 = caixa(an.id); if (an.escala_largura) { const k = b0.w / an.escala_largura;
          if (el.rx) el.rx *= k; if (el.ry) el.ry *= Math.sqrt(k);
          if (el.r) { el.r *= Math.sqrt(k); el.r = Math.min(el.r, 0.97 - el.x, el.x - 0.03 + 0.2); } } }
      }
    }
    // caminho do cometa relativo à linha que ele escreve: pontos [u, v] (u = fração da largura, v = em tamanhos da fonte)
    if (el.tipo === 'texto' && el.entrada?.tipo === 'cometa' && el.entrada.caminho_rel) {
      const b = caixa(el._id);
      el.entrada.caminho = el.entrada.caminho_rel.map(([u, v]) => [(b.esq + u * b.w) / W, (b.base + v * b.tam) / H]);
    }
  }
}
// ------------------------------------------------------------------ composição legível
// Mede a tinta real (letras que sobem e que descem). Se duas palavras visíveis ao mesmo tempo se tocam,
// a menor se afasta (para cima se está em cima, para baixo se está embaixo), junto com quem está na mesma linha.
// pode_cobrir: true num texto libera a sobreposição (quando é de propósito e continua legível).
const LEG = [];
// trecho em que o texto está inteiro na tela (sem contar entrada e saída, que são transição)
function vida(el) { const t0 = (el.entrada?.t ?? el.de) + (el.entrada?.dur ?? 0); return [t0, el.ate ?? 1e9]; }
function tintaDe(el) {
  const b = caixa(el._id), sp = sprite(el);
  return { x0: b.esq, x1: b.esq + sp.tw + (el.ponto ? el.tam * 0.21 : 0), y0: b.base - sp.inkAsc, y1: b.base + sp.inkDesc, tam: el.tam };
}
function mover(el, dy) {
  const linha = ELS.filter(e => e.tipo === 'texto' && e._id.split('_')[0] === el._id.split('_')[0] && el._id.startsWith('trio') && Math.abs(e.y - el.y) < 1e-4);
  for (const e of (linha.length ? linha : [el])) { e.y += dy / H; e._dy = (e._dy || 0) + dy; }
}
// quantos pixels de tinta de "a" ficam embaixo da tinta de "b" (fração da tinta de "a")
function _pix(c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 90) n++; return n; }
const _tot = {};
function cobre(a, b, dyA = 0) {
  const sa = sprite(a), sb = sprite(b), q = 0.5;
  const oxA = caixa(a._id).esq - sa.bx, oyA = Y(a.y) + dyA - sa.by, oxB = caixa(b._id).esq - sb.bx, oyB = Y(b.y) - sb.by;
  const x0 = Math.max(oxA, oxB), y0 = Math.max(oyA, oyB), x1 = Math.min(oxA + sa.cw, oxB + sb.cw), y1 = Math.min(oyA + sa.ch, oyB + sb.ch);
  if (x1 <= x0 || y1 <= y0) return 0;
  const c = mk(Math.ceil((x1 - x0) * q), Math.ceil((y1 - y0) * q)), g = c.getContext('2d');
  g.scale(q, q); g.drawImage(sa.ink, oxA - x0, oyA - y0);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(sb.ink, oxB - x0, oyB - y0);
  if (!_tot[a._id]) { const t = mk(Math.ceil(sa.cw * q), Math.ceil(sa.ch * q)); const gt = t.getContext('2d'); gt.scale(q, q); gt.drawImage(sa.ink, 0, 0); _tot[a._id] = Math.max(1, _pix(t)); }
  return _pix(c) / _tot[a._id];
}
function corrigeColisoes() {
  const lim = P.legibilidade?.cobertura_max ?? 0.02;   // até 2% da tinta de uma palavra pode ficar coberta
  const tx = ELS.filter(e => e.tipo === 'texto' && !e.pode_cobrir);
  for (let volta = 0; volta < 4; volta++) {
    let mudou = false;
    for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) {
      const a = tx[i], b = tx[j];
      const [a0, a1] = vida(a), [b0, b1] = vida(b);
      if (a1 <= b0 || b1 <= a0 || cenaDe(a0) !== cenaDe(b0)) continue;
      if (a._id.startsWith('trio') && a._id.split('_')[0] === b._id.split('_')[0] && Math.abs(a.y - b.y) < 1e-4) continue; // mesma linha
      const [menor, maior] = a.tam <= b.tam ? [a, b] : [b, a];
      const c0 = Math.max(cobre(menor, maior), cobre(maior, menor));
      if (c0 <= lim) continue;
      const emCima = menor.y < maior.y, passo = emCima ? -3 : 3;
      let dy = 0;
      while (Math.abs(dy) < 200 && Math.max(cobre(menor, maior, dy + passo), 0) > lim * 0.5) dy += passo;
      dy += passo;
      mover(menor, dy); mudou = true;
      LEG.push({ texto: menor.texto, contra: maior.texto, cobria: Math.round(c0 * 1000) / 10, desloca_px: Math.round(dy) });
    }
    if (!mudou) break;
  }
}
window.legibilidade = () => LEG;
window.caixas = () => Object.fromEntries(ELS.filter(e => e.tipo === 'texto').map(e => [e._id, caixa(e._id)]));

// ------------------------------------------------------------------ montagem do quadro
function cenaDe(t) { let c = 0; for (const f of P.fundo || []) if (f.de > 0 && f.de <= t + 1e-6) c = Math.max(c, f.de); return c; }
function sobreposicoes(g, t, atras) {
  const c0 = cenaDe(t);
  for (const el of ELS) {
    if (atras !== undefined && !!el.atras_da_pessoa !== atras) continue;
    // um elemento vive só na cena em que começou (corte seco nas trocas de fundo)
    const ini = el.entrada?.t ?? el.de;
    if (el.tipo !== 'celular' && cenaDe(ini) !== c0) continue;
    switch (el.tipo) {
      case 'texto': desenhaTexto(g, el, t); break;
      case 'cometa': { const c = el.cauda ?? 0.38, u = (t - el.de) / (el.dur ?? 0.3);
        cometa(g, caminho(el.caminho), u <= 1 ? E[el.curva_tempo || 'io'](u) : 1 + (u - 1) * 1.2, el.larg ?? 15, c); break; }
      case 'carregando': desenhaCarregando(g, el, t); break;
      case 'cruz': desenhaCruz(g, el, t); break;
      case 'cursor': desenhaCursor(g, el, t); break;
      case 'anel': desenhaAnel(g, el, t); break;
      case 'arcos': desenhaArcos(g, el, t); break;
      case 'bolhas': desenhaBolhas(g, el, t); break;
      case 'queda': desenhaQueda(g, el, t); break;
    }
  }
}

function acumula(t, atras) {
  // borrão de movimento: média de subquadros (não atravessa corte de cena)
  const N = P.borrao?.amostras ?? 5, ob = (P.borrao?.obturador ?? 0.5) / (P.fps || 30);
  const ga = cAcc.getContext('2d'); ga.clearRect(0, 0, W, H);
  const gs = cSub.getContext('2d');
  const cortes = (P.fundo || []).map(f => f.de).filter(x => x > 0);
  let c0 = 0, c1 = 1e9; for (const c of cortes) { if (c <= t) c0 = Math.max(c0, c); else c1 = Math.min(c1, c); }
  for (let k = 0; k < N; k++) {
    const ts = Math.min(c1 - 1e-4, Math.max(c0, N > 1 ? t + ((k + 0.5) / N - 0.5) * ob : t));
    gs.clearRect(0, 0, W, H); sobreposicoes(gs, ts, atras);
    ga.globalCompositeOperation = 'lighter'; ga.globalAlpha = 1 / N; ga.drawImage(cSub, 0, 0);
  }
  ga.globalAlpha = 1; ga.globalCompositeOperation = 'source-over';
  return cAcc;
}

async function renderAt(t) {
  const gb = cBg.getContext('2d');
  await desenhaFundo(gb, t);
  const gf = cFr.getContext('2d'); gf.globalCompositeOperation = 'source-over'; gf.globalAlpha = 1; gf.filter = 'none';
  gf.drawImage(cBg, 0, 0);
  // 1) cartão de vidro e elementos marcados como atrás da pessoa
  for (const el of ELS) if (el.tipo === 'celular' && !(el.na_frente || !TEM_PESSOA)) desenhaCelular(gf, cBg, el, t);
  if (TEM_PESSOA) {
    if (ELS.some(e => e.atras_da_pessoa)) gf.drawImage(acumula(t, true), 0, 0);
    // 2) a pessoa por cima
    gf.drawImage(cPes, 0, 0);
  }
  // 3) luz do estúdio (holofote e vinheta) sobre tudo o que é da cena
  desenhaLuz(gf, t);
  // 4) na frente: cartão (se não houver pessoa) e as sobreposições
  const dyc = TEM_PESSOA ? 0 : Y(P.desloca_y || 0);
  gf.save(); gf.translate(0, dyc);
  for (const el of ELS) if (el.tipo === 'celular' && (el.na_frente || !TEM_PESSOA)) desenhaCelular(gf, cBg, el, t);
  gf.restore();
  gf.drawImage(acumula(t, TEM_PESSOA ? false : undefined), 0, dyc);
  // câmera
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const z = kf(P.camera, t, 'zoom', 1), bl = kf(P.camera, t, 'blur', 0), cxo = kf(P.camera, t, 'x', 0), cyo = kf(P.camera, t, 'y', 0);
  const ax = X(kf(P.camera, t, 'ax', 0.5)), ay = Y(kf(P.camera, t, 'ay', P.camera_centro ?? 0.45));
  ctx.translate(ax + X(cxo), ay + Y(cyo)); ctx.scale(z, z); ctx.translate(-ax, -ay);
  if (bl > 0.3) ctx.filter = `blur(${bl}px)`;
  ctx.drawImage(cFr, 0, 0); ctx.restore();
  desenhaTopo(ctx, t);
}

async function init(plano, base) {
  P = plano; BASE = base || ''; SPR = {}; ELS = []; LEG.length = 0;
  if (P.marca) Object.assign(M, P.marca);
  await document.fonts.load(`400 60px ${M.sans}`); await document.fonts.load(`700 60px ${M.sans}`);
  await document.fonts.load(`600 60px ${M.sans}`); await document.fonts.load(`${M.estilo_script || ''} ${M.peso_script || 400} 60px ${M.script}`);
  let n = 0, nt = 0;
  for (const el of P.elementos || []) {
    if (el.tipo === 'trio') ELS.push(...expandeTrio(el, nt++));
    else ELS.push(Object.assign({ _id: el.id || ('e' + (n++)) }, el));
  }
  ELS.forEach((e, i) => e._n = i);
  resolveAncoras(); corrigeColisoes(); resolveAncoras();
  return ELS.length;
}

async function quadro(t, q = 0.92) { await renderAt(t); return cv.toDataURL('image/jpeg', q); }
window.init = init; window.renderAt = renderAt; window.quadro = quadro;


// ------------------------------------------------------------------ fundo de vidro canelado (marca Luna)
// luz da marca andando por trás de um vidro canelado: cada faixa refrata um pedaço deslocado da luz.
let _vl = null;
function fundoVidro(g, f, t) {
  const base = f.base || '#080B05';
  if (!_vl) _vl = mk(W / 4, H / 4);
  const lc = _vl.getContext('2d'), w = _vl.width, h = _vl.height;
  lc.fillStyle = base; lc.fillRect(0, 0, w, h);
  const orbes = f.orbes || [
    { cor: M.lima, a: 0.30, r: 0.35, x: 0.22, y: 0.62, ax: 0.14, ay: 0.08, p: 9 },
    { cor: '#4A6310', a: 0.55, r: 0.45, x: 0.82, y: 0.78, ax: 0.10, ay: 0.08, p: 11 },
    { cor: M.lima, a: 0.14, r: 0.30, x: 0.78, y: 0.18, ax: 0.08, ay: 0.06, p: 7 },
  ];
  const v = f.velocidade ?? 1;
  for (const o of orbes) {
    const ox = (o.x + o.ax * Math.sin(t * v * 6.283 / o.p)) * w, oy = (o.y + o.ay * Math.cos(t * v * 6.283 / o.p * 0.8)) * h;
    const gr = lc.createRadialGradient(ox, oy, 0, ox, oy, o.r * w * 1.4);
    const n = parseInt(o.cor.replace('#', ''), 16), rgb = `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`;
    gr.addColorStop(0, `rgba(${rgb},${o.a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    lc.fillStyle = gr; lc.fillRect(0, 0, w, h);
  }
  // vidro canelado
  const nf = f.faixas ?? 22, fw = W / nf, des = f.refracao ?? 0.35;
  g.save(); g.filter = `blur(${f.fosco ?? 18}px) saturate(1.5)`;
  for (let i = 0; i < nf; i++) {
    const x = i * fw;
    g.save(); g.beginPath(); g.rect(x, 0, fw + 1, H); g.clip();
    // dentro da faixa a imagem aparece espelhada/deslocada (lente cilíndrica)
    g.drawImage(_vl, (x - fw * des) / 4, 0, (fw * (1 + 2 * des)) / 4, h, x, 0, fw, H);
    g.restore();
  }
  g.filter = 'none';
  for (let i = 0; i < nf; i++) {
    const x = i * fw;
    const sh = g.createLinearGradient(x, 0, x + fw, 0);
    sh.addColorStop(0, 'rgba(0,0,0,0.16)'); sh.addColorStop(0.18, 'rgba(255,255,255,0.035)');
    sh.addColorStop(0.55, 'rgba(255,255,255,0.0)'); sh.addColorStop(0.9, 'rgba(255,255,255,0.045)'); sh.addColorStop(1, 'rgba(0,0,0,0.18)');
    g.fillStyle = sh; g.fillRect(x, 0, fw, H);
  }
  // grão leve para não parecer liso de computador
  g.restore();
  const vg = g.createRadialGradient(W / 2, H * 0.45, W * 0.2, W / 2, H * 0.5, H * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.65)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
