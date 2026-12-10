// Motor Córtex: filme de produto SaaS em blocos de motion (16:9 ou 9:16).
// Fundos (branco, preto, degradê vivo, azul), baralho de cartões 3D, raios de explosão, peças 3D com rótulo,
// texto cinético (blur, letras, digitar, esticar, caixa de seleção, degradê), leque de cards de produto,
// objetos 3D (emoji 3D ou imagem própria) com chuva, toro 3D, toggle, botão e cursor.
// Borrão de movimento real por acumulação de subquadros. Tudo é função pura do tempo (renderAt).
import * as THREE from './lib/three.module.js';

let W = 1920, H = 1080, FOV = 35, D;
let renderer, scene, camera, P, FPS = 30, rtS, rtA, quadAdd, quadOut, cenaAdd, cenaOut, camOrto;
const ELS = [];
const IMG = new Map();
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  lin: x => clamp(x), out: x => 1 - Math.pow(1 - clamp(x), 3), in: x => Math.pow(clamp(x), 3),
  io: x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
  back: x => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  expo: x => { x = clamp(x); return x === 1 ? 1 : 1 - Math.pow(2, -10 * x); },
};
const rad = d => d * Math.PI / 180;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

async function carregaImg(url) {
  if (IMG.has(url)) return IMG.get(url);
  const im = new Image(); im.src = url; await im.decode(); IMG.set(url, im); return im;
}
const emoji = n => `assets/emoji/${n.endsWith('.png') ? n : n + '_3d.png'}`;
const FONTES = { 'Inter Tight': 'InterTight-wght.ttf', 'Inter Tight Italic': 'InterTight-Italic-wght.ttf', 'Figtree': 'Figtree.ttf', 'Open Sans': 'OpenSans.ttf' };
async function fontes() {
  for (const [n, a] of Object.entries(FONTES)) { const f = new FontFace(n, `url(assets/fonts/${a})`, { weight: '100 900' }); await f.load(); document.fonts.add(f); }
}
function tex(cv) { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function cv(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
function grad(g, x0, y0, x1, y1, cores) { const gr = g.createLinearGradient(x0, y0, x1, y1); cores.forEach((c, i) => gr.addColorStop(i / Math.max(1, cores.length - 1), c)); return gr; }
function plano(c, w, h, extra = {}) {
  const m = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, side: THREE.DoubleSide, ...extra });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
}
// posição: x,y em fração da tela (onde aparece); z muda a perspectiva, não o tamanho
const sx = x => (x - 0.5) * W, sy = y => (0.5 - y) * H;
function colocar(g, el) {
  const k = (D - (el.z || 0)) / D; el.k = k;
  el.base = { x: sx(el.x ?? 0.5) * k, y: sy(el.y ?? 0.5) * k, z: el.z || 0, rx: rad(el.rotX || 0), ry: rad(el.rotY || 0), rz: rad(el.rotZ || 0), s: (el.escala || 1) * k };
}

// ---------------------------------------------------------------- animação de entrada/saída (comum)
function anima(el, t) {
  const en = el.entrada || {}, sa = el.saida || {};
  const t0 = en.t ?? el.de, d0 = en.dur ?? 0.45, t1 = sa.t ?? el.ate, d1 = sa.dur ?? 0.3;
  const e = clamp((t - t0) / d0), s = t1 == null ? 0 : clamp((t - t1) / d1);
  const r = { dx: 0, dy: 0, dz: 0, rx: 0, ry: 0, rz: 0, s: 1, op: 1, blur: 0 };
  const tipo = en.tipo || 'pop';
  if (tipo === 'pop') { const k = E.back(e); r.s = 0.55 + 0.45 * k; r.op = clamp(e * 4); r.rz = (1 - k) * rad(en.giro ?? -12); }
  else if (tipo === 'voa') { const k = E.out(e), de = en.de || [0.4, 0.3]; r.dx = (1 - k) * de[0] * W; r.dy = -(1 - k) * de[1] * H; r.dz = (1 - k) * (en.dz ?? 0);
    r.rx = (1 - k) * rad(en.rotX ?? 0); r.ry = (1 - k) * rad(en.rotY ?? 0); r.rz = (1 - k) * rad(en.rotZ ?? 0); r.op = clamp(e * 3); }
  else if (tipo === 'blur') { const k = E.out(e); r.op = k; r.blur = (1 - k) * (en.blur ?? 24); r.s = 1 + (1 - k) * 0.08; }
  else if (tipo === 'sobe') { const k = E.out(e); r.dy = -(1 - k) * (en.dist ?? 0.06) * H; r.op = clamp(e * 2.5); }
  else if (tipo === 'gira') { const k = E.back(e); r.ry = (1 - k) * rad(en.rotY ?? -100); r.op = clamp(e * 3); r.s = 0.7 + 0.3 * k; }
  else if (tipo === 'corte') { r.op = t >= t0 ? 1 : 0; }
  if (s > 0) {
    const st = sa.tipo || 'some';
    if (st === 'some') r.op *= 1 - E.in(s);
    else if (st === 'voa') { const k = E.in(s), pa = sa.para || [-0.5, -0.4]; r.dx += k * pa[0] * W; r.dy -= k * pa[1] * H; r.op *= 1 - clamp((s - 0.6) / 0.4); r.rz += k * rad(sa.giro ?? 20); }
    else if (st === 'blur') { r.op *= 1 - E.in(s); r.blur += s * 24; r.s *= 1 + s * 0.1; }
    else if (st === 'encolhe') { const k = E.in(s); r.s *= 1 - 0.6 * k; r.op *= 1 - k; }
    else if (st === 'corte') { r.op = 0; }
  }
  if (el.flutua) { const f = el.flutua; r.dy += Math.sin((t - el.de) * 1.7 + (el.fase || 0)) * 10 * f; r.rz += Math.sin((t - el.de) * 1.2 + (el.fase || 0)) * rad(2) * f; }
  if (el.gira) r.ry += rad(el.gira) * (t - el.de);
  return r;
}
function aplica(g, el, r) {
  const b = el.base;
  g.position.set(b.x + r.dx, b.y + r.dy, b.z + r.dz);
  g.rotation.set(b.rx + r.rx, b.ry + r.ry, b.rz + r.rz, 'YXZ');
  g.scale.setScalar(b.s * r.s);
  g.traverse(o => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material];
    ms.forEach(m => { if (m.userData.op0 == null) m.userData.op0 = m.opacity; m.opacity = m.userData.op0 * r.op; m.transparent = true; }); } });
  g.visible = r.op > 0.002;
}

// ---------------------------------------------------------------- texto em canvas
function fcss(o) { return `${o.italico ? 'italic ' : ''}${o.peso || 700} ${o.tam || 120}px "${o.fonte || 'Inter Tight'}"`; }
function desenhaTexto(o, estado = {}) {
  // o: {texto ou linhas, tam, peso, cor | gradiente, espaco, alinhar, caixa}
  const linhas = o.linhas || String(o.texto).split('\n').map(t => ({ texto: t }));
  const S = 2, pad = Math.ceil((o.tam || 120) * 0.5 + (estado.blur || 0) * 2 + 20);
  const c0 = cv(10, 10), g0 = c0.getContext('2d');
  const lin = linhas.map(l => { const op = { ...o, ...l }; g0.font = fcss(op); g0.letterSpacing = `${(o.espaco ?? -0.03) * op.tam}px`;
    const txt = l.texto; return { op, txt, w: g0.measureText(txt).width, h: (op.tam || o.tam) * (o.entreLinhas || 1.05) }; });
  const w = Math.max(...lin.map(l => l.w)) + pad * 2, h = lin.reduce((a, l) => a + l.h, 0) + pad * 2;
  const c = cv(w * S, h * S), g = c.getContext('2d'); g.scale(S, S);
  let y = pad; let restante = estado.n ?? Infinity;
  for (const l of lin) {
    const op = l.op; g.font = fcss(op); g.letterSpacing = `${(o.espaco ?? -0.03) * op.tam}px`; g.textBaseline = 'alphabetic';
    const x0 = o.alinhar === 'esquerda' ? pad : o.alinhar === 'direita' ? w - pad - l.w : (w - l.w) / 2;
    const base = y + op.tam * 0.82;
    const preench = op.gradiente ? grad(g, x0, base - op.tam * 0.8, x0 + l.w, base, op.gradiente) : (op.cor || '#111');
    if (estado.letras != null) {  // letra por letra, cada uma com seu tempo
      let x = x0;
      [...l.txt].forEach((ch, i) => {
        const k = estado.letras(i + (estado.offset || 0)); const cw = g.measureText(ch).width + (o.espaco ?? -0.03) * op.tam;
        if (k > 0) { g.save(); g.globalAlpha = k; g.filter = k < 1 ? `blur(${(1 - k) * 14}px)` : 'none'; g.fillStyle = preench; g.fillText(ch, x, base + (1 - k) * op.tam * 0.25); g.restore(); }
        x += cw;
      });
      estado.offset = (estado.offset || 0) + l.txt.length;
    } else {
      const txt = l.txt.slice(0, Math.max(0, restante)); restante -= l.txt.length + 1;
      g.save(); if (estado.blur) g.filter = `blur(${estado.blur}px)`; g.fillStyle = preench; g.fillText(txt, x0, base); g.restore();
    }
    if (o.caixa && l === lin[o.caixa.linha ?? 0]) {  // caixa de seleção estilo editor, com alças e rótulos
      const cx = o.caixa, k = estado.caixa ?? 1;
      if (k > 0) {
        const bx = x0 - 14, by = base - op.tam * 0.86, bw = (l.w + 28) * E.out(k), bh = op.tam * 1.08;
        g.save(); g.globalAlpha = Math.min(1, k * 2);
        g.fillStyle = cx.fundo || 'rgba(70,110,255,0.18)'; g.fillRect(bx, by, bw, bh);
        g.strokeStyle = cx.cor || '#4A6CFF'; g.lineWidth = 3; g.strokeRect(bx, by, bw, bh);
        g.fillStyle = cx.cor || '#4A6CFF';
        [[bx, by], [bx + bw, by + bh]].forEach(([px, py]) => { g.beginPath(); g.arc(px, py, 9, 0, 7); g.fill(); });
        g.font = `500 ${Math.round(op.tam * 0.24)}px "Inter Tight"`;
        if (cx.cima) { g.fillStyle = cx.corRotulo || '#555'; g.fillText(cx.cima, bx + 4, by - op.tam * 0.1); }
        if (cx.baixo) { g.fillStyle = cx.corRotulo || '#555'; g.textAlign = 'right'; g.fillText(cx.baixo, bx + bw - 6, by + bh + op.tam * 0.3); g.textAlign = 'left'; }
        g.restore();
      }
    }
    y += l.h;
  }
  return { c, w, h };
}

// ---------------------------------------------------------------- construtores
const B = {};
B.texto = async el => {
  const g = new THREE.Group(); colocar(g, el);
  const o = { ...el, tam: el.tam || 120 };
  let r = desenhaTexto(o);
  const m = new THREE.MeshBasicMaterial({ map: tex(r.c), transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.h), m); g.add(mesh);
  const ax = el.alinhar === 'esquerda' ? r.w / 2 : el.alinhar === 'direita' ? -r.w / 2 : 0; mesh.position.x = ax;
  let chave = '';
  el.upd = (t, a) => {
    const en = el.entrada || {}; const t0 = en.t ?? el.de;
    const est = {};
    if (a.blur > 0.5) est.blur = Math.round(a.blur);
    if (en.tipo === 'letras') { const passo = en.passo ?? 0.04, d = en.dur ?? 0.35; est.letras = i => E.out((t - t0 - i * passo) / d); }
    if (en.tipo === 'digitar') { const total = String(el.texto || '').length; est.n = Math.floor(clamp((t - t0) / (en.dur ?? 0.8)) * total + 0.001); }
    let texto = el.texto;
    if (el.esticar) {  // "maaaais": repete uma letra cada vez mais
      const ex = el.esticar, k = clamp((t - (ex.t ?? t0)) / (ex.dur ?? 0.8));
      const n = Math.round(1 + E.io(k) * (ex.vezes ?? 6)); texto = el.texto.slice(0, ex.indice) + el.texto[ex.indice].repeat(n) + el.texto.slice(ex.indice + 1);
    }
    if (el.caixa) est.caixa = clamp((t - (el.caixa.t ?? t0 + 0.3)) / 0.3);
    const nova = JSON.stringify([texto, est.blur, est.n, est.caixa, est.letras ? Math.round(t * FPS * 4) : 0]);
    if (nova !== chave) {
      chave = nova; r = desenhaTexto({ ...o, texto, linhas: el.linhas && !el.esticar ? el.linhas : undefined }, est);
      m.map.dispose(); m.map = tex(r.c); m.needsUpdate = true;
      mesh.geometry.dispose(); mesh.geometry = new THREE.PlaneGeometry(r.w, r.h);
      mesh.position.x = el.alinhar === 'esquerda' ? r.w / 2 : el.alinhar === 'direita' ? -r.w / 2 : 0;
    }
  };
  return g;
};

B.objeto = async el => {  // emoji 3D ou imagem própria (PNG com transparência)
  const g = new THREE.Group(); colocar(g, el);
  const im = await carregaImg(el.imagem || emoji(el.emoji || 'star'));
  const c = cv(im.width, im.height), x = c.getContext('2d');
  if (el.matiz) x.filter = `hue-rotate(${el.matiz}deg) saturate(${el.saturacao ?? 1.1})`;
  x.drawImage(im, 0, 0);
  const tam = el.tam || 300;
  const mesh = plano(c, tam, tam * im.height / im.width); g.add(mesh);
  if (el.sombra !== false) {  // sombra suave no chão
    const s = cv(256, 64), sg = s.getContext('2d'); const rg = sg.createRadialGradient(128, 32, 4, 128, 32, 120);
    rg.addColorStop(0, 'rgba(0,0,0,0.22)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = rg; sg.fillRect(0, 0, 256, 64);
    const sm = plano(s, tam * 0.9, tam * 0.22); sm.position.set(0, -tam * 0.52, -2); g.add(sm);
  }
  el.upd = () => {};
  return g;
};

B.chuva = async el => {  // objetos caindo (moedas, notas…) com giro e borrão
  const g = new THREE.Group(); el.base = { x: 0, y: 0, z: el.z || 0, rx: 0, ry: 0, rz: 0, s: 1 };
  const im = await carregaImg(el.imagem || emoji(el.emoji || 'coin'));
  const c = cv(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0);
  const n = el.n || 12; const itens = [];
  for (let i = 0; i < n; i++) {
    const tam = (el.tam || 90) * (0.6 + rnd(i * 3.1) * 0.7);
    const m = plano(c, tam, tam); g.add(m);
    itens.push({ m, x: (rnd(i) * 1.1 - 0.05), atraso: rnd(i * 7.7) * (el.espalha ?? 1.2), vel: 0.5 + rnd(i * 1.9) * 0.6, giro: (rnd(i * 5.3) - 0.5) * 8, z: (rnd(i * 2.2) - 0.5) * 400 });
  }
  el.upd = t => {
    itens.forEach(it => {
      const u = (t - el.de - it.atraso) * it.vel;
      it.m.visible = u > 0;
      const y = -0.12 + u * 1.25;
      it.m.position.set(sx(it.x), sy(y), it.z); it.m.rotation.set(u * it.giro * 0.6, u * it.giro, u * it.giro * 0.4);
    });
  };
  return g;
};

function cartaoBaralho(it, w, h) {  // cartão do baralho: degradê, título, fichas de ícone
  const c = cv(w * 2, h * 2), g = c.getContext('2d'); g.scale(2, 2);
  g.save(); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.shadowOffsetY = 14;
  g.beginPath(); g.roundRect(20, 20, w - 40, h - 40, 34); g.fillStyle = grad(g, 20, 20, w, h, it.cor || ['#3a3a40', '#1d1d22']); g.fill(); g.restore();
  g.beginPath(); g.roundRect(21, 21, w - 42, h - 42, 33); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; g.stroke();
  const gl = g.createLinearGradient(0, 20, 0, h * 0.6); gl.addColorStop(0, 'rgba(255,255,255,0.14)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  g.beginPath(); g.roundRect(20, 20, w - 40, h - 40, 34); g.fillStyle = gl; g.fill();
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(h * 0.13)}px "Inter Tight"`; g.letterSpacing = '-1px'; g.fillText(it.titulo || '', 56, 20 + h * 0.2);
  const tw = g.measureText(it.titulo || '').width; g.beginPath(); g.arc(56 + tw + 18, 20 + h * 0.16, 7, 0, 7); g.fillStyle = '#ff3b3b'; g.fill();
  return { c, chips: (it.icones || []).map((e, i) => ({ e, x: 56 + i * (h * 0.24), y: 20 + h * 0.36 })) };
}
B.baralho = async el => {  // pilha de cartões 3D que sobe, e explode no fim
  const g = new THREE.Group(); colocar(g, el);
  const w = el.w || 760, h = el.h || 400, gap = el.passoY || 230;
  const cartas = [];
  for (const [i, it] of el.itens.entries()) {
    const cg = new THREE.Group();
    const { c, chips } = cartaoBaralho(it, w, h);
    const x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0);
    for (const ch of chips) {  // fichas de ícone (mini cartões brancos com emoji)
      const s = h * 0.18; x.save(); x.beginPath(); x.roundRect(ch.x, ch.y, s, s, 12); x.fillStyle = 'rgba(255,255,255,0.9)'; x.fill(); x.restore();
      const im = await carregaImg(emoji(ch.e)); x.drawImage(im, ch.x + s * 0.15, ch.y + s * 0.15, s * 0.7, s * 0.7);
    }
    const m = plano(c, w, h); cg.add(m);
    if (it.objeto) {  // objeto 3D saindo do cartão
      const im = await carregaImg(it.objetoImagem || emoji(it.objeto)); const oc = cv(im.width, im.height); oc.getContext('2d').drawImage(im, 0, 0);
      const om = plano(oc, h * 0.95, h * 0.95); om.position.set(w * 0.3, h * 0.02, 60); cg.add(om);
    }
    cg.position.set(0, -i * gap, i * 6); g.add(cg);
    cartas.push({ cg, i, base: cg.position.clone(), dir: [rnd(i * 4.4) - 0.5, rnd(i * 9.1) - 0.3, rnd(i * 2.7)] });
  }
  el.upd = t => {
    const vel = el.sobe ?? 120;  // px/s que a pilha sobe
    const passo = el.passo ?? 0.55;
    cartas.forEach(cd => {
      const te = el.de + cd.i * passo; const k = E.out((t - te) / 0.6);
      cd.cg.visible = t >= te - 0.01;
      let x = cd.base.x, y = cd.base.y + (t - el.de) * vel + (1 - k) * -260, z = cd.base.z + (1 - k) * -200, rz = (1 - k) * rad(-8), ry = 0;
      const ex = el.explode;
      if (ex != null && t > ex) { const u = E.in((t - ex) / 0.5); x += cd.dir[0] * 2600 * u; y += cd.dir[1] * 1800 * u; z += cd.dir[2] * 900 * u; rz += u * rad(cd.dir[0] * 160); ry += u * rad(cd.dir[1] * 120); }
      cd.cg.position.set(x, y, z); cd.cg.rotation.set(0, ry, rz);
      cd.cg.traverse(o => { if (o.material) o.material.opacity = Math.min(1, k * 2); });
    });
  };
  return g;
};

B.raios = async el => {  // explosão de raios coloridos a partir do centro
  const g = new THREE.Group(); colocar(g, el);
  const S = 2048, c = cv(S, S), x = c.getContext('2d');
  const cores = el.cores || ['#2F7BFF', '#7A5CFF', '#FF4FA3', '#FF8A2A', '#FFD23F', '#28C7FA'];
  const n = el.n || 12;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + rnd(i) * 0.2, larg = (Math.PI * 2 / n) * (0.35 + rnd(i * 3) * 0.3);
    const gr = x.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S * 0.5);
    const cor = cores[i % cores.length]; gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.25, cor + 'cc'); gr.addColorStop(1, cor);
    x.beginPath(); x.moveTo(S / 2, S / 2); x.arc(S / 2, S / 2, S * 0.75, a0, a0 + larg); x.closePath(); x.fillStyle = gr; x.fill();
  }
  const tam = el.tam || Math.max(W, H) * 1.6;
  const m = plano(c, tam, tam); g.add(m);
  el.upd = t => { const k = E.expo((t - el.de) / (el.dur ?? 0.6)); m.scale.setScalar(0.25 + 0.75 * k); m.rotation.z = rad(el.giro ?? 6) * (t - el.de); };
  return g;
};

B.peca = async el => {  // peça 3D (quadrado arredondado em diamante) com rótulo
  const g = new THREE.Group(); colocar(g, el);
  const s = el.tam || 320, r = s * 0.22, d = el.profundidade ?? s * 0.16;
  const sh = new THREE.Shape(); const h2 = s / 2;
  sh.moveTo(-h2 + r, -h2); sh.lineTo(h2 - r, -h2); sh.quadraticCurveTo(h2, -h2, h2, -h2 + r); sh.lineTo(h2, h2 - r); sh.quadraticCurveTo(h2, h2, h2 - r, h2);
  sh.lineTo(-h2 + r, h2); sh.quadraticCurveTo(-h2, h2, -h2, h2 - r); sh.lineTo(-h2, -h2 + r); sh.quadraticCurveTo(-h2, -h2, -h2 + r, -h2);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: s * 0.05, bevelSize: s * 0.05, bevelSegments: 6, curveSegments: 16 });
  geo.translate(0, 0, -d);
  // uv da frente em 0..1
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + h2) / s, (pos.getY(i) + h2) / s);
  const cores = el.cores || ['#5EC8FF', '#2F6BFF'];
  const c = cv(1024, 1024), x = c.getContext('2d');
  x.fillStyle = grad(x, 0, 0, 1024, 1024, cores); x.fillRect(0, 0, 1024, 1024);
  const gl = x.createRadialGradient(300, 250, 20, 300, 250, 700); gl.addColorStop(0, 'rgba(255,255,255,0.45)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, 1024, 1024);
  x.save(); x.translate(512, 512); x.rotate(rad(45 - (el.inclinaTexto ?? 10)));  // canvas gira no sentido horário; a peça já está a 45°
  x.fillStyle = el.corTexto || '#fff'; x.font = `800 ${el.tamTexto || 190}px "Inter Tight"`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = 'rgba(0,0,0,0.25)'; x.shadowBlur = 16; x.shadowOffsetY = 6; x.fillText(el.texto || '', 0, 0); x.restore();
  const frente = new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.35, metalness: 0.0, transparent: true });
  const lado = new THREE.MeshStandardMaterial({ color: new THREE.Color(cores[cores.length - 1]).multiplyScalar(0.75), roughness: 0.4, transparent: true });
  const mesh = new THREE.Mesh(geo, [frente, lado]); mesh.rotation.z = rad(45); g.add(mesh);
  if (el.adesivo) {  // adesivo (estrela, flor…) no canto
    const im = await carregaImg(emoji(el.adesivo)); const ac = cv(im.width, im.height); ac.getContext('2d').drawImage(im, 0, 0);
    const am = plano(ac, s * 0.45, s * 0.45); am.position.set(-s * 0.42, s * 0.42, d + 30); am.rotation.z = rad(-15); g.add(am);
  }
  el.upd = () => {};
  return g;
};

B.toro = async el => {  // forma 3D grande (o "0" de "Zero taxa"), com luz suave
  const g = new THREE.Group(); colocar(g, el);
  const R = el.raio || 260, tubo = el.tubo || R * 0.42;
  const geo = new THREE.TorusGeometry(R, tubo, 48, 96);
  const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(el.cor || '#2F8BFF'), roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.2, transparent: true });
  const m = new THREE.Mesh(geo, mat); m.scale.set(el.achata ?? 0.78, 1, 1); g.add(m);
  el.upd = t => { m.rotation.y = rad(el.giroY ?? 25) * Math.sin((t - el.de) * 0.9) + rad(el.inclina ?? 20); m.rotation.x = rad(10); };
  return g;
};

function cardProduto(it, w, h, im) {  // card branco com painel pastel, objeto, título, texto e botão
  const c = cv(w * 2, h * 2), g = c.getContext('2d'); g.scale(2, 2);
  g.save(); g.shadowColor = 'rgba(40,20,60,0.25)'; g.shadowBlur = 40; g.shadowOffsetY = 18;
  g.beginPath(); g.roundRect(24, 24, w - 48, h - 48, 40); g.fillStyle = '#fff'; g.fill(); g.restore();
  const px = 44, py = 44, pw = w - 88, ph = (h - 48) * 0.52;
  g.beginPath(); g.roundRect(px, py, pw, ph, 28); g.fillStyle = grad(g, px, py, px + pw, py + ph, it.pastel || ['#E3E8FF', '#C9D3FF']); g.fill();
  if (im) { const s = ph * 0.72; g.save(); if (it.matiz) g.filter = `hue-rotate(${it.matiz}deg)`; g.drawImage(im, px + (pw - s) / 2, py + (ph - s) / 2, s, s); g.restore(); }
  g.fillStyle = '#111'; g.font = `600 ${Math.round(w * 0.055)}px "Inter Tight"`; g.fillText(it.titulo || '', px + 6, py + ph + w * 0.1);
  g.fillStyle = '#666'; g.font = `400 ${Math.round(w * 0.036)}px "Inter Tight"`;
  (it.texto || '').split('\n').forEach((l, i) => g.fillText(l, px + 6, py + ph + w * 0.17 + i * w * 0.05));
  const bw = w * 0.42, bh = w * 0.1, bx = w - 44 - bw - 10, by = h - 44 - bh - 14;
  g.beginPath(); g.roundRect(bx, by, bw, bh, 14); g.fillStyle = '#2b2b2f'; g.fill();
  g.fillStyle = '#fff'; g.font = `500 ${Math.round(bh * 0.4)}px "Inter Tight"`; g.textAlign = 'center'; g.fillText((it.botao || 'Incluído') + '   →', bx + bw / 2, by + bh * 0.64);
  return c;
}
B.leque = async el => {  // cards entram um a um; os anteriores vão para trás, em leque
  const g = new THREE.Group(); colocar(g, el);
  const w = el.w || 620, h = el.h || 720; const cards = [];
  for (const [i, it] of el.itens.entries()) {
    const im = it.emoji || it.imagem ? await carregaImg(it.imagem || emoji(it.emoji)) : null;
    const m = plano(cardProduto(it, w, h, im), w, h); g.add(m); cards.push({ m, i });
  }
  el.upd = t => {
    const passo = el.passo ?? 1.6;
    const ativo = (t - el.de) / passo;  // quantos já entraram (contínuo)
    cards.forEach(cd => {
      const e = E.out(clamp((t - el.de - cd.i * passo) / 0.55));
      const atras = Math.max(0, ativo - cd.i - 0.35);  // quanto já foi empurrado para trás
      const k = E.io(Math.min(atras, 6) / 1) ;
      const desl = Math.min(atras, 6);
      cd.m.visible = e > 0.001;
      cd.m.position.set((1 - e) * w * 1.1 - desl * w * 0.28, (1 - e) * -h * 0.5 + desl * 8, (1 - e) * 150 - desl * 120);
      cd.m.rotation.set(0, rad(-18) * Math.min(1, desl) , (1 - e) * rad(14) + rad(-2) * desl);
      cd.m.material.opacity = Math.min(1, e * 2) * (desl > 4.5 ? Math.max(0, 1 - (desl - 4.5)) : 1);
      cd.m.renderOrder = cd.i;
    });
  };
  return g;
};

B.toggle = async el => {  // interruptor que liga
  const g = new THREE.Group(); colocar(g, el);
  const w = el.tam || 260, h = w * 0.5; const c = cv(w * 2 + 40, h * 2 + 40);
  const m = plano(c, w + 20, h + 20); g.add(m);
  let ultimo = -1;
  el.upd = t => {
    const k = E.io((t - (el.liga ?? el.de + 0.5)) / 0.3); const q = Math.round(k * 60);
    if (q === ultimo) return; ultimo = q;
    const x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, w + 20, h + 20);
    x.save(); x.shadowColor = 'rgba(0,0,0,0.12)'; x.shadowBlur = 10;
    x.beginPath(); x.roundRect(10, 10, w, h, h / 2);
    const off = new THREE.Color('#E5E5EA'), on = new THREE.Color(el.cor || '#34C759'); x.fillStyle = '#' + off.lerp(on, k).getHexString(); x.fill(); x.restore();
    x.lineWidth = 3; x.strokeStyle = 'rgba(0,0,0,0.08)'; x.stroke();
    const r = h * 0.42, cx = 10 + h / 2 + (w - h) * k, cy = 10 + h / 2;
    x.save(); x.shadowColor = 'rgba(0,0,0,0.25)'; x.shadowBlur = 12; x.shadowOffsetY = 4; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = '#fff'; x.fill(); x.restore();
    m.material.map.needsUpdate = true;
  };
  return g;
};

B.botao = async el => {
  const g = new THREE.Group(); colocar(g, el);
  const tam = el.tam || 44; const c0 = cv(10, 10).getContext('2d'); c0.font = `600 ${tam}px "Inter Tight"`;
  const tw = c0.measureText(el.texto || '').width; const w = tw + tam * 2.4, h = tam * 2;
  const c = cv(w * 2 + 60, h * 2 + 60), x = c.getContext('2d'); x.scale(2, 2); x.translate(15, 15);
  x.save(); x.shadowColor = 'rgba(255,40,60,0.35)'; x.shadowBlur = 20; x.shadowOffsetY = 8;
  x.beginPath(); x.roundRect(0, 0, w, h, el.raio ?? 14); x.fillStyle = grad(x, 0, 0, 0, h, el.cores || ['#FF5A6E', '#E5263F']); x.fill(); x.restore();
  x.fillStyle = '#fff'; x.font = `600 ${tam}px "Inter Tight"`; x.textAlign = 'center'; x.fillText(el.texto || '', w / 2, h * 0.64);
  g.add(plano(c, w + 30, h + 30)); el.upd = () => {};
  return g;
};

B.cursor = async el => {  // seta de mouse com caminho e clique
  const g = new THREE.Group(); el.base = { x: 0, y: 0, z: el.z || 200, rx: 0, ry: 0, rz: 0, s: 1 };
  const s = el.tam || 64; const c = cv(s * 2, s * 2.6), x = c.getContext('2d'); x.scale(s / 24 * 2, s / 24 * 2);
  x.beginPath(); x.moveTo(2, 1); x.lineTo(2, 23); x.lineTo(7.5, 17.5); x.lineTo(11, 25.5); x.lineTo(14.5, 24); x.lineTo(11, 16.5); x.lineTo(18.5, 16.5); x.closePath();
  x.fillStyle = '#111'; x.fill(); x.lineWidth = 1.6; x.strokeStyle = '#fff'; x.stroke();
  const m = plano(c, s, s * 1.3); m.geometry.translate(s / 2, -s * 0.65, 0); g.add(m);
  const anel = new THREE.Mesh(new THREE.RingGeometry(s * 0.3, s * 0.38, 48), new THREE.MeshBasicMaterial({ color: el.corClique || '#ffffff', transparent: true, depthWrite: false }));
  g.add(anel);
  const pts = el.pontos;  // [{t, x, y}]
  el.upd = t => {
    let a = pts[0], b = pts[pts.length - 1];
    for (let i = 0; i < pts.length - 1; i++) if (t >= pts[i].t && t <= pts[i + 1].t) { a = pts[i]; b = pts[i + 1]; break; }
    const k = b.t > a.t ? E.io((t - a.t) / (b.t - a.t)) : 1;
    const xx = t < pts[0].t ? pts[0].x : a.x + (b.x - a.x) * k, yy = t < pts[0].t ? pts[0].y : a.y + (b.y - a.y) * k;
    g.position.set(sx(xx), sy(yy), el.base.z);
    let esc = 1; anel.visible = false;
    for (const tc of el.cliques || []) {
      const u = (t - tc) / 0.35; if (u > -0.12 && u < 0.12) esc = 0.82;
      if (u >= 0 && u < 1) { anel.visible = true; anel.scale.setScalar(1 + u * 2.2); anel.material.opacity = (1 - u) * 0.9; }
    }
    m.scale.setScalar(esc);
  };
  return g;
};

// ---------------------------------------------------------------- fundo
let fundoMesh, fundoCv, fundoTex;
function desenhaFundo(cena, t) {
  const f = cena.fundo || { tipo: 'branco' }; const x = fundoCv.getContext('2d'); const w = fundoCv.width, h = fundoCv.height;
  if (f.tipo === 'preto') { x.fillStyle = f.cor || '#050507'; x.fillRect(0, 0, w, h); }
  else if (f.tipo === 'cor') { x.fillStyle = f.cor; x.fillRect(0, 0, w, h); }
  else if (f.tipo === 'degrade') {  // manchas de cor que andam devagar (mesh gradient)
    x.fillStyle = f.base || '#F4C9D8'; x.fillRect(0, 0, w, h);
    const cores = f.cores || ['#FF9A3C', '#FF5FA2', '#6E8BFF', '#B79CFF', '#FFC86B'];
    cores.forEach((c, i) => {
      const a = t * (f.vel ?? 0.25) + i * 1.7;
      const cx = w * (0.5 + 0.42 * Math.sin(a * 0.9 + i)), cy = h * (0.5 + 0.42 * Math.cos(a * 0.7 + i * 2));
      const rg = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.55); rg.addColorStop(0, c); rg.addColorStop(1, c + '00');
      x.fillStyle = rg; x.fillRect(0, 0, w, h);
    });
    if (f.claro) { x.fillStyle = `rgba(255,255,255,${f.claro})`; x.fillRect(0, 0, w, h); }
  } else if (f.tipo === 'azul') {
    const rg = x.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    rg.addColorStop(0, f.centro || '#5AA2FF'); rg.addColorStop(1, f.borda || '#1F5BFF'); x.fillStyle = rg; x.fillRect(0, 0, w, h);
  } else {  // branco com vinheta suave
    const rg = x.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
    rg.addColorStop(0, f.centro || '#FFFFFF'); rg.addColorStop(1, f.borda || '#E9EAEE'); x.fillStyle = rg; x.fillRect(0, 0, w, h);
  }
  fundoTex.needsUpdate = true;
}

// ---------------------------------------------------------------- init / render
export async function init(plano) {
  P = plano; FPS = P.fps || 30;
  if (P.formato === '9:16') { W = 1080; H = 1920; FOV = 40; }
  D = (H / 2) / Math.tan(FOV * Math.PI / 360);
  await fontes();
  const canvas = document.getElementById('c');
  renderer = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true, antialias: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(FOV, W / H, 10, 50000); camera.position.set(0, 0, D);
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(-0.6, 1, 1.2); scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xbfd4ff, 0.8); dl2.position.set(1, -0.4, 0.6); scene.add(dl2);
  fundoCv = cv(W / 4, H / 4); fundoTex = tex(fundoCv);
  fundoMesh = new THREE.Mesh(new THREE.PlaneGeometry(W * 4, H * 4), new THREE.MeshBasicMaterial({ map: fundoTex, depthWrite: false }));
  fundoMesh.position.z = -3 * D; fundoMesh.renderOrder = -100; scene.add(fundoMesh);
  let ordem = 0;
  for (const el of P.elementos) {
    if (!B[el.tipo]) { console.warn('tipo desconhecido', el.tipo); continue; }
    el.cena = cenaDe(el.de);
    const g = await B[el.tipo](el); el.g = g; scene.add(g);
    ordem++; g.traverse(o => { if (o.isMesh) o.renderOrder = (el.camada ?? 0) * 100 + ordem; });
    ELS.push(el);
  }
  // borrão de movimento: acumula subquadros
  const opt = { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace };
  rtS = new THREE.WebGLRenderTarget(W, H, { ...opt, samples: 4 }); rtA = new THREE.WebGLRenderTarget(W, H, opt);
  camOrto = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quadAdd = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: rtS.texture, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
  cenaAdd = new THREE.Scene(); cenaAdd.add(quadAdd);
  quadOut = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: rtA.texture, depthTest: false }));
  cenaOut = new THREE.Scene(); cenaOut.add(quadOut);
  return ELS.length;
}
function cenaDe(t) { const cs = P.cenas; for (let i = 0; i < cs.length; i++) if (t >= cs[i].de - 1e-6 && t < cs[i].ate) return i; return cs.length - 1; }

function camEm(C, t) {  // câmera por cena: [{t, zoom, x, y, rot}]
  const ks = C.camera || []; let z = 1, x = 0, y = 0, r = 0;
  if (ks.length) {
    let a = ks[0], b = ks[ks.length - 1];
    if (t <= a.t) b = a; else if (t >= b.t) a = b; else for (let i = 0; i < ks.length - 1; i++) if (t >= ks[i].t && t <= ks[i + 1].t) { a = ks[i]; b = ks[i + 1]; break; }
    const k = b.t > a.t ? (E[b.e || 'io'])((t - a.t) / (b.t - a.t)) : 1;
    const L = (p, d) => (a[p] ?? d) + ((b[p] ?? d) - (a[p] ?? d)) * k;
    z = L('zoom', 1); x = L('x', 0); y = L('y', 0); r = L('rot', 0);
  }
  camera.position.set(x * W, -y * H, D / z); camera.rotation.set(0, 0, rad(r)); camera.lookAt(x * W, -y * H, 0); camera.rotation.z = rad(r);
}
function renderAt(t) {
  const ci = cenaDe(t), C = P.cenas[ci];
  desenhaFundo(C, t); camEm(C, t);
  for (const el of ELS) {
    const vivo = el.cena === ci && t >= el.de - 1e-6 && (el.ate == null || t < (el.saida?.t ?? el.ate) + (el.saida?.dur ?? 0.3));
    el.g.visible = vivo; if (!vivo) continue;
    if (el.tipo === 'chuva' || el.tipo === 'cursor') { el.upd(t); continue; }
    const a = anima(el, t); aplica(el.g, el, a); el.upd(t, a);
  }
}
export async function quadro(t, q = 0.92) {
  const N = P.borrao?.amostras ?? 4, obt = P.borrao?.obturador ?? 0.5;
  const ci = cenaDe(t), C = P.cenas[ci];
  if (N <= 1) { renderAt(t); renderer.setRenderTarget(null); renderer.render(scene, camera); }
  else {
    renderer.setRenderTarget(rtA); renderer.setClearColor(0x000000, 0); renderer.clear();
    for (let k = 0; k < N; k++) {
      let ts = t + ((k + 0.5) / N - 0.5) * obt / FPS;
      ts = Math.min(Math.max(ts, C.de), C.ate - 1e-4);  // não atravessa o corte
      renderAt(ts);
      renderer.setRenderTarget(rtS); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
      quadAdd.material.opacity = 1 / N; renderer.setRenderTarget(rtA); renderer.autoClear = false; renderer.render(cenaAdd, camOrto); renderer.autoClear = true;
    }
    renderer.setRenderTarget(null); renderer.render(cenaOut, camOrto);
  }
  return renderer.domElement.toDataURL('image/jpeg', q);
}
export function info() { return { W, H, elementos: ELS.length }; }
