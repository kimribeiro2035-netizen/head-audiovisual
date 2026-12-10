// Motor Perspectiva 3D: letras e objetos presos no cenário, que andam com a câmera.
// Cena three.js com câmera fixa (a do quadro 0 de cada cena). O movimento da câmera real entra
// pela homografia do rastreio (rastreio.py), aplicada no vertex shader de cada objeto.
// Camadas: fundo (vídeo) -> objetos "atras" -> pessoa (vídeo × máscara) -> objetos da frente -> tela (legenda).
import * as THREE from './lib/three.module.js';

const W = 1080, H = 1920, FOV = 40;
const D = (H / 2) / Math.tan(FOV * Math.PI / 360);
let renderer, scene, camera, P, FPS = 30;
let fundoMesh, pessoaMesh;
const ELS = [];
const cacheImg = new Map();

// ---------------------------------------------------------------- utilidades
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  lin: x => clamp(x),
  out: x => 1 - Math.pow(1 - clamp(x), 3),
  in: x => Math.pow(clamp(x), 3),
  io: x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
  back: x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
};
const rad = d => d * Math.PI / 180;
const wx = x => (x - 0.5) * W, wy = y => (0.5 - y) * H;

async function img(url) {
  if (cacheImg.has(url)) return cacheImg.get(url);
  const im = new Image(); im.crossOrigin = 'anonymous'; im.src = url;
  await im.decode();
  if (cacheImg.size > 6) cacheImg.delete(cacheImg.keys().next().value);
  cacheImg.set(url, im); return im;
}

// ---------------------------------------------------------------- material com homografia
const VS = `
uniform mat3 uH; varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec3 h = uH * vec3(c.xy / c.w, 1.0);
  gl_Position = vec4(h.x * c.w, h.y * c.w, c.z * h.z, c.w * h.z);
}`;
const FS = `
uniform sampler2D map; uniform sampler2D mask; uniform float useMask, uOp, uRev, uRevV;
uniform vec4 grade; uniform vec3 tint; varying vec2 vUv;
void main(){
  if (vUv.x > uRev) discard;
  if (1.0 - vUv.y > uRevV) discard;
  vec4 c = texture2D(map, vUv);
  if (grade.w > 0.5) {
    float l = dot(c.rgb, vec3(.299, .587, .114));
    c.rgb = mix(vec3(l), c.rgb, grade.x);
    c.rgb = (c.rgb - .5) * grade.y + .5;
    c.rgb = c.rgb * grade.z * tint;
  }
  float a = c.a * uOp;
  if (useMask > 0.5) a *= texture2D(mask, vUv).a;
  gl_FragColor = vec4(c.rgb, a);
}`;
function mat(map, extra = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
    side: extra.lados ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: {
      map: { value: map }, mask: { value: null }, useMask: { value: 0 }, uOp: { value: 1 }, uRev: { value: 1 },
      uRevV: { value: 1 }, uH: { value: new THREE.Matrix3() }, grade: { value: new THREE.Vector4(1, 1, 1, 0) },
      tint: { value: new THREE.Vector3(1, 1, 1) },
    },
  });
  return m;
}
function texDe(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
// homografia em pixels (quadro 0 -> quadro t) para NDC
const Pm = new THREE.Matrix3().set(W / 2, 0, W / 2, 0, -H / 2, H / 2, 0, 0, 1);
const Pi = Pm.clone().invert();
function hNdc(a) {
  if (!a) return new THREE.Matrix3();
  const h = new THREE.Matrix3().set(...a);
  return Pi.clone().multiply(h).multiply(Pm);
}
// paralaxe: 0 = preso na tela, 1 = preso no fundo, >1 = mais perto da câmera que o fundo
function mistura(Hm, p) {
  const a = Hm.elements, I = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const r = new THREE.Matrix3(); r.elements = a.map((v, i) => I[i] + p * (v - I[i])); return r;
}
// homografia de 4 pontos (src -> dst), em pixels
function homografia4(src, dst) {
  const A = [], b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  // eliminação de Gauss
  const n = 8;
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; }
  return [x[0], x[1], x[2], x[3], x[4], x[5], x[6], x[7], 1];
}

// ---------------------------------------------------------------- texto em canvas
const FONTES = {
  'Inter Tight': 'InterTight-wght.ttf', 'Inter Tight Italic': 'InterTight-Italic-wght.ttf',
  'Open Sans': 'OpenSans.ttf', 'Figtree': 'Figtree.ttf',
};
async function carregaFontes() {
  for (const [nome, arq] of Object.entries(FONTES)) {
    const f = new FontFace(nome, `url(assets/fonts/${encodeURIComponent(arq)})`, { weight: '100 900' });
    await f.load(); document.fonts.add(f);
  }
}
function fonteCss(o) { return `${o.italico ? 'italic ' : ''}${o.peso || 800} ${o.tam}px "${o.fonte || 'Inter Tight'}"`; }

// desenha linhas de texto num canvas; n = quantos caracteres mostrar (digitação)
function desenhaTexto(o, n = Infinity, cv = null) {
  const linhas = o.linhas;
  const pad = Math.ceil((o.extrusao || 0) + (o.sombra ? 40 : 12));
  const tmp = cv || document.createElement('canvas');
  const g = tmp.getContext('2d');
  const medidas = linhas.map(l => { g.font = fonteCss({ ...o, ...l }); g.letterSpacing = `${(o.espaco || 0) * (l.tam || o.tam)}px`; return g.measureText(l.texto); });
  const alt = linhas.map(l => (l.tam || o.tam) * (o.entreLinhas || 1.0));
  const w = Math.ceil(Math.max(...medidas.map(m => m.width)) + pad * 2);
  const h = Math.ceil(alt.reduce((a, b) => a + b, 0) + pad * 2 + (linhas[linhas.length - 1].tam || o.tam) * 0.28);
  const SUP = o.sup || 2;
  if (!cv) { tmp.width = w * SUP; tmp.height = h * SUP; }
  g.setTransform(SUP, 0, 0, SUP, 0, 0);
  g.clearRect(0, 0, w, h);
  let y = pad, resto = n;
  linhas.forEach((l, i) => {
    const op = { ...o, ...l }; const tam = op.tam;
    g.font = fonteCss(op); g.letterSpacing = `${(o.espaco || 0) * tam}px`; g.textBaseline = 'alphabetic';
    const mw = medidas[i].width;
    const x0 = o.alinhar === 'centro' ? (w - mw) / 2 : o.alinhar === 'direita' ? w - pad - mw : pad;
    const base = y + tam * 0.86;
    const txt = l.texto.slice(0, Math.max(0, resto)); resto -= l.texto.length + 1;
    if (txt.length) {
      if (op.extrusao) {  // profundidade falsa: cópias deslocadas mais escuras
        g.fillStyle = op.corLado || escurece(op.cor || '#fff', 0.45);
        for (let k = op.extrusao; k > 0; k--) g.fillText(txt, x0 + k * 0.55, base + k * 0.8);
      }
      if (op.sombra) { g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 18; g.shadowOffsetY = 6; }
      g.fillStyle = op.cor || '#fff'; g.fillText(txt, x0, base);
      g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
    }
    y += alt[i];
  });
  return { canvas: tmp, w, h };
}
function escurece(hex, k) {
  const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString();
}

// ---------------------------------------------------------------- tempo de entrada/saída
function janela(el, t) {
  const ent = el.entrada || {}, sai = el.saida || {};
  const t0 = ent.t ?? el.de, d0 = ent.dur ?? 0.35;
  const t1 = sai.t ?? el.ate, d1 = sai.dur ?? 0.2;
  const e = d0 > 0 ? clamp((t - t0) / d0) : (t >= t0 ? 1 : 0);
  const s = t1 == null ? 0 : (d1 > 0 ? clamp((t - t1) / d1) : (t >= t1 ? 1 : 0));
  return { e, s, vivo: t >= el.de - 1e-6 && (el.ate == null || t < (t1 ?? el.ate) + d1) };
}

// ---------------------------------------------------------------- elementos
function grupoEm(el) {
  const g = new THREE.Group();
  const k = (D - (el.z || 0)) / D;  // x,y = onde aparece na tela; z muda a perspectiva, não o tamanho
  g.position.set(wx(el.x ?? 0.5) * k, wy(el.y ?? 0.5) * k, el.z || 0);
  g.scale.setScalar(k); el.k = k;
  g.rotation.set(rad(el.rotX || 0), rad(el.rotY || 0), rad(el.rotZ || 0), 'YXZ');
  scene.add(g); return g;
}
function aplicaH(el, Hm) { el.mats.forEach(m => m.uniforms.uH.value.copy(Hm)); }

// arco: palavra(s) enrolada(s) num cilindro em volta do eixo vertical (inclinável)
function criaArco(el) {
  const g = grupoEm(el); el.g = g; el.mats = []; el.faixas = [];
  const R = el.raio || 520;
  let yoff = 0;
  el.linhas = el.linhas || [{ texto: el.texto, cor: el.cor }];
  el.linhas.forEach((l, i) => {
    const o = { linhas: [{ texto: l.texto, cor: l.cor || el.cor || '#fff', tam: l.tam || el.tam || 150 }], fonte: el.fonte, peso: el.peso || 800,
      tam: l.tam || el.tam || 150, espaco: el.espaco ?? -0.03, sombra: el.sombra ?? true, extrusao: l.extrusao ?? el.extrusao };
    const { canvas, w, h } = desenhaTexto(o);
    const tex = texDe(canvas);
    const r = R + (l.dr || 0);
    const th = w / r;
    const centro = rad(l.giro ?? el.giro ?? 0);
    const geo = new THREE.CylinderGeometry(r, r, h, Math.max(24, Math.ceil(th * 60)), 1, true, centro - th / 2, th);
    const m = mat(tex); el.mats.push(m);
    const mesh = new THREE.Mesh(geo, m);
    // o meio da palavra fica na origem do grupo: x,y do plano = onde o centro da palavra aparece
    mesh.position.set(-r * Math.sin(centro), -yoff + (l.dy || 0), -r * Math.cos(centro)); yoff += h * (el.entreLinhas ?? 0.72);
    g.add(mesh); el.faixas.push({ mesh, m, atraso: l.atraso ?? i * 0.08 });
  });
  el.upd = (t, j) => {
    const ent = el.entrada || {};
    el.faixas.forEach(f => {
      const e = clamp((t - (ent.t ?? el.de) - f.atraso) / (ent.dur ?? 0.45));
      f.m.uniforms.uRev.value = ent.tipo === 'aparece' ? 1 : E.out(e);
      f.m.uniforms.uOp.value = (ent.tipo === 'aparece' ? E.out(e) : Math.min(1, e * 4)) * (1 - j.s);
    });
    const giro = el.gira || 0;  // roda devagar no eixo enquanto está na tela
    g.rotation.y = rad((el.rotY || 0) + giro * (t - el.de) + (1 - E.out(j.e)) * (el.giroEntrada ?? 25));
  };
}

// palavras empilhadas em perspectiva, com profundidade
function criaEmpilhado(el) {
  const g = grupoEm(el); el.g = g; el.mats = []; el.pecas = [];
  let y = 0;
  el.linhas.forEach((l, i) => {
    const tam = l.tam || el.tam || 120;
    const o = { linhas: [{ texto: l.texto, cor: l.cor || '#fff', tam }], fonte: el.fonte, peso: el.peso || 800, tam,
      espaco: el.espaco ?? -0.04, sombra: true, extrusao: l.extrusao ?? el.extrusao ?? Math.round(tam * 0.09) };
    const { canvas, w, h } = desenhaTexto(o);
    const m = mat(texDe(canvas)); el.mats.push(m);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    const ax = el.alinhar === 'esquerda' ? w / 2 : el.alinhar === 'direita' ? -w / 2 : 0;
    mesh.position.set(ax + (l.dx || 0) * tam, -y, l.dz || 0); y += tam * (el.entreLinhas ?? 0.95);
    g.add(mesh); el.pecas.push({ mesh, m, i, base: mesh.position.clone() });
  });
  el.upd = (t, j) => {
    const ent = el.entrada || {}; const passo = ent.passo ?? 0.09;
    el.pecas.forEach(p => {
      const e = clamp((t - (ent.t ?? el.de) - p.i * passo) / (ent.dur ?? 0.28));
      const k = ent.tipo === 'sobe' ? E.out(e) : E.back(e);
      p.m.uniforms.uOp.value = Math.min(1, e * 3) * (1 - j.s);
      const s = ent.tipo === 'sobe' ? 1 : 0.6 + 0.4 * k;
      p.mesh.scale.set(s, s, 1);
      p.mesh.position.y = p.base.y - (ent.tipo === 'sobe' ? (1 - k) * 60 : 0);
    });
  };
}

// texto num plano do cenário, com digitação
function criaPlano(el) {
  const g = grupoEm(el); el.g = g; el.mats = [];
  const linhas = (el.linhas || el.texto.split('\n').map(t => ({ texto: t })));
  el.o = { linhas, fonte: el.fonte || 'Open Sans', peso: el.peso || 800, tam: el.tam || 70, espaco: el.espaco ?? 0,
    sombra: el.sombra ?? true, alinhar: el.alinhar || 'esquerda', entreLinhas: el.entreLinhas ?? 1.05, cor: el.cor || '#fff' };
  el.o.linhas = el.o.linhas.map(l => ({ ...l, cor: l.cor || el.o.cor, tam: l.tam || el.o.tam }));
  const r = desenhaTexto(el.o);
  el.cv = r.canvas; el.tex = texDe(el.cv); el.total = linhas.reduce((a, l) => a + l.texto.length + 1, 0);
  const m = mat(el.tex); el.mats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.h), m);
  const ax = el.alinhar === 'centro' ? 0 : el.alinhar === 'direita' ? -r.w / 2 : r.w / 2;
  mesh.position.x = ax; g.add(mesh); el.mesh = mesh; el.m = m; el.mostrados = -1;
  el.upd = (t, j) => {
    const ent = el.entrada || { tipo: 'digitar' };
    let n = el.total;
    if (ent.tipo === 'digitar') {
      const cps = ent.cps || el.total / (ent.dur || 0.9);
      n = Math.floor((t - (ent.t ?? el.de)) * cps);
    }
    if (n !== el.mostrados) { desenhaTexto(el.o, n, el.cv); el.tex.needsUpdate = true; el.mostrados = n; }
    m.uniforms.uOp.value = (ent.tipo === 'digitar' ? 1 : E.out(j.e)) * (1 - j.s);
  };
}

// cartão de vidro com imagem (borda clara grossa, como vidro de celular)
async function criaCartao(el) {
  const g = grupoEm(el); el.g = g; el.mats = [];
  const w = Math.round((el.w || 0.4) * W), h = Math.round((el.h || 0.25) * W), r = el.raio ?? Math.round(Math.min(w, h) * 0.09);
  const b = el.borda ?? Math.max(6, Math.round(Math.min(w, h) * 0.022));
  const cv = document.createElement('canvas'); cv.width = w + 40; cv.height = h + 40;
  const c = cv.getContext('2d'); c.translate(20, 20);
  const caminho = (x, y, ww, hh, rr) => { c.beginPath(); c.roundRect(x, y, ww, hh, rr); };
  // sombra
  c.save(); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  caminho(0, 0, w, h, r); c.fillStyle = '#ddd'; c.fill(); c.restore();
  // borda clara (vidro grosso)
  const gb = c.createLinearGradient(0, 0, w, h); gb.addColorStop(0, '#ffffff'); gb.addColorStop(0.5, '#d9dde3'); gb.addColorStop(1, '#ffffff');
  caminho(0, 0, w, h, r); c.fillStyle = gb; c.fill();
  // conteúdo
  c.save(); caminho(b, b, w - 2 * b, h - 2 * b, Math.max(2, r - b)); c.clip();
  if (el.imagem) {
    const im = await img(el.imagem);
    const s = Math.max((w - 2 * b) / im.width, (h - 2 * b) / im.height);
    c.drawImage(im, b + ((w - 2 * b) - im.width * s) / 2, b + ((h - 2 * b) - im.height * s) / 2, im.width * s, im.height * s);
  } else { const gg = c.createLinearGradient(0, 0, w, h); gg.addColorStop(0, '#2a3446'); gg.addColorStop(1, '#0d1117'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
  // brilho de vidro
  const gl = c.createLinearGradient(0, 0, w * 0.6, h); gl.addColorStop(0, 'rgba(255,255,255,0.22)'); gl.addColorStop(0.35, 'rgba(255,255,255,0.0)');
  c.fillStyle = gl; c.fillRect(0, 0, w, h); c.restore();
  const m = mat(texDe(cv), { lados: true }); el.mats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 40, h + 40), m); g.add(mesh);
  // espessura: uma segunda placa clara um pouco atrás
  const cv2 = document.createElement('canvas'); cv2.width = w + 40; cv2.height = h + 40;
  const c2 = cv2.getContext('2d'); c2.beginPath(); c2.roundRect(20, 20, w, h, r); c2.fillStyle = 'rgba(235,238,242,0.95)'; c2.fill();
  const m2 = mat(texDe(cv2), { lados: true }); el.mats.push(m2);
  const lado = new THREE.Mesh(new THREE.PlaneGeometry(w + 40, h + 40), m2);
  lado.position.set(el.espessuraX ?? 6, el.espessuraY ?? -4, -(el.espessura ?? 14)); g.add(lado);
  lado.renderOrder = -1;
  const base = g.position.clone(), rot = g.rotation.clone();
  el.upd = (t, j) => {
    const ent = el.entrada || { tipo: 'voa' };
    const k = ent.tipo === 'pop' ? E.back(j.e) : E.out(j.e);
    const de = ent.de || [0.5, -0.6], dz = ent.dz ?? -600;
    g.position.set(base.x + (1 - k) * de[0] * W, base.y - (1 - k) * de[1] * H, base.z + (1 - k) * dz);
    g.rotation.set(rot.x + (1 - k) * rad(ent.rotX ?? 25), rot.y + (1 - k) * rad(ent.rotY ?? -35), rot.z + (1 - k) * rad(ent.rotZ ?? 12), 'YXZ');
    const fl = el.flutua ?? 1;  // flutuação leve
    g.position.y += Math.sin((t - el.de) * 1.6 + (el.fase || 0)) * 8 * fl;
    g.rotation.y += Math.sin((t - el.de) * 1.1 + (el.fase || 0)) * rad(1.5) * fl;
    const s = (ent.tipo === 'pop' ? 0.5 + 0.5 * k : 1) * el.k; g.scale.set(s, s, el.k);
    el.mats.forEach(mm => mm.uniforms.uOp.value = Math.min(1, j.e * 3) * (1 - j.s));
    // saída: some para trás
    if (j.s > 0) g.position.z -= E.in(j.s) * 800;
  };
}

// notificação escura (direct, comentário, story), em vidro fosco escuro
function criaNotificacao(el) {
  const g = grupoEm(el); el.g = g; el.mats = [];
  const w = Math.round((el.w || 0.62) * W), h = Math.round(w * (el.prop || 0.22));
  const cv = document.createElement('canvas'); cv.width = w + 40; cv.height = h + 40;
  const c = cv.getContext('2d'); c.translate(20, 20);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 20; c.beginPath(); c.roundRect(0, 0, w, h, h * 0.22);
  c.fillStyle = 'rgba(28,30,34,0.86)'; c.fill(); c.restore();
  c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.roundRect(1.5, 1.5, w - 3, h - 3, h * 0.22); c.stroke();
  const av = h * 0.56, ax = h * 0.22, ay = (h - av) / 2;
  const ga = c.createLinearGradient(ax, ay, ax + av, ay + av); ga.addColorStop(0, el.corAvatar || '#c9a46b'); ga.addColorStop(1, '#5b4a3a');
  c.beginPath(); c.arc(ax + av / 2, ay + av / 2, av / 2, 0, 7); c.fillStyle = ga; c.fill();
  c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
  const tx = ax + av + h * 0.18;
  c.fillStyle = '#fff'; c.font = `700 ${Math.round(h * 0.2)}px "Inter Tight"`; c.fillText(el.nome || 'usuario', tx, h * 0.42);
  c.fillStyle = 'rgba(255,255,255,0.78)'; c.font = `500 ${Math.round(h * 0.18)}px "Inter Tight"`; c.fillText(el.texto || '', tx, h * 0.68);
  if (el.hora) { c.fillStyle = 'rgba(255,255,255,0.5)'; c.font = `500 ${Math.round(h * 0.14)}px "Inter Tight"`; c.textAlign = 'right'; c.fillText(el.hora, w - h * 0.2, h * 0.42); }
  const m = mat(texDe(cv), { lados: true }); el.mats.push(m);
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(w + 40, h + 40), m));
  const base = g.position.clone(), rot = g.rotation.clone();
  el.upd = (t, j) => {
    const ent = el.entrada || {};
    const k = E.out(j.e), de = ent.de || [0, -0.35];
    g.position.set(base.x + (1 - k) * de[0] * W, base.y - (1 - k) * de[1] * H, base.z + (1 - k) * (ent.dz ?? -300));
    g.rotation.x = rot.x + (1 - k) * rad(ent.rotX ?? -30);
    m.uniforms.uOp.value = Math.min(1, j.e * 2.5) * (1 - j.s);
  };
}

// painel: imagem colada num plano do vídeo (fachada, parede), com rastreio da região
async function criaPainel(el) {
  el.mats = [];
  const im = await img(el.imagem);
  const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
  cv.getContext('2d').drawImage(im, 0, 0);
  const m = mat(texDe(cv)); el.mats.push(m);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), m);  // ocupa a tela; os cantos vêm da homografia
  scene.add(mesh); el.mesh = mesh;
  const cant = el.cantos.map(([x, y]) => [x * W, y * H]);
  el.Hc = homografia4([[0, 0], [W, 0], [W, H], [0, H]], cant);
  el.upd = (t, j) => { m.uniforms.uOp.value = (el.opacidade ?? 0.97) * E.out(j.e) * (1 - j.s); };
}

// legenda palavra por palavra (tela, não acompanha a câmera)
function criaLegenda() {
  const L = P.legenda; if (!L || !L.palavras?.length) return;
  const o = { fonte: L.fonte || 'Figtree', peso: L.peso || 800, tam: L.tam || 58, cor: L.cor || '#ECA211', espaco: L.espaco ?? -0.01 };
  const grupos = [];  // junta 1 a 2 palavras por vez, como na referência
  L.palavras.forEach(p => grupos.push({ texto: p.p, de: p.de, ate: p.ate }));
  const el = { tipo: 'legenda', tela: true, mats: [], itens: [] };
  for (const gr of grupos) {
    const { canvas, w, h } = desenhaTexto({ linhas: [{ texto: gr.texto, cor: o.cor, tam: o.tam }], ...o, sombra: L.sombra ?? true });
    const m = mat(texDe(canvas)); el.mats.push(m);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    mesh.position.set(wx(L.x ?? 0.5), wy(L.y ?? 0.735), 0); mesh.renderOrder = 1000; mesh.visible = false;
    scene.add(mesh); el.itens.push({ mesh, m, ...gr });
  }
  el.upd = t => {
    el.itens.forEach(it => {
      const v = t >= it.de && t < it.ate; it.mesh.visible = v;
      if (v) { const k = E.back(clamp((t - it.de) / 0.12)); const s = 0.85 + 0.15 * k; it.mesh.scale.set(s, s, 1); }
    });
  };
  ELS.push(el);
}

// ---------------------------------------------------------------- init / quadro
export async function init(plano) {
  P = plano; FPS = P.fps || 30;
  await carregaFontes();
  const canvas = document.getElementById('c');
  renderer = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true, antialias: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(FOV, W / H, 10, 40000); camera.position.set(0, 0, D); camera.lookAt(0, 0, 0);
  // fundo e pessoa (mesma placa do tamanho da tela)
  const vazio = new THREE.Texture();
  const mf = mat(vazio); mf.uniforms.grade.value.w = 1; mf.transparent = false;
  fundoMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mf); fundoMesh.renderOrder = 0; scene.add(fundoMesh);
  const mp = mat(vazio); mp.uniforms.grade.value.w = 1; mp.uniforms.useMask.value = 1;
  pessoaMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mp); pessoaMesh.renderOrder = 500; scene.add(pessoaMesh);
  // elementos
  let ordem = 0;
  for (const el of P.elementos || []) {
    el.cena = cenaDe(el.de);
    if (el.tipo === 'arco') criaArco(el);
    else if (el.tipo === 'empilhado') criaEmpilhado(el);
    else if (el.tipo === 'plano') criaPlano(el);
    else if (el.tipo === 'cartao') await criaCartao(el);
    else if (el.tipo === 'notificacao') criaNotificacao(el);
    else if (el.tipo === 'painel') await criaPainel(el);
    else continue;
    ordem++;
    const ro = (el.tipo === 'painel' ? 5 : el.atras ? 100 : 600) + ordem;
    (el.g ? el.g.children : [el.mesh]).forEach(ch => ch.renderOrder = ch.renderOrder < 0 ? ro - 0.5 : ro);
    ELS.push(el);
  }
  criaLegenda();
  return ELS.length;
}
function cenaDe(t) {
  const cs = P.cenas || []; for (let i = 0; i < cs.length; i++) if (t >= cs[i].de - 1e-6 && t < cs[i].ate) return i;
  return cs.length - 1;
}

export async function quadro(t, q = 0.92) {
  const ci = cenaDe(t), C = P.cenas[ci];
  const i = Math.min(C.n - 1, Math.max(0, Math.round((t - C.de) * FPS)));
  const nome = String(i + 1).padStart(5, '0');
  const fi = await img(`${C.quadros}/f_${nome}.jpg`);
  const tf = new THREE.Texture(fi); tf.colorSpace = THREE.NoColorSpace; tf.needsUpdate = true;
  const old = fundoMesh.material.uniforms.map.value;
  for (const mm of [fundoMesh.material, pessoaMesh.material]) {
    mm.uniforms.map.value = tf;
    const gr = C.grade || {}; mm.uniforms.grade.value.set(gr.sat ?? 1, gr.contraste ?? 1, gr.brilho ?? 1, 1);
    const ti = gr.tom || [1, 1, 1]; mm.uniforms.tint.value.set(ti[0], ti[1], ti[2]);
  }
  pessoaMesh.visible = !!C.mascaras;
  if (C.mascaras) {
    const mi = await img(`${C.quadros}/m_${nome}.png`);
    const tm = new THREE.Texture(mi); tm.needsUpdate = true;
    const om = pessoaMesh.material.uniforms.mask.value; pessoaMesh.material.uniforms.mask.value = tm; if (om) om.dispose();
  }
  if (old && old !== tf) old.dispose();
  // homografias desta cena neste quadro
  const R = C.rastreio || {};
  const Hf = hNdc(R.fundo ? R.fundo[Math.min(i, R.fundo.length - 1)] : null);
  for (const el of ELS) {
    const vivo = el.tela ? true : (el.cena === ci && janela(el, t).vivo);
    const objs = el.tela ? [] : (el.g ? [el.g] : [el.mesh]);
    objs.forEach(o => o.visible = vivo);
    if (!vivo) continue;
    if (!el.tela) {
      let Hm = Hf;
      const rk = el.rastreio;
      if (rk === 'fixo') Hm = new THREE.Matrix3();
      else if (Array.isArray(rk)) { const a = R.regioes?.[rk.join(',')]; if (a) Hm = hNdc(a[Math.min(i, a.length - 1)]); }
      if (el.paralaxe != null && el.paralaxe !== 1) Hm = mistura(Hm, el.paralaxe);
      if (el.Hc) Hm = Hm.clone().multiply(hNdc(el.Hc));
      aplicaH(el, Hm);
    }
    el.upd(t, el.tela ? {} : janela(el, t));
  }
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', q);
}
// ---------------------------------------------------------------- composição legível
// Para cada elemento, em 3 momentos (fim da entrada, meio, último quadro): quanto dele está dentro da tela,
// quanto a pessoa cobre (se está atrás) ou quanto ele cobre do rosto/pessoa (se está na frente).
const AW = 270, AH = 480;
let rtA = null;
async function mascaraEm(t) {
  const ci = cenaDe(t), C = P.cenas[ci];
  if (!C.mascaras) return null;
  const i = Math.min(C.n - 1, Math.max(0, Math.round((t - C.de) * FPS)));
  const mi = await img(`${C.quadros}/m_${String(i + 1).padStart(5, '0')}.png`);
  const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
  const g = cv.getContext('2d'); g.drawImage(mi, 0, 0, AW, AH);
  const d = g.getImageData(0, 0, AW, AH).data; const a = new Float32Array(AW * AH);
  let topo = AH; for (let k = 0; k < AW * AH; k++) { a[k] = d[k * 4 + 3] / 255; if (a[k] > 0.5) topo = Math.min(topo, Math.floor(k / AW)); }
  return { a, topo };
}
function pixelsDoElemento(el) {
  if (!rtA) rtA = new THREE.WebGLRenderTarget(AW, AH);
  const vis = ELS.map(e => e.tela ? e.itens?.map(it => it.mesh.visible) : (e.g || e.mesh)?.visible);
  ELS.forEach(e => { if (e.tela) e.itens?.forEach(it => it.mesh.visible = false); else if (e !== el) (e.g || e.mesh).visible = false; });
  const fv = fundoMesh.visible, pv = pessoaMesh.visible; fundoMesh.visible = false; pessoaMesh.visible = false;
  renderer.setRenderTarget(rtA); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  const buf = new Uint8Array(AW * AH * 4); renderer.readRenderTargetPixels(rtA, 0, 0, AW, AH, buf);
  renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1);
  fundoMesh.visible = fv; pessoaMesh.visible = pv;
  ELS.forEach((e, k) => { if (e.tela) e.itens?.forEach((it, j) => it.mesh.visible = vis[k][j]); else (e.g || e.mesh).visible = vis[k]; });
  const a = new Float32Array(AW * AH);
  for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) a[(AH - 1 - y) * AW + x] = buf[(y * AW + x) * 4 + 3] / 255;
  return a;
}
function dentroDaTela(el) {  // fração dos vértices do elemento que caem dentro da tela
  const objs = el.g ? [el.g] : [el.mesh]; let tot = 0, den = 0; const v = new THREE.Vector3();
  const Hm = el.mats[0].uniforms.uH.value.elements;
  objs.forEach(o => o.traverse(m => {
    if (!m.isMesh) return; m.updateMatrixWorld(true);
    const pos = m.geometry.attributes.position;
    const pts = [];
    if (pos.count <= 4) {  // placa: amostra uma grade 8×8 entre os cantos (descontando a margem da sombra)
      const c = [0, 1, 2, 3].map(k => new THREE.Vector3().fromBufferAttribute(pos, k));
      const mx = (c[1].x - c[0].x), my = (c[0].y - c[2].y), ix = Math.min(0.2, 20 / Math.abs(mx)), iy = Math.min(0.2, 20 / Math.abs(my));
      for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
        const u = ix + (1 - 2 * ix) * a / 7, w2 = iy + (1 - 2 * iy) * b / 7;
        pts.push(new THREE.Vector3(c[0].x + mx * u, c[0].y - my * w2, 0));
      }
    } else for (let k = 0; k < pos.count; k += Math.max(1, Math.floor(pos.count / 200))) pts.push(new THREE.Vector3().fromBufferAttribute(pos, k));
    for (const q of pts) {
      v.copy(q).applyMatrix4(m.matrixWorld).project(camera);
      const hx = Hm[0] * v.x + Hm[3] * v.y + Hm[6], hy = Hm[1] * v.x + Hm[4] * v.y + Hm[7], hz = Hm[2] * v.x + Hm[5] * v.y + Hm[8];
      const x = hx / hz, y = hy / hz; tot++; if (x > -0.98 && x < 0.98 && y > -0.98 && y < 0.98) den++;
    }
  }));
  return tot ? den / tot : 1;
}
export async function analisar(limite = 0.3) {
  const rel = [];
  for (const el of ELS) {
    if (el.tela || el.tipo === 'painel') continue;
    const ent = el.entrada || {}; const tEnt = (ent.t ?? el.de) + (ent.dur ?? 0.4) + (el.linhas?.length || 1) * 0.1;
    const fimCena = P.cenas[el.cena].ate - 1 / FPS;
    const tFim = Math.min(el.ate ?? fimCena, fimCena) - 0.05;
    const ts = [Math.min(tEnt, tFim), (tEnt + tFim) / 2, tFim];
    const r = { tipo: el.tipo, texto: el.texto || el.linhas?.map(l => l.texto).join(' ') || el.nome || el.imagem?.split('/').pop(), atras: !!el.atras, medidas: [] };
    for (const t of ts) {
      await quadro(t, 0.5);
      const ap = pixelsDoElemento(el), mk = await mascaraEm(t);
      let tot = 0, cob = 0, rosto = 0;
      for (let k = 0; k < ap.length; k++) {
        if (ap[k] < 0.3) continue; tot++;
        if (mk && mk.a[k] > 0.5) { cob++; if (Math.floor(k / AW) < mk.topo + AH * 0.16) rosto++; }
      }
      r.medidas.push({ t: +t.toFixed(2), tela: +dentroDaTela(el).toFixed(2), pessoa: tot ? +(cob / tot).toFixed(2) : 0, rosto: tot ? +(rosto / tot).toFixed(2) : 0 });
    }
    const pior = Math.max(...r.medidas.map(m => m.pessoa));
    if (el.atras && pior > limite && !el.pode_cobrir) {  // escondido demais: vem para a frente
      el.atras = false; r.ajuste = `estava ${Math.round(pior * 100)}% atrás da pessoa: veio para a frente`;
      (el.g ? el.g.children : [el.mesh]).forEach(ch => ch.renderOrder += 500);
    }
    const fora = Math.min(...r.medidas.map(m => m.tela));
    if (fora < 0.85) r.aviso = `só ${Math.round(fora * 100)}% dentro da tela em algum momento (câmera andou): reposicione ou use "paralaxe" menor`;
    const ro = Math.max(...r.medidas.map(m => m.rosto));
    if (!el.atras && ro > 0.08 && !el.pode_cobrir) r.aviso = (r.aviso ? r.aviso + '; ' : '') + `cobre ${Math.round(ro * 100)}% de si sobre o rosto`;
    rel.push(r);
  }
  return rel;
}
export function info() { return { W, H, D, FOV, elementos: ELS.length }; }
