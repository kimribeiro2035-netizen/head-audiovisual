// Provas ajustadas dos motores de letra da Luna (L6, L3, L4, L17, L16 a-d, T9 a-b). Tudo dirigido por setT(t): sem animação de CSS.
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => cl((t - a) / (b - a));
const eo = k => 1 - Math.pow(1 - k, 3);
const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const sp = (k, d = 6, f = 12) => k <= 0 ? 0 : 1 - Math.exp(-d * k) * Math.cos(f * k);
const S = Math.sin, C = Math.cos;
function el(tag, cls, parent, style, html) {
  const e = document.createElement(tag); if (cls) e.className = cls;
  if (style) for (const k in style) { if (k.startsWith('--')) e.style.setProperty(k, style[k]); else e.style[k] = style[k]; }
  if (html != null) e.innerHTML = html; parent.appendChild(e); return e;
}
const $ = id => document.getElementById(id);
const world = $('world'), bg = $('bg'), lit = $('lit');
const DUR = 5;
// h: altura do quadro (960 = 9:16, 675 = 4:5, corta por igual em cima e embaixo). m: peça da missão dos 9 motions (1, 2, 3).
const Q = new URLSearchParams(location.search), M = Q.get('m') || '', H = +Q.get('h') || 960, OFF = (960 - H) / 2;
// c=p: peça inteira do lote combinado (m = 1, 2, 3), 6 s, sempre em 540x960; as 4:5 ficam na faixa central (y 142 a 818)
const PL = window.PLANO || null; // gerador de criativo 15 s: o plano troca os textos da peça L
const PC = Q.get('c') === 'p', F45 = PC && M !== '1' && M !== 'L'; let FOFF = 0;
if (OFF) { for (const s of [document.documentElement, document.body, $('stage')]) s.style.height = H + 'px'; for (const id of ['bg', 'lit', 'world', 'grain']) { $(id).style.top = -OFF + 'px'; if (id !== 'grain') $(id).style.bottom = -OFF + 'px'; } }

// ---------- fundo: luz da marca andando atrás do vidro canelado
const ORBS = [
  { c: '200,224,106', a: .36, s: 460, x: .22, y: .62, ax: .14, ay: .08, p: 9 },
  { c: '74,99,16', a: .85, s: 580, x: .82, y: .78, ax: .10, ay: .08, p: 11 },
  { c: '200,224,106', a: .17, s: 380, x: .78, y: .18, ax: .08, ay: .06, p: 7 },
].map(o => { o.el = el('div', 'orb', bg, { width: o.s + 'px', height: o.s + 'px', background: `radial-gradient(closest-side,rgba(${o.c},${o.a}),rgba(${o.c},0))` }); return o; });
function fundo(t, k = 1) {
  t += FOFF;
  for (const o of ORBS) {
    const x = (o.x + o.ax * S(t * 6.283 / o.p * 2.2)) * 540 - o.s / 2, y = (o.y + o.ay * C(t * 6.283 / o.p * 1.8)) * 960 - o.s / 2;
    o.el.style.transform = `translate(${x}px,${y}px)`;
  }
  bg.style.filter = `brightness(${k})`;
}
// ---------- grão
const gc = $('grain').getContext('2d'), gi = gc.createImageData(270, 480);
function grao(f) {
  let s = (f * 2654435761 + 12345) >>> 0; const d = gi.data;
  for (let i = 0; i < d.length; i += 4) { s = (s * 1664525 + 1013904223) >>> 0; const v = s >>> 24; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  gc.putImageData(gi, 0, 0);
}
$('grain').style.mixBlendMode = 'overlay'; $('grain').style.opacity = .11;
function varre(e, k, w) { if (k <= 0 || k >= 1) { e.style.opacity = 0; return; } e.style.opacity = 1; e.style.transform = `translateX(${lerp(-.7 * w, 1.25 * w, k)}px) skewX(-20deg)`; }
function entra(e, k, dy = 18, b = 10, a = 1) { e.style.opacity = k * a; e.style.transform = `translateY(${(1 - k) * dy}px)`; e.style.filter = k < 1 ? `blur(${(1 - k) * b}px)` : 'none'; }
function cursor(p) {
  return el('div', 'cursor', p, {}, `<svg viewBox="0 0 34 34" width="34" height="34"><path d="M4 3 L4 26 L10.5 20.5 L15 30 L19.5 28 L15 18.5 L23.5 18.5 Z" fill="#fff" stroke="#0A0E06" stroke-width="2" stroke-linejoin="round"/></svg>`);
}

const cenas = {};

// =================================================================== L6 · interruptor
cenas.l6 = {
  build(w) {
    this.glow = el('div', 'glow', w, { left: '50px', top: '380px', width: '440px', height: '320px' });
    this.ring = el('div', 'abs', w, { left: '120px', top: '390px', width: '300px', height: '300px', borderRadius: '50%', border: '12px solid rgba(200,224,106,.85)', filter: 'blur(16px)', opacity: 0 });
    this.t1 = M === '2'
      ? el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '262px', fontSize: '60px', lineHeight: .9 }, '<div style="font-size:.58em;font-weight:600;margin-bottom:.14em">Quem faz tudo</div>não cresce.')
      : el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '312px', fontSize: '46px' }, 'Um time inteiro.');
    this.t2 = M === '2'
      ? el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '262px', fontSize: '60px', lineHeight: .9 }, '<div style="font-size:.58em;font-weight:600;margin-bottom:.14em">Um time inteiro.</div>Pronto <span class="fr" style="font-size:1.12em">hoje</span>.')
      : el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '306px', fontSize: '50px' }, 'Pronto <span class="fr" style="font-size:1.12em">hoje</span>.');
    this.grp = el('div', 'abs', w, { inset: 0, transformOrigin: '270px 540px' });
    this.track = el('div', 'glass', this.grp, { left: '140px', top: '480px', width: '260px', height: '120px', borderRadius: '60px', '--f': '16px', '--l': '1.45', '--tinta': '.07', '--topo': '.22' });
    this.tint = el('div', 'abs', this.track, { inset: 0, background: 'linear-gradient(180deg,rgba(200,224,106,.42),rgba(200,224,106,.22))', opacity: 0 });
    this.sw = el('div', 'sweep', this.track);
    this.knob = el('div', 'abs', this.grp, { left: '152px', top: '492px', width: '96px', height: '96px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 28%,#FFFFFF,#DADFCF 70%,#B9BFAE)', boxShadow: '0 8px 18px rgba(0,0,0,.45), inset 0 -4px 8px rgba(0,0,0,.12)' });
    this.knobOn = el('div', 'abs', this.knob, { inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 28%,#EEF7B4,#C8E06A 62%,#9DB84A)', opacity: 0 });
    this.pts = [];
    for (let i = 0; i < 9; i++) this.pts.push(el('div', 'abs', w, { left: 0, top: 0, width: 10 + (i % 3) * 7 + 'px', height: 10 + (i % 3) * 7 + 'px', borderRadius: '50%', background: 'rgba(238,247,180,.95)', filter: `blur(${3 + (i % 3) * 2}px)`, opacity: 0 }));
    this.cur = cursor(w);
  },
  update(t) {
    const tc = 2.3, a = t - tc, on = sp(a, 6.5, 11), lig = eo(seg(t, tc, tc + .5));
    fundo(t, 1 + .55 * lig);
    lit.style.background = 'radial-gradient(ellipse 80% 55% at 50% 56%,rgba(200,224,106,.62),rgba(120,150,40,.25) 45%,rgba(0,0,0,0) 75%)';
    lit.style.opacity = lig * (.72 + .08 * S(t * 2.4));
    // glow: existe antes do clique, cresce no clique
    const g0 = .62 + .12 * S(t * 2.3), gs = 1 + .05 * S(t * 1.7) + .85 * (a > 0 ? sp(a, 4.5, 7) : 0);
    this.glow.style.opacity = lerp(g0, 1, lig); this.glow.style.transform = `scale(${gs})`;
    const rk = seg(t, tc, tc + 1.15); this.ring.style.opacity = rk > 0 && rk < 1 ? (1 - rk) * .85 : 0; this.ring.style.transform = `scale(${lerp(.55, 3.4, eo(rk))})`;
    // interruptor
    const bump = a < 0 ? eo(seg(t, tc - .16, tc)) : Math.exp(-9 * a) * C(14 * a);
    this.grp.style.transform = `scale(${1 - .05 * bump + .008 * S(t * 2.1)})`;
    this.knob.style.transform = `translateX(${140 * on}px)`;
    this.knobOn.style.opacity = 0;
    this.knob.style.boxShadow = `0 8px 18px rgba(0,0,0,.45), inset 0 -4px 8px rgba(0,0,0,.12), 0 0 ${lig * (34 + 8 * S(t * 3))}px rgba(200,224,106,${.85 * lig})`;
    this.tint.style.opacity = .8 * seg(t, tc, tc + .3);
    varre(this.sw, t < 2 ? seg(t, .55, 1.25) : t < 3.6 ? seg(t, tc + .05, tc + .75) : seg(t, 3.95, 4.65), 260);
    // letreiro
    const k1 = eo(seg(t, .15, .75)), o1 = eo(seg(t, tc, tc + .3));
    this.t1.style.opacity = k1 * (1 - o1) * .92; this.t1.style.transform = `translateY(${(1 - k1) * 18 - o1 * 18}px)`; this.t1.style.filter = `blur(${(1 - k1) * 10 + o1 * 10}px)`;
    const k2 = eo(seg(t, tc + .12, tc + .62));
    this.t2.style.opacity = k2; this.t2.style.transform = `translateY(${(1 - k2) * 20}px) scale(${1 + .03 * seg(t, tc, DUR)})`; this.t2.style.filter = k2 < 1 ? `blur(${(1 - k2) * 10}px)` : 'none';
    this.t2.style.textShadow = `0 0 ${24 * k2}px rgba(200,224,106,${.35 * k2})`;
    // cursor
    const m1 = eio(seg(t, 1.15, 2.05)), m2 = eio(seg(t, 2.75, 3.6));
    const cx = lerp(lerp(420, 196, m1), 400, m2), cy = lerp(lerp(800, 546, m1), 790, m2);
    this.cur.style.opacity = seg(t, 1.1, 1.35) * (1 - seg(t, 3.3, 3.6));
    this.cur.style.transform = `translate(${cx}px,${cy}px) scale(${1 - .14 * (a < 0 ? eo(seg(t, tc - .14, tc)) : 1 - eo(seg(t, tc, tc + .2)))})`;
    // pontos de luz que saem do interruptor no clique e sobem devagar
    this.pts.forEach((e, i) => {
      const k = seg(t, tc + i * .05, tc + 3.4 + i * .05), ang = -1.57 + (i - 4) * .36, d = 70 + 330 * eo(k) + 40 * k;
      e.style.opacity = k > 0 ? Math.min(1, k * 9) * (1 - k * .75) * .8 : 0;
      e.style.transform = `translate(${270 + C(ang) * d * 1.1 + 12 * S(t * 1.7 + i)}px,${540 + S(ang) * d * .55 - 60 * k + 240 * (i % 2) * k}px)`;
    });
    lit.style.transform = `translate(${14 * S(t * 1.3)}px,${10 * C(t * 1.1)}px) scale(${1 + .06 * S(t * 1.9)})`;
    world.style.transform = `translate(${4 * S(t * .9)}px,${-6 * t / DUR}px) scale(${1 + .04 * t / DUR + .03 * eo(seg(t, tc, tc + .8)) + .035 * seg(t, tc + .8, DUR)})`;
  }
};

// =================================================================== L3 · código em vidro
const COD = [
  [['// o pedido do dono', 'c']],
  [['luna', 'w'], ['.pede(', 'm'], ['"campanha de dezembro"', 's'], [')', 'm']],
  [['  .divide(', 'm'], ['"copy"', 's'], [', ', 'm'], ['"arte"', 's'], [', ', 'm'], ['"anúncio"', 's'], [')', 'm']],
  [['  .entrega()', 'm']],
];
const CCOR = { c: 'rgba(11,16,6,.72)', w: '#0B1006', m: '#0B1006', s: '#1C2A04' };
cenas.l3 = {
  build(w) {
    this.glow = el('div', 'glow', w, { left: '20px', top: '330px', width: '440px', height: '360px' });
    this.bk = [];
    for (let i = 0; i < 6; i++) this.bk.push(el('div', 'abs', w, { left: 0, top: 0, width: 30 + i * 9 + 'px', height: 30 + i * 9 + 'px', borderRadius: '50%', background: i % 2 ? 'rgba(200,224,106,.9)' : 'rgba(238,247,180,.8)', filter: 'blur(9px)' }));
    this.ta = el('div', 't', w, { left: '56px', top: '150px', fontSize: '28px', fontWeight: 600, color: 'rgba(255,255,255,.88)' }, 'A Luna');
    this.tb = el('div', 't fr', w, { left: '52px', top: '184px', fontSize: '80px' }, 'organiza.');
    this.card = el('div', 'glass', w, { left: '50px', top: '350px', width: '400px', height: '296px', borderRadius: '30px', '--f': '30px', '--l': '1.9', '--tinta': '.30', '--topo': '.44', transformOrigin: '50% 50%' });
    const h = el('div', 'abs', this.card, { left: '24px', top: '22px', display: 'flex', gap: '8px' });
    ['#0B1006', '#4A6310', 'rgba(255,255,255,.9)'].forEach(c => el('div', '', h, { width: '11px', height: '11px', borderRadius: '50%', background: c }));
    this.hl = el('div', 'abs', this.card, { left: '12px', right: '12px', top: '58px', height: '31px', borderRadius: '9px', background: 'rgba(255,255,255,.20)' });
    this.ls = COD.map((l, i) => el('div', 'abs', this.card, { left: '24px', top: 58 + i * 31 + 'px', height: '31px', lineHeight: '31px', fontFamily: 'ui-monospace,"SF Mono",Menlo,monospace', fontSize: '14.5px', fontWeight: 700, whiteSpace: 'pre', textShadow: '0 0 6px rgba(255,255,255,.28)' }));
    this.chip = el('div', 'abs', this.card, { left: '24px', bottom: '24px', height: '44px', lineHeight: '44px', padding: '0 18px 0 14px', borderRadius: '22px', background: '#10160A', color: '#C8E06A', fontWeight: 700, fontSize: '18px', transformOrigin: '0 50%', boxShadow: '0 6px 16px rgba(0,0,0,.3)' }, '<span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:#C8E06A;color:#10160A;font-size:13px;line-height:20px;text-align:center;margin-right:9px;vertical-align:2px">✓</span>Pronto para aprovar');
    this.sw = el('div', 'sweep', this.card);
    this.tot = COD.reduce((n, l) => n + l.reduce((m, s) => m + s[0].length, 0), 0);
  },
  update(t) {
    fundo(t, 1.15); lit.style.opacity = 0;
    const p = t / DUR;
    // glow macio que anda atrás do vidro (o fosco borra)
    this.glow.style.transform = `translate(${70 * S(t * 1.25)}px,${46 * C(t * .95)}px) scale(${1.05 + .08 * S(t * 1.6)})`;
    this.glow.style.opacity = .82 + .1 * S(t * 2.1);
    this.bk.forEach((b, i) => {
      const x = 250 + 165 * S(t * (.55 + i * .13) + i * 1.9), y = 500 + 125 * C(t * (.5 + i * .11) + i * 2.6);
      b.style.transform = `translate(${x - 20}px,${y - 20}px)`; b.style.opacity = .55 + .3 * S(t * 1.4 + i);
    });
    // letreiro (zona fixa acima do cartão, alinhado à esquerda)
    entra(this.ta, eo(seg(t, .1, .6)), 14, 8, .9); entra(this.tb, eo(seg(t, .22, .85)), 22, 12);
    this.tb.style.textShadow = `0 0 ${26 + 8 * S(t * 2)}px rgba(200,224,106,.38)`;
    // cartão
    const kin = eo(seg(t, .25, .95));
    this.card.style.opacity = kin;
    const V = new URLSearchParams(location.search).get('v') || 'a';
    if (V === 'a') this.card.style.transform = `translate(${lerp(-8, 6, p)}px,${(1 - kin) * 34 + 5 * S(t * 1.5)}px) rotate(${lerp(-2.2, 1.6, p) + .35 * S(t * 1.3)}deg) scale(${lerp(.93, 1, kin) * lerp(.97, 1.03, p)})`;
    else this.card.style.transform = `perspective(1100px) translateY(${(1 - kin) * 34 + 3 * S(t * 1.5)}px) rotateY(${lerp(-8, 6.5, p) + S(t * 1.3)}deg) rotateX(${lerp(4.5, -2.5, p)}deg) scale(${lerp(.93, 1, kin)})`;
    if (V === 'c') this.glow.style.filter = 'none';
    // digitação
    const n = Math.floor(seg(t, .95, 3.55) * this.tot); let c = 0, cur = 0;
    COD.forEach((l, i) => {
      let h = '', vis = false;
      for (const [tx, k] of l) { const m = cl(n - c, 0, tx.length); if (m > 0) { h += `<span style="color:${CCOR[k]}">${tx.slice(0, m).replace(/</g, '&lt;')}</span>`; vis = true; } c += tx.length; }
      const meu = n > c - l.reduce((m, s) => m + s[0].length, 0) && n <= c;
      if (n >= c - l.reduce((m, s) => m + s[0].length, 0) && (n < c || i === COD.length - 1)) cur = i;
      this.ls[i]._h = h;
    });
    // caret no fim da linha atual
    const yl = Math.min(COD.length - 1, cur), blink = (S(t * 12) > -.2) ? 1 : .15;
    this.ls.forEach((e, i) => { e.innerHTML = e._h + (i === yl ? `<span style="display:inline-block;width:9px;height:18px;background:#0B1006;vertical-align:-3px;margin-left:2px;opacity:${blink}"></span>` : ''); });
    this._y = this._y == null ? yl : yl; this.hl.style.transform = `translateY(${this.yy(t, yl) * 31}px)`; this.hl.style.opacity = seg(t, .9, 1.1);
    // selo sólido (não é vidro dentro de vidro)
    const ck = sp(t - 3.7, 7, 12); this.chip.style.opacity = seg(t, 3.7, 3.82); this.chip.style.transform = `scale(${lerp(.6, 1, ck)})`;
    this.chip.style.boxShadow = `0 6px 16px rgba(0,0,0,.3), 0 0 ${seg(t, 3.7, 4) * (22 + 8 * S(t * 4))}px rgba(200,224,106,.6)`;
    varre(this.sw, t < 3 ? seg(t, .9, 1.7) : seg(t, 3.75, 4.6), 400);
    world.style.transform = `scale(${1 + .05 * p})`;
  },
  yy(t, yl) { // linha do realce, suavizada: procura quando cada linha começou
    const tot = this.tot; let c = 0, y = 0;
    COD.forEach((l, i) => { if (i > 0) { const ti = .95 + (c / tot) * 2.6; y += eo(seg(t, ti - .05, ti + .18)); } c += l.reduce((m, s) => m + s[0].length, 0); });
    return y;
  }
};

// =================================================================== L4 · composição 3D lenta, com foco
cenas.l4 = {
  build(w) {
    this.cam = el('div', 'abs', w, { inset: 0, perspective: '900px', perspectiveOrigin: '50% 50%' });
    this.rig = el('div', 'abs', this.cam, { inset: 0, transformStyle: 'preserve-3d', transformOrigin: '270px 480px -260px' });
    this.it = [];
    const add = (e, x, y, z, o = {}) => { this.it.push({ e, x, y, z, ...o }); return e; };
    add(el('div', 'glow', this.rig, { left: '270px', top: '480px', width: '620px', height: '560px' }), 20, 60, -430, { glow: 1 });
    const placa = (x, y, z, w2, h2, ry, n) => {
      const e = el('div', 'abs', this.rig, { left: '270px', top: '480px', width: w2 + 'px', height: h2 + 'px', borderRadius: '22px', background: 'linear-gradient(160deg,rgba(255,255,255,.20),rgba(200,224,106,.10) 50%,rgba(255,255,255,.05))', border: '1.5px solid rgba(255,255,255,.32)', boxShadow: '0 0 46px rgba(200,224,106,.22), inset 0 1.5px 0 rgba(255,255,255,.45)' });
      for (let i = 0; i < n; i++) el('div', 'abs', e, { left: '18px', top: 20 + i * 24 + 'px', height: '10px', width: (i === 0 ? 46 : 78 - i * 14) + '%', borderRadius: '5px', background: i === 0 ? '#C8E06A' : 'rgba(255,255,255,.55)' });
      return add(e, x, y, z, { ry });
    };
    placa(-180, -400, -660, 300, 180, 16, 4);
    placa(200, 250, -360, 260, 150, -14, 3);
    placa(190, -350, -140, 210, 120, -10, 2);
    placa(-190, 330, 150, 250, 150, 12, 3);
    this.tx = [
      add(el('div', 't', this.rig, { left: '270px', top: '480px', fontSize: '100px' }, M === '1' ? 'Contratar.' : 'Você pede,'), -6, -175, -520, { txt: 1 }),
      add(el('div', 't', this.rig, { left: '270px', top: '480px', fontSize: M === '1' ? '57px' : '66px' }, M === '1' ? 'Fazer tudo sozinho.' : 'a Luna organiza,'), -8, -20, -260, { txt: 1 }),
      add(el('div', 't', this.rig, { left: '270px', top: '480px', fontSize: '50px' }, M === '1' ? 'Ou ter um <span class="fr" style="font-size:1.14em">time</span>.' : 'o time <span class="fr" style="font-size:1.14em">entrega</span>.'), -22, 134, 0, { txt: 1 }),
    ];
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 16; i++) { const d = 6 + rnd() * 12; add(el('div', 'abs', this.rig, { left: '270px', top: '480px', width: d + 'px', height: d + 'px', borderRadius: '50%', background: 'rgba(221,240,138,.95)' }), (rnd() - .5) * 760, (rnd() - .5) * 1100, -700 + rnd() * 950, { pt: 1, ph: rnd() * 6 }); }
    this.veu = el('div', 'abs', w, { inset: 0, background: '#080B05' });
  },
  update(t) {
    fundo(t, 1.2); lit.style.opacity = 0;
    const p = t / DUR;
    const zf = lerp(lerp(-520, -260, eio(seg(t, 1.1, 1.9))), 0, eio(seg(t, 2.9, 3.7)));
    this.rig.style.transform = `translateX(${lerp(26, -20, p)}px) translateZ(${lerp(-70, 95, p)}px) rotateX(${lerp(5.5, -3, p) + .4 * S(t * 1.1)}deg) rotateY(${lerp(-16, 11, p)}deg)`;
    for (const o of this.it) {
      const d = Math.abs(o.z - zf);
      let b = Math.min(9, d * .02), x = o.x, y = o.y, tr = '';
      if (o.glow) { b = 0; o.e.style.opacity = .78 + .12 * S(t * 1.9); tr = ` scale(${1 + .06 * S(t * 1.3)})`; }
      if (o.pt) { y += 22 * S(t * .7 + o.ph); x += 14 * C(t * .6 + o.ph); o.e.style.opacity = .35 + .45 * (.5 + .5 * S(t * 1.8 + o.ph)); b = Math.min(12, 1 + d * .02); }
      if (o.ry != null) { y += 9 * S(t * .9 + o.z); tr = ` rotateY(${o.ry + 4 * S(t * .5 + o.z)}deg)`; o.e.style.opacity = lerp(.95, .7, cl(d / 700)); }
      if (o.txt) { const f = 1 - cl(d / 330); o.e.style.opacity = lerp(.34, 1, f); o.e.style.textShadow = `0 0 ${30 * f}px rgba(200,224,106,${.4 * f})`; b = Math.min(13, d * .034); }
      o.e.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${o.z}px)${tr}`;
      o.e.style.filter = b > .25 ? `blur(${b.toFixed(2)}px)` : (o.glow ? 'blur(40px)' : 'none');
    }
    this.veu.style.opacity = 1 - eo(seg(t, 0, .5));
    world.style.transform = 'none';
  }
};

// =================================================================== L17 · final: botão de vidro, depois a gata sobe e se apoia
cenas.l17 = {
  build(w) {
    const BT = 516, CW = 340, K = CW / 1100, EDGE = Math.round(1020 * K), CL = 270 - CW / 2, CT = BT - EDGE, CH = Math.round(1095 * K);
    this.glow = el('div', 'glow', w, { left: '10px', top: '400px', width: '520px', height: '320px' });
    this.ring = el('div', 'abs', w, { left: '70px', top: '516px', width: '400px', height: '88px', borderRadius: '44px', border: '10px solid rgba(200,224,106,.8)', filter: 'blur(14px)', opacity: 0 });
    this.grp = el('div', 'abs', w, { inset: 0, transformOrigin: '270px 560px' });
    // gata atrás da borda de cima do botão (o recorte esconde o que está abaixo da borda)
    this.clip = el('div', 'abs', this.grp, { left: 0, top: 0, width: '540px', height: BT + 'px', overflow: 'hidden' });
    this.cat = el('img', 'abs', this.clip, { left: CL + 'px', top: CT + 'px', width: CW + 'px', height: CH + 'px', transformOrigin: `50% ${EDGE}px` }); this.cat.src = 'img/luna-atenta.png';
    this.btn = el('div', 'glass', this.grp, { left: '70px', top: BT + 'px', width: '400px', height: '88px', borderRadius: '44px', '--f': '18px', '--l': '1.5', '--tinta': '.08', '--topo': '.26' });
    const px = [[17, 105], [233, 323]].map(([a, b]) => [Math.round(a * CW / 340), Math.round(b * CW / 340)]);
    // reflexo fraco da gata no vidro, sombra do queixo e das patas sobre o vidro
    this.rf = el('img', 'abs', this.btn, { left: CL - 70 + 'px', top: -EDGE + 'px', width: CW + 'px', height: CH + 'px', transformOrigin: `50% ${EDGE}px`, filter: 'blur(5px)', opacity: 0, webkitMaskImage: 'linear-gradient(180deg,#000 0,rgba(0,0,0,0) 62px)', maskImage: 'linear-gradient(180deg,#000 0,rgba(0,0,0,0) 62px)' }); this.rf.src = 'img/luna-atenta.png';
    this.shq = el('div', 'abs', this.btn, { left: CL - 70 + 60 + 'px', top: '-16px', width: CW - 120 + 'px', height: '44px', borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(8,11,5,.8),rgba(8,11,5,0))', opacity: 0 });
    this.sh = px.map(([a, b]) => el('div', 'abs', this.btn, { left: CL - 70 + a - 12 + 'px', top: '10px', width: b - a + 24 + 'px', height: '30px', borderRadius: '50%', background: 'rgba(8,11,5,.9)', filter: 'blur(7px)', opacity: 0 }));
    this.tx = el('div', 't', this.btn, { left: '32px', top: '0', lineHeight: '88px', fontSize: '23.5px', fontWeight: 650, letterSpacing: '-.01em' }, 'Fale com um especialista');
    this.chip = el('div', 'abs', this.btn, { right: '13px', top: '13px', width: '62px', height: '62px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 28%,#EEF7B4,#C8E06A 62%,#A9C552)' });
    this.seta = el('div', 'abs', this.chip, { inset: 0 }, '<svg viewBox="0 0 62 62" width="62" height="62"><path d="M20 31 H41 M33 22 L42 31 L33 40" fill="none" stroke="#10160A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    this.sw = el('div', 'sweep', this.btn);
    // sombra de contato das patas no vidro
    // patas na frente do botão: a mesma imagem, só o pedaço abaixo da borda, na largura de cada pata
    this.pw = el('img', 'abs', this.grp, { left: CL + 'px', top: CT + 'px', width: CW + 'px', height: CH + 'px', transformOrigin: `50% ${EDGE}px`, clipPath: `path('M${px[0][0] - 4} ${EDGE} H${px[0][1] + 4} V${CH} H${px[0][0] - 4} Z M${px[1][0] - 4} ${EDGE} H${px[1][1] + 4} V${CH} H${px[1][0] - 4} Z')` }); this.pw.src = 'img/luna-atenta.png';
    this.EDGE = EDGE;
  },
  update(t) {
    const tap = 1.75, ts = 2.3, tp = 2.86, a = t - tp;
    const pulso = Math.exp(-5 * Math.max(0, t - tap)) * (t >= tap ? 1 : 0) + Math.exp(-4 * Math.max(0, a)) * (a >= 0 ? 1 : 0);
    fundo(t, 1.1 + .25 * pulso);
    lit.style.background = 'radial-gradient(ellipse 85% 42% at 50% 58%,rgba(200,224,106,.5),rgba(0,0,0,0) 72%)'; lit.style.opacity = .22 + .4 * pulso;
    const kb = sp(t + .05, 6, 10), ob = seg(t, -.06, .22);
    this.glow.style.opacity = ob * (.6 + .09 * S(t * 2.2) + .3 * pulso); this.glow.style.transform = `scale(${lerp(.5, 1, eo(seg(t, 0, .8))) + .05 * S(t * 1.6) + .22 * pulso})`;
    const rk = seg(t, tap, tap + .9); this.ring.style.opacity = rk > 0 && rk < 1 ? (1 - rk) * .8 : 0; this.ring.style.transform = `scale(${lerp(1, 1.5, eo(rk))},${lerp(1, 2.6, eo(rk))})`;
    // botão: entra, respira, é tocado e cede quando a gata apoia
    const toque = t < tap ? eo(seg(t, tap - .14, tap)) : Math.exp(-9 * (t - tap)) * C(14 * (t - tap));
    const peso = a >= 0 ? Math.exp(-6.5 * a) * C(12 * a) : 0;
    this.grp.style.transform = `translateY(${(1 - Math.min(kb, 1.2)) * 46 + 5 * peso}px) scale(${lerp(.72, 1, kb) * (1 - .05 * toque + .012 * S(t * 2))})`;
    this.btn.style.opacity = ob;
    this.seta.style.transform = `translateX(${3.5 * S(t * 4.2) + 7 * Math.max(0, toque)}px)`;
    this.chip.style.boxShadow = `0 0 ${14 + 6 * S(t * 3) + 22 * pulso}px rgba(200,224,106,${.55 + .3 * pulso})`;
    varre(this.sw, t < 2 ? seg(t, .7, 1.4) : t < 3.8 ? seg(t, tp + .05, tp + .8) : seg(t, 4.0, 4.7), 400);
    // gata: sobe de trás da borda e apoia as patas
    const up = eo(seg(t, ts, tp)), bob = a >= 0 ? -6 * Math.exp(-5.5 * a) * S(11 * a) + 1.6 * S(t * 2.4) * seg(t, tp + .5, tp + .9) : 0;
    const ty = (this.EDGE + 26) * (1 - up) + bob, rot = a >= 0 ? 1.3 * S(t * 1.5) * seg(t, tp, tp + .6) + 2.2 * Math.exp(-4 * a) * S(9 * a) : lerp(-4, 0, up);
    const tr = `translateY(${ty}px) rotate(${rot}deg)`;
    this.cat.style.transform = tr; this.cat.style.opacity = t >= ts ? 1 : 0;
    const pk = eo(seg(t, tp - .04, tp + .12));
    this.pw.style.transform = tr + ` scaleY(${lerp(.15, 1, pk)})`; this.pw.style.opacity = t >= tp - .04 ? 1 : 0;
    this.sh.forEach(s => { s.style.opacity = pk * (.8 + .06 * S(t * 2.4)); s.style.transform = `translateY(${-ty * .3}px) scale(${lerp(.6, 1, pk) + .03 * S(t * 2.4)})`; });
    this.shq.style.opacity = up * up * (.62 + .06 * S(t * 2.4)); this.shq.style.transform = `scale(${lerp(.5, 1, up)},${lerp(.4, 1, up) - ty * .012})`;
    this.rf.style.transform = `scaleY(-1) ${tr}`; this.rf.style.opacity = t >= ts ? .2 * up : 0;
    world.style.transform = `scale(${1 + .04 * t / DUR})`;
  }
};

// =================================================================== L16 · preço em blocos, 4 câmeras (a, b, c, d)
const VAR = new URLSearchParams(location.search).get('v') || 'a';
const rad = d => d * Math.PI / 180;
const mixc = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
const BW = 150, BD = 96;
const SER = t => `<span style="font-family:FR,serif;font-style:italic;font-weight:600;font-size:1.1em;letter-spacing:-.01em">${t}</span>`;
const BL = (M === 'L' && PL) ? PL.bl : M === 'L' ? [
  { n: '1', x: -170, h: 190, p: ['Tarefa 1', 'Pesquisa.'], tk: 1 },
  { n: '2', x: 0, h: 250, p: ['Tarefa 2', 'Texto.'], tk: 1 },
  { n: '3', x: 170, h: 310, p: ['Tarefa 3', '<span style="font-family:FR,serif;font-style:italic;font-weight:600;font-size:1.12em;letter-spacing:-.01em;color:#C8E06A">Arte</span>.'], tk: 1, hi: 1 },
] : M === '3' ? [
  { n: '1', x: -170, h: 190, p: ['Você', 'pede.'], tk: 1 },
  { n: '2', x: 0, h: 250, p: ['A Luna', 'organiza.'], tk: 1 },
  { n: '3', x: 170, h: 310, p: ['O time', '<span style="font-family:FR,serif;font-style:italic;font-weight:600;font-size:1.12em;letter-spacing:-.01em;color:#C8E06A">entrega</span>.'], tk: 1, hi: 1 },
] : [
  { n: 'Pro', x: -170, h: 190, p: 'R$ 59', s: '/mês' },
  { n: 'Times', x: 0, h: 250, p: 'R$ 49', s: 'por pessoa', ex: 'a partir de 3', hi: 1 },
  { n: 'Luna Cloud', x: 170, h: 310, p: 'R$ 990', s: '/mês', pre: 'a partir de' },
];
const CDW = 164, CDH = 100, CDG = 30; // card flutuante do nº 3
const CAM16 = {
  a: (t, k) => ({ phi: 15, th: 0, D: lerp(1290, (M === '3' || M === 'L') ? 1010 : 985, k), T: [0, -140, 0], ox: (M === '3' || M === 'L') ? -17 : -16, oy: (M === '3' || M === 'L') ? +(Q.get('oy') || 44) : 40, kb: .012 }),
  b: (t, k) => { const e = eio(seg(t, 1.35, 3.1)); return { phi: 30, th: lerp(38, 13, k), D: lerp(930, 455, e) - 14 * k, T: [lerp(52, 0, e), -128, 10], oy: -6, kb: .034 * lerp(.1, 1, e) }; },
  c: (t, k) => ({ phi: lerp(75, 35, k), th: 0, D: lerp(1380, 1040, k), T: [0, lerp(-150, -120, k), 0], ox: -16, oy: 20, kb: .012 }),
  L: (t, k) => { const e = eio(seg(t, 0, 4.6)); return { phi: lerp(34, 13, e), th: lerp(-30, 10, e), D: lerp(1210, 1030, e), T: [lerp(-60, 12, e), -140, 0], ox: -17, oy: 44, kb: .02 }; },
  d: (t, k) => ({ phi: 5, th: 8, D: 640, T: [lerp(-150, 100, k), -128, 0], oy: 30, kb: .03 }),
};
cenas.l16 = {
  build(w) {
    el('style', '', document.head, {}, `.f16{border-radius:10px;overflow:hidden;border:1.5px solid rgba(255,255,255,.5);font-family:IT,sans-serif;color:#fff}
.ft16{background:linear-gradient(165deg,rgba(255,255,255,.30),rgba(255,255,255,.10) 55%,rgba(200,224,106,.12)),rgba(14,20,8,.38)}
.sd16{background:linear-gradient(180deg,rgba(255,255,255,.17),rgba(255,255,255,.05)),rgba(14,20,8,.42)}
.tp16{background:linear-gradient(180deg,rgba(255,255,255,.44),rgba(255,255,255,.26)),rgba(14,20,8,.2)}
.tx{white-space:nowrap;line-height:1;letter-spacing:-.02em}`);
    this.cam = el('div', 'abs', w, { inset: 0, perspective: '900px', perspectiveOrigin: '270px 480px' });
    this.rig = el('div', 'abs', this.cam, { left: '270px', top: '480px', width: 0, height: 0, transformStyle: 'preserve-3d' });
    this.ov = el('div', 'abs', w, { left: 0, top: 0, width: 0, height: 0 }); // cards flutuantes, por cima da cena
    this.bb = []; // o que sempre encara a câmera (glow e pontos)
    this.glow = el('div', 'glow', this.rig, { left: '-400px', top: '-330px', width: '800px', height: '660px' }); this.bb.push({ e: this.glow, x: 0, y: -190, z: -300, glow: 1 });
    this.mir = el('div', 'abs', this.rig, { left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: 'scaleY(-1)' });
    // tampo: faixa longa com borda de luz nas laterais
    this.tb = el('div', 'abs', this.rig, { left: '-310px', top: '-1100px', width: '620px', height: '2600px', overflow: 'hidden', transformOrigin: '310px 1100px', transform: 'rotateX(90deg)', background: 'linear-gradient(180deg,rgba(8,11,5,.15) 0,rgba(14,20,8,.55) 30%,rgba(14,20,8,.55) 62%,rgba(8,11,5,.9) 100%)', borderLeft: '2px solid rgba(255,255,255,.36)', borderRight: '2px solid rgba(255,255,255,.36)' });
    this.pool = el('div', 'abs', this.tb, { left: '-60px', top: '820px', width: '740px', height: '600px', borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(200,224,106,.42),rgba(200,224,106,0))' });
    this.poolHi = el('div', 'abs', this.tb, { left: '130px', top: '930px', width: '360px', height: '380px', borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(221,240,138,.75),rgba(200,224,106,0))', opacity: 0 });
    this.bs = [];
    const mk = (b, mirror) => {
      const g = el('div', 'abs', mirror ? this.mir : this.rig, { left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transformOrigin: '0 0' });
      const o = { g, b, mirror, fs: [] };
      const face = (wd, ht, l, tp, tr, cls, base, cx, cy, cz, on, nx, nz) => {
        const f = el('div', 'abs f16 ' + cls, g, { width: wd + 'px', height: ht + 'px', left: l + 'px', top: tp + 'px', transform: tr, opacity: 0 });
        f._b = base * (mirror ? .5 : 1); f._c = [cx, cy, cz]; f._n = [nx || 0, nz || 0];
        if (mirror) { f.style.webkitMaskImage = f.style.maskImage = 'linear-gradient(to top,#000,rgba(0,0,0,0) 62%)'; }
        if (b.hi) f._on = el('div', 'abs', f, { inset: 0, background: on, opacity: 0 });
        o.fs.push(f); return f;
      };
      const fr = face(BW, b.h, -BW / 2, -b.h, `translateZ(${BD / 2}px)`, 'ft16', 1, b.x, -b.h / 2, BD / 2, 'linear-gradient(165deg,#E6F4A0,#C8E06A 55%,#AECB55)', 0, 1);
      face(BW, b.h, -BW / 2, -b.h, `translateZ(${-BD / 2}px) rotateY(180deg)`, 'sd16', .85, b.x, -b.h / 2, -BD / 2, '#8FAA40', 0, -1);
      face(BD, b.h, -BD / 2, -b.h, `translateX(${BW / 2}px) rotateY(90deg)`, 'sd16', 1, b.x + BW / 2, -b.h / 2, 0, 'linear-gradient(180deg,#A9C552,#7E9A35)', 1, 0);
      face(BD, b.h, -BD / 2, -b.h, `translateX(${-BW / 2}px) rotateY(-90deg)`, 'sd16', 1, b.x - BW / 2, -b.h / 2, 0, 'linear-gradient(180deg,#A9C552,#7E9A35)', -1, 0);
      // frente: nome + chip sólido com o preço
      o.nm = el('div', 'abs tx', fr, { left: '14px', top: '12px', fontSize: b.tk ? '42px' : '21px', fontWeight: b.tk ? 800 : 700, color: b.tk ? '#C8E06A' : '#fff' }, b.n);
      if (b.ex) o.ex = el('div', 'abs tx', fr, { left: '13px', top: '41px', fontSize: '12.5px', fontWeight: 600, opacity: .9 }, b.ex);
      if (!b.tk) o.chip = el('div', 'abs', fr, { left: '9px', right: '9px', bottom: '9px', height: b.pre || b.tk ? '88px' : '76px', borderRadius: '13px', background: '#F2F5EA', color: '#10160A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px', boxShadow: '0 4px 10px rgba(0,0,0,.25)' },
        b.tk ? `<div class="tx" style="font-size:25px;font-weight:800;line-height:1.02;text-align:center">${b.p}</div>` : (b.pre ? `<div class="tx" style="font-size:12px;font-weight:600">${b.pre}</div>` : '') + `<div class="tx" style="font-size:31px;font-weight:800">${b.p}</div><div class="tx" style="font-size:12.5px;font-weight:600">${b.s}</div>`);
      o.sw = el('div', 'sweep', fr);
      // missão 9, nº 3 v2: card de vidro flutuando sobre a barra, com o letreiro dentro (pedido do Kim)
      if (b.tk && !mirror) {
        o.cw = el('div', 'abs', this.ov, { left: 0, top: 0, width: 0, height: 0 });
        o.cgl = el('div', 'glow', o.cw, { left: -CDW / 2 - 70 + 'px', top: -CDH / 2 - 60 + 'px', width: CDW + 140 + 'px', height: CDH + 120 + 'px', opacity: 0 });
        const pv = el('div', 'abs', o.cw, { left: 0, top: 0, width: 0, height: 0, perspective: '640px' });
        const cd = o.cd = el('div', 'abs', pv, { left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d' });
        o.cl = [];
        for (let z = -5; z < 5; z += 2) o.cl.push(el('div', 'abs', cd, { left: -CDW / 2 + 'px', top: -CDH / 2 + 'px', width: CDW + 'px', height: CDH + 'px', borderRadius: '18px', border: '1.5px solid rgba(255,255,255,.34)', background: z === -5 ? 'rgba(14,20,8,.30)' : 'none', transform: `translateZ(${z}px)`, opacity: 0 }));
        o.cf = el('div', 'abs', cd, { left: -CDW / 2 + 'px', top: -CDH / 2 + 'px', width: CDW + 'px', height: CDH + 'px', borderRadius: '18px', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.7)', background: 'linear-gradient(150deg,rgba(255,255,255,.36),rgba(255,255,255,.10) 46%,rgba(200,224,106,.20)),rgba(14,20,8,.50)', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 -18px 26px rgba(200,224,106,.10)', transform: 'translateZ(5px)', opacity: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'IT,sans-serif', color: '#fff' },
          `<div class="abs" style="inset:7px;border-radius:12px;border:1px solid rgba(255,255,255,.2)"></div><div class="tx" style="font-size:20px;font-weight:600;letter-spacing:-.02em">${b.p[0]}</div><div class="tx" style="font-size:33px;font-weight:800;letter-spacing:-.035em;line-height:.9;margin-top:3px">${b.p[1]}</div>`);
        o.cl.push(o.cf); o.csw = el('div', 'sweep', o.cf);
      }
      if (!mirror) {
        const tp = face(BW, BD, -BW / 2, -BD / 2, `translateY(${-b.h}px) rotateX(90deg)`, 'tp16', 1, b.x, -b.h, 0, 'linear-gradient(180deg,#F1F9C0,#DDF08A)');
        o.tt = el('div', 'abs', tp, { inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px' }, b.tk ? '' : `<div class="tx" style="font-size:13px;font-weight:700">${b.n}</div><div class="tx" style="font-size:27px;font-weight:800">${b.p}</div>`);
        // sombra de contato e sombra longa (luz rasante vinda de trás, à esquerda)
        o.s1 = el('div', 'abs', this.tb, { left: 310 + b.x - BW / 2 - 8 + 'px', top: 1100 - BD / 2 - 6 + 'px', width: BW + 16 + 'px', height: BD + 18 + 'px', borderRadius: '14px', background: 'rgba(0,0,0,.75)', filter: 'blur(9px)', opacity: 0 });
        o.s2 = el('div', 'abs', this.tb, { left: 310 + b.x - BW / 2 + 'px', top: 1100 + BD / 2 - 4 + 'px', width: BW + 'px', height: 150 + b.h * .7 + 'px', background: 'linear-gradient(180deg,rgba(0,0,0,.62),rgba(0,0,0,0))', transformOrigin: '50% 0', transform: 'skewX(-34deg)', filter: 'blur(8px)', opacity: 0 });
      }
      this.bs.push(o);
    };
    BL.forEach(b => mk(b, true)); BL.forEach(b => mk(b, false));
    let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 16; i++) { const d = 5 + rnd() * 9; this.bb.push({ e: el('div', 'abs', this.rig, { left: -d / 2 + 'px', top: -d / 2 + 'px', width: d + 'px', height: d + 'px', borderRadius: '50%', background: 'rgba(221,240,138,.95)' }), x: (rnd() - .5) * 760, y: -40 - rnd() * 520, z: -420 + rnd() * 760, ph: rnd() * 6 }); }
    this.veu = el('div', 'abs', w, { inset: 0, background: '#080B05' });
  },
  update(t) {
    const p = t / DUR, k = .6 * p + .4 * (p * p * (3 - 2 * p)), c = CAM16[(M === 'L' && !Q.get('v')) ? 'L' : VAR](t, k), [tx, ty, tz] = c.T;
    fundo(t, 1.15); lit.style.opacity = 0;
    this.rig.style.transform = `translate(${c.ox || 0}px,${c.oy || 0}px) translateZ(${900 - c.D}px) rotateX(${-c.phi}deg) rotateY(${-c.th}deg) translate3d(${-tx}px,${-ty}px,${-tz}px)`;
    const a = rad(-c.th), q = rad(-c.phi);
    const dep = (x, y, z) => { x -= tx; y -= ty; z -= tz; const z1 = -x * S(a) + z * C(a); return c.D - (y * S(q) + z1 * C(q)); };
    const proj = (x, y, z) => { x -= tx; y -= ty; z -= tz; const x1 = x * C(a) + z * S(a), z1 = -x * S(a) + z * C(a), y2 = y * C(q) - z1 * S(q), z2 = y * S(q) + z1 * C(q), s = 900 / (c.D - z2); return [270 + (x1 + (c.ox || 0)) * s, 480 + (y2 + (c.oy || 0)) * s, s]; };
    const blur = (x, y, z, mx = 8) => Math.min(mx, Math.abs(dep(x, y, z) - c.D) * c.kb);
    const TH = 2.3, hi = eo(seg(t, TH, TH + .5)), hp = Math.exp(-3.5 * Math.max(0, t - TH)) * (t >= TH ? 1 : 0);
    const cmx = tx + c.D * C(rad(c.phi)) * S(rad(c.th)), cmz = tz + c.D * C(rad(c.phi)) * C(rad(c.th));
    for (const o of this.bs) {
      const i = BL.indexOf(o.b), t0 = .15 + i * .28, kin = eo(seg(t, t0, t0 + .5)), al = t - (t0 + .5);
      const yo = -(1 - kin) * 230 - (al > 0 ? 9 * Math.exp(-8 * al) * Math.abs(S(13 * al)) : 0);
      // pulso do destaque: só cresce (abaixo de 1 o navegador troca a ordem das faces vizinhas)
      const sc = o.b.hi ? 1 + .07 * hp * (.5 - .5 * C((t - TH) * 11)) : 1;
      o.g.style.transform = `translate3d(${o.b.x}px,${yo}px,0) scale3d(${sc},${sc},${sc})`;
      const op = seg(t, t0, t0 + .16);
      for (const f of o.fs) {
        // face vista por dentro some quando o bloco acende (bloco sólido)
        const vis = f._on && (f._n[0] || f._n[1]) ? cl(((cmx - f._c[0]) * f._n[0] + (cmz - f._c[2]) * f._n[1]) / c.D * 25 + .5) : 1;
        f.style.opacity = f._b * op * lerp(1 - hi, 1, vis);
        const b = blur(f._c[0], f._c[1], f._c[2]) + (o.mirror ? 2.2 : 0);
        f.style.filter = b > .3 ? `blur(${b.toFixed(2)}px)` : 'none';
        if (f._on) f._on.style.opacity = hi * vis;
      }
      if (o.b.hi) {
        const cor = mixc([255, 255, 255], [16, 22, 10], hi);
        o.nm.style.color = o.b.tk ? mixc([200, 224, 106], [16, 22, 10], hi) : cor; if (o.ex) o.ex.style.color = cor; if (o.tt) o.tt.style.color = cor;
        if (o.chip) { o.chip.style.background = mixc([242, 245, 234], [16, 22, 10], hi); o.chip.style.color = mixc([16, 22, 10], [200, 224, 106], hi); }
        o.fs[0].style.boxShadow = `0 0 ${hi * (46 + 10 * S(t * 3))}px rgba(200,224,106,${.6 * hi})`;
      }
      varre(o.sw, t < 2.5 ? seg(t, 1.25 + i * .22, 1.95 + i * .22) : seg(t, 3.45 + i * .2, 4.2 + i * .2), BW);
      if (o.cd) {
        const tcd = t0 + .52, kc = eo(seg(t, tcd, tcd + .28)), opc = seg(t, tcd, tcd + .16), h1 = o.b.hi ? hi : 0;
        const cy = -(o.b.h + CDG + CDH / 2) - 7 * S(t * 1.7 + i * 1.3) - (1 - kc) * 44 - (o.b.hi ? 14 * hp * (.5 - .5 * C((t - TH) * 11)) : 0);
        const [sx, sy, ss] = proj(o.b.x, cy, 16);
        o.cw.style.transform = `translate(${sx.toFixed(2)}px,${sy.toFixed(2)}px) scale(${ss.toFixed(4)})`;
        o.cd.style.transform = `rotateY(${([-13, 6, 14][i] + 8 * S(t * 1.15 + i * 2) + (1 - kc) * 38).toFixed(2)}deg) rotateX(${(9 + 3 * C(t * 1.3 + i)).toFixed(2)}deg) rotateZ(${([-2.2, 1, 2.2][i] + 1.3 * S(t * .9 + i)).toFixed(2)}deg)`;
        for (const l of o.cl) l.style.opacity = opc;
        o.cgl.style.opacity = opc * (.36 + .06 * S(t * 2.1 + i) + .26 * h1);
        o.cf.style.borderColor = mixc([255, 255, 255], [221, 240, 138], h1).replace('rgb', 'rgba').replace(')', ',.8)');
        varre(o.csw, t < 2.6 ? seg(t, tcd + .25, tcd + .95) : seg(t, 3.3 + i * .22, 4.1 + i * .22), CDW);
      }
      if (o.s1) { o.s1.style.opacity = kin * .9; o.s2.style.opacity = kin * (.8 + .08 * S(t * 1.4 + i)); o.s2.style.transform = `skewX(${-34 + 3 * S(t * .7)}deg)`; }
    }
    this.pool.style.opacity = .8 + .15 * S(t * 1.8); this.pool.style.transform = `translate(${26 * S(t * .9)}px,${30 * C(t * .7)}px)`;
    this.poolHi.style.opacity = hi * (.75 + .2 * S(t * 3.1));
    for (const o of this.bb) {
      let x = o.x, y = o.y, z = o.z, ex = '';
      if (o.glow) { o.e.style.opacity = .7 + .12 * S(t * 1.9) + .12 * hi; ex = ` scale(${1 + .05 * S(t * 1.3)})`; }
      else { y += 26 * S(t * .7 + o.ph) - 10 * t; x += 16 * C(t * .6 + o.ph); o.e.style.opacity = .3 + .5 * (.5 + .5 * S(t * 1.9 + o.ph)); o.e.style.filter = `blur(${(1 + blur(x, y, z, 10)).toFixed(2)}px)`; }
      o.e.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${c.th}deg) rotateX(${c.phi}deg)${ex}`;
    }
    this.veu.style.opacity = PC ? 0 : 1 - eo(seg(t, 0, .4));
    world.style.transform = 'none';
  }
};

// =================================================================== T9 · legenda do peito: título no eixo do personagem + cards de vidro (a: centro, b: acima da cabeça)
const T9 = {
  a: { y0: 170, fade: [64, 80], pill: 518, tit: 574, fs: [40, 45], lx: 270, ly: 366,
    cards: [{ x: 50, y: 432, w: 140, h: 76, z: 0, t0: .95 }, { x: 392, y: 302, w: 130, h: 86, z: .5, t0: 1.4 }, { x: 12, y: 190, w: 132, h: 88, z: 1, t0: 1.85 }] },
  b: { y0: 286, fade: [72, 93], pill: 634, tit: 156, fs: [34, 38], lx: 270, ly: 420,
    cards: [{ x: 22, y: 150, w: 120, h: 82, z: 0, t0: 1.0 }, { x: 392, y: 168, w: 120, h: 82, z: 0, t0: 1.3 }, { x: 390, y: 474, w: 128, h: 82, z: 0, t0: 1.6 }] },
};
cenas.t9 = {
  build(w) {
    const c = this.c = T9[VAR === 'b' ? 'b' : 'a'], B = this.B = VAR === 'b';
    this.glow = el('div', 'glow', w, { left: c.lx - 290 + 'px', top: c.ly - 300 + 'px', width: '580px', height: '600px' });
    this.cs = [];
    const card = (d, i) => {
      const g = el('div', 'glass', w, { left: d.x + 'px', top: d.y + 'px', width: d.w + 'px', height: d.h + 'px', borderRadius: '18px', '--f': '13px', '--l': '1.5', '--tinta': '.09', '--topo': '.26', opacity: 0 });
      const o = { g, d, i };
      o.dot = el('div', 'abs', g, { left: '14px', top: '15px', width: '9px', height: '9px', borderRadius: '50%', background: '#C8E06A' });
      el('div', 't', g, { left: '30px', top: '12px', fontSize: '15px', fontWeight: 700, letterSpacing: '0' }, 'card ' + (i + 1));
      o.b1 = el('div', 'abs', g, { left: '14px', top: '40px', height: '7px', borderRadius: '4px', background: '#F2F5EA' });
      o.b2 = el('div', 'abs', g, { left: '14px', top: '56px', height: '7px', borderRadius: '4px', background: '#C8E06A' });
      o.sw = el('div', 'sweep', g);
      this.cs.push(o);
    };
    c.cards.forEach((d, i) => { if (d.z < 1) card(d, i); });
    // personagem (recorte da marca), com as pernas sumindo no escuro
    const mk = `linear-gradient(180deg,#000 0,#000 ${c.fade[0]}%,rgba(0,0,0,0) ${c.fade[1]}%)`;
    this.cat = el('img', 'abs', w, { left: 270 - 216 - 1 + 'px', top: c.y0 + 'px', width: '432px', height: '576px', transformOrigin: '50% 88%', webkitMaskImage: mk, maskImage: mk, opacity: 0 }); this.cat.src = 'img/luna-em-pe.png';
    if (!B) this.veu = el('div', 'abs', w, { left: '40px', top: c.tit - 50 + 'px', width: '460px', height: '200px', borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(8,11,5,.7),rgba(8,11,5,0))', opacity: 0 });
    // legenda do peito: sólida, no mesmo eixo e na mesma largura do título
    this.pill = el('div', 'abs', w, { left: '142px', top: c.pill + 'px', width: '256px', height: '36px', borderRadius: '18px', background: '#F2F5EA', color: '#10160A', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '9px', boxShadow: '0 8px 22px rgba(0,0,0,.45)', opacity: 0 },
      '<div style="width:9px;height:9px;border-radius:50%;background:#4A6310"></div><div class="tx" style="font-size:17px;font-weight:700;white-space:nowrap;line-height:1;letter-spacing:-.01em">Luna · Time de IA</div>');
    this.l1 = el('div', 't', w, { left: '270px', top: c.tit + 'px', fontSize: c.fs[0] + 'px', opacity: 0 }, 'Você vê o time');
    this.l2 = el('div', 't fr', w, { left: '270px', top: c.tit + c.fs[0] + 3 + 'px', fontSize: c.fs[1] + 'px', opacity: 0 }, 'trabalhando.');
    c.cards.forEach((d, i) => { if (d.z >= 1) card(d, i); });
    let s = 23; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    this.pts = []; for (let i = 0; i < 12; i++) { const dd = 4 + rnd() * 8; this.pts.push({ e: el('div', 'abs', w, { left: 0, top: 0, width: dd + 'px', height: dd + 'px', borderRadius: '50%', background: 'rgba(221,240,138,.95)', filter: `blur(${(1 + rnd() * 3).toFixed(1)}px)` }), x: 30 + rnd() * 480, y: 110 + rnd() * 620, ph: rnd() * 6 }); }
    this.veu0 = el('div', 'abs', w, { inset: 0, background: '#080B05' });
  },
  update(t) {
    const c = this.c, B = this.B;
    fundo(t, 1.1);
    lit.style.background = `radial-gradient(ellipse 80% 46% at 50% ${(c.ly / 9.6).toFixed(1)}%,rgba(200,224,106,.5),rgba(0,0,0,0) 72%)`; lit.style.opacity = .26 + .05 * S(t * 1.7);
    this.glow.style.opacity = eo(seg(t, 0, .7)) * (.62 + .1 * S(t * 2.1)); this.glow.style.transform = `scale(${lerp(.6, 1, eo(seg(t, 0, .9))) + .05 * S(t * 1.4)})`;
    // personagem: sobe, assenta e respira
    const kc = eo(seg(t, .05, .65));
    this.cat.style.opacity = seg(t, .05, .3);
    this.cat.style.transform = `translateY(${(1 - kc) * 46 + 2.4 * S(t * 2.1)}px) rotate(${.5 * S(t * 1.3)}deg) scale(${lerp(.95, 1, kc) + .008 * S(t * 2.1 + 1)})`;
    this.cat.style.filter = `blur(${((1 - kc) * 8).toFixed(2)}px) drop-shadow(0 0 ${26 + 6 * S(t * 2)}px rgba(200,224,106,.3))`;
    if (this.veu) this.veu.style.opacity = eo(seg(t, .5, 1.0));
    // legenda do peito
    const kp = sp(seg(t, .5, 1.3) * 1.3, 6, 9), op = seg(t, .5, .68);
    this.pill.style.opacity = op; this.pill.style.transform = `translateY(${(1 - Math.min(kp, 1.1)) * 14 + 1.6 * S(t * 2.1)}px) scale(${lerp(.55, 1, Math.min(kp, 1.08))},${lerp(.8, 1, Math.min(kp, 1.08))})`;
    // título: duas linhas, no eixo do personagem
    [this.l1, this.l2].forEach((e, i) => {
      const k = eo(seg(t, .75 + i * .22, 1.3 + i * .22));
      e.style.opacity = k; e.style.transform = `translate(-50%,${(1 - k) * (B ? -16 : 18) + 1.2 * S(t * 1.6 + i)}px)`; e.style.filter = k < 1 ? `blur(${((1 - k) * 10).toFixed(2)}px)` : 'none';
    });
    this.l2.style.textShadow = `0 0 ${22 + 8 * S(t * 2.3)}px rgba(200,224,106,${.34 + .12 * S(t * 2.3)})`;
    // cards de vidro
    for (const o of this.cs) {
      const d = o.d, i = o.i, a = t - d.t0, fx = (5 + 3 * d.z) * S(t * 1.1 + i * 2.1), fy = (7 + 4 * d.z) * S(t * 1.45 + i * 1.3), rot = 1.6 * S(t * .9 + i * 1.7);
      let x = fx, y = fy, sc, bl, opc;
      if (B) { // saem de trás do personagem e sobem
        // primeiro abrem para o lado, depois sobem: não cruzam o título nem o rosto
        const p = eo(seg(t, d.t0, d.t0 + 1.0)), px = eo(seg(t, d.t0, d.t0 + .6)), q = eio(seg(t, d.t0 + .1, d.t0 + 1.25));
        x += lerp(270 - d.w / 2 - d.x, 0, px); y += lerp(c.y0 + 300 - d.y, 0, q) - 9 * S(seg(t, d.t0 + 1.0, d.t0 + 1.7) * 3.1416);
        sc = lerp(.5, 1, p); bl = (1 - p) * 5; opc = seg(t, d.t0, d.t0 + .2);
      } else { // entram em profundidade: os de trás vêm do fundo, o da frente vem da câmera
        const p = eo(seg(t, d.t0, d.t0 + .75)), fim = lerp(.9, 1.07, d.z);
        sc = lerp(d.z >= 1 ? 1.55 : .5, fim, p) + .012 * S(t * 1.8 + i); bl = (1 - p) * (d.z >= 1 ? 14 : 7) + (1 - d.z) * 1.1; opc = seg(t, d.t0, d.t0 + .3) * lerp(.9, 1, d.z);
        y += (1 - p) * (d.z >= 1 ? -26 : 22);
      }
      o.g.style.opacity = opc; o.g.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      o.g.style.filter = bl > .25 ? `blur(${bl.toFixed(2)}px)` : 'none';
      const kb = eo(seg(a, .35, 1.0));
      o.b1.style.width = kb * (d.w - 28) * (.62 + .16 * S(t * 1.7 + i * 2)) + 'px';
      o.b2.style.width = kb * (d.w - 28) * (.36 + .2 * S(t * 1.25 + i * 1.4 + 1)) + 'px';
      o.dot.style.transform = `scale(${1 + .28 * S(t * 4 + i * 1.5)})`; o.dot.style.boxShadow = `0 0 ${8 + 5 * S(t * 4 + i * 1.5)}px rgba(200,224,106,.9)`;
      varre(o.sw, a < 2.0 ? seg(a, .7, 1.4) : seg(t, 3.7 + i * .28, 4.4 + i * .28), d.w);
    }
    for (const o of this.pts) { o.e.style.transform = `translate(${o.x + 14 * C(t * .6 + o.ph)}px,${o.y + 20 * S(t * .7 + o.ph) - 9 * t}px)`; o.e.style.opacity = eo(seg(t, .2, 1)) * (.25 + .45 * (.5 + .5 * S(t * 1.9 + o.ph))); }
    this.veu0.style.opacity = 1 - eo(seg(t, 0, .4));
    world.style.transform = `scale(${1 + .045 * t / DUR})`;
  }
};

// =================================================================== T2 · caixa de cor atrás da palavra (marca-texto lima)
// Três frases aprovadas, uma palavra destacada em cada. A caixa mora na zona central e passa por três pontos dela.
let T2B = [
  { s: .03, e: 1.78, peq: ['Quem', 'faz', 'tudo', 'não'], pal: 'cresce.', fs: 100, cx: 270, cy: 446, rot: -1.6 },
  { s: 1.74, e: 3.36, peq: ['Você', 'só'], pal: 'decide.', fs: 100, cx: 256, cy: 520, rot: 1.4 },
  { s: 3.32, e: 9, peq: ['Você', 'vê', 'o', 'time'], pal: 'trabalhando.', fs: 64, cx: 270, cy: 474, rot: -1.2 },
];
cenas.t2 = {
  build(w) {
    this.pts = [];
    for (let i = 0; i < 12; i++) this.pts.push({ e: el('div', 'abs', w, { left: 0, top: 0, width: 5 + (i % 3) * 4 + 'px', height: 5 + (i % 3) * 4 + 'px', borderRadius: '50%', background: 'rgba(238,247,180,.9)', filter: `blur(${1.5 + (i % 3) * 1.6}px)`, opacity: 0 }), x: 40 + (i * 149) % 460, y: 250 + (i * 263) % 560, ph: i * 1.7 });
    this.b = (this.B || T2B).map(d => {
      const o = { d };
      o.glow = el('div', 'glow', w, { left: 0, top: 0, opacity: 0 });
      o.g = el('div', 'abs', w, { left: 0, top: 0, width: '540px', height: '960px' });
      o.peq = el('div', 't', o.g, { fontSize: (d.pf || 34) + 'px', fontWeight: 600, letterSpacing: '-.015em', color: 'rgba(255,255,255,.94)' });
      o.ws = d.peq.map((p, i) => el('span', '', o.peq, { display: 'inline-block', marginRight: i < d.peq.length - 1 ? '.26em' : 0, opacity: 0 }, p));
      o.box = el('div', 'abs', o.g, { left: 0, top: 0, borderRadius: '13px', background: d.mus ? 'linear-gradient(180deg,#5E7C1A,#4A6310 50%,#3F5609)' : 'linear-gradient(180deg,#D6EA82,#C8E06A 45%,#BBD45C)', overflow: 'hidden', boxShadow: d.mus ? '0 14px 44px rgba(0,0,0,.45)' : '0 14px 44px rgba(0,0,0,.45), 0 0 46px rgba(200,224,106,.28)', transformOrigin: '0 50%' });
      if (d.pre) o.pre = el('div', 't', o.g, { fontSize: d.fs + 'px', fontWeight: 800, letterSpacing: '-.035em', color: '#fff', opacity: 0 }, d.pre);
      o.sw = el('div', 'sweep', o.box);
      o.pal = el('div', 't', o.g, { fontSize: d.fs + 'px', fontWeight: 800, letterSpacing: '-.035em', color: d.mus ? '#fff' : '#0B1006' }, d.pal);
      if (d.ser) Object.assign(o.pal.style, { fontFamily: 'FR,serif', fontStyle: 'italic', fontWeight: 600, letterSpacing: '-.01em' });
      return o;
    });
  },
  mede() {
    for (const o of this.b) {
      const d = o.d, ww = o.pal.offsetWidth, px = d.fs * .21, bw = ww + 2 * px, bh = d.fs * 1.2, pw = o.pre ? o.pre.offsetWidth + d.fs * .2 : 0, bl = d.cx - (bw + pw) / 2 + pw, bt = d.cy - bh / 2, pf = d.pf || 34;
      if (o.pre) Object.assign(o.pre.style, { left: d.cx - (bw + pw) / 2 + 'px', top: d.cy - d.fs * .52 + 'px' });
      o.bw = bw; o.bh = bh; o.bl = bl; o.bt = bt;
      Object.assign(o.box.style, { width: bw + 'px', height: bh + 'px' });
      Object.assign(o.pal.style, { left: bl + px + 'px', top: d.cy - d.fs * .52 + 'px' });
      Object.assign(o.peq.style, { left: (PC ? d.cx - o.peq.offsetWidth / 2 : bl + 3) + 'px', top: bt - pf - 10 + 'px' });
      Object.assign(o.glow.style, { width: bw + 220 + 'px', height: bh + 260 + 'px' });
      o.g.style.transformOrigin = `${d.cx}px ${d.cy}px`;
    }
    this.m = 1;
  },
  update(t) {
    if (!this.m) this.mede();
    let luz = 0, lx = 270, ly = 470;
    for (const o of this.b) {
      const d = o.d, n = d.peq.length, tb = d.s + n * .085 + .04, a = t - d.s;
      const k = eo(seg(t, tb, tb + .24)), sai = eio(seg(t, d.e - .2, d.e)), vivo = t >= d.s - .02 && t < d.e + .02;
      o.g.style.display = vivo ? 'block' : 'none'; o.glow.style.display = vivo ? 'block' : 'none';
      if (!vivo) continue;
      // palavras pequenas: uma por vez, entrada curta (0,2 s)
      o.ws.forEach((e, i) => { const q = eo(seg(t, d.s + i * .085, d.s + i * .085 + .2)); e.style.opacity = q; e.style.transform = `translateY(${(1 - q) * 12}px)`; });
      // caixa: risco de marca-texto da esquerda para a direita, com um respiro depois
      const pop = Math.exp(-7 * Math.max(0, t - tb - .2)) * S(Math.max(0, t - tb - .2) * 13) * .035, resp = .012 * S(t * 2.6 + d.cx);
      o.box.style.transform = `translate(${o.bl}px,${o.bt}px) rotate(${d.rot + .5 * S(t * 1.3 + d.cy)}deg) scale(${k * (1 + pop + resp)},${(.86 + .14 * k) * (1 + pop + resp)})`;
      o.box.style.opacity = k > 0 ? 1 : 0;
      o.pal.style.clipPath = `inset(-20% ${(1 - k) * 100}% -20% -5%)`;
      o.pal.style.transform = `translateX(${(1 - k) * -10}px) scale(${1 + pop * .6})`;
      o.pal.style.opacity = k > 0 ? 1 : 0;
      if (o.pre) { const q = eo(seg(t, tb - .14, tb + .08)); o.pre.style.opacity = q; o.pre.style.transform = `translateY(${(1 - q) * 12}px)`; }
      varre(o.sw, seg(t, tb + .42, tb + 1.0), o.bw);
      // grupo: deriva lenta enquanto fica na tela, sai rápido para cima
      const vida = Math.max(0, a);
      o.g.style.opacity = 1 - sai; o.g.style.filter = sai > 0 ? `blur(${sai * 9}px)` : 'none';
      o.g.style.transform = `translate(${3 * S(t * 1.1 + d.cy)}px,${-5 * vida - 22 * sai}px) scale(${1 + .022 * vida})`;
      o.glow.style.transform = `translate(${d.cx - (o.bw + 220) / 2}px,${d.cy - (o.bh + 260) / 2 - 5 * vida}px) scale(${.9 + .12 * k + .05 * S(t * 2.1)})`;
      o.glow.style.opacity = k * (1 - sai) * (.3 + .06 * S(t * 2.4)) * (d.mus ? .4 : 1);
      const f = k * (1 - sai) * (d.mus ? .45 : 1); if (f > luz) { luz = f; lx = d.cx; ly = d.cy; }
    }
    fundo(t, 1 + .22 * luz);
    lit.style.background = `radial-gradient(ellipse 78% 44% at ${lx / 5.4}% ${ly / 9.6}%,rgba(200,224,106,.42),rgba(120,150,40,.16) 48%,rgba(0,0,0,0) 76%)`;
    lit.style.opacity = luz * (.6 + .08 * S(t * 2.2));
    for (const p of this.pts) { p.e.style.transform = `translate(${p.x + 16 * C(t * .6 + p.ph)}px,${p.y + 18 * S(t * .7 + p.ph) - 16 * t}px)`; p.e.style.opacity = (.4 + .6 * eo(seg(t, 0, .6))) * (.2 + .4 * (.5 + .5 * S(t * 1.9 + p.ph))); }
    world.style.transform = `scale(${1 + .035 * t / DUR})`;
  }
};

// =================================================================== Lote combinado (padrão do CIO): holofote + A14 v2 + T2 centralizado / L16 + fecho L14 v2
const FR = w => `<span class="fr">${w}</span>`;
const PECAS = {
  '1': { p: 'Preciso de ajuda, mas não dá pra contratar agora.', pfs: 25, partes: [['a14v', 0, 2.0], ['t2', 2.0, 6]],
    t2: [{ e: 1.1, peq: [], pal: 'Contratar?', fs: 74, mus: 1, rot: -1.4 }, { s: 1.06, e: 2.3, peq: ['Fazer', 'tudo'], pal: 'sozinho?', fs: 92, mus: 1, rot: 1.3 }, { s: 2.26, peq: ['Ou', 'ter', 'um'], pal: 'time.', fs: 128, ser: 1, rot: -1.2 }] },
  '2': { p: 'Hoje sou eu que faço tudo.', pfs: 26, partes: [['a14v', 0, 1.8], ['t2', 1.8, 6]],
    t2: [{ e: 2.42, peq: ['Quem', 'faz', 'tudo', 'não'], pal: 'cresce.', fs: 108, ser: 1 }, { s: 2.38, peq: ['Um', 'time', 'inteiro.'], pre: 'Pronto', pal: 'hoje.', fs: 66, ser: 1, rot: 1.2 }] },
  'L': PL ? PL.peca : { p: 'Monta a campanha de dezembro da loja.', pfs: 27, ctaW: ['Veja', 'mais', 'no'], ctaG: 'link da bio', noPill: 1, partes: [['a14v', 0, 2.4], ['t2', 2.4, 5.4], ['l16', 5.4, 9.6, 1.1], ['t2b', 9.6, 12.8], ['cta', 12.8, 15]],
    t2: [{ e: 1.5, peq: ['Você'], pal: 'pede.', fs: 120, ser: 1, rot: -1.4 }, { s: 1.46, peq: ['A', 'Luna'], pal: 'divide.', fs: 112, ser: 1, rot: 1.2 }],
    t2b: [{ e: 1.6, peq: ['O', 'time', 'faz'], pal: 'junto.', fs: 112, ser: 1, rot: -1.2 }, { s: 1.56, peq: ['Você'], pal: 'aprova.', fs: 112, ser: 1, rot: 1.3 }] },
  '3': { p: 'Por onde eu começo?', pfs: 30, partes: [['a14v', 0, 1.7], ['l16', 1.7, 4.4, 1.4], ['cta', 4.4, 6]] },
};
const PX = PC ? PECAS[M] : null;
if (PX && PX.t2) T2B = PX.t2.map(d => ({ s: .03, e: 99, cx: 270, cy: 486, rot: -1.2, fs: 100, ...d }));
cenas.t2b = Object.create(cenas.t2); cenas.t2b.m = 0; if (PX && PX.t2b) cenas.t2b.B = PX.t2b.map(d => ({ s: .03, e: 99, cx: 270, cy: 486, rot: -1.2, fs: 100, ...d }));

// holofote do estúdio atrás do vidro canelado: lâmpada no topo, cone e poça de luz (mesmo desenho do lote 3)
let HO;
function holoBuild() {
  const st = $('stage'), L = el('div', 'abs', st, { inset: 0, pointerEvents: 'none' }); st.insertBefore(L, $('flute'));
  HO = {
    cone: el('div', 'abs', L, { left: '70px', top: '-20px', width: '400px', height: '940px', background: 'linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.09) 45%,rgba(255,255,255,0) 88%)', clipPath: 'polygon(42% 0,58% 0,100% 100%,0 100%)', filter: 'blur(22px)' }),
    lamp: el('div', 'abs', L, { left: '226px', top: '-14px', width: '88px', height: '30px', borderRadius: '50%', background: '#fff', filter: 'blur(5px)', boxShadow: '0 0 40px 14px rgba(255,255,255,.5)' }),
    pool: el('div', 'abs', L, { left: '90px', top: (F45 ? 704 : M === 'L' ? H - 140 : 820) + 'px', width: '360px', height: '60px', borderRadius: '50%', background: 'radial-gradient(closest-side,rgba(230,240,200,.4),rgba(230,240,200,0))', filter: 'blur(6px)' }),
  };
}
function holo(t) { const fl = .92 + .08 * S(t * 3.1); HO.cone.style.opacity = .85 * fl; HO.lamp.style.opacity = 1; HO.pool.style.opacity = fl; HO.cone.style.transform = `rotate(${.6 * S(t * .7)}deg)`; }

// A14 v2: só o prompt do dono se digitando no vidro, centrado; no enviar, a caixa sobe para a luz
cenas.a14v = {
  build(w) {
    const P = this.P = PX.p, D = this.D = PX.partes[0][2];
    this.glow = el('div', 'glow', w, { left: '40px', top: '330px', width: '460px', height: '300px' });
    this.ring = [0, 1].map(() => el('div', 'abs', w, { left: 0, top: 0, width: '120px', height: '120px', borderRadius: '50%', border: '6px solid rgba(200,224,106,.9)', filter: 'blur(5px)', opacity: 0 }));
    this.box = el('div', 'glass', w, { left: '40px', top: '400px', width: '460px', height: '160px', borderRadius: '30px', '--f': '28px', '--l': '1.85', '--tinta': '.28', '--topo': '.42' });
    this.lab = el('div', 'abs', this.box, { left: '26px', top: '20px', fontSize: '14px', fontWeight: 600, color: 'rgba(11,16,6,.55)', letterSpacing: '.02em' }, 'Pedido para a Luna');
    this.txt = el('div', 'abs tx', this.box, { left: '26px', top: '47px', width: '338px', fontSize: PX.pfs + 'px', lineHeight: '1.22', fontWeight: 600, color: '#0B1006', letterSpacing: '-.015em', whiteSpace: 'normal' }, P);
    this.send = el('div', 'abs', this.box, { right: '18px', bottom: '18px', width: '54px', height: '54px', borderRadius: '50%', background: '#10160A', boxShadow: '0 6px 14px rgba(0,0,0,.3)' }, '<svg viewBox="0 0 24 24" width="54" height="54" style="padding:15px"><path d="M12 19V5M5 12l7-7 7 7" stroke="#C8E06A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    this.sw = el('div', 'sweep', this.box);
    this.cur = cursor(w);
    let s = 7, acc = 0; this.ts = [...P].map(ch => { s = (s * 9301 + 49297) % 233280; acc += .028 + .03 * (s / 233280) + (ch === ' ' ? .02 : 0) + (ch === ',' ? .08 : 0); return acc; });
    const k = Math.min(D - 1.0, .3 + P.length * .016) / acc; this.ts = this.ts.map(x => .26 + x * k);
  },
  update(t) {
    const D = this.D, tc = D - .44, a = t - tc, lig = eo(seg(t, tc, tc + .25)), P = this.P;
    if (!this.bh) { this.bh = Math.max(128, this.txt.offsetHeight + 76); this.by = 480 - this.bh / 2; Object.assign(this.box.style, { height: this.bh + 'px', top: this.by + 'px' }); }
    fundo(t, 1);
    lit.style.background = 'radial-gradient(ellipse 80% 45% at 50% 50%,rgba(200,224,106,.5),rgba(120,150,40,.2) 45%,rgba(0,0,0,0) 75%)';
    lit.style.opacity = .25 + .4 * lig + .06 * S(t * 2.2);
    const kb = eo(seg(t, 0, .3)), x = eio(seg(t, tc + .14, D - .02));
    this.glow.style.opacity = ((.55 + .12 * S(t * 2.4)) * eo(seg(t, 0, .3)) + .3 * lig) * (1 - .6 * x);
    this.glow.style.transform = `translate(${24 * S(t * .9)}px,${12 * C(t * 1.2)}px) scale(${1 + .05 * S(t * 1.6) + .3 * (a > 0 ? sp(a, 4, 6) : 0)})`;
    const bump = a < 0 ? eo(seg(t, tc - .1, tc)) : Math.exp(-10 * a) * C(14 * a);
    this.box.style.opacity = kb * (1 - x);
    this.box.style.transform = `translateY(${(1 - kb) * 24 - 170 * x}px) scale(${(lerp(.92, 1, kb) * (1 - .025 * bump) + .006 * S(t * 2)) * (1 - .3 * x)})`;
    const bl = (1 - kb) * 10 + x * 12; this.box.style.filter = bl > .2 ? `blur(${bl.toFixed(2)}px)` : 'none';
    // texto: já ocupa o lugar final (sem pulo de linha); aparece letra por letra, com o cursor de texto
    const n = this.ts.filter(v => v <= t).length, blink = n === P.length ? (S(t * 14) > 0 ? 1 : 0) : 1;
    this.txt.innerHTML = P.slice(0, n) + `<span style="display:inline-block;width:0;height:0;position:relative"><span style="position:absolute;left:2px;top:${-PX.pfs * .88}px;width:3px;height:${PX.pfs * 1.08}px;background:#5E7F12;opacity:${blink}"></span></span><span style="opacity:0">${P.slice(n)}</span>`;
    this.send.style.transform = `scale(${1 - .14 * bump})`; this.send.style.boxShadow = `0 6px 14px rgba(0,0,0,.3),0 0 ${30 * lig}px rgba(200,224,106,${.8 * lig})`;
    varre(this.sw, seg(t, .2, .8), 460);
    const bx = 455, by = this.by + this.bh - 45;
    this.ring.forEach((e, i) => { const k = seg(t, tc + i * .1, tc + .6 + i * .1); e.style.opacity = k > 0 && k < 1 ? (1 - k) * .8 : 0; e.style.transform = `translate(${bx - 60}px,${by - 60 - 170 * x}px) scale(${lerp(.4, 2.6, eo(k))})`; });
    const m1 = eio(seg(t, tc - .62, tc - .1));
    this.cur.style.opacity = seg(t, tc - .66, tc - .5) * (1 - seg(t, tc + .1, tc + .26));
    this.cur.style.transform = `translate(${lerp(498, bx - 6, m1)}px,${lerp(F45 ? 700 : 800, by + 4, m1)}px) scale(${1 - .15 * (a < 0 ? eo(seg(t, tc - .1, tc)) : 1 - eo(seg(t, tc, tc + .15)))})`;
    const ab = eo(seg(t, 0, .35)), pu = a > 0 ? Math.exp(-6 * a) * S(9 * a) : 0;
    world.style.transformOrigin = '50% 50%';
    world.style.transform = `translate(${3 * S(t * .9)}px,0) scale(${lerp(1.18, 1, ab) + .03 * seg(t, .3, D) + .03 * pu})`;
    world.style.filter = ab < 1 ? `blur(${(1 - ab) * 8}px)` : 'none';
  }
};

// fecho CTA (L14 v2): palavra por palavra, cada uma assenta como peça colada; a palavra final entra inteira, em serifa
cenas.cta = {
  build(w) {
    this.glow = el('div', 'glow', w, { left: '30px', top: '330px', width: '480px', height: '320px' });
    this.p = el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '408px', fontSize: '38px', fontWeight: 600 });
    this.ws = ((PX && PX.ctaW) || ['Fale', 'com', 'um']).map(x => el('span', '', this.p, { display: 'inline-block', margin: '0 .13em' }, x));
    this.g = el('div', 't', w, { left: 0, width: '540px', textAlign: 'center', top: '452px', fontSize: '76px', letterSpacing: '-.02em', lineHeight: .9 }, `${FR((PX && PX.ctaG) || 'especialista')}<span style="color:#fff">.</span>`);
    this.fr = this.g.querySelector('.fr'); Object.assign(this.fr.style, { backgroundImage: 'linear-gradient(105deg,#C8E06A 42%,#F6FDD8 50%,#C8E06A 58%)', backgroundSize: '300% 100%', backgroundRepeat: 'no-repeat', backgroundColor: '#C8E06A', webkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', webkitTextFillColor: 'transparent' });
    this.pill = el('div', 'glass', w, { left: '160px', top: '562px', width: '220px', height: '58px', borderRadius: '29px', '--f': '16px', '--l': '1.5', '--tinta': '.10', '--topo': '.26' });
    el('div', 'abs tx', this.pill, { inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '19px', fontWeight: 700, color: '#fff' }, 'Link na bio <svg viewBox="0 0 24 24" width="21" height="21"><path d="M12 5v14M5 12l7 7 7-7" stroke="#C8E06A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    this.psw = el('div', 'sweep', this.pill);
    this.cx = [[92, 372, 0], [452, 424, 1.7]].map(([x, y, f]) => { const e = el('div', 'abs', w, { left: x + 'px', top: y + 'px', width: '18px', height: '18px', opacity: 0 }, '<div style="position:absolute;left:7.5px;top:0;width:3px;height:18px;background:#C8E06A;border-radius:2px"></div><div style="position:absolute;left:0;top:7.5px;width:18px;height:3px;background:#C8E06A;border-radius:2px"></div>'); e.f = f; return e; });
  },
  update(t) {
    fundo(t, 1.05);
    lit.style.background = 'radial-gradient(ellipse 80% 45% at 50% 50%,rgba(200,224,106,.45),rgba(120,150,40,.18) 45%,rgba(0,0,0,0) 75%)';
    lit.style.opacity = .3 + .35 * eo(seg(t, .45, .85)) + .05 * S(t * 2.2);
    this.glow.style.opacity = (.5 + .1 * S(t * 2.3)) * eo(seg(t, 0, .35)); this.glow.style.transform = `translate(${20 * S(t)}px,${10 * C(t * 1.3)}px) scale(${1 + .12 * eo(seg(t, .5, .9))})`;
    this.ws.forEach((e, i) => { const k = eo(seg(t, .06 + i * .15, .26 + i * .15)); e.style.opacity = cl(k * 1.6); e.style.transform = `translateY(${(1 - k) * 12}px) rotate(${(1 - k) * [-5, 4, -4][i]}deg) scale(${lerp(1.16, 1, k)})`; e.style.filter = k < 1 ? `blur(${(1 - k) * 5}px)` : 'none'; });
    const kg = eo(seg(t, .52, .8)), bo = t > .8 ? Math.exp(-9 * (t - .8)) * S(15 * (t - .8)) * .03 : 0;
    this.g.style.opacity = cl(kg * 1.6); this.g.style.transform = `translateY(${(1 - kg) * 16}px) rotate(${(1 - kg) * -2.5}deg) scale(${lerp(.8, 1, kg) + bo})`; this.g.style.filter = kg < 1 ? `blur(${(1 - kg) * 6}px)` : 'none';
    this.g.style.textShadow = `0 0 ${22 + 8 * S(t * 2.3)}px rgba(200,224,106,${(.3 + .1 * S(t * 2.3)) * kg})`;
    this.fr.style.backgroundPosition = `${lerp(125, -25, seg(t, .98, 1.66))}% 0`; // brilho que atravessa a palavra até o último quadro
    const kp = eo(seg(t, .9, 1.16)); this.pill.style.opacity = (PX && PX.noPill) ? 0 : kp; this.pill.style.transform = `translateY(${(1 - kp) * 18 + 3 * S(t * 2)}px) scale(${lerp(.9, 1, kp)})`; varre(this.psw, seg(t, 1.1, 1.6), 220);
    this.cx.forEach(e => { const k = eo(seg(t, .85 + e.f * .1, 1.1 + e.f * .1)); e.style.opacity = k * (.65 + .35 * S(t * 4 + e.f)); e.style.transform = `rotate(${90 * (1 - k) + 12 * S(t * 1.2 + e.f)}deg) scale(${lerp(.4, 1, k)})`; });
    world.style.transformOrigin = '50% 50%'; world.style.transform = `scale(${1.03 + .05 * t / 1.6})`;
  }
};

// peça inteira: as partes em sequência, cada uma no seu contêiner; a luz do fundo corre no tempo da peça
cenas.p = {
  build(w) {
    holoBuild();
    this.ps = PX.partes.map(([n, s, e, v]) => { const c = el('div', 'abs', w, { inset: 0 }); cenas[n].build(c); return { n, s, e, v: v || 1, c }; });
    const st = $('stage'), gr = $('grain');
    if (F45) { // a peça 4:5 é a faixa central: fora dela a cena só escurece em degradê (sem barra chapada, sem marcas de canto)
      for (const [tp, g] of [[0, 180], [818, 0]]) st.insertBefore(el('div', 'abs', st, { left: 0, top: tp + 'px', width: '540px', height: '142px', background: `linear-gradient(${g}deg,rgba(8,11,5,0),rgba(8,11,5,.62))` }), gr);
    }
    const g = el('img', 'abs', st, { left: '238px', top: (F45 ? 774 : M === 'L' ? H - 64 : 896) + 'px', width: '64px', opacity: .9 }); g.src = 'img/luna-nome-branco.png'; st.insertBefore(g, gr);
  },
  update(t) {
    const L = this.ps.length;
    this.ps.forEach((q, i) => {
      const on = t >= q.s && (t < q.e || i === L - 1);
      q.c.style.display = on ? 'block' : 'none'; if (!on) return;
      const tl = (t - q.s) * q.v; FOFF = t - tl;
      world.style.filter = 'none'; world.style.transformOrigin = '50% 52%';
      cenas[q.n].update(tl);
      const CV = PL ? (PL.camera ?? 1) : 0;
      if (CV && q.n !== 'l16') {
        const a = t - q.s, ent = i > 0 ? Math.exp(-5.5 * a) : 0, d = q.e - q.s, kk = cl(a / d);
        const dx = CV * (10 * S(t * .55 + i) + 26 * ent * (i % 2 ? 1 : -1)), dy = CV * (7 * C(t * .43 + i * 2) - 10 * kk);
        const rz = CV * (.9 * S(t * .37 + i) + 2.4 * ent * (i % 2 ? -1 : 1)), sc = 1 + CV * (.10 * ent + .035 * eio(kk));
        world.style.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) rotate(${rz.toFixed(3)}deg) scale(${sc.toFixed(4)}) ` + (world.style.transform || '');
        const mb = CV * 7 * ent; if (mb > .4) world.style.filter = `blur(${mb.toFixed(2)}px)`;
      }
      q.c.style.opacity = i < L - 1 && q.n !== 'a14v' ? 1 - seg(t, q.e - .14, q.e) : 1;
    });
    holo(t);
  }
};

// assinatura luna no rodapé (nº 3 v2), como nos outros m9
if (M === '3' && !PC) { const g = el('img', 'abs', $('stage'), { left: '238px', top: Math.round(H * .9333) + 'px', width: '64px', opacity: .9 }); g.src = 'img/luna-nome-branco.png'; $('stage').insertBefore(g, $('grain')); }
const nome = new URLSearchParams(location.search).get('c') || 'l6';
const cena = cenas[nome]; cena.build(world);
window.setT = t => { cena.update(t); grao(Math.round(t * 30)); };
window.pronto = Promise.all([document.fonts.load('italic 600 40px FR'), document.fonts.load('800 40px IT'), document.fonts.ready]).then(() => Promise.all([...document.images].map(i => i.decode().catch(() => 0)))).then(() => { setT(0); return true; });
