
const $ = (s) => document.querySelector(s);
const DUR = 13.0;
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
  let last = null;
  return () => { if (m.parentNode !== el) el.appendChild(m); const r = m.getBoundingClientRect(); if (!m.isConnected || (r.left === 0 && r.top === 0)) return last || { x: r.left, y: r.top }; return (last = { x: r.left, y: r.top }); };
}
const PT = (x, y) => () => ({ x, y });

/* ---------------- cursores dos gatos ---------------- */
const ARROW = (c) => `<svg viewBox="0 0 28 36"><path d="M3 2 L3 29 L10 22.5 L15 33.5 L19.6 31.5 L14.8 20.8 L24.5 20.8 Z" fill="${c}" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
class Cur {
  constructor(name, img, color) {
    this.el = document.createElement('div'); this.el.className = 'cur';
    this.el.innerHTML = `${ARROW(color)}<div class="rip"></div><div class="pill"><img src="a/cats/${img}"><b>${name}</b><em></em></div>`;
    $('#hud').appendChild(this.el);
    this.pill = this.el.querySelector('.pill'); this.em = this.el.querySelector('em');
    this.svg = this.el.querySelector('svg'); this.rip = this.el.querySelector('.rip');
    this.keys = []; this.says = []; this.clicks = []; this.vis = []; this.x = 0; this.y = 0; this.ph = Math.random() * 6;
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

function hash(x, y, z) { let h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); }

/* ---------------- estado ---------------- */
const cam = { rx: 26, ry: -18, rz: 5, tx: 0, ty: 60, tz: -440 };
const shake = { a: 0 };
const st = { ex: 0, prompt: 0, h: 0, sweep: -0.3, sweepO: 0, caret: 0, anel: 0, swoosh: 0, raios: 0, pill: 0, lock: 0, eAnel: 0, tg: 0, mv: 0 };
const H1 = ['Leads do ', 'Instagram'];
const H1N = H1.join('').length;
const PROMPT = 'Um funil para meus leads';

/* raios do Córtex (quando a automação liga) */
const RAI = [];
{
  const svg = $('#raios'), cores = ['#C8E06A', '#C2532A', '#F5ECDD', '#E8B654', '#C8E06A', '#98B85A'];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + hash(i, 2, 3) * 0.2, len = 0.55 + hash(i, 5, 1) * 0.45, w = 6 + hash(i, 1, 9) * 7;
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
const leads = [...document.querySelectorAll('#board .lead')];
const colhs = [0, 1, 2, 3].map((i) => '#colh' + i);

/* estado inicial */
gsap.set('#winwrap', { scale: 0.22, rotationY: -58, rotationX: 28, rotationZ: -8, x: -40, y: 260, z: -200, opacity: 0 });
gsap.set('#promptL', { z: 190, opacity: 0, y: 24 });
gsap.set('#askL', { z: 240, opacity: 0, scale: 0.75 });
gsap.set('#auto', { opacity: 0, scale: 0.6 });
gsap.set(colhs, { opacity: 0, y: -16 });
gsap.set('.col', { backgroundColor: 'rgba(43,26,16,0)' });
gsap.set(leads, { opacity: 0, scale: 0.55, y: 60, transformOrigin: '50% 100%' });
gsap.set('#nova', { opacity: 0, y: -520, rotationZ: -10 });
gsap.set('#toast', { opacity: 0, scale: 0.6, y: 20 });
gsap.set('#endIcon', { opacity: 0, scale: 0.4, rotationY: 40 });
gsap.set('#endCta', { opacity: 0, y: 24 });
gsap.set('.cruz', { opacity: 0, scale: 0 });

/* câmera (mesma coreografia do site) */
tl.to(cam, { rx: 14, ry: -10, rz: 2, tz: -250, ty: 30, duration: 2.1, ease: 'power2.inOut' }, 0);
tl.to(cam, { rx: 15, ry: 13, rz: -2, tz: -170, ty: 16, duration: 3.2, ease: 'sine.inOut' }, 2.1);
tl.to(cam, { rx: 0, ry: 0, rz: 0, tz: -70, ty: 0, tx: 0, duration: 0.6, ease: 'power3.inOut' }, 5.3);
tl.to(cam, { rx: -2, ry: -4, tz: 150, ty: -60, tx: 120, duration: 1.2, ease: 'power2.inOut' }, 6.0);
tl.to(cam, { rx: 2, ry: 6, tz: 120, ty: -60, tx: -120, duration: 1.2, ease: 'power2.inOut' }, 7.2);
tl.to(cam, { rx: 0, ry: 0, tz: -40, ty: 0, tx: 0, duration: 0.5, ease: 'power2.inOut' }, 8.4);
tl.to(cam, { rx: 20, ry: -16, rz: 4, tz: -300, ty: 40, duration: 1.2, ease: 'power2.inOut' }, 8.9);
tl.to(shake, { keyframes: [{ a: 0.9, duration: 0.04 }, { a: 0, duration: 0.45, ease: 'power2.out' }] }, 4.46);
tl.to(shake, { keyframes: [{ a: 0.7, duration: 0.04 }, { a: 0, duration: 0.4, ease: 'power2.out' }] }, 5.88);
tl.to(shake, { keyframes: [{ a: 0.6, duration: 0.04 }, { a: 0, duration: 0.35, ease: 'power2.out' }] }, 6.42);

/* explosão das camadas */
tl.to(st, { ex: 1, duration: 0.7, ease: 'power2.inOut' }, 1.75);
tl.to(st, { ex: 0, duration: 0.55, ease: 'power4.in' }, 5.33);
tl.to(st, { ex: 0.9, duration: 0.6, ease: 'power2.out' }, 8.85);

/* 0 · pedido */
tl.to('#promptL', { opacity: 1, y: 0, duration: 0.45 }, 0.12);
tl.to(st, { prompt: PROMPT.length, duration: 0.6, ease: 'none' }, 0.3);
tl.to('#promptL', { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, 9.55);

/* 1 · janela pelo canto */
tl.to('#winwrap', { opacity: 1, duration: 0.12, ease: 'none' }, 0.9);
tl.to('#winwrap', { scale: 1, rotationY: 0, rotationX: 0, rotationZ: 0, x: 0, y: 0, z: 0, duration: 1.2, ease: 'power3.inOut' }, 0.92);
sel('#selWin', 0.88, 2.25);

/* 2 · Pipa escreve o título */
sel('#selH1', 2.55, 5.3);
tl.to(st, { h: H1N, duration: 0.95, ease: 'none' }, 2.7);
/* Bento cria as colunas */
colhs.forEach((c, i) => { tl.to(c, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }, 2.5 + i * 0.22); });
tl.to('.col', { backgroundColor: 'rgba(43,26,16,0.045)', duration: 0.5, stagger: 0.22 }, 2.5);
['#col0', '#col1', '#col2', '#col3'].forEach((c, i) => sel(c + ' > .sel', 2.48 + i * 0.22, 3.4 + i * 0.1));
/* Tom: leads em leque (Córtex) */
leads.forEach((l, i) => { tl.to(l, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' }, 3.2 + i * 0.16); });
/* Mia: automação + interruptor liga com raios */
tl.to('#auto', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2.2)' }, 3.3);
sel('#selAuto', 3.28, 5.3);
tl.to(st, { tg: 1, duration: 0.3, ease: 'back.out(2)' }, 4.42);
tl.fromTo(st, { raios: 0 }, { raios: 1, duration: 0.75, ease: 'power2.out', immediateRender: false }, 4.46);
/* retenção: cometa no "Instagram", anel no "Fechado" */
tl.to(st, { swoosh: 1, duration: 0.4, ease: 'power2.inOut' }, 3.75);
tl.to(st, { anel: 1, duration: 0.5, ease: 'power2.inOut' }, 4.7);
tl.to('.rw2 .cruz', { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)', stagger: 0.06 }, 5.0);
/* pílula */
tl.to(st, { pill: 1, duration: 0.35 }, 1.95);
tl.to(st, { pill: 0, duration: 0.3 }, 9.6);

/* 3 · assenta */
tl.fromTo('#flash', { opacity: 0 }, { keyframes: [{ opacity: 0.9, duration: 0.05 }, { opacity: 0, duration: 0.6, ease: 'power2.out' }], immediateRender: false }, 5.86);
tl.fromTo(st, { sweep: -0.3, sweepO: 1 }, { sweep: 1.3, duration: 1.0, ease: 'power2.inOut', immediateRender: false }, 5.9);
tl.to(st, { sweepO: 0, duration: 0.1 }, 6.95);

/* 4 · prova: lead novo cai, recebe resposta e anda até Fechado */
tl.to('#nova', { opacity: 1, duration: 0.08, ease: 'none' }, 6.0);
tl.to('#nova', { y: 0, rotationZ: 0, duration: 0.42, ease: 'power3.in' }, 6.0);
tl.fromTo('#nova', { scaleY: 1 }, { keyframes: [{ scaleY: 0.9, scaleX: 1.05, duration: 0.06 }, { scaleY: 1, scaleX: 1, duration: 0.3 }], immediateRender: false }, 6.42);
tl.to('#toast', { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, 6.55);
tl.to('#toast', { opacity: 0, scale: 0.85, y: -10, duration: 0.25, ease: 'power2.in' }, 7.25);
tl.to(st, { mv: 1, duration: 0.45, ease: 'power3.inOut' }, 6.95);
tl.to(st, { mv: 2, duration: 0.45, ease: 'power3.inOut' }, 7.45);
tl.to(st, { mv: 3, duration: 0.45, ease: 'power3.inOut' }, 7.95);

/* 5 · aprovação */
tl.to('#askL', { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 7.75);
tl.fromTo('#aprovar', { scale: 1 }, { keyframes: [{ scale: 0.9, duration: 0.08 }, { scale: 1, duration: 0.35, ease: 'back.out(3)' }], immediateRender: false }, 8.42);
tl.to('#live', { opacity: 1, duration: 0.3 }, 8.5);
tl.fromTo('#live', { scale: 0.5 }, { scale: 1, duration: 0.45, ease: 'back.out(2.5)', immediateRender: false }, 8.5);
tl.fromTo(st, { sweep: -0.3, sweepO: 1 }, { sweep: 1.3, duration: 0.7, ease: 'power2.inOut', immediateRender: false }, 8.5);
tl.to(st, { sweepO: 0, duration: 0.1 }, 9.25);
tl.to('#askL', { opacity: 0, scale: 0.85, duration: 0.3, ease: 'power2.in' }, 8.95);

/* 6 · desmontar e virar o ícone */
tl.to(st, { anel: 0, swoosh: 0, duration: 0.3, ease: 'power2.in' }, 8.9);
tl.to('.rw2 .cruz', { opacity: 0, scale: 0, duration: 0.2 }, 8.9);
tl.to([...leads].reverse().concat(['#nova']), { scale: 0.4, y: 60, opacity: 0, duration: 0.35, ease: 'power3.in', stagger: 0.03 }, 8.95);
tl.to('#auto', { scale: 0.5, opacity: 0, duration: 0.3, ease: 'back.in(2)' }, 9.05);
tl.to(st, { h: 0, duration: 0.35, ease: 'power1.in' }, 9.0);
tl.to(colhs, { opacity: 0, y: -10, duration: 0.25, stagger: 0.04 }, 9.1);
sel('#selWin', 9.2, 9.75, 0.12);
tl.to('#winwrap', { scale: 0.18, rotationY: 18, rotationX: -8, rotationZ: 0, x: 0, y: -130, z: 0, duration: 0.55, ease: 'power3.in' }, 9.3);
tl.to('#winwrap', { opacity: 0, duration: 0.12, ease: 'none' }, 9.8);

/* 7 · assinatura */
tl.to('#end .halo', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 9.6);
tl.to('#endIcon', { opacity: 1, scale: 1, rotationY: 0, duration: 0.55, ease: 'back.out(1.7)' }, 9.8);
tl.to(st, { eAnel: 1, duration: 0.5, ease: 'power2.inOut' }, 10.3);
tl.to('#iconW .cruz', { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)', stagger: 0.07 }, 10.55);
tl.to('#iconW .cruz', { opacity: 0, scale: 0.4, duration: 0.25, stagger: 0.04 }, 11.0);
tl.to(st, { eAnel: 0, duration: 0.35, ease: 'power2.in' }, 11.0);
tl.to(st, { lock: 1, duration: 0.75, ease: 'expo.inOut' }, 10.95);
tl.to('#endCta', { opacity: 1, y: 0, duration: 0.5 }, 11.55);
tl.fromTo('#endCta', { scale: 1 }, { keyframes: [{ scale: 0.95, duration: 0.08 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }], immediateRender: false }, 12.32);
tl.to({}, { duration: 0.01 }, DUR);

/* ---------------- os gatos ---------------- */
const luna = new Cur('Luna', 'cat-0.png', '#1A1E14');
const pipa = new Cur('Pipa', 'cat-1.png', '#F08A3C');
const bento = new Cur('Bento', 'cat-4.png', '#8E6CF0');
const mia = new Cur('Mia', 'cat-6.png', '#F07AA8');
const tom = new Cur('Tom', 'cat-7.png', '#3FB6B0');
const voce = new Cur('Você', 'cat-9.png', '#8B8F86');
const L = () => ({ x: luna.x, y: luna.y });

luna.show(0.05, 9.7)
  .at(0, PT(520, 640)).at(0.78, A('#selWin', 1, 1), 0.22, 'power2.inOut', 10)
  .at(2.3, A('#url', 0.85, 0.7), 0.6).at(4.9, A('#colh3', 0.3, 0.5), 0.5)
  .at(6.75, A('#nova', 0.55, 0.5), 0.3).at(6.95, A('#nova', 0.55, 0.5), 0.01, 'none', 0)
  .at(8.5, A('#url', 0.6, 0.75), 0.4).at(9.2, A('#selWin', 1, 0), 0.2, 'power2.inOut', 10)
  .say(0.05, 'chamando o time').say(0.95, '5 gatos montando o CRM').say(2.35, 'revisando').say(4.9, 'conferindo')
  .say(6.75, 'movendo o lead').say(8.5, 'ligando').say(9.0, 'desmontando')
  .click(9.25);
pipa.show(2.12, 5.85).at(2.12, L).at(2.16, A('#h1', 0, 0.5), 0.5).at(2.72, A('#caret', 1, 0.95), 0.12, 'none', 0)
  .say(2.12, 'escrevendo o título').say(3.7, 'pronto');
bento.show(2.17, 5.75).at(2.17, L).at(2.2, A('#colh0', 0.3, 0.5), 0.3).at(2.72, A('#colh1', 0.3, 0.5), 0.2).at(2.94, A('#colh2', 0.3, 0.5), 0.2).at(3.16, A('#colh3', 0.3, 0.5), 0.2)
  .say(2.17, 'criando as colunas').say(3.5, 'etapas prontas');
mia.show(2.22, 5.65).at(2.22, L).at(2.26, A('#auto', 0.3, 0.5), 0.6).at(4.0, A('#tg', 0.5, 0.5), 0.4).click(4.42)
  .say(2.22, 'montando a automação').say(4.4, 'ligou');
tom.show(2.27, 5.55).at(2.27, L).at(2.32, A('#ld00', 1, 1), 0.7).at(3.4, A('#ld10', 1, 1), 0.2).at(3.6, A('#ld20', 1, 1), 0.2).at(3.8, A('#ld30', 1, 1), 0.2)
  .say(2.27, 'trazendo os leads').say(4.2, 'organizado');
voce.show(7.9, 9.1).at(7.9, PT(1080, 1350)).at(7.93, A('#aprovar', 0.55, 0.6), 0.45).click(8.42).say(7.9, 'aprovando');
luna.show(11.75, DUR + 1).at(11.75, PT(700, 1420)).at(11.78, A('#endCta', 0.2, 0.62), 0.55).click(12.3).say(11.75, 'esperando você');
const cats = [luna, pipa, bento, mia, tom, voce];

/* ---------------- render ---------------- */
const world = $('#world'), bg = $('#bg'), lays = [...document.querySelectorAll('.lay')];
const h1a = $('#h1a'), h1b = $('#h1b'), caret = $('#caret');
const promptTxt = $('#promptTxt'), sweep = $('#sweep'), grain = $('#grain'), promptL = $('#promptL'), askEl = $('#ask');
const pill = $('#agPill'), agN = $('#agN'), agSt = $('#agSt'), iconW = $('#iconW'), wordW = $('#wordW'), word = $('#word'); let lockW = null;
const nova = $('#nova'), tgI = $('#tg i'), tgB = $('#tg');
$('#agN').nextSibling.textContent = ' / 34 camadas';

function colX(i) { const b = $('#col0').getBoundingClientRect(); return i * (($('#col1').offsetLeft) - ($('#col0').offsetLeft)); }

const SHOTS = [
  { t: 0, d: 0.01, alvo: '#prompt', fx: 0.5, fy: 0.5, zoom: 1.55, rx: 6, ry: -10, rz: 2, push: 0.08 },
  { t: 0.85, d: 0.45, alvo: null },
  { t: 2.55, d: 0.32, alvo: '#h1', fx: 0.45, fy: 0.45, zoom: 2.0, rx: 10, ry: -16, rz: 2, push: 0.1 },
  { t: 3.2, d: 0.26, alvo: '#board', fx: 0.4, fy: 0.35, zoom: 1.5, rx: 18, ry: 14, rz: -2, push: 0.1 },
  { t: 4.08, d: 0.24, alvo: '#auto', fx: 0.6, fy: 0.5, zoom: 2.1, rx: -8, ry: 16, rz: -3, push: 0.12 },
  { t: 5.2, d: 0.35, alvo: null },
  { t: 5.95, d: 0.3, alvo: '#nova', fx: 0.5, fy: 0.5, zoom: 2.0, rx: 12, ry: -12, rz: 2, push: 0.08 },
  { t: 7.75, d: 0.26, alvo: '#ask', fx: 0.5, fy: 0.5, zoom: 1.85, rx: -6, ry: 12, rz: -2, push: 0.08 },
  { t: 8.45, d: 0.2, alvo: '#live', fx: 0.5, fy: 0.5, zoom: 2.8, rx: 4, ry: -8, rz: 0, push: 0.15 },
  { t: 8.95, d: 0.3, alvo: null },
];
const PZ = 1900, OX = 540, OY = 660;
const easeW = gsap.parseEase('power2.inOut');
SHOTS.forEach((sh, i) => { const nx = SHOTS[i + 1]; const gap = nx ? nx.t - sh.t : 9; if (i > 0) sh.d = Math.min(Math.max(0.55, sh.d * 2.4), gap * 0.85); if (sh.zoom) sh.zoom = Math.min(1.7, 1 + (sh.zoom - 1) * 0.75); if (sh.rx) sh.rx *= 0.7; if (sh.ry) sh.ry *= 0.7; if (sh.rz) sh.rz *= 0.5; });
function poseDe(sh, T) {
  if (!sh.alvo) return { tx: cam.tx, ty: cam.ty, tz: cam.tz, rx: cam.rx, ry: cam.ry, rz: cam.rz };
  const r = document.querySelector(sh.alvo).getBoundingClientRect();
  const px = r.left + r.width * sh.fx, py = r.top + r.height * sh.fy;
  const nx = SHOTS[SHOTS.indexOf(sh) + 1], fim = nx ? nx.t : DUR;
  const z = sh.zoom * (1 + sh.push * clamp((T - sh.t) / Math.max(0.1, fim - sh.t)));
  return { tx: OX - px, ty: OY - py, tz: PZ * (1 - 1 / z), rx: sh.rx, ry: sh.ry, rz: sh.rz };
}
function camViva(T) {
  let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].t <= T) i = k;
  world.style.transform = 'none';
  const cur = SHOTS[i], prev = SHOTS[Math.max(0, i - 1)];
  const a = poseDe(prev, T), b = poseDe(cur, T);
  const p = i === 0 ? 1 : easeW(clamp((T - cur.t) / cur.d));
  const o = {}; for (const k in a) o[k] = lerp(a[k], b[k], p);
  o.whip = i === 0 ? 0 : 0.5 * Math.sin(Math.PI * clamp((T - cur.t) / cur.d));
  return o;
}
function render(T) {
  { const c = document.getElementById('gatoC'); const k = Math.max(0, Math.min(96, Math.round((T - 9.85) * 24 * 1.4))); if (c._k !== k) { const x = c.getContext('2d'); x.clearRect(0, 0, 460, 460); x.drawImage(GATO[k], 0, 0, 460, 460); c._k = k; } }
  { const b = document.querySelector('.gcard .brilho'); b.style.left = (-40 + 180 * Math.max(0, Math.min(1, (T - 11.9) / 0.7))) + '%'; }
  const sh = shake.a;
  const hx = Math.sin(T * 1.3) * 0.35 + Math.sin(T * 47) * sh * 0.9, hy = Math.cos(T * 1.1) * 0.3 + Math.cos(T * 53) * sh * 0.8;
  world.style.opacity = T > 9.92 ? 0 : 1;
  const cv = camViva(T);
  world.style.transform = `translate3d(${cv.tx + Math.sin(T * 61) * sh * 6}px,${cv.ty + Math.cos(T * 57) * sh * 7}px,${cv.tz}px) rotateX(${cv.rx + hy}deg) rotateY(${cv.ry + hx}deg) rotateZ(${cv.rz + cv.whip * 1}deg)`;
  $('#stage').style.setProperty('--whip', cv.whip.toFixed(3));
  { const lk=document.getElementById('leak'); lk.style.opacity=(0.25+0.35*Math.sin(T*0.9)**2+0.4*cv.whip).toFixed(3);
    const po=document.getElementById('poeira'); po.style.transform=`translate3d(${(-cv.ry*14-cv.tx*0.2).toFixed(1)}px,${(cv.rx*10-cv.ty*0.15-T*6).toFixed(1)}px,0) scale(${(1.1+Math.max(0,cv.tz)*0.00015).toFixed(3)})`; }
  bg.style.transform = `translate3d(${-cv.ry * 6 - cv.tx * 0.08}px,${cv.rx * 4 - cv.ty * 0.06}px,0) scale(${1.05 + Math.max(0, cv.tz) * 0.00008})`;
  for (const l of lays) l.style.transform = `translateZ(${(+l.dataset.z || 0) * st.ex}px)`;
  const n = Math.round(st.h); let rest = n;
  const parts = H1.map((s) => { const k = Math.max(0, Math.min(s.length, rest)); rest -= k; return s.slice(0, k); });
  if (h1a.textContent !== parts[0]) h1a.textContent = parts[0];
  if (h1b.textContent !== parts[1]) h1b.textContent = parts[1];
  const typing = (T > 2.66 && T < 3.8) || (T > 8.95 && T < 9.4);
  caret.style.opacity = typing ? 1 : 0;
  const pt = PROMPT.slice(0, Math.round(st.prompt)); if (promptTxt.textContent !== pt) promptTxt.textContent = pt;
  const url = T > 8.5 ? 'luna.app · funil-instagram' : 'localhost:5173 · funil-instagram';
  if ($('#url').textContent !== url) $('#url').textContent = url;
  const ap = $('#aprovar'); const apT = T > 8.47 ? 'Aprovado ✓' : 'Aprovar'; if (ap.textContent !== apT) ap.textContent = apT;
  sweep.style.opacity = st.sweepO * sm(-0.3, 0, st.sweep) * sm(1.3, 1.0, st.sweep);
  sweep.style.backgroundPosition = `${(1 - st.sweep) * 100}% 0`;
  // interruptor
  tgI.style.transform = `translateX(${st.tg * 34}px)`; tgB.style.background = st.tg > 0.5 ? '#7E9A1E' : '#D9CDB8';
  // lead novo: cai em "Novo" e anda pelas colunas
  const step = colX(1), m = st.mv, k = Math.floor(m), f = m - k;
  const hop = Math.sin(Math.PI * f) * 40;
  nova.parentElement.style.left = (56 + m * step) + 'px';
  nova.parentElement.style.top = (316 + 52 + 196 - hop) + 'px';
  nova.style.rotate = `${Math.sin(Math.PI * f) * 6}deg`;
  const sm2 = nova.querySelector('small'); const nt = m >= 2.95 ? 'virou cliente' : m > 0.05 ? 'em atendimento' : 'chegou agora';
  if (sm2.textContent !== nt) sm2.textContent = nt;
  // retenção
  $('#swooshP').style.strokeDashoffset = 1 - st.swoosh;
  $('#anelP').style.strokeDashoffset = 1 - st.anel;
  $('#endAnelP').style.strokeDashoffset = 1 - st.eAnel;
  for (const r of RAI) {
    const p = clamp((st.raios - r.d) / (1 - r.d)), e = 1 - Math.pow(1 - p, 3);
    const r0 = 60 + 150 * e * r.len, r1 = r0 + (30 + 110 * r.len) * (1 - p) * sm(0, 0.12, p);
    r.l.setAttribute('x1', (Math.cos(r.ang) * r0).toFixed(1)); r.l.setAttribute('y1', (Math.sin(r.ang) * r0).toFixed(1));
    r.l.setAttribute('x2', (Math.cos(r.ang) * r1).toFixed(1)); r.l.setAttribute('y2', (Math.sin(r.ang) * r1).toFixed(1));
    r.l.style.opacity = p > 0 && p < 1 ? 1 : 0;
  }
  pill.style.opacity = st.pill; pill.style.transform = `translateX(-50%) translateY(${(1 - st.pill) * 30}px)`;
  const up = sm(2.1, 5.3, T), down = sm(8.9, 9.6, T);
  const nCam = Math.round(34 * (T < 8.85 ? up : 1 - down)); if (agN.textContent !== String(nCam)) agN.textContent = nCam;
  const stt = T > 5.88 && T < 8.9 ? '· pronto ✓' : T >= 8.9 ? '· desmontando' : ''; if (agSt.textContent !== stt) agSt.textContent = stt;
  const lk = st.lock; if (lockW === null && wordW.offsetWidth) lockW = wordW.offsetWidth;
  const off = ((lockW || 0) + 40) / 2;
  iconW.style.transform = `translateX(${off * (1 - lk)}px)`; wordW.style.transform = `translateX(${off * (1 - lk)}px)`;
  wordW.style.clipPath = `inset(-20px ${(1 - lk) * 100}% -40px 0)`; word.style.transform = `translateX(${-40 * (1 - lk)}px)`;
  word.style.filter = lk < 0.98 ? `blur(${(1 - lk) * 8}px)` : 'none';
  const dof = T > 0.9 ? clamp((cv.tz - 40) / 60) * 5 : 0; promptL.style.filter = dof > 0.2 ? `blur(${dof.toFixed(2)}px)` : 'none';
  grain.style.transform = `translate(${(hash(T, 1, 2) * 100) | 0}px,${(hash(T, 3, 4) * 100) | 0}px)`;
  for (const c of cats) c.update(T);
}
const SLOW = 1.45, CUT = 9.9; const sT = (T) => T < CUT * SLOW ? T / SLOW : T - CUT * (SLOW - 1);
window.DUR = DUR + CUT * (SLOW - 1);
window.seek = (T) => { const S = sT(T); tl.seek(S, false); render(S); };
const GATO = Array.from({ length: 97 }, (_, i) => { const im = new Image(); im.src = `a/gato/g_${String(i + 1).padStart(3, '0')}.png`; return im; });
const GATO_READY = Promise.all(GATO.map((im) => im.decode().catch(() => 0)));
window.ready = Promise.all([document.fonts.ready, GATO_READY, ...[...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))]).then(() => new Promise((r) => setTimeout(r, 600)));
window.seek(0);
if (!navigator.webdriver) { const t0 = performance.now(); const loop = () => { window.seek(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(loop); }; loop(); }
