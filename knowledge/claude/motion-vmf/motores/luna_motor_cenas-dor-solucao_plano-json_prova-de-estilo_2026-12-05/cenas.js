// Motor Dor e Solução em Cenas · Luna
// O plano JSON lista as cenas: pergunta (a dor), busca, revelacao, vitrine, acao, painel, entrega.
// Tudo é calculado a partir do tempo: window.seek(t) desenha o quadro t. window.CUES lista os sons.
const url = new URLSearchParams(location.search).get('plano');
const P = url ? await (await fetch(url)).json() : {};
const ICONE = P.icone || 'a/marca/icon.png';
if (P.acento) document.documentElement.style.setProperty('--acento', P.acento);
if (P.tema) document.body.classList.add(P.tema);

// ---------- ajudas ----------
const cl = (x) => Math.max(0, Math.min(1, x));
const fx = (lt, a, b) => cl((lt - a) / (b - a));
const oE = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const oC = (x) => 1 - Math.pow(1 - x, 3);
const ioC = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const oB = (x) => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#14150F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SETA = '<svg viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.4L9.3 19z" fill="#fff" stroke="#14150F" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const RIT = Object.assign({ troca: 0.42, passo: 1.35 }, P.ritmo || {});
const TR = RIT.troca; // duração da troca de cena (whip com desfoque)
const CUES = [];

// palavras de uma frase, com [icone] virando o ícone e a palavra destaque ganhando a marca de acento
function frase(texto, destaque, cls = 'frase') {
  const box = h('div', cls); const pals = [];
  texto.split(/(\s+)/).forEach((w) => {
    if (!w) return;
    if (/^\s+$/.test(w)) { box.appendChild(document.createTextNode(' ')); return; }
    let el;
    if (w === '[icone]') { el = h('span', 'pal'); const ic = h('span', 'icone'); ic.style.backgroundImage = `url(${ICONE})`; el.appendChild(ic); }
    else {
      el = h('span', 'pal', w);
      if (destaque && w.replace(/[^\p{L}\p{N}]/gu, '') === destaque) { el.classList.add('dest'); const m = h('span', 'marca'); el.prepend(m); el.marca = m; }
    }
    box.appendChild(el); pals.push(el);
  });
  return { box, pals };
}
function nasce(pals, lt, t0, passo = 0.08, dy = 46) {
  pals.forEach((p, i) => {
    const k = oE(fx(lt, t0 + i * passo, t0 + i * passo + 0.5));
    p.style.opacity = k; p.style.transform = `translateY(${(1 - k) * dy}px)`; p.style.filter = `blur(${(1 - k) * 14}px)`;
  });
  return t0 + pals.length * passo;
}
function cursor(pai) { const c = h('div', 'cursor', SETA); pai.appendChild(c); return c; }
function moveCursor(c, lt, a, b, de, ate, clique) {
  const k = ioC(fx(lt, a, b)); const x = lerp(de[0], ate[0], k), y = lerp(de[1], ate[1], k) - Math.sin(k * Math.PI) * 60;
  const press = clique != null ? 1 - 0.18 * Math.sin(Math.PI * fx(lt, clique, clique + 0.16)) : 1;
  c.style.opacity = fx(lt, a - 0.1, a + 0.1); c.style.transform = `translate(${x}px,${y}px) scale(${press})`;
}

// ---------- cenas ----------
const TIPOS = {
  pergunta(c) {
    const el = h('div', 'cena escura'); const { box, pals } = frase(c.texto, c.destaque); el.appendChild(box);
    const fim = 0.15 + pals.length * 0.09;
    return { el, dur: c.dur || Math.max(2.0, fim + 1.05), tema: 'escuro',
      cues: (t) => { pals.forEach((_, i) => CUES.push({ t: t + 0.15 + i * 0.09, tipo: 'pop' })); CUES.push({ t: t + fim + 0.2, tipo: 'impacto' }); },
      draw(lt) {
        nasce(pals, lt, 0.15, 0.09);
        pals.forEach((p) => { if (p.marca) p.marca.style.transform = `scaleX(${oE(fx(lt, fim + 0.15, fim + 0.55))})`; });
        const ic = box.querySelector('.icone'); if (ic) { const k = oB(fx(lt, 0.3, 0.8)); ic.style.transform = `scale(${k}) rotate(${(1 - k) * -20}deg)`; }
        box.style.transform = `scale(${1 + 0.03 * lt})`;
      } };
  },
  busca(c) {
    const el = h('div', 'cena escura');
    const barra = h('div', 'barra'); barra.append(h('span', 'lupa'), h('span', 'txt'), h('span', 'caret')); el.appendChild(barra);
    const chip = h('div', 'chip', `<span class="ic"></span><span>${c.resultado}</span><span class="sub">${c.sub || ''}</span><span class="ponto"></span>`);
    chip.querySelector('.ic').style.backgroundImage = `url(${ICONE})`; el.appendChild(chip);
    const cur = cursor(el); const txt = barra.querySelector('.txt'); const caret = barra.querySelector('.caret');
    const n = c.digita.length, tT = 0.45, tE = tT + n * 0.034, tM = tE + 0.35, tC = tM + 0.75;
    return { el, dur: c.dur || tC + 0.75, tema: 'escuro',
      cues: (t) => { CUES.push({ t: t + 0.05, tipo: 'whoosh' }); CUES.push({ t: t + tT, fim: t + tE, tipo: 'teclas' }); CUES.push({ t: t + tM, tipo: 'whoosh' }); CUES.push({ t: t + tC, tipo: 'clique' }); CUES.push({ t: t + tC + 0.05, tipo: 'sino' }); },
      draw(lt) {
        const g = oE(fx(lt, 0, 0.45)); const m = ioC(fx(lt, tM - 0.05, tM + 0.3));
        barra.style.width = `${lerp(160, 880, g)}px`; barra.style.opacity = g * (1 - m);
        barra.style.filter = `blur(${m * 16}px)`; barra.style.transform = `scale(${1 - 0.1 * m})`;
        txt.textContent = c.digita.slice(0, Math.floor(n * fx(lt, tT, tE)));
        caret.style.opacity = lt < tE ? 1 : (Math.floor(lt * 3) % 2 ? 0 : 1);
        const k = oB(fx(lt, tM + 0.05, tM + 0.5)), w = fx(lt, tC, tC + 0.25);
        chip.style.opacity = fx(lt, tM, tM + 0.2); chip.style.filter = `blur(${(1 - fx(lt, tM, tM + 0.3)) * 12}px)`;
        chip.style.transform = `scale(${lerp(0.7, 1, k) * (1 - 0.05 * Math.sin(Math.PI * fx(lt, tC, tC + 0.2)) + 0.06 * oE(w))})`;
        chip.style.background = `color-mix(in srgb, #fff ${w * 100}%, #23241e)`; chip.style.color = w > 0.5 ? '#14150F' : '#f2f2ea';
        chip.style.boxShadow = `0 24px 70px #0009, 0 0 0 ${2 + 8 * w}px color-mix(in srgb, var(--acento) ${w * 60}%, #ffffff22)`;
        moveCursor(cur, lt, tM + 0.1, tC, [900, 1500], [640, 990], tC);
      } };
  },
  revelacao(c) {
    const el = h('div', 'cena clara'); const { box, pals } = frase(c.texto, c.destaque); el.appendChild(box);
    const lente = h('div', 'lente'); el.appendChild(lente); const tL = 0.25 + pals.length * 0.1;
    return { el, dur: c.dur || tL + 1.3, tema: 'claro',
      cues: (t) => { CUES.push({ t: t + 0.1, tipo: 'whoosh' }); CUES.push({ t: t + tL, tipo: 'whoosh' }); CUES.push({ t: t + tL + 0.7, tipo: 'pop' }); },
      draw(lt) {
        pals.forEach((p, i) => { const k = oE(fx(lt, 0.2 + i * 0.1, 0.75 + i * 0.1)); p.style.opacity = k; p.style.transform = `translateX(${(1 - k) * 120}px)`; p.style.filter = `blur(${(1 - k) * 16}px)`; });
        const k = ioC(fx(lt, tL, tL + 0.9)); const ult = pals[pals.length - 1]; const r = ult.getBoundingClientRect();
        const x = lerp(r.right + 220, r.left + r.width * 0.45, k) - 85, y = r.top + r.height / 2 - 85 + Math.sin(k * Math.PI) * -40;
        lente.style.opacity = fx(lt, tL - 0.1, tL + 0.15); lente.style.transform = `translate(${x}px,${y}px) rotate(${(1 - k) * 25}deg)`;
        const z = Math.sin(Math.PI * fx(lt, tL + 0.4, tL + 1.2)); ult.style.transform += ` scale(${1 + 0.18 * z})`;
      } };
  },
  vitrine(c) {
    const el = h('div', 'cena clara'); const t = frase(c.titulo, null, 'tit'); el.appendChild(t.box);
    const sub = h('span', 'sub', c.sub || ''); t.box.appendChild(sub);
    const leque = h('div', 'leque'); el.appendChild(leque);
    const cartas = (c.cartas || []).map((k) => { const d = h('div', 'carta', `<i>${k.rotulo || ''}</i>`); d.style.backgroundImage = `url(${k.img})`; leque.appendChild(d); return d; });
    const mid = (cartas.length - 1) / 2;
    return { el, dur: c.dur || 2.9, tema: 'claro',
      cues: (tt) => { cartas.forEach((_, i) => CUES.push({ t: tt + 0.45 + i * 0.09, tipo: 'whoosh-curto' })); CUES.push({ t: tt + 1.1, tipo: 'sino' }); },
      draw(lt) {
        nasce(t.pals, lt, 0.05, 0.07, 30); const ks = oE(fx(lt, 0.9, 1.4)); sub.style.opacity = ks; sub.style.transform = `translateY(${(1 - ks) * 20}px)`; sub.style.filter = `blur(${(1 - ks) * 10}px)`;
        const giro = Math.sin(lt * 0.9) * 4;
        cartas.forEach((d, i) => {
          const o = i - mid, k = oB(fx(lt, 0.45 + i * 0.09, 1.15 + i * 0.09));
          const x = o * 200, y = Math.abs(o) * Math.abs(o) * 26 + (1 - k) * 900, rz = o * 7 * k, ry = -o * 16 + giro, z = -Math.abs(o) * 80;
          d.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${0.9 + 0.1 * k})`;
          d.style.zIndex = 100 - Math.round(Math.abs(o) * 10); d.style.opacity = fx(lt, 0.45 + i * 0.09, 0.6 + i * 0.09);
        });
      } };
  },
  acao(c) {
    const el = h('div', 'cena clara'); const ln = h('div', 'linha'); const w = h('span', null, c.texto); const q = h('span', 'quadro', '<b></b>'); ln.append(w, q); el.appendChild(ln);
    const bt = h('div', 'botao', `<span class="mais">+</span><span class="lb">${c.botao}</span>`); el.appendChild(bt); const lb = bt.querySelector('.lb'); const mais = bt.querySelector('.mais');
    const cur = cursor(el); const tC = 1.55;
    return { el, dur: c.dur || 2.7, tema: 'claro',
      cues: (t) => { CUES.push({ t: t + 0.1, tipo: 'pop' }); CUES.push({ t: t + 0.35, tipo: 'pop' }); CUES.push({ t: t + 0.75, tipo: 'whoosh' }); CUES.push({ t: t + tC, tipo: 'clique' }); CUES.push({ t: t + tC + 0.06, tipo: 'sino' }); },
      draw(lt) {
        const k1 = oE(fx(lt, 0.05, 0.5)); w.style.opacity = k1; w.style.filter = `blur(${(1 - k1) * 14}px)`; w.style.transform = `translateX(${(1 - k1) * -60}px)`;
        const k2 = oB(fx(lt, 0.3, 0.75)); q.style.transform = `scale(${k2}) rotate(${(1 - k2) * 30}deg)`;
        const up = ioC(fx(lt, 0.75, 1.15)); ln.style.transform = `translateY(${-up * 40}px) scale(${1 - 0.35 * up})`;
        const kb = oB(fx(lt, 0.85, 1.3)); bt.style.opacity = fx(lt, 0.85, 1.0); bt.style.transform = `translateY(${(1 - kb) * 60}px) scale(${(0.8 + 0.2 * kb) * (1 - 0.06 * Math.sin(Math.PI * fx(lt, tC, tC + 0.18)))})`;
        const on = fx(lt, tC, tC + 0.2); bt.style.background = `color-mix(in srgb, var(--acento) ${on * 100}%, #fff)`;
        lb.textContent = on > 0.5 ? (c.feito || 'Feito') : c.botao; mais.innerHTML = on > 0.5 ? '✓' : '+'; mais.style.color = on > 0.5 ? '#14150F' : '';
        moveCursor(cur, lt, 0.95, tC, [820, 1500], [600, 1050], tC);
      } };
  },
  painel(c) {
    const el = h('div', 'cena clara');
    const A = h('div', 'painel', `<h4>${c.titulo}</h4><h5>${c.subtitulo || ''}</h5>`);
    const itens = (c.itens || []).map((it) => { if (typeof it === 'string') it = { nome: it }; const d = h('div', 'item', `<span class="th"></span><span>${it.nome}</span><span class="st">${c.espera || 'na fila'}</span>`); const th = d.querySelector('.th'); if (it.img) th.style.backgroundImage = `url(${it.img})`; else { th.classList.add('ini'); th.textContent = it.nome[0]; } A.appendChild(d); return d; });
    const B = h('div', 'painel', `<h4>${c.revisao || 'Revisão'}</h4><h5>${c.revisao_sub || ''}</h5>`); B.style.width = '560px';
    const checks = (c.checks || []).map((x) => { const d = h('div', 'check', `<span class="cx"></span><span>${x}</span>`); B.appendChild(d); return d; });
    el.append(A, B);
    const tI = (i) => 0.55 + i * 0.16, tB = 0.6 + itens.length * 0.16, tK = (i) => tB + 0.35 + i * 0.14;
    return { el, dur: c.dur || tK(checks.length) + 0.7, tema: 'claro',
      cues: (t) => { CUES.push({ t: t + 0.05, tipo: 'whoosh' }); itens.forEach((_, i) => CUES.push({ t: t + tI(i), tipo: 'blip', n: i })); CUES.push({ t: t + tB, tipo: 'whoosh' }); checks.forEach((_, i) => CUES.push({ t: t + tK(i), tipo: 'clique' })); },
      draw(lt) {
        const ka = oE(fx(lt, 0, 0.55)), kb = oE(fx(lt, tB, tB + 0.5));
        A.style.transform = `translate(${-150 * kb}px, ${(1 - ka) * 900 + 0}px) rotate(${(1 - ka) * 6 - 2 * kb}deg) scale(${1 - 0.06 * kb})`; A.style.opacity = fx(lt, 0, 0.2);
        itens.forEach((d, i) => { const st = d.querySelector('.st'); const on = lt > tI(i); st.classList.toggle('ok', on); st.textContent = on ? (c.pronto || 'pronto') : (c.espera || 'na fila'); });
        B.style.transform = `translate(${190 + (1 - kb) * 700}px, ${140 + (1 - kb) * 80}px) rotate(${(1 - kb) * 10 + 2}deg)`; B.style.opacity = fx(lt, tB, tB + 0.15);
        checks.forEach((d, i) => { const cx = d.querySelector('.cx'); const on = lt > tK(i); cx.classList.toggle('on', on); cx.innerHTML = on ? CHECK : ''; cx.style.transform = `scale(${on ? oB(fx(lt, tK(i), tK(i) + 0.25)) : 1})`; });
      } };
  },
  titulo(c) {
    const el = h('div', 'cena ' + (c.tema === 'escuro' ? 'escura' : 'clara')); el.style.justifyContent = 'flex-start'; el.style.paddingTop = (c.topo || 170) + 'px';
    if (c.caixa) { const m = h('div', 'moldura-vidro'); const k = c.caixa; Object.assign(m.style, { left: (k.x - 24) + 'px', top: (k.y - 24) + 'px', width: (k.largura + 48) + 'px', height: (k.altura + 48) + 'px' }); el.appendChild(m); }
    if (c.kicker) { el.classList.add('regra'); el.style.alignItems = 'flex-start'; el.style.paddingLeft = '96px'; const k = h('div', 'kicker', c.kicker); el.appendChild(k); }
    const t = frase(c.texto, c.destaque, 'frase'); t.box.style.fontSize = (c.tamanho || 80) + 'px'; t.box.style.position = 'relative'; el.appendChild(t.box);
    return { el, dur: c.dur || 2, tema: c.tema || 'claro', cues: () => {}, draw(lt) { nasce(t.pals, lt, 0, 0.0001, 0); t.pals.forEach((p) => { if (p.marca) p.marca.style.transform = 'scaleX(1)'; }); } };
  },
  pixel(c) {
    // intro de letras pixeladas: o pedido nasce em blocos grandes, os blocos ficam menores até a letra ficar nítida; lupa passa e selos acendem
    const el = h('div', 'cena escura'); const W = 1080, H = 1920;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; el.appendChild(cv);
    const ctx = cv.getContext('2d'); const off = document.createElement('canvas'); off.width = W; off.height = H; const oc = off.getContext('2d');
    const rot = h('div', 'pix-rotulo', c.rotulo || 'Você pediu'); el.appendChild(rot);
    const lente = h('div', 'lente'); el.appendChild(lente);
    const selos = (c.selos || []).map((t) => { const d = h('div', 'pix-selo', `<i></i>${t}`); el.appendChild(d); return d; });
    const linhas = c.texto.split('|'); const tam = c.tamanho || 104; const y0 = c.y || 900;
    let pronto = false; const cor = getComputedStyle(document.documentElement).getPropertyValue('--acento').trim() || '#C8E06A';
    function prepara() {
      oc.clearRect(0, 0, W, H); oc.fillStyle = '#F2F2EA'; oc.textAlign = 'center'; oc.textBaseline = 'middle';
      oc.font = `700 ${tam}px 'Inter Tight', Inter, sans-serif`;
      linhas.forEach((l, i) => { const dest = c.destaque && l.includes(c.destaque); oc.fillStyle = '#F2F2EA'; oc.fillText(l, W / 2, y0 + (i - (linhas.length - 1) / 2) * tam * 1.08); });
      pronto = true;
    }
    const dados = () => oc.getImageData(0, 0, W, H).data;
    let D = null;
    const tPx = 1.15, tS = tPx + 0.25;
    return { el, dur: c.dur || 2.9, tema: 'escuro',
      cues: (t) => { [0.05, 0.35, 0.6, 0.85].forEach((d) => CUES.push({ t: t + d, tipo: 'blip', n: 2 })); CUES.push({ t: t + tPx, tipo: 'impacto' }); selos.forEach((_, i) => CUES.push({ t: t + tS + i * 0.18, tipo: 'pop' })); },
      draw(lt) {
        if (!pronto) { prepara(); D = dados(); }
        ctx.clearRect(0, 0, W, H);
        const k = fx(lt, 0, tPx); const passos = [56, 40, 28, 18, 11, 6]; const px = passos[Math.min(passos.length - 1, Math.floor(k * passos.length))];
        if (k < 1) {
          // blocos: cada bloco acende num tempo próprio (ordem pseudo-aleatória), em lima no começo e branco no fim
          const fase = fx(lt, 0, 0.45);
          for (let y = 0; y < H; y += px) for (let x = 0; x < W; x += px) {
            const i = ((y + (px >> 1)) * W + (x + (px >> 1))) * 4; if (!D[i + 3]) continue;
            const r = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1; if (Math.abs(r) > fase * 1.1) continue;
            ctx.fillStyle = k < 0.5 ? cor : '#F2F2EA'; ctx.globalAlpha = 0.55 + 0.45 * k; ctx.fillRect(x + 1, y + 1, px - 2, px - 2);
          }
          ctx.globalAlpha = 1;
        } else {
          const nit = oE(fx(lt, tPx, tPx + 0.25)); ctx.globalAlpha = nit; ctx.drawImage(off, 0, 0); ctx.globalAlpha = 1;
          if (nit < 1) { ctx.globalAlpha = 1 - nit; ctx.fillStyle = cor; ctx.fillRect(0, y0 - tam, W, tam * 2 * linhas.length / 1.6); ctx.globalAlpha = 1; }
        }
        rot.style.opacity = oE(fx(lt, 0, 0.3)); rot.style.top = (y0 - tam * linhas.length * 0.6 - 90) + 'px';
        const kl = ioC(fx(lt, 0.2, tPx + 0.1)); lente.style.opacity = fx(lt, 0.15, 0.3) * (1 - fx(lt, tPx + 0.3, tPx + 0.55));
        lente.style.transform = `translate(${lerp(120, 760, kl)}px, ${y0 - 120 + Math.sin(kl * Math.PI) * -50}px) rotate(${(1 - kl) * 20}deg)`;
        selos.forEach((d, i) => { const ks = oB(fx(lt, tS + i * 0.18, tS + i * 0.18 + 0.35)); d.style.opacity = fx(lt, tS + i * 0.18, tS + i * 0.18 + 0.1); d.style.transform = `translate(-50%, 0) scale(${ks})`; d.style.top = (y0 + tam * linhas.length * 0.6 + 50 + i * 86) + 'px'; });
      } };
  },
  entrega(c) {
    const el = h('div', 'cena clara'); const selo = h('div', 'selo', CHECK.replace('stroke-width="3.2"', 'stroke-width="3" class="tr"')); el.appendChild(selo);
    const fim = h('div', 'fim'); const t = frase(c.texto, null, ''); fim.appendChild(t.box); const sm = h('small', null, c.sub || ''); fim.appendChild(sm); el.appendChild(fim);
    const path = selo.querySelector('path'); path.style.strokeDasharray = 30;
    return { el, dur: c.dur || 2.4, tema: 'claro',
      cues: (tt) => { CUES.push({ t: tt + 0.1, tipo: 'impacto' }); CUES.push({ t: tt + 0.3, tipo: 'sino-final' }); },
      draw(lt) {
        const k = oB(fx(lt, 0.05, 0.5)); selo.style.transform = `scale(${k}) translateY(${-ioC(fx(lt, 0.55, 0.9)) * 30}px)`;
        path.style.strokeDashoffset = 30 * (1 - oC(fx(lt, 0.3, 0.6)));
        nasce(t.pals, lt, 0.6, 0.08, 36); const ks = oE(fx(lt, 1.0, 1.4)); sm.style.opacity = ks; sm.style.filter = `blur(${(1 - ks) * 10}px)`;
      } };
  },
};

// ---------- linha do tempo ----------
const raiz = document.getElementById('cenas');
const cenas = (P.cenas || []).map((c) => { const s = TIPOS[c.tipo](c); raiz.appendChild(s.el); return s; });
// ritmo: estica o tempo de cada cena (passo > 1 = mais calmo, dá tempo de ler)
const K = RIT.passo;
let t0 = 0; cenas.forEach((s, i) => {
  s.t0 = t0; const n = CUES.length; s.cues(0); for (let j = n; j < CUES.length; j++) { CUES[j].t = t0 + CUES[j].t * K; if (CUES[j].fim != null) CUES[j].fim = t0 + CUES[j].fim * K; }
  if (i > 0) CUES.push({ t: t0 - 0.08, tipo: 'troca', tema: s.tema }); s.dur0 = s.dur; s.dur = s.dur * K; t0 += s.dur; });
const DUR = t0;
const brilho = document.getElementById('brilho'), arco = document.getElementById('arco');

function seek(T) {
  let ativa = 0; cenas.forEach((s, i) => { if (T >= s.t0) ativa = i; });
  // fundo: mistura escuro e claro perto da troca
  const temaK = (s) => (P.tema === 'luna-vidro' ? 0 : s.tema === 'claro' ? 1 : 0);
  let luz = temaK(cenas[ativa]);
  const prox = cenas[ativa + 1]; if (prox && T > prox.t0 - TR) luz = lerp(luz, temaK(prox), ioC(fx(T, prox.t0 - TR, prox.t0)));
  const ant = cenas[ativa - 1]; if (ant && T < cenas[ativa].t0 + TR) luz = lerp(temaK(ant), luz, ioC(fx(T, cenas[ativa].t0 - TR, cenas[ativa].t0 + TR)));
  brilho.style.opacity = luz; arco.style.opacity = 1 - luz;
  arco.style.transform = `translateX(-50%) translateY(${Math.sin(T * 0.7) * 10 + luz * 300}px)`;
  cenas.forEach((s, i) => {
    const lt = T - s.t0, vis = lt > -TR && lt < s.dur + TR * 0.2;
    s.el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return;
    s.draw(Math.max(0, Math.min(lt, s.dur)) / K);
    // whip: entra de baixo com desfoque, sai para cima com desfoque
    const inK = i === 0 ? 1 : ioC(fx(lt, -TR * 0.2, TR)), outK = i === cenas.length - 1 ? 0 : ioC(fx(lt, s.dur - TR, s.dur));
    const y = (1 - inK) * 260 - outK * 260, sc = (1 - inK) * -0.08 + 1 + outK * 0.1;
    s.el.style.transform = `translateY(${y}px) scale(${sc})`; s.el.style.filter = `blur(${(1 - inK) * 22 + outK * 22}px)`; s.el.style.opacity = Math.min(inK * 1.4, 1 - outK * 0.9);
  });
  document.getElementById('grao').style.transform = `translate(${(Math.floor(T * 24) * 37) % 120 - 60}px, ${(Math.floor(T * 24) * 53) % 120 - 60}px)`;
}
window.DUR = DUR; window.seek = seek; window.CUES = CUES;
await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
await Promise.all([ICONE, ...(P.cenas || []).flatMap((c) => [...(c.cartas || []), ...(c.itens || [])].map((k) => k && k.img).filter(Boolean))].map((s) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = s; })));
seek(0); window.ready = true;
