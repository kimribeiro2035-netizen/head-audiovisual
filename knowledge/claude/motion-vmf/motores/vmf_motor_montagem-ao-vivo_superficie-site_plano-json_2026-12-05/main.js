import * as THREE from 'three';

const $ = (s) => document.querySelector(s);
/* ---------------- plano (o conteúdo da peça) ---------------- */
const PLANO_URL = new URLSearchParams(location.search).get('plano') || 'planos/luna_site_padaria.json';
const P = await (await fetch(PLANO_URL)).json();
const S = P.superficie, AG = P.agentes, M = P.marca;
const DUR = P.duracao || 13.0;
const ACENTO = M.acento || '#C8E06A';
{
  const set = (id, v) => { const e = document.getElementById(id); if (e && v != null) e.textContent = v; };
  const src = (id, v) => { const e = document.getElementById(id); if (e && v) e.src = v; };
  const hx = ACENTO.replace('#', ''); const rgb = [0, 2, 4].map((i) => parseInt(hx.slice(i, i + 2), 16)).join(',');
  document.documentElement.style.setProperty('--g', ACENTO); document.documentElement.style.setProperty('--gr', rgb);
  src('pedAv', P.pedido.avatar); set('pedRot', P.pedido.rotulo || 'Você pediu');
  set('url', S.endereco_teste); set('molduraTag', S.moldura);
  document.getElementById('brand').innerHTML = S.marca_html;   // texto do plano escrito por nós; marca com <em> na palavra de destaque
  const links = document.getElementById('links'); links.textContent = '';
  for (const l of S.links) { const sp = document.createElement('span'); sp.textContent = l; links.appendChild(sp); }
  set('eyeT', S.selo); set('fontesTag', S.titulo_fontes); set('btnT', S.botao); set('footT', S.rodape);
  S.cards.slice(0, 3).forEach((c, i) => {
    const el = document.getElementById('c' + (i + 1));
    el.querySelector('.ic').textContent = c.icone; el.querySelector('h3').textContent = c.titulo; el.querySelector('p').textContent = c.texto;
  });
  set('provaT', S.prova.titulo); set('provaS', S.prova.sub);
  src('askAv', AG.lider.avatar); set('askQuem', M.lider_titulo || ('A ' + AG.lider.nome + ' quer')); set('askAcao', P.aprovacao);
  set('heroiTag', S.heroi.rotulo || 'Imagem 3D');
  src('endIcon', M.icone); set('word', M.nome); set('ctaT', M.botao); set('ctaS', M.botao_sub);
  const av = [...document.querySelectorAll('#pilAv img')];
  ['lider', 'titulo', 'texto', 'botao', 'cards'].forEach((k, i) => { if (av[i]) av[i].src = AG[k].avatar; });
  set('pilN', 5); set('pilNome', AG.pilula || 'agentes'); set('agTot', AG.camadas || 34);
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const E = (n) => gsap.parseEase(n);
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------------- âncoras projetadas (o ponto real na tela, com a perspectiva) ---------------- */
const marks = new Map();
function A(el, fx = 0.5, fy = 0.5) {
  if (typeof el === 'string') el = $(el);
  const k = el.id + ':' + fx + ':' + fy + ':' + (el.dataset.k || (el.dataset.k = Math.random().toString(36).slice(2)));
  let m = marks.get(k);
  if (!m) {
    m = document.createElement('i');
    m.style.cssText = `position:absolute;left:${fx * 100}%;top:${fy * 100}%;width:1px;height:1px;pointer-events:none`;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(m); marks.set(k, m);
  }
  let last = null;   // elemento escondido (display:none) dá retângulo zerado: segura a última posição válida
  return () => { if (m.parentNode !== el) el.appendChild(m);   // textContent novo apaga a marca: põe de volta
    const r = m.getBoundingClientRect(); if (r.left === 0 && r.top === 0 && r.width === 0 && last) return last; return (last = { x: r.left, y: r.top }); };
}
const PT = (x, y) => () => ({ x, y });

/* ---------------- cursores dos gatos ---------------- */
const ARROW = (c) => `<svg viewBox="0 0 28 36"><path d="M3 2 L3 29 L10 22.5 L15 33.5 L19.6 31.5 L14.8 20.8 L24.5 20.8 Z" fill="${c}" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
class Cur {
  constructor(name, img, color) {
    this.el = document.createElement('div'); this.el.className = 'cur';
    this.el.innerHTML = `${ARROW(color)}<div class="rip"></div><div class="pill"><img><b></b><em></em></div>`;
    this.el.querySelector('.pill img').src = img; this.el.querySelector('.pill b').textContent = name;
    $('#hud').appendChild(this.el);
    this.pill = this.el.querySelector('.pill'); this.em = this.el.querySelector('em');
    this.svg = this.el.querySelector('svg'); this.rip = this.el.querySelector('.rip');
    this.keys = []; this.says = []; this.clicks = []; this.vis = []; this.x = 0; this.y = 0; this.ph = hash(name.length, name.charCodeAt(0), 3) * 6;   // fase fixa por nome: o mesmo plano dá o mesmo filme
    this.lastSay = null;
  }
  at(t, a, d = 0.55, ease = 'power3.inOut', arc = 50) { this.keys.push({ t, a, d, e: E(ease), arc }); return this; }
  say(t, s) { this.says.push({ t, s }); return this; }
  click(t) { this.clicks.push(t); return this; }
  show(a, b) { this.vis.push([a, b]); return this; }
  update(T) {
    const v = this.vis.find(([a, b]) => T >= a && T <= b);
    if (!v) { this.el.style.opacity = 0; return; }
    // posição
    const ks = this.keys; let i = -1;
    for (let j = 0; j < ks.length; j++) if (ks[j].t <= T) i = j;
    let x, y;
    if (i < 0) { const p = ks[0].a(); x = p.x; y = p.y; }
    else {
      const k = ks[i], to = k.a();
      const from = i > 0 ? ks[i - 1].a() : to;
      const p = clamp((T - k.t) / k.d), e = k.e(p);
      x = lerp(from.x, to.x, e); y = lerp(from.y, to.y, e);
      const dx = to.x - from.x, dy = to.y - from.y, L = Math.hypot(dx, dy) || 1;
      const arc = Math.sin(Math.PI * e) * Math.min(k.arc, L * 0.18);
      x += (-dy / L) * arc; y += (dx / L) * arc;
      const still = sm(0.85, 1, p);
      x += Math.sin(T * 2.3 + this.ph) * 2.2 * still; y += Math.cos(T * 1.9 + this.ph) * 1.8 * still;
    }
    this.x = x; this.y = y;
    // entrada e saída
    const tin = T - v[0], tout = v[1] - T;
    const pop = E('back.out(2.2)')(clamp(tin / 0.32));
    const pillIn = E('back.out(1.8)')(clamp((tin - 0.08) / 0.3));
    const pillOut = clamp((tout - 0.12) / 0.22);
    const arrowOut = clamp(tout / 0.12);
    // fala (troca com mola)
    let say = null; for (const s of this.says) if (s.t <= T) say = s;
    let spring = 0;
    if (say) {
      if (this.em.textContent !== say.s) this.em.textContent = say.s;
      const dt = T - say.t; spring = Math.exp(-dt * 9) * Math.sin(dt * 28) * 0.10 * (dt < 1.2 ? 1 : 0);
    }
    // clique
    let press = 1, rip = 0, ripS = 0.4;
    for (const c of this.clicks) {
      const d = T - c;
      if (d >= 0 && d < 0.5) { press = 1 - 0.22 * Math.sin(Math.PI * clamp(d / 0.22)); rip = 1 - d / 0.5; ripS = 0.4 + d * 2.6; }
    }
    this.el.style.opacity = arrowOut;
    this.el.style.transform = `translate(${x}px,${y}px)`;
    this.svg.style.transform = `scale(${0.4 + 0.6 * pop})`;
    this.svg.style.transform = `scale(${(0.4 + 0.6 * pop) * press})`;
    this.svg.style.transformOrigin = '4px 3px';
    this.pill.style.transform = `scale(${Math.max(0, pillIn * pillOut + spring)})`;
    this.rip.style.opacity = rip; this.rip.style.transform = `scale(${ripS})`;
  }
}

/* ---------------- pão 3D (modelado no código) ---------------- */
function hash(x, y, z) { let h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); }
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  let r = 0;
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++)
    r += hash(xi + a, yi + b, zi + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w);
  return r * 2 - 1;
}
const fbm = (x, y, z) => vnoise(x, y, z) * 0.55 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.28 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.17;

const canvas = $('#pao');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(760, 760, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const pcam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
pcam.position.set(0, 1.9, 4.6); pcam.lookAt(0, 0.05, 0);
scene.add(new THREE.HemisphereLight(0xfff0dc, 0x3b2716, 1.0));
const key = new THREE.DirectionalLight(0xffd2a0, 3.0); key.position.set(-3, 4, 3); scene.add(key);
const rim = new THREE.DirectionalLight(new THREE.Color(ACENTO), 2.6); rim.position.set(3.2, 1.2, -3); scene.add(rim);
const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(0.5, 0.5, 4); scene.add(fill);

function makeBread() {
  const g = new THREE.SphereGeometry(1, 240, 150);
  const pos = g.attributes.position, cols = [];
  const crustD = new THREE.Color('#6E3510'), crustM = new THREE.Color('#B4621F'), crustL = new THREE.Color('#D99A4E');
  const crumb = new THREE.Color('#F0DDB4'), flour = new THREE.Color('#EFE6D6');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const top = sm(0.05, 0.6, y);
    // corte em cruz com orelhas
    const ln1 = Math.exp(-((z / 0.065) ** 2)) * sm(0.82, 0.55, Math.abs(x));
    const ln2 = Math.exp(-((x / 0.065) ** 2)) * sm(0.82, 0.55, Math.abs(z));
    const cut = Math.max(ln1, ln2) * top;
    const ear = (Math.exp(-(((Math.abs(z) - 0.12) / 0.05) ** 2)) * sm(0.82, 0.55, Math.abs(x)) +
                 Math.exp(-(((Math.abs(x) - 0.12) / 0.05) ** 2)) * sm(0.82, 0.55, Math.abs(z))) * top;
    let r = 1 + 0.045 * fbm(x * 2.2, y * 2.2, z * 2.2) - 0.11 * cut + 0.035 * ear + 0.006 * vnoise(x * 28, y * 28, z * 28);
    let yy = y > 0 ? y * 0.74 : -0.30 * Math.pow(-y, 0.85);
    x *= r; z *= r; yy *= r;
    pos.setXYZ(i, x, yy, z);
    // cor
    const n = fbm(x * 3.5 + 7, yy * 3.5, z * 3.5);
    c.copy(crustM).lerp(crustD, clamp(0.25 + top * 0.45 + n * 0.5)).lerp(crustL, clamp(sm(0.0, -0.25, y) * 0.8 + ear * 0.0));
    c.lerp(crustD, clamp(ear * 1.4));
    const dust = sm(0.25, 0.55, fbm(x * 6 + 3, yy * 6, z * 6)) * (1 - top * 0.5) * sm(-0.1, 0.3, y);
    c.lerp(flour, dust * 0.55);
    c.lerp(crumb, clamp(cut * 1.25));
    cols.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.computeVertexNormals();
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.8, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color('#f3e2c2') });
  const mesh = new THREE.Mesh(g, m); mesh.scale.setScalar(1.08); return mesh;
}
function makeEsfera(cor) {   /* herói genérico: objeto do produto em vidro brilhante na cor pedida */
  const g = new THREE.SphereGeometry(0.95, 128, 96);
  const m = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(cor || ACENTO), roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.3 });
  return new THREE.Mesh(g, m);
}
const bread = S.heroi.tipo === 'pao' ? makeBread() : makeEsfera(S.heroi.cor); bread.position.y = 0.05; scene.add(bread);
function renderBread(T) {
  bread.rotation.y = 0.6 + T * 0.55; bread.rotation.x = 0.12 + Math.sin(T * 0.8) * 0.04;
  renderer.render(scene, pcam);
}

/* ---------------- estado animado ---------------- */
const cam = { rx: 26, ry: -18, rz: 5, tx: 0, ty: 60, tz: -440 };
const shake = { a: 0 };
const st = { ex: 0, prompt: 0, h: 0, sub: 0, url: 0, sweep: -0.3, sweepO: 0, dof: 0, worldO: 1, steam: 0, caret: 0, anel: 0, swoosh: 0, raios: 0, pill: 0, lock: 0, eAnel: 0 };
const H1 = S.titulo.slice(0, 4);
const H1N = H1.join('').length;
const SUB = S.texto.split(' ');
const PROMPT = P.pedido.texto;

/* raios do motor Córtex (no impacto do pão) */
const RAI = [];
{
  const svg = $('#raios'), cores = [ACENTO, '#C2532A', '#F5ECDD', '#E8B654', ACENTO, '#98B85A'];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + hash(i, 2, 3) * 0.2, len = 0.55 + hash(i, 5, 1) * 0.45, w = 7 + hash(i, 1, 9) * 9;
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('stroke', cores[i % cores.length]); l.setAttribute('stroke-width', w.toFixed(1));
    svg.appendChild(l); RAI.push({ l, ang, len, d: hash(i, 7, 7) * 0.08 });
  }
}
const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
const sel = (id, a, b, fade = 0.18) => {
  tl.fromTo(id, { opacity: 0 }, { opacity: 1, duration: fade, ease: 'none', immediateRender: false }, a);
  tl.fromTo(id, { opacity: 1 }, { opacity: 0, duration: fade, ease: 'none', immediateRender: false }, b);
};

/* estado inicial */
gsap.set('#winwrap', { scale: 0.22, rotationY: -58, rotationX: 28, rotationZ: -8, x: -40, y: 260, z: -200, opacity: 0 });
gsap.set('#promptL', { z: 190, opacity: 0, y: 24 });
gsap.set('#askL', { z: 240, opacity: 0, scale: 0.75 });
gsap.set(['#navL', '#eyeL', '#footL'], { opacity: 0, y: -14 });
gsap.set('#btn', { scale: 0, opacity: 0 });
gsap.set('#bread', { y: -760, rotationZ: -14, opacity: 0 });
gsap.set('.plate', { opacity: 0, scale: 0.4 });
gsap.set('.card', { opacity: 0, scale: 0.55, y: 60, transformOrigin: '50% 100%' });
gsap.set('#c1', { x: 268, rotationZ: -13 }); gsap.set('#c3', { x: -268, rotationZ: 13 }); gsap.set('#c2', { rotationZ: 0 });
gsap.set('#toast', { opacity: 0, scale: 0.6, y: 20 });
gsap.set('#endIcon', { opacity: 0, scale: 0.4, rotationY: 40, z: 0 });
gsap.set('#endCta', { opacity: 0, y: 24 });
gsap.set('.cruz', { opacity: 0, scale: 0 });

/* câmera */
tl.to(cam, { rx: 14, ry: -10, rz: 2, tz: -250, ty: 30, duration: 2.1, ease: 'power2.inOut' }, 0);
tl.to(cam, { rx: 15, ry: 13, rz: -2, tz: -170, ty: 16, duration: 3.2, ease: 'sine.inOut' }, 2.1);
tl.to(cam, { rx: 0, ry: 0, rz: 0, tz: -70, ty: 0, tx: 0, duration: 0.6, ease: 'power3.inOut' }, 5.3);
tl.to(cam, { rx: -2, ry: 5, tz: 190, ty: 150, tx: 40, duration: 1.3, ease: 'power2.inOut' }, 6.0);
tl.to(cam, { rx: 4, ry: -7, tz: 120, ty: -150, tx: -150, duration: 0.95, ease: 'power3.inOut' }, 7.2);
tl.to(cam, { rx: 0, ry: 0, tz: -40, ty: 0, tx: 0, duration: 0.5, ease: 'power2.inOut' }, 8.2);
tl.to(cam, { rx: 20, ry: -16, rz: 4, tz: -300, ty: 40, duration: 1.4, ease: 'power2.inOut' }, 8.7);
tl.to(shake, { keyframes: [{ a: 1, duration: 0.04 }, { a: 0, duration: 0.45, ease: 'power2.out' }] }, 4.47);
tl.to(shake, { keyframes: [{ a: 0.7, duration: 0.04 }, { a: 0, duration: 0.4, ease: 'power2.out' }] }, 5.88);

/* explosão das camadas */
tl.to(st, { ex: 1, duration: 0.7, ease: 'power2.inOut' }, 1.75);
tl.to(st, { ex: 0, duration: 0.55, ease: 'power4.in' }, 5.33);
tl.to(st, { ex: 0.9, duration: 0.6, ease: 'power2.out' }, 8.7);

/* 0 · pedido */
tl.to('#promptL', { opacity: 1, y: 0, duration: 0.45 }, 0.12);
tl.to(st, { prompt: PROMPT.length, duration: 0.6, ease: 'none' }, 0.3);
tl.to('#promptL', { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, 9.55);

/* 1 · janela arrastada pelo canto (free transform) */
tl.to('#winwrap', { opacity: 1, duration: 0.12, ease: 'none' }, 0.9);
tl.to('#winwrap', { scale: 1, rotationY: 0, rotationX: 0, rotationZ: 0, x: 0, y: 0, z: 0, duration: 1.2, ease: 'power3.inOut' }, 0.92);
sel('#selWin', 0.88, 2.25);

/* 2 · Pipa escreve o título */
sel('#selH1', 2.62, 5.3);
tl.to(st, { h: H1N, duration: 1.35, ease: 'none' }, 2.75);
tl.fromTo(st, { caret: 0 }, { caret: 1, duration: 0.01, immediateRender: false }, 2.66);
tl.to(st, { caret: 0, duration: 0.01 }, 4.25);

/* Bento escreve o texto e monta o topo */
sel('#selSub', 2.85, 5.3);
tl.to(st, { sub: SUB.length, duration: 1.05, ease: 'none' }, 2.95);
tl.to('#navL', { opacity: 1, y: 0, duration: 0.4 }, 4.25);
sel('#selNav', 4.2, 5.3);
tl.to('#eyeL', { opacity: 1, y: 0, duration: 0.4 }, 4.45);

/* Mia: botão com um toque, depois o pão cai do céu */
tl.to('#btn', { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2.4)' }, 3.08);
sel('#selBtn', 3.06, 5.3);
tl.to('#bread', { opacity: 1, duration: 0.1, ease: 'none' }, 3.55);
tl.to('#bread', { y: 0, rotationZ: 0, duration: 0.9, ease: 'power3.in' }, 3.58);
tl.to('.plate', { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.in' }, 3.58);
tl.fromTo('#bread', { scaleY: 1, scaleX: 1 }, { keyframes: [{ scaleY: 0.92, scaleX: 1.05, duration: 0.07 }, { scaleY: 1, scaleX: 1, duration: 0.35, ease: 'power2.out' }], immediateRender: false }, 4.48);
sel('#selBread', 4.48, 5.3);
tl.to(st, { steam: 1, duration: 0.8, ease: 'none' }, 4.7);

/* Tom: leque de cards (motor Córtex): sobem empilhados e abrem pelo canto */
['#c2', '#c1', '#c3'].forEach((c, i) => {
  tl.to(c, { opacity: 1, duration: 0.08, ease: 'none' }, 2.85 + i * 0.07);
  tl.to(c, { scale: 0.86, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, 2.85 + i * 0.07);
});
tl.to('#c1', { x: 0, rotationZ: 0, scale: 1, duration: 0.6, ease: 'power3.inOut' }, 3.33);
tl.to('#c3', { x: 0, rotationZ: 0, scale: 1, duration: 0.6, ease: 'power3.inOut' }, 3.83);
tl.to('#c2', { scale: 1, duration: 0.5, ease: 'power3.inOut' }, 3.6);
sel('#c2 .sel', 2.82, 5.3); sel('#c1 .sel', 3.3, 5.3); sel('#c3 .sel', 3.8, 5.3);
tl.to('#footL', { opacity: 1, y: 0, duration: 0.4 }, 4.55);
sel('#selFoot', 4.55, 5.3);

/* motor de retenção: cometa sob "quentinho", anel no "7h." e cruzes */
tl.to(st, { swoosh: 1, duration: 0.4, ease: 'power2.inOut' }, 4.15);
tl.to(st, { anel: 1, duration: 0.5, ease: 'power2.inOut' }, 4.62);
tl.to('.rw .cruz', { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)', stagger: 0.06 }, 4.95);
tl.to('.rw .c2', { scale: 0.6, duration: 0.01 }, 5.4);
/* motor Córtex: raios no impacto do pão */
tl.fromTo(st, { raios: 0 }, { raios: 1, duration: 0.75, ease: 'power2.out', immediateRender: false }, 4.46);
/* motor Agentes ao Vivo: pílula de camadas */
tl.to(st, { pill: 1, duration: 0.35 }, 1.95);
tl.to(st, { pill: 0, duration: 0.3 }, 9.6);

/* 3 · tudo assenta: flash e varredura de luz */
tl.fromTo('#flash', { opacity: 0 }, { keyframes: [{ opacity: 0.9, duration: 0.05 }, { opacity: 0, duration: 0.6, ease: 'power2.out' }], immediateRender: false }, 5.86);
tl.fromTo(st, { sweep: -0.3, sweepO: 1 }, { sweep: 1.3, duration: 1.0, ease: 'power2.inOut', immediateRender: false }, 5.9);
tl.to(st, { sweepO: 0, duration: 0.1 }, 6.95);

/* 4 · Luna testa o botão */
tl.fromTo('#btn', { scale: 1 }, { keyframes: [{ scale: 0.93, duration: 0.08 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }], immediateRender: false }, 6.78);
tl.fromTo('#ring', { opacity: 1, scale: 0.6 }, { opacity: 0, scale: 3.2, duration: 0.6, ease: 'power2.out', immediateRender: false }, 6.8);
tl.to('#toast', { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, 6.9);
tl.to('#toast', { opacity: 0, scale: 0.85, y: -10, duration: 0.3, ease: 'power2.in' }, 7.75);

/* 5 · A Luna quer publicar; você aprova */
tl.to('#askL', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 7.3);
tl.fromTo('#aprovar', { scale: 1 }, { keyframes: [{ scale: 0.9, duration: 0.08 }, { scale: 1, duration: 0.35, ease: 'back.out(3)' }], immediateRender: false }, 8.0);
tl.call(() => {}, null, 8.0);
tl.to('#live', { opacity: 1, duration: 0.3 }, 8.08);
tl.fromTo('#live', { scale: 0.5 }, { scale: 1, duration: 0.45, ease: 'back.out(2.5)', immediateRender: false }, 8.08);
tl.fromTo(st, { sweep: -0.3, sweepO: 1 }, { sweep: 1.3, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, 8.1);
tl.to(st, { sweepO: 0, duration: 0.1 }, 8.95);
tl.to('#askL', { opacity: 0, scale: 0.85, duration: 0.3, ease: 'power2.in' }, 8.6);

/* 6 · desmontar (como a referência, ao contrário) */
['#c3', '#c2', '#c1'].forEach((c, i) => {
  tl.to(c, { scale: 0.4, rotationZ: (i - 1) * 14, y: 80, opacity: 0, duration: 0.4, ease: 'power3.in' }, 8.85 + i * 0.12);
});
sel('#c1 .sel', 8.75, 9.2, 0.1); sel('#c2 .sel', 8.75, 9.08, 0.1); sel('#c3 .sel', 8.75, 8.97, 0.1);
sel('#selH1', 8.75, 9.32, 0.1);
tl.to(st, { h: 0, duration: 0.5, ease: 'power1.in' }, 8.82);
tl.to(st, { anel: 0, swoosh: 0, duration: 0.3, ease: 'power2.in' }, 8.78);
tl.to('.rw .cruz', { opacity: 0, scale: 0, duration: 0.2 }, 8.78);
tl.to(st, { sub: 0, duration: 0.4, ease: 'none' }, 8.85);
tl.to('#bread', { y: -820, rotationZ: 16, duration: 0.6, ease: 'power3.in' }, 8.9);
tl.to('.plate', { opacity: 0, scale: 0.4, duration: 0.4 }, 8.9);
tl.to(st, { steam: 0, duration: 0.2 }, 8.9);
tl.to('#btn', { scale: 0, opacity: 0, duration: 0.3, ease: 'back.in(2)' }, 9.05);
tl.to(['#navL', '#eyeL', '#footL'], { opacity: 0, y: -10, duration: 0.25, stagger: 0.05 }, 9.05);
sel('#selWin', 9.25, 9.95, 0.12);
tl.to('#winwrap', { scale: 0.2, rotationY: 55, rotationX: -25, rotationZ: 9, x: 60, y: -240, z: -200, duration: 0.65, ease: 'power3.in' }, 9.32);
tl.to('#winwrap', { opacity: 0, duration: 0.15, ease: 'none' }, 9.85);

/* 7 · fim: assinatura (ícone + nome + um botão) */
tl.to('#end .halo', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 9.95);
tl.to('#endIcon', { opacity: 1, scale: 1, rotationY: 0, duration: 0.65, ease: 'back.out(1.7)' }, 10.0);
tl.to(st, { eAnel: 1, duration: 0.5, ease: 'power2.inOut' }, 10.3);
tl.to('#iconW .cruz', { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)', stagger: 0.07 }, 10.55);
tl.to('#iconW .cruz', { opacity: 0, scale: 0.4, duration: 0.25, stagger: 0.04 }, 11.0);
tl.to(st, { eAnel: 0, duration: 0.35, ease: 'power2.in' }, 11.0);
tl.to(st, { lock: 1, duration: 0.75, ease: 'expo.inOut' }, 10.95);
tl.to('#endCta', { opacity: 1, y: 0, duration: 0.5 }, 11.55);
tl.fromTo('#endCta', { scale: 1 }, { keyframes: [{ scale: 0.95, duration: 0.08 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }], immediateRender: false }, 12.32);
tl.to({}, { duration: 0.01 }, DUR);

/* ---------------- os gatos ---------------- */
const mk = (k) => new Cur(AG[k].nome, AG[k].avatar, AG[k].cor);
const luna = mk('lider'), pipa = mk('titulo'), bento = mk('texto'), mia = mk('botao'), tom = mk('cards'), voce = mk('voce');
const F = (k, i) => String(P.falas[k][i]).replace('{n}', 5).replace('{pilula}', AG.pilula || 'agentes');
const L = () => ({ x: luna.x, y: luna.y });

luna.show(0.05, 9.7)
  .at(0, PT(520, 640)).at(0.78, A('#selWin', 1, 1), 0.22, 'power2.inOut', 10)
  .at(2.3, A('#url', 0.85, 0.7), 0.6).at(4.75, A('#foot', 0.12, 0.6), 0.5)
  .at(6.05, A('#btn', 0.62, 0.62), 0.6).at(7.05, A('#win', 0.55, 0.5), 0.5)
  .at(8.15, A('#url', 0.6, 0.75), 0.4).at(9.12, A('#selWin', 1, 0), 0.22, 'power2.inOut', 10)
  .say(0.05, F('lider',0)).say(0.95, F('lider',1)).say(2.35, F('lider',2)).say(4.8, F('lider',3))
  .say(6.05, F('lider',4)).say(7.0, F('lider',5)).say(8.15, F('lider',6)).say(8.7, F('lider',7))
  .click(6.78).click(9.25);
// o leque sai da Luna
pipa.show(2.12, 5.85).at(2.12, L).at(2.16, A('#h1', 0, 0.5), 0.5).at(2.72, A('#caret', 1, 0.95), 0.12, 'none', 0).at(4.25, A('#h1d', 1, 0.95), 0.01, 'none', 0)   /* caret some em 4,25 s: a Pipa fica no fim do título */
  .say(2.12, F('titulo',0)).say(4.2, F('titulo',1));
bento.show(2.17, 5.75).at(2.17, L).at(2.2, A('#sub', 0, 0.5), 0.6).at(2.92, A('#subEnd', 0, 0.5), 0.12, 'none', 0)
  .at(4.08, A('#nav', 0.95, 0.5), 0.45)
  .say(2.17, F('texto',0)).say(4.08, F('texto',1));
mia.show(2.22, 5.65).at(2.22, L).at(2.26, A('#btn', 0.7, 0.65), 0.65).click(3.05)
  .at(3.35, A('#bread', 0.55, 0.12), 0.25, 'power2.out', 20).at(3.6, A('#bread', 0.55, 0.12), 0.01, 'none', 0)
  .say(2.22, F('botao',0)).say(3.35, F('botao',1));
tom.show(2.27, 5.55).at(2.27, L).at(2.32, A('#c1', 1, 1), 0.5).at(2.86, A('#c1', 1, 1), 0.01, 'none', 0)
  .at(3.33, A('#c2', 1, 1), 0.16, 'power2.inOut', 10).at(3.83, A('#c3', 1, 1), 0.16, 'power2.inOut', 10)
  .at(4.5, A('#foot', 0.9, 0.5), 0.4)
  .say(2.27, F('cards',0)).say(4.5, F('cards',1));
voce.show(7.45, 8.7).at(7.45, PT(1080, 1350)).at(7.48, A('#aprovar', 0.55, 0.6), 0.5).click(8.0)
  .say(7.45, F('voce',0));
// desmontagem: o time volta
pipa.show(8.62, 9.6).at(8.62, A('#h1d', 1, 0.95), 0.01).at(8.76, A('#caret', 1, 0.95), 0.01, 'none', 0).say(8.62, F('titulo',2));
tom.show(8.6, 9.5).at(8.6, A('#c3', 1, 1), 0.01).at(8.85, A('#c3', 1, 1), 0.01, 'none', 0).at(8.97, A('#c2', 1, 1), 0.1).at(9.09, A('#c1', 1, 1), 0.1).say(8.6, F('cards',2));
mia.show(8.66, 9.55).at(8.66, A('#bread', 0.55, 0.15), 0.01).say(8.66, F('botao',2));
bento.show(8.7, 9.5).at(8.7, A('#subEnd', 0, 0.5), 0.01).say(8.7, F('texto',2));
luna.show(11.75, DUR + 1).at(11.75, PT(700, 1420)).at(11.78, A('#endCta', 0.2, 0.62), 0.55).click(12.3).say(11.75, F('lider',8));
const cats = [luna, pipa, bento, mia, tom, voce];

/* ---------------- render de um quadro ---------------- */
const world = $('#world'), bg = $('#bg'), lays = [...document.querySelectorAll('.lay')];
const h1a = $('#h1a'), h1b = $('#h1b'), h1c = $('#h1c'), h1d = $('#h1d'), caret = $('#caret'), subT = $('#subT');
const promptTxt = $('#promptTxt'), sweep = $('#sweep'), steams = [...document.querySelectorAll('.steam')];
const grain = $('#grain'), promptL = $('#promptL'), askEl = $('#ask');
const pill = $('#agPill'), agN = $('#agN'), agSt = $('#agSt'), iconW = $('#iconW'), wordW = $('#wordW'), word = $('#word'); let lockW = null;

function render(T) {
  // câmera com respiração de mão
  const sh = shake.a;
  const hx = Math.sin(T * 1.3) * 0.35 + Math.sin(T * 47) * sh * 0.9, hy = Math.cos(T * 1.1) * 0.3 + Math.cos(T * 53) * sh * 0.8;
  const wo = T > 9.9 ? 0 : 1;
  world.style.opacity = wo;
  world.style.transform = `translate3d(${cam.tx + Math.sin(T * 61) * sh * 6}px,${cam.ty + Math.cos(T * 57) * sh * 7}px,${cam.tz}px) rotateX(${cam.rx + hy}deg) rotateY(${cam.ry + hx}deg) rotateZ(${cam.rz}deg)`;
  bg.style.transform = `translate3d(${-cam.ry * 5 - cam.tx * 0.15}px,${cam.rx * 3 - cam.ty * 0.12}px,0) scale(${1.05 + cam.tz * 0.00012})`;
  // camadas explodidas
  for (const l of lays) {
    const z = (+l.dataset.z || 0) * st.ex;
    l.style.transform = `translateZ(${z}px)`;
  }
  // textos
  const n = Math.round(st.h); let rest = n;
  const parts = H1.map((s) => { const k = Math.max(0, Math.min(s.length, rest)); rest -= k; return s.slice(0, k); });
  if (h1a.textContent !== parts[0]) h1a.textContent = parts[0];
  if (h1b.textContent !== parts[1]) h1b.textContent = parts[1];
  if (h1c.textContent !== parts[2]) h1c.textContent = parts[2];
  if (h1d.textContent !== parts[3]) h1d.textContent = parts[3];
  const typing = (T > 2.66 && T < 4.25) || (T > 8.75 && T < 9.35);
  caret.style.opacity = typing ? ((T * 2.2) % 1 < 0.6 || (T > 2.7 && T < 4.1) ? 1 : 0) : 0;
  caret.style.display = typing ? 'inline-block' : 'none';
  const sw = SUB.slice(0, Math.floor(st.sub)).join(' ');
  if (subT.textContent !== sw) subT.textContent = sw;
  const pt = PROMPT.slice(0, Math.round(st.prompt));
  if (promptTxt.textContent !== pt) promptTxt.textContent = pt;
  // url publicada
  const url = T > 8.08 ? S.endereco_no_ar : S.endereco_teste;
  if ($('#url').textContent !== url) $('#url').textContent = url;
  // aprovar
  const ap = $('#aprovar'); const apT = T > 8.05 ? 'Aprovado ✓' : 'Aprovar'; if (ap.textContent !== apT) ap.textContent = apT;
  // varredura de luz
  sweep.style.opacity = st.sweepO * sm(-0.3, 0, st.sweep) * sm(1.3, 1.0, st.sweep);
  sweep.style.backgroundPosition = `${(1 - st.sweep) * 100}% 0`;
  // vapor
  steams.forEach((s, i) => {
    const ph = (T * 0.55 + i * 0.33) % 1;
    s.style.opacity = st.steam * Math.sin(Math.PI * ph) * 0.55;
    s.style.transform = `translate(${Math.sin(T * 1.7 + i * 2) * 10}px,${-ph * 70}px) scaleX(${1 + ph * 0.6})`;
  });
  // profundidade de campo: o que fica fora do plano de foco desfoca
  const dof = clamp((cam.tz - 40) / 60) * 5;
  promptL.style.filter = dof > 0.2 ? `blur(${dof.toFixed(2)}px)` : 'none';
  const askBlur = T < 7.1 ? 0 : clamp((cam.tz - 140) / 40) * 3;
  askEl.style.filter = askBlur > 0.2 ? `blur(${askBlur.toFixed(2)}px)` : 'none';
  // grão de filme
  grain.style.transform = `translate(${(hash(T, 1, 2) * 100) | 0}px,${(hash(T, 3, 4) * 100) | 0}px)`;
  // retenção
  $('#swooshP').style.strokeDashoffset = 1 - st.swoosh;
  $('#anelP').style.strokeDashoffset = 1 - st.anel;
  $('#endAnelP').style.strokeDashoffset = 1 - st.eAnel;
  // raios (Córtex)
  for (const r of RAI) {
    const p = clamp((st.raios - r.d) / (1 - r.d)), e = 1 - Math.pow(1 - p, 3);
    const r0 = 150 + 150 * e * r.len, r1 = r0 + (30 + 120 * r.len) * (1 - p) * sm(0, 0.12, p);
    r.l.setAttribute('x1', (Math.cos(r.ang) * r0).toFixed(1)); r.l.setAttribute('y1', (Math.sin(r.ang) * r0).toFixed(1));
    r.l.setAttribute('x2', (Math.cos(r.ang) * r1).toFixed(1)); r.l.setAttribute('y2', (Math.sin(r.ang) * r1).toFixed(1));
    r.l.style.opacity = p > 0 && p < 1 ? 1 : 0;
  }
  // pílula de camadas (Agentes ao Vivo)
  pill.style.opacity = st.pill;
  pill.style.transform = `translateX(-50%) translateY(${(1 - st.pill) * 30}px)`;
  const up = sm(2.1, 5.3, T), down = sm(8.75, 9.6, T);
  const nCam = Math.round((AG.camadas || 34) * (T < 8.7 ? up : 1 - down));
  if (agN.textContent !== String(nCam)) agN.textContent = nCam;
  const stt = T > 5.88 && T < 8.75 ? '· pronto ✓' : T >= 8.75 ? '· desmontando' : '';
  if (agSt.textContent !== stt) agSt.textContent = stt;
  // assinatura final: ícone desliza e o nome se revela
  const lk = st.lock;
  if (lockW === null && wordW.offsetWidth) lockW = wordW.offsetWidth;
  const off = ((lockW || 0) + 40) / 2;
  iconW.style.transform = `translateX(${off * (1 - lk)}px)`;
  wordW.style.transform = `translateX(${off * (1 - lk)}px)`;
  wordW.style.clipPath = `inset(-20px ${(1 - lk) * 100}% -40px 0)`;
  word.style.transform = `translateX(${-40 * (1 - lk)}px)`;
  word.style.filter = lk < 0.98 ? `blur(${(1 - lk) * 8}px)` : 'none';
  // cursores
  for (const c of cats) c.update(T);
  renderBread(T);
}

window.DUR = DUR;
window.seek = (T) => { tl.seek(T, false); render(T); };
window.ready = Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))])
  .then(() => new Promise((r) => setTimeout(r, 600)));
window.seek(0);
if (!navigator.webdriver) { const t0 = performance.now(); const loop = () => { const t = ((performance.now() - t0) / 1000) % DUR; window.seek(t); requestAnimationFrame(loop); }; loop(); }
