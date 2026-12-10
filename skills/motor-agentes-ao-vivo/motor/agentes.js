/* Future Club · Agentes ao Vivo · agentes.js
   Cursores de agentes com nome constroem a página em que este script está, do zero.
   Tudo é função do tempo t: o mesmo t dá sempre o mesmo quadro (para gravar quadro a quadro).
   Ao vivo: F tela cheia, R recomeça, Espaço pausa.  Gravação: ?gravar=1 e window.FCAgentes.seek(t).
   Uso livre nos seus projetos e nos dos seus clientes. Não pode revender nem redistribuir como pack. */
(function () {
  'use strict';
  const me = document.currentScript;
  const ACC = (me && me.dataset.accent) || '#7C5CFF';
  const ALVO = +(me && me.dataset.duracao) || 0;          // duração desejada em s (0 = automática)
  const GRAVAR = /[?&]gravar=1/.test(location.search);
  const NOMES = [['Ana', 'layout', '#7C5CFF'], ['Rui', 'texto', '#FF6B3D'], ['Bia', 'imagem', '#2EC4B6'], ['Leo', 'cor', '#FFC23D'], ['Mia', 'revisão', '#FF4D8D'], ['Teo', 'layout', '#4D9BFF']];
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sub = (t, a, b) => cl((t - a) / Math.max(1e-6, b - a), 0, 1);

  // congela o que se mexe sozinho
  const congela = document.createElement('style');
  congela.textContent = '*,*::before,*::after{transition:none!important;animation-play-state:paused!important;scroll-behavior:auto!important}html{scroll-behavior:auto!important}.fca-l{will-change:opacity,clip-path}';
  document.head.appendChild(congela);

  function camadas() {
    const out = [], pega = new Set();
    const vis = el => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 6 && r.height > 6; };
    const temCaixa = s => (s.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)) || s.backgroundImage !== 'none' || parseFloat(s.borderTopWidth) > 0 && !/rgba\(0, 0, 0, 0\)/.test(s.borderTopColor) || s.boxShadow !== 'none';
    const textoProprio = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    const andar = (el, prof, dentroTexto) => {
      if (!(el instanceof Element) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|HEAD|META|LINK|BR)$/.test(el.tagName) || el.closest('#fca')) return;
      if (el !== document.body && !vis(el)) return;
      const s = getComputedStyle(el), tag = el.tagName;
      const fixo = s.position === 'fixed' || s.position === 'sticky';
      let tipo = null;
      if (/^(IMG|VIDEO|CANVAS|SVG|PICTURE|IFRAME)$/i.test(tag)) tipo = 'img';
      else if (!dentroTexto && textoProprio(el)) tipo = 'txt';
      else if (el !== document.body && el !== document.documentElement && temCaixa(s)) tipo = 'box';
      if (tipo && !fixo) { const r = el.getBoundingClientRect(); out.push({ el, tipo, prof, x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }); pega.add(el); }
      if (tipo === 'img') return;
      for (const c of el.children) andar(c, prof + 1, dentroTexto || tipo === 'txt');
    };
    andar(document.body, 0, false);
    out.sort((a, b) => (a.y - b.y) || (a.prof - b.prof) || (a.x - b.x));
    out.forEach((l, i) => { l.i = i; l.el.classList.add('fca-l'); l.pai = -1; for (let k = i - 1; k >= 0; k--) if (out[k].el.contains(l.el)) { l.pai = k; break; } });
    return out;
  }

  function agenda(L) {
    const n = cl(Math.round(L.length / 28), 3, 6), ag = NOMES.slice(0, n).map((a, i) => ({ nome: a[0], papel: a[1], cor: a[2], livre: 0.6 + i * 0.18, x: innerWidth * (0.2 + 0.6 * i / n), y: innerHeight + 60, tarefas: [] }));
    const fim = new Float64Array(L.length);
    L.forEach(l => {
      const chars = l.tipo === 'txt' ? (l.el.textContent || '').trim().length : 0;
      l.dur = l.tipo === 'box' ? 0.75 : l.tipo === 'img' ? 0.9 : cl(0.3 + chars * 0.018, 0.35, 1.6);
      let melhor = ag[0];
      for (const a of ag) if (a.livre < melhor.livre) melhor = a;
      const viagem = 0.32, ini = Math.max(melhor.livre + viagem, l.pai >= 0 ? fim[l.pai] - 0.1 : 0);
      l.ag = ag.indexOf(melhor); l.t0 = ini; l.t1 = ini + l.dur; fim[l.i] = l.t1 + (l.tipo === 'box' ? 0 : 0.05);
      melhor.livre = l.t1; melhor.tarefas.push(l);
    });
    let T = Math.max(...ag.map(a => a.livre)) + 0.6;
    const alvo = ALVO > 0 ? ALVO : (T + 3 > 48 ? 45 : 0);
    if (alvo > 0) { const k = (alvo - 3) / T; L.forEach(l => { l.t0 *= k; l.t1 *= k; }); T = alvo - 3; }
    return { ag, T: T + 3 };
  }

  let L, A, DUR, cam, ui, pausado = false, t0Vivo = 0, tPausa = 0, pronto = false;

  function camera() {   // segue a obra: mediana do que está em construção, suavizada (determinística)
    const H = innerHeight, max = Math.max(0, document.documentElement.scrollHeight - H), dt = 1 / 60, N = Math.ceil(DUR / dt) + 2;
    const y = new Float32Array(N); let v = 0;
    for (let i = 0; i < N; i++) {
      const t = i * dt, ativos = L.filter(l => t >= l.t0 - 0.2 && t <= l.t1 + 0.2 && l.h < H * 0.9);
      let alvo = v;
      if (ativos.length) { const ys = ativos.map(l => l.y + Math.min(l.h, H * .3) / 2).sort((a, b) => a - b); alvo = ys[ys.length >> 1] - H * 0.45; }
      alvo = cl(alvo, 0, max); v += (alvo - v) * 0.045; y[i] = v;
    }
    const k0 = Math.floor((DUR - 2.6) / dt), y0 = y[Math.max(0, k0)];
    for (let i = Math.max(0, k0); i < N; i++) y[i] = y0 * (1 - ease(sub(i * dt, DUR - 2.6, DUR - 1.0)));
    return y;
  }

  function montaUI() {
    const r = document.createElement('div'); r.id = 'fca';
    r.innerHTML = '<style>#fca{position:absolute;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none;font:600 13px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif}'
      + '#fca .q{position:absolute;border:1.5px dashed var(--c);border-radius:6px;background:color-mix(in srgb,var(--c) 7%,transparent)}'
      + '#fca .q b{position:absolute;left:-1px;top:-22px;background:var(--c);color:#fff;padding:3px 6px;border-radius:5px;font:600 11px/1 ui-monospace,Menlo,monospace;white-space:nowrap}'
      + '#fca .q i{position:absolute;width:7px;height:7px;background:#fff;border:1.5px solid var(--c);border-radius:2px}'
      + '#fca .ok{position:absolute;width:20px;height:20px;border-radius:50%;background:#3DDC84;color:#062;display:grid;place-items:center;font-size:12px;font-weight:800}'
      + '#fca-cur{position:fixed;left:0;top:0;z-index:2147483001;pointer-events:none}#fca-cur .c{position:absolute;left:0;top:0;will-change:transform}'
      + '#fca-cur .c span{position:absolute;left:16px;top:18px;background:var(--c);color:#fff;padding:5px 9px;border-radius:999px;white-space:nowrap;font:600 13px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;box-shadow:0 6px 18px -6px rgba(0,0,0,.4)}'
      + '#fca-cur .c span small{opacity:.75;font-weight:500;margin-left:5px}'
      + '#fca-pill{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483002;display:flex;align-items:center;gap:12px;padding:12px 18px;border-radius:999px;background:rgba(14,14,18,.86);color:#fff;border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);font:600 15px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;box-shadow:0 14px 40px -12px rgba(0,0,0,.5);pointer-events:none}'
      + '#fca-pill .av{display:flex}#fca-pill .av i{width:22px;height:22px;border-radius:50%;border:2px solid #0e0e12;margin-left:-6px;display:grid;place-items:center;font-style:normal;font-size:10px;color:#fff}'
      + '#fca-pill .dot{width:8px;height:8px;border-radius:50%;background:' + ACC + ';box-shadow:0 0 10px ' + ACC + '}#fca-pill .n{font-variant-numeric:tabular-nums}#fca-pill .sep{opacity:.35}</style>';
    document.body.appendChild(r);
    const cur = document.createElement('div'); cur.id = 'fca-cur'; document.body.appendChild(cur);
    const seta = c => '<svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 2l17 8.5-7.2 1.9L8 20z" fill="' + c + '" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    A.ag.forEach(a => { const d = document.createElement('div'); d.className = 'c'; d.style.setProperty('--c', a.cor); d.innerHTML = seta(a.cor) + '<span>' + a.nome + '<small>' + a.papel + '</small></span>'; cur.appendChild(d); a.dom = d;
      const q = document.createElement('div'); q.className = 'q'; q.style.setProperty('--c', a.cor); q.innerHTML = '<b></b><i style="left:-4px;top:-4px"></i><i style="right:-4px;top:-4px"></i><i style="left:-4px;bottom:-4px"></i><i style="right:-4px;bottom:-4px"></i>'; r.appendChild(q); a.q = q;
      const ok = document.createElement('div'); ok.className = 'ok'; ok.textContent = '✓'; r.appendChild(ok); a.ok = ok; });
    const p = document.createElement('div'); p.id = 'fca-pill';
    p.innerHTML = '<span class="dot"></span><span class="av">' + A.ag.map(a => '<i style="background:' + a.cor + '">' + a.nome[0] + '</i>').join('') + '</span><span><b class="na">0</b> agentes</span><span class="sep">·</span><span><b class="n">0</b> / ' + L.length + ' camadas</span><span class="st" style="opacity:.6;font-weight:500"></span>';
    document.body.appendChild(p);
    return { raiz: r, pill: p, n: p.querySelector('.n'), na: p.querySelector('.na'), st: p.querySelector('.st') };
  }

  function pos(a, t) {   // onde está o cursor do agente a no tempo t (coordenadas da página)
    const ts = a.tarefas; let ant = { x: a.x + scrollX, y: a.y + (cam ? 0 : 0), fim: 0, pag: false };
    const casa = (k) => { const fx = innerWidth * (0.15 + 0.7 * k / A.ag.length); return { x: fx, y: innerHeight + 80 }; };
    for (let k = 0; k < ts.length; k++) {
      const l = ts[k], ini = { x: l.x, y: l.y };
      if (t < l.t0) {
        const pr = k === 0 ? null : ts[k - 1];
        const de = pr ? ponto(pr, pr.t1) : null, s = sub(t, l.t0 - 0.32, l.t0), e = ease(s);
        if (!de) return { tela: true, x: casa(A.ag.indexOf(a)).x + (ini.x - scrollX - casa(A.ag.indexOf(a)).x) * e, y: casa(0).y + (ini.y - camY(t) - casa(0).y) * e };
        return { x: de.x + (ini.x - de.x) * e, y: de.y + (ini.y - de.y) * e };
      }
      if (t <= l.t1 || k === ts.length - 1 && t < l.t1 + 0.4) return ponto(l, t);
    }
    const ult = ts[ts.length - 1]; if (!ult) return { tela: true, x: -100, y: -100 };
    const de = ponto(ult, ult.t1), s = ease(sub(t, DUR - 2.6, DUR - 1.6)), c = casa(A.ag.indexOf(a));
    if (s <= 0) return de;
    return { tela: true, x: (de.x - scrollX) + (c.x - (de.x - scrollX)) * s, y: (de.y - camY(t)) + (c.y - (de.y - camY(t))) * s };
  }
  function ponto(l, t) {
    const s = sub(t, l.t0, l.t1);
    if (l.tipo === 'box') { const d = ease(sub(s, 0, .45)), r = ease(sub(s, .45, .7)); const w = l.w * (0.72 + 0.28 * r), h = l.h * (0.72 + 0.28 * r); return { x: l.x + w * d, y: l.y + h * d }; }
    if (l.tipo === 'txt') return { x: l.x + l.w * ease(sub(s, .15, .95)), y: l.y + l.h * 0.85 };
    return { x: l.x + l.w * 0.5 + (1 - ease(sub(s, 0, .5))) * 220, y: l.y + l.h * 0.5 + (1 - ease(sub(s, 0, .5))) * 120 };
  }

  let camArr;
  const camY = t => { if (!camArr) return 0; const i = cl(t * 60, 0, camArr.length - 1), a = Math.floor(i), b = Math.min(a + 1, camArr.length - 1); return camArr[a] + (camArr[b] - camArr[a]) * (i - a); };

  function quadro(t) {
    t = cl(t, 0, DUR);
    const y = camY(t); window.scrollTo(0, y);
    let feitas = 0;
    for (const l of L) {
      const s = sub(t, l.t0, l.t1), st = l.el.style;
      if (t < l.t0) { st.opacity = '0'; st.clipPath = ''; st.filter = ''; st.transform = ''; continue; }
      if (s >= 1) { st.opacity = ''; st.clipPath = ''; st.filter = ''; st.transform = ''; feitas++; continue; }
      if (l.tipo === 'box') { const f = sub(s, .45, 1); st.opacity = String(ease(sub(s, .3, .7))); st.filter = 'grayscale(' + (1 - ease(sub(s, .7, 1))).toFixed(3) + ') brightness(' + (1 + 0.25 * (1 - f)).toFixed(3) + ')'; st.clipPath = 'inset(0 ' + ((1 - (0.72 + 0.28 * ease(sub(s, .45, .7)))) * 100).toFixed(2) + '% ' + ((1 - (0.72 + 0.28 * ease(sub(s, .45, .7)))) * 100).toFixed(2) + '% 0 round 0)'; st.transform = ''; }
      else if (l.tipo === 'txt') { st.opacity = '1'; st.filter = ''; st.transform = ''; st.clipPath = 'inset(0 ' + ((1 - ease(sub(s, .15, .95))) * 100).toFixed(2) + '% 0 0)'; }
      else { const e = ease(sub(s, .35, .9)); st.opacity = String(e); st.clipPath = ''; st.filter = ''; st.transform = 'translate(' + ((1 - e) * 40).toFixed(1) + 'px,' + ((1 - e) * 24).toFixed(1) + 'px) scale(' + (0.92 + 0.08 * e).toFixed(4) + ')'; }
    }
    let ativos = 0;
    A.ag.forEach(a => {
      const p = pos(a, t), on = t < DUR - 1.4;
      const sx = p.tela ? p.x : p.x - scrollX, sy = p.tela ? p.y : p.y - y;
      a.dom.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px)'; a.dom.style.opacity = on ? '1' : String(1 - sub(t, DUR - 1.4, DUR - 0.9));
      const l = a.tarefas.find(k => t >= k.t0 && t <= k.t1 + 0.25);
      if (l && t <= l.t1 + 0.25) {
        ativos++;
        const s = sub(t, l.t0, l.t1), r = l.tipo === 'box' ? 0.72 + 0.28 * ease(sub(s, .45, .7)) : 1, d = l.tipo === 'box' ? ease(sub(s, 0, .45)) : 1;
        const w = l.w * r * d, h = l.h * r * d;
        a.q.style.display = s >= 1 ? 'none' : 'block'; a.q.style.left = l.x + 'px'; a.q.style.top = l.y + 'px'; a.q.style.width = Math.max(2, w) + 'px'; a.q.style.height = Math.max(2, h) + 'px';
        a.q.firstChild.textContent = (l.tipo === 'txt' ? 'Texto ' : l.tipo === 'img' ? 'Imagem ' : 'Moldura ') + Math.round(w) + ' × ' + Math.round(h);
        const okv = t > l.t1 && t < l.t1 + 0.25; a.ok.style.display = okv ? 'grid' : 'none'; if (okv) { a.ok.style.left = (l.x + l.w - 10) + 'px'; a.ok.style.top = (l.y - 10) + 'px'; }
      } else { a.q.style.display = 'none'; a.ok.style.display = 'none'; }
    });
    ui.n.textContent = feitas; ui.na.textContent = t < DUR - 2 ? A.ag.length : 0;
    ui.st.textContent = feitas === L.length ? '· pronto' : '';
    ui.pill.style.opacity = String(Math.min(sub(t, 0, .4), 1));
  }

  function inicia() {
    window.scrollTo(0, 0);
    if (GRAVAR) document.querySelectorAll('video').forEach(v => { try { v.removeAttribute('autoplay'); v.pause(); } catch (e) {} });
    L = camadas(); A = agenda(L); DUR = A.T; camArr = camera(); ui = montaUI();
    quadro(0); pronto = true;
    window.FCAgentes = { duracao: DUR, camadas: L.length, agentes: A.ag.length, seek: t => quadro(t), pronto: true };
    if (GRAVAR) return;
    t0Vivo = performance.now();
    const loop = () => { if (!pausado) quadro(((performance.now() - t0Vivo) / 1000) % (DUR + 1.5)); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    addEventListener('keydown', e => {
      if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
      if (e.key === 'r' || e.key === 'R') { t0Vivo = performance.now(); pausado = false; }
      if (e.key === ' ') { e.preventDefault(); if (pausado) { t0Vivo = performance.now() - tPausa; pausado = false; } else { tPausa = performance.now() - t0Vivo; pausado = true; } }
    });
  }
  const pronto0 = () => (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => new Promise(r => setTimeout(r, 300))).then(inicia);
  if (document.readyState === 'complete') pronto0(); else addEventListener('load', pronto0);
})();
