// PACOTE FUTURE TECH do motor SaaS. Engenharia reversa da promo do @mikedesignofficial (app de performance, 27/11/2026):
// preto absoluto com grade fina, neon com brilho, letras de matriz de pontos que se decodificam, linha de batimento,
// medidor em arco, gráfico que se traça, uma linha que se ramifica nas métricas, lista do time, nuvem de partículas
// formando a figura, palavra com aberração cromática, e o fim com batimento atravessando as letras e virando o logo.
// Tudo função pura de t. Recebe os utilitários do motor.js.
export function blocosFuturo(K) {
  const { W, H, U, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash, ser, limpo } = K;
  const NEON = M.neon || M.cor, BRANCO = M.tintaClara || '#EDEFF0', CINZA = 'rgba(237,239,240,.55)';
  const glowTxt = (cor, r = 14) => `0 0 ${r * U}px ${cor}, 0 0 ${r * 2.6 * U}px ${cor}66`;
  const glowFx = (cor, r = 8) => `drop-shadow(0 0 ${r * U}px ${cor}) drop-shadow(0 0 ${r * 2.4 * U}px ${cor}88)`;
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = (w, hh) => { const s = document.createElementNS(svgNS, 'svg'); s.setAttribute('width', w); s.setAttribute('height', hh); s.setAttribute('viewBox', `0 0 ${w} ${hh}`); s.style.position = 'absolute'; s.style.overflow = 'visible'; return s; };
  const el$ = (tag, at, pai) => { const e = document.createElementNS(svgNS, tag); for (const k in at) e.setAttribute(k, at[k]); pai && pai.appendChild(e); return e; };
  const cena = () => h(`<div class="cena"></div>`);
  const tela = (el) => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.cssText = 'position:absolute;left:0;top:0'; el.appendChild(c); return c; };

  // ---------- letras em matriz de pontos (LED) ----------
  const cacheBits = {};
  function bits(ch) {                // pontos acesos de uma letra numa grade de 7x11, normalizados pela altura
    if (cacheBits[ch]) return cacheBits[ch];
    const c = document.createElement('canvas'); c.width = 14; c.height = 16; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.font = '600 14px Inter'; g.textBaseline = 'alphabetic'; g.fillText(ch, 1, 13);
    const d = g.getImageData(0, 0, 14, 16).data, pts = [];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 14; x++) if (d[(y * 14 + x) * 4 + 3] > 110) pts.push([x / 16, y / 16]);
    return (cacheBits[ch] = pts);
  }
  const AZ = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function letraPontos(g, ch, x, y, tam, cor, alfa = 1) {   // x,y = canto de cima da letra; tam = altura da letra
    const s = tam / 16 * 0.78; g.globalAlpha = alfa; g.fillStyle = cor;
    for (const [px_, py_] of bits(ch)) g.fillRect(x + px_ * tam, y + py_ * tam, s, s);
    g.globalAlpha = 1;
  }

  const B = {};
  // decode: palavras que se decodificam. modo 'embaralhar' (letras trocam até travar, em ordem aleatória) ou 'espalhar' (letras de pontos vêm de todo o quadro)
  B.decode = (c) => {
    const el = cena(), cv = tela(el), g = cv.getContext('2d'), pals = (c.palavras || [c.texto]).map(limpo), dW = c.dur / pals.length;
    const tam = (c.tamanho || 96) * U, peso = c.peso || 500, cor = c.cor || BRANCO, modo = c.modo || 'embaralhar';
    cv.style.filter = glowFx(cor === BRANCO ? '#ffffff' : cor, 3);
    const linha = h(`<div class="abs" style="left:0;top:${(c.y ?? 0.5) * H - tam * 0.62}px;width:${W}px;text-align:center;font:${peso} ${tam}px ${c.fonte || 'Inter'};letter-spacing:-0.02em;color:${cor};white-space:nowrap;text-shadow:${glowTxt(cor === BRANCO ? 'rgba(255,255,255,.5)' : cor, 6)}"></div>`); el.appendChild(linha);
    const words = pals.map((w, k) => { const d = h(`<div style="position:absolute;left:0;right:0;top:0;display:none">${[...w].map((ch) => `<span style="display:inline-block;white-space:pre">${ch}</span>`).join('')}</div>`); linha.appendChild(d); return d; });
    pals.forEach((w, k) => { const n = [...w].length; for (let i = 0; i < n; i += 2) ev(c.ini + k * dW + 0.08 + i * 0.045, 'decode', 0.6); });
    return { el, update(lt) {
      g.clearRect(0, 0, W, H); const k = clamp(Math.floor(lt / dW), 0, pals.length - 1), lw = lt - k * dW, w = [...pals[k]], d = words[k];
      words.forEach((x, j) => (x.style.display = j === k ? 'block' : 'none'));
      const spans = [...d.children], ordem = w.map((_, i) => i).sort((a, b) => hash(a * 7.1 + k) - hash(b * 7.1 + k));
      const sai = seg(lw, dW - 0.28, dW - 0.02);
      w.forEach((ch, i) => {
        const r = spans[i].getBoundingClientRect(), li = modo === 'espalhar' ? 0.55 + i * 0.03 : 0.1 + ordem.indexOf(i) * Math.min(0.07, (dW * 0.45) / w.length);
        const trava = lw >= li, topo = r.top + tam * 0.18;
        if (!trava && ch !== ' ') {
          const troca = AZ[Math.floor(hash(Math.floor(lt * 20) + i * 13.7 + k) * AZ.length)];
          if (modo === 'espalhar') { const e = expoOut(seg(lw, 0.02 + i * 0.03, li)), x0 = hash(i * 3.3 + k) * W, y0 = hash(i * 5.7 + k) * H, s0 = 0.6 + hash(i + 9) * 1.2;
            letraPontos(g, hash(Math.floor(lt * 12) + i) < 0.5 ? ch : troca, lerp(x0, r.left, e), lerp(y0, topo, e), tam * lerp(s0, 0.82, e), BRANCO, 0.35 + 0.65 * seg(lw, 0, 0.15)); }
          else if (lw > li - 0.35) letraPontos(g, troca, r.left, topo, tam * 0.82, BRANCO, 0.55 + 0.45 * hash(Math.floor(lt * 30) + i));
        }
        const flash = trava ? Math.exp(-(lw - li) / 0.08) : 0;
        spans[i].style.opacity = trava ? (1 - sai) : 0; spans[i].style.filter = flash > 0.05 ? `brightness(${1 + 1.5 * flash})` : 'none';
        if (sai > 0 && ch !== ' ' && hash(i * 1.7 + Math.floor(lt * 24)) < sai) letraPontos(g, ch, r.left + (hash(i) - 0.5) * 30 * sai, topo - 20 * sai * U, tam * 0.82, BRANCO, (1 - sai) * 0.8);
      });
      tf(linha, { s: 1 + 0.03 * seg(lt, 0, c.dur) });
    } };
  };

  // brilho: palavra com aberração cromática e brilho (every morning); 'anel' acende um círculo em volta (one view)
  B.brilho = (c) => {
    const el = cena(), tam = (c.tamanho || 120) * U, cor = c.cor || NEON, txt = ser(c.texto);
    const cx = h(`<div class="centro"></div>`); el.appendChild(cx);
    const est = `position:absolute;white-space:nowrap;font:${c.peso || 700} ${tam}px ${c.fonte || 'InterDisplay'};letter-spacing:-0.03em;mix-blend-mode:screen`;
    const azul = h(`<div style="${est};color:#2bd9ff">${txt}</div>`), verde = h(`<div style="${est};color:${cor}">${txt}</div>`), branco = h(`<div style="${est};color:#fff;text-shadow:${glowTxt(cor, 10)}">${txt}</div>`);
    cx.append(azul, verde, branco);
    let anel = null; if (c.anel) { anel = h(`<div class="abs" style="border-radius:50%;border:${1.5 * U}px solid ${cor}55;box-shadow:0 0 ${30 * U}px ${cor}33, inset 0 0 ${30 * U}px ${cor}22"></div>`); cx.appendChild(anel); }
    ev(c.ini, 'linha', 0.8); ev(c.ini + 0.05, 'pop', 0.6);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.5)), sai = seg(lt, c.dur - 0.3, c.dur), dx = (16 * (1 - e) + 2 + 10 * sai) * U, w = branco.offsetWidth, hh = branco.offsetHeight;
      tf(azul, { x: -w / 2 - dx, y: -hh / 2, o: 0.85 * (1 - sai) }); tf(verde, { x: -w / 2 + dx, y: -hh / 2, o: 0.9 * (1 - sai) }); tf(branco, { x: -w / 2, y: -hh / 2, o: e * (1 - sai), blur: 10 * (1 - e) + 8 * sai });
      if (anel) { const R = lerp(w * 0.3, w * 0.75, expoOut(seg(lt, 0.2, 1.2))); anel.style.width = anel.style.height = 2 * R + 'px'; tf(anel, { x: -R, y: -R, o: seg(lt, 0.2, 0.5) * (1 - sai) }); }
      tf(cx, { x: W / 2, y: H / 2, s: lerp(1.15, 1, e) + 0.04 * seg(lt, 0.5, c.dur) });
    } };
  };

  // pulso: linha de batimento que atravessa a tela (ou desenha um batimento no centro)
  B.pulso = (c) => {
    const el = cena(), cor = c.cor || NEON, s = svg(W, H); el.appendChild(s); s.style.filter = glowFx(cor, 4);
    const y0 = (c.y ?? 0.5) * H, A = (c.altura || 230) * U, per = (c.periodo || 0.42) * W, pts = [];
    for (let x = -40; x <= W + 40; x += 3) { const f = ((x % per) + per) % per / per; let y = 0;
      if (f > 0.40 && f < 0.44) y = -0.12 * Math.sin((f - 0.40) / 0.04 * Math.PI);
      else if (f > 0.47 && f < 0.49) y = 0.18 * ((f - 0.47) / 0.02); else if (f > 0.49 && f < 0.52) y = 0.18 - 1.18 * ((f - 0.49) / 0.03);
      else if (f > 0.52 && f < 0.55) y = -1.0 + 1.3 * ((f - 0.52) / 0.03); else if (f > 0.55 && f < 0.57) y = 0.3 - 0.3 * ((f - 0.55) / 0.02);
      else if (f > 0.62 && f < 0.72) y = -0.2 * Math.sin((f - 0.62) / 0.10 * Math.PI);
      pts.push([x, y0 + y * A]); }
    const p = el$('path', { fill: 'none', stroke: cor, 'stroke-width': 3.2 * U, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
    const cab = el$('circle', { r: 6 * U, fill: '#fff' }, s);
    const ida = c.ida || c.dur * 0.85, rastro = (c.rastro || 0.55) * W;
    for (let x = per * 0.5; x < W; x += per) ev(c.ini + (x + 40) / (W + 80) * ida, 'pulso', 1);
    return { el, update(lt) {
      const cabX = lerp(-40, W + 40, seg(lt, 0, ida)), vis = pts.filter(([x]) => x <= cabX && x >= cabX - rastro);
      p.setAttribute('d', vis.length ? 'M' + vis.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') : '');
      const last = vis.at(-1) || [-99, y0]; cab.setAttribute('cx', last[0]); cab.setAttribute('cy', last[1]); cab.style.opacity = lt < ida ? 1 : 0;
      p.style.opacity = 1 - seg(lt, c.dur - 0.25, c.dur);
    } };
  };

  // medidor: arco que corre até o valor, número contando, legenda; dentro de um celular escuro (opcional) com mini gráfico
  B.medidor = (c) => {
    const el = cena(), cor = c.cor || NEON, fone = c.telefone !== false, fw = 400 * U, fh = 820 * U, R = (fone ? 130 : 220) * U;
    const cx = h(`<div class="centro"></div>`); el.appendChild(cx);
    const caixa = h(`<div class="abs" style="left:${-fw / 2}px;top:${-fh / 2}px;width:${fw}px;height:${fh}px;border-radius:${56 * U}px;background:${fone ? '#0c0d10' : 'transparent'};${fone ? `box-shadow:0 0 0 ${2 * U}px #1d1f25, 0 40px 120px rgba(0,0,0,.6)` : ''};overflow:hidden;color:${BRANCO};font-family:Inter"></div>`); cx.appendChild(caixa);
    if (fone) caixa.appendChild(h(`<div><div style="display:flex;justify-content:space-between;padding:${22 * U}px ${34 * U}px;font:600 ${17 * U}px Inter">9:41<span>▮▮ ◔ ▬</span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0 ${28 * U}px">${M.marcaImg ? `<img src="${M.marcaImg}" style="width:${38 * U}px;height:${38 * U}px;border-radius:50%">` : '<span></span>'}<div style="text-align:center;font:600 ${16 * U}px Inter">${c.cabecalho || 'Hoje'}<div style="font:400 ${12 * U}px Inter;opacity:.5">${c.data || '27 nov'}</div></div><span style="opacity:.6;font-size:${20 * U}px">◌</span></div></div>`));
    const sz = R * 2 + 40 * U, s = svg(sz, sz); s.style.left = fw / 2 - sz / 2 + 'px'; s.style.top = (fone ? 150 * U : fh / 2 - sz / 2) + 'px'; caixa.appendChild(s);
    const a0 = Math.PI * 1.15, a1 = -Math.PI * 0.15, arco = (k) => { const a = lerp(a0, a1, k); return [sz / 2 + R * Math.cos(a), sz / 2 - R * Math.sin(a)]; };
    const d = Array.from({ length: 61 }, (_, i) => arco(i / 60)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
    el$('path', { d, fill: 'none', stroke: '#ffffff18', 'stroke-width': 7 * U, 'stroke-linecap': 'round' }, s);
    const val = el$('path', { d, fill: 'none', stroke: cor, 'stroke-width': 7 * U, 'stroke-linecap': 'round', pathLength: 100 }, s); val.style.filter = glowFx(cor, 3);
    const ponta = el$('circle', { r: 7 * U, fill: '#fff' }, s); ponta.style.filter = glowFx(cor, 4);
    const num = h(`<div class="abs" style="left:0;width:${fw}px;top:${(fone ? 150 * U : fh / 2 - sz / 2) + sz / 2 - R * 0.42}px;text-align:center;font:500 ${R * 0.62}px InterDisplay;letter-spacing:-0.03em"><span class="n"></span></div>`); caixa.appendChild(num);
    caixa.appendChild(h(`<div class="abs" style="left:0;width:${fw}px;top:${(fone ? 150 * U : fh / 2 - sz / 2) + sz / 2 + R * 0.28}px;text-align:center"><div style="font:600 ${R * 0.13}px Inter">${c.legenda || ''}</div><div style="font:400 ${R * 0.1}px Inter;opacity:.5;margin-top:${6 * U}px">${c.sub || ''}</div></div>`));
    if (fone) { const gw = fw - 60 * U, gh = 170 * U, top = 520 * U, box = h(`<div class="abs" style="left:${30 * U}px;top:${top}px;width:${gw}px;height:${gh}px;border-radius:${22 * U}px;background:#15171c"><div style="display:flex;justify-content:space-between;padding:${16 * U}px ${18 * U}px;font:600 ${15 * U}px Inter">${c.tituloGrafico || 'Tendência'}<span style="opacity:.6;font-weight:500">${c.media || ''}</span></div></div>`); caixa.appendChild(box);
      const vs = c.valores || [62, 70, 66, 74, 80], ms = svg(gw - 40 * U, 70 * U); ms.style.left = 20 * U + 'px'; ms.style.top = 70 * U + 'px'; box.appendChild(ms);
      const P = vs.map((v, i) => [i / (vs.length - 1) * (gw - 40 * U), 70 * U - (v - Math.min(...vs) + 4) / (Math.max(...vs) - Math.min(...vs) + 8) * 60 * U]);
      const ml = el$('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(''), fill: 'none', stroke: cor, 'stroke-width': 2.5 * U, pathLength: 100 }, ms);
      P.forEach(([x, y]) => el$('circle', { cx: x, cy: y, r: 4 * U, fill: '#0c0d10', stroke: cor, 'stroke-width': 2 * U }, ms)); caixa._ml = ml; }
    const vmax = c.max || 100, v = c.valor ?? 84, dur = Math.min(1.4, c.dur * 0.5);
    ev(c.ini, 'linha', 0.9); for (let k = 0; k < 10; k++) ev(c.ini + 0.15 + (k / 10) * dur, 'ponto', 0.3); ev(c.ini + 0.15 + dur, 'pop', 0.9);
    return { el, update(lt) {
      const e = expoOut(seg(lt, 0, 0.45)), k = expoOut(seg(lt, 0.15, 0.15 + dur)), frac = (v / vmax) * k;
      val.setAttribute('stroke-dasharray', `${(frac * 100).toFixed(2)} 200`); const [px_, py_] = arco(frac); ponta.setAttribute('cx', px_); ponta.setAttribute('cy', py_);
      num.querySelector('.n').textContent = Math.round(v * k);
      if (caixa._ml) caixa._ml.setAttribute('stroke-dasharray', `${(100 * expoOut(seg(lt, 0.5, 1.4))).toFixed(1)} 200`);
      tf(cx, { x: W / 2, y: H / 2 + (1 - e) * 80 * U, s: (0.92 + 0.08 * e) * (1 + 0.04 * seg(lt, 0.5, c.dur)), o: e, rx: lerp(8, 0, e) });
    } };
  };

  // grafico: linha que se traça, pontos que acendem com o valor em cima, rótulos embaixo
  B.grafico = (c) => {
    const el = cena(), cor = c.cor || NEON, vs = c.valores || [68, 80, 72, 82, 72], rs = c.rotulos || vs.map((_, i) => `#${i + 1}`), gw = W * 0.62, gh = H * 0.3;
    const cx = h(`<div class="centro"></div>`); el.appendChild(cx); const s = svg(gw, gh); s.style.left = -gw / 2 + 'px'; s.style.top = -gh / 2 + 'px'; cx.appendChild(s);
    const mn = Math.min(...vs), mx = Math.max(...vs), P = vs.map((v, i) => [i / (vs.length - 1) * gw, gh - (v - mn + (mx - mn) * 0.15) / ((mx - mn) * 1.3 || 1) * gh]);
    const ln = el$('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(''), fill: 'none', stroke: cor, 'stroke-width': 3.5 * U, 'stroke-linejoin': 'round', pathLength: 100 }, s); ln.style.filter = glowFx(cor, 4);
    const pontos = P.map(([x, y], i) => { const g = el$('g', {}, s); el$('circle', { cx: x, cy: y, r: 7 * U, fill: '#050506', stroke: cor, 'stroke-width': 3 * U }, g);
      const tv = el$('text', { x, y: y - 22 * U, fill: BRANCO, 'font-size': 26 * U, 'font-family': 'Inter', 'font-weight': 600, 'text-anchor': 'middle' }, g); tv.textContent = vs[i];
      const tr = el$('text', { x, y: gh + 46 * U, fill: CINZA, 'font-size': 22 * U, 'font-family': 'Inter', 'text-anchor': 'middle' }, g); tr.textContent = rs[i]; return g; });
    const traca = Math.min(c.dur * 0.7, 1.6); P.forEach((_, i) => ev(c.ini + 0.2 + (i / (P.length - 1)) * traca, 'ponto', 0.8)); ev(c.ini + 0.1, 'linha', 0.7);
    return { el, update(lt) {
      const k = inOut(seg(lt, 0.2, 0.2 + traca)); ln.setAttribute('stroke-dasharray', `${(k * 100).toFixed(2)} 200`);
      pontos.forEach((g, i) => { const t0 = (i / (P.length - 1)); const a = seg(k, t0 - 0.001, t0 + 0.08); g.style.opacity = a; });
      tf(cx, { x: W / 2, y: H / 2, s: 1 + 0.05 * seg(lt, 0, c.dur), o: 1 - seg(lt, c.dur - 0.25, c.dur) });
    } };
  };

  // ramos: uma linha chega da esquerda e se divide em N ramos, cada um acende uma linha de métrica (Recovery / Sleep / Activity)
  B.ramos = (c) => {
    const el = cena(), cor = c.cor || NEON, L = c.linhas || [], n = L.length, s = svg(W, H); el.appendChild(s);
    const yC = H / 2, xs = W * 0.2, xr = W * 0.33, dy = Math.min(190 * U, H * 0.7 / Math.max(1, n - 1)), ys = L.map((_, i) => yC + (i - (n - 1) / 2) * dy);
    const tronco = el$('path', { d: `M-20,${yC} L${xs},${yC}`, stroke: cor, 'stroke-width': 3 * U, fill: 'none', pathLength: 100 }, s); tronco.style.filter = glowFx(cor, 4);
    const galhos = ys.map((y) => { const p = el$('path', { d: `M${xs},${yC} C${xs + (xr - xs) * 0.55},${yC} ${xs + (xr - xs) * 0.45},${y} ${xr},${y}`, stroke: cor, 'stroke-width': 3 * U, fill: 'none', pathLength: 100 }, s); p.style.filter = glowFx(cor, 4); return p; });
    const rows = L.map((r, i) => { const d = h(`<div class="abs" style="left:${xr + 30 * U}px;top:${ys[i] - 48 * U}px;width:${W * 0.58}px;height:${96 * U}px;display:flex;align-items:center;gap:${24 * U}px;color:${BRANCO};font-family:Inter">
        ${r.imagem ? `<img src="${r.imagem}" style="width:${78 * U}px;height:${78 * U}px;border-radius:${20 * U}px;box-shadow:0 0 ${20 * U}px ${(r.cor || cor)}55">` : `<div style="width:${70 * U}px;height:${70 * U}px;border-radius:50%;border:2px solid ${cor}"></div>`}
        <div style="flex:1"><div style="display:flex;align-items:baseline;gap:${18 * U}px"><span style="font:600 ${44 * U}px Inter;letter-spacing:-0.02em">${r.titulo}</span>${r.status ? `<span style="font:500 ${26 * U}px Inter;color:${r.statusCor || '#ff3b5c'}">${r.status}</span>` : ''}</div>
        <div style="font:400 ${30 * U}px Inter;opacity:.65;margin-top:${4 * U}px">${r.sub || ''}</div></div>
        <div style="font:600 ${44 * U}px InterDisplay;color:${BRANCO}">${r.valor || ''}</div></div>`); el.appendChild(d); return d; });
    ev(c.ini, 'linha', 1); ys.forEach((_, i) => { ev(c.ini + 0.45 + i * 0.22, 'linha', 0.5); ev(c.ini + 0.75 + i * 0.22, 'pop', 0.6); });
    return { el, update(lt) {
      tronco.setAttribute('stroke-dasharray', `${(100 * expoOut(seg(lt, 0, 0.45))).toFixed(1)} 200`);
      galhos.forEach((p, i) => p.setAttribute('stroke-dasharray', `${(100 * expoOut(seg(lt, 0.4 + i * 0.22, 0.8 + i * 0.22))).toFixed(1)} 200`));
      rows.forEach((d, i) => { const a = expoOut(seg(lt, 0.7 + i * 0.22, 1.1 + i * 0.22)); tf(d, { x: (1 - a) * 40 * U, o: a, blur: (1 - a) * 6 }); });
      tf(el, { s: 1 + 0.04 * seg(lt, 0, c.dur), o: 1 - seg(lt, c.dur - 0.25, c.dur) });
    } };
  };

  // lista: o time em linhas (avatar, nome, função, status colorido, número), entrando em cascata e subindo devagar
  B.lista = (c) => {
    const el = cena(), L = c.linhas || [], rh = 112 * U, w = W * 0.62;
    const cx = h(`<div class="abs" style="left:${(W - w) / 2}px;top:0;width:${w}px;height:${H}px;-webkit-mask-image:linear-gradient(transparent 0%,#000 18%,#000 82%,transparent 100%)"></div>`); el.appendChild(cx);
    const inner = h(`<div class="abs" style="left:0;top:0;width:${w}px"></div>`); cx.appendChild(inner);
    const rows = L.map((r, i) => { const d = h(`<div class="abs" style="left:0;top:${i * rh}px;width:${w}px;height:${rh}px;display:flex;align-items:center;gap:${22 * U}px;color:${BRANCO};font-family:Inter;border-bottom:1px solid #ffffff12">
        ${r.imagem ? `<img src="${r.imagem}" style="width:${70 * U}px;height:${70 * U}px;border-radius:50%">` : ''}
        <div style="flex:1"><div style="font:600 ${32 * U}px Inter">${r.titulo}</div><div style="font:400 ${24 * U}px Inter;opacity:.5">${r.sub || ''}</div></div>
        <span style="font:500 ${24 * U}px Inter;color:${r.statusCor || M.cor}">${r.status || ''}</span>
        <span style="font:600 ${32 * U}px InterDisplay;min-width:${80 * U}px;text-align:right">${r.valor ?? ''}</span><span style="opacity:.5;font-size:${20 * U}px">▸</span></div>`); inner.appendChild(d); return d; });
    L.forEach((_, i) => { if (i % 2 === 0) ev(c.ini + 0.1 + i * 0.12, 'ponto', 0.5); });
    const alt = L.length * rh;
    return { el, update(lt) {
      rows.forEach((d, i) => { const a = expoOut(seg(lt, 0.1 + i * 0.12, 0.55 + i * 0.12)); tf(d, { x: (1 - a) * 60 * U, o: a }); });
      tf(inner, { y: H * 0.62 - lerp(0, alt * 0.55, inOut(seg(lt, 0, c.dur))) });
      tf(cx, { o: 1 - seg(lt, c.dur - 0.25, c.dur) });
    } };
  };

  // particulas: chuva de pontos ao fundo + nuvem que se junta formando a figura (imagem da marca), com a palavra por cima
  B.particulas = (c) => {
    const el = cena(), cv = tela(el), g = cv.getContext('2d'), cor = c.cor || NEON; cv.style.filter = glowFx(cor, 2);
    const img = new Image(); img.src = c.imagem || M.marcaImg; const alvo = []; let pronto = false;
    img.onload = () => { const S = 150, o = document.createElement('canvas'); o.width = o.height = S; const q = o.getContext('2d'); q.drawImage(img, 0, 0, S, S); const d = q.getImageData(0, 0, S, S).data;
      for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) { const i = (y * S + x) * 4, lum = (d[i] + d[i + 1] + d[i + 2]) / 765, verde = d[i + 1] > d[i] * 1.25 && d[i + 1] > 120;
        if (d[i + 3] > 120 && (lum < (c.limiar ?? 0.42) || verde)) alvo.push([x / S - 0.5, y / S - 0.5, verde]); }
      pronto = true; };
    const N = 2600, tamF = (c.escala || 0.62) * H, chuva = 380, texto = c.texto ? B.brilho({ ...c, texto: c.texto, anel: false, ini: c.ini + (c.textoEm ?? 1.2), dur: c.dur - (c.textoEm ?? 1.2), tamanho: c.tamanhoTexto || 130 }) : null;
    if (texto) el.appendChild(texto.el.firstChild);
    ev(c.ini, 'linha', 1); ev(c.ini + 0.4, 'whoosh', 0.7);
    return { el, update(lt) {
      g.clearRect(0, 0, W, H);
      for (let i = 0; i < chuva; i++) { const x = Math.floor(hash(i) * 48) / 48 * W + 6, y = ((hash(i + 0.5) * H + lt * (40 + hash(i + 2) * 120) * U) % (H + 40)) - 20; g.globalAlpha = 0.15 + 0.5 * hash(i + 7); g.fillStyle = '#cfe8ff'; g.fillRect(x, y, 2.4 * U, (4 + hash(i + 3) * 10) * U); }
      if (pronto) {
        for (let i = 0; i < N; i++) { const a = alvo[i % alvo.length], st = 0.05 + hash(i * 1.3) * 0.9, e = expoOut(seg(lt, st, st + 1.1));
          const x0 = W / 2 + (hash(i * 2.1) - 0.5) * W * 1.4, y0 = H / 2 + (hash(i * 3.7) - 0.5) * H * 1.4, j = (hash(i + Math.floor(lt * 10)) - 0.5) * 2 * U;
          const x = lerp(x0, W / 2 + a[0] * tamF, e) + j, y = lerp(y0, H * 0.46 + a[1] * tamF, e) + j;
          g.globalAlpha = (0.25 + 0.75 * e) * (0.6 + 0.4 * hash(i + 11)); g.fillStyle = a[2] ? cor : '#e8f0ff'; g.fillRect(x, y, 2.6 * U, 2.6 * U); }
      }
      g.globalAlpha = 1; if (texto) texto.update(lt - (c.textoEm ?? 1.2));
      tf(cv, { s: 1 + 0.05 * seg(lt, 0, c.dur), o: 1 - seg(lt, c.dur - 0.3, c.dur) });
    } };
  };

  // fim: letras espaçadas com um batimento por cima (p e a k), que se juntam; depois tudo vira o logo com brilho
  B.fim = (c) => {
    const el = cena(), cor = c.cor || NEON, txt = c.texto || M.nome.toLowerCase(), tam = (c.tamanho || 78) * U;
    const pal = h(`<div class="abs" style="left:0;width:${W}px;top:${H / 2 - tam * 0.2}px;text-align:center;font:500 ${tam}px Inter;color:${cor};text-shadow:${glowTxt(cor, 8)};white-space:nowrap">${txt}</div>`); el.appendChild(pal);
    const s = svg(W, H); el.appendChild(s); s.style.filter = glowFx(cor, 3);
    const lin = el$('path', { fill: 'none', stroke: cor, 'stroke-width': 3 * U, 'stroke-linejoin': 'round', pathLength: 100 }, s);
    const yb = H / 2 - tam * 0.55, wl = 260 * U, x0 = W / 2 - wl / 2;
    lin.setAttribute('d', `M${x0},${yb} L${W / 2 - 40 * U},${yb} L${W / 2 - 24 * U},${yb + 12 * U} L${W / 2 - 8 * U},${yb - 70 * U} L${W / 2 + 10 * U},${yb + 30 * U} L${W / 2 + 24 * U},${yb} L${x0 + wl},${yb}`);
    const logo = h(`<div class="centro" style="text-align:center"><div class="m" style="display:inline-block">${M.marcaImg ? `<img src="${M.marcaImg}" style="width:${230 * U}px;height:${230 * U}px;display:block">` : ''}</div>
      <div style="font:${M.pesoLogo || 800} ${110 * U}px ${M.fonteLogo || 'InterDisplay'};color:${BRANCO};letter-spacing:-0.03em;margin-top:${10 * U}px">${M.nome}</div>
      ${c.tagline ? `<div style="font:500 ${34 * U}px Inter;color:${CINZA};margin-top:${12 * U}px">${ser(c.tagline)}</div>` : ''}</div>`); el.appendChild(logo);
    const tLogo = c.logoEm ?? c.dur * 0.42; ev(c.ini, 'pulso', 1); ev(c.ini + 0.9, 'pulso', 0.8); ev(c.ini + tLogo, 'impacto', 1);
    return { el, update(lt) {
      const junta = inOut(seg(lt, 0.2, 1.4)); pal.style.letterSpacing = `${lerp(0.9, -0.02, junta)}em`;
      lin.setAttribute('stroke-dasharray', `${(100 * seg(lt, 0.1, 0.8)).toFixed(1)} 200`);
      const some = seg(lt, tLogo - 0.25, tLogo); pal.style.opacity = s.style.opacity = 1 - some;
      const e = seg(lt, tLogo, tLogo + 0.6), m = logo.querySelector('.m');
      tf(m, { s: backOut(e, 1.8), blur: (1 - e) * 20 }); m.style.filter = `${(1 - e) > 0.02 ? `blur(${(1 - e) * 20}px) ` : ''}drop-shadow(0 0 ${lerp(60, 18, e) * U}px ${cor}99)`;
      [...logo.children].slice(1).forEach((d, i) => tf(d, { y: (1 - expoOut(seg(lt, tLogo + 0.3 + i * 0.2, tLogo + 0.9 + i * 0.2))) * 30 * U, o: seg(lt, tLogo + 0.3 + i * 0.2, tLogo + 0.6 + i * 0.2) }));
      tf(logo, { x: W / 2 - logo.offsetWidth / 2, y: H / 2 - logo.offsetHeight / 2, o: seg(lt, tLogo - 0.05, tLogo + 0.1), s: 1 + 0.03 * seg(lt, tLogo, c.dur) });
    } };
  };
  return B;
}
