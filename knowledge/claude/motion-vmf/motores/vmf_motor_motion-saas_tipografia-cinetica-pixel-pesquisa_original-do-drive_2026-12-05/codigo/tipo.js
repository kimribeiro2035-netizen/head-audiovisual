// PACOTE "TIPOGRAFIA CINÉTICA" do motor SaaS. Engenharia reversa de um vídeo de tipografia cinética (Pinterest, 27/11/2026, 18 s, ~130 BPM):
// papel claro e tinta preta; letra serifada itálica + objeto 3D no lugar de uma letra; área de trabalho com pastas, fotos com contador
// e palavra selecionada; letras de fontes misturadas que trocam até travar; contas pretas com letras; anéis de frase girando em volta
// de um objeto; palavra que sai do pixel com lupa; chaves { } com objetos trocando; palavra fatiada (glitch); quadro preto com um
// caractere; blocos invertidos preto/branco; letras gigantes em arco; teclas de teclado 3D; etiquetas de nome empilhando; créditos.
// Tudo função pura de t (tempo local da cena). Recebe os utilitários do motor.js.
export function blocosTipo(K) {
  const { W, H, U, M, ev, h, tf, seg, lerp, clamp, expoOut, backOut, inOut, hash } = K;
  const TINTA = M.tinta || '#111111', PAPEL = M.papel || '#F3F2F4', AZUL = M.corSelecao || '#3B82F6', PASTA = M.corPasta || '#7CC3F2';
  const FONTES = M.fontesMistura || ["italic 700 1em Bodoni", "italic 400 1.05em InstSerif", "700 .82em Pixel", "700 .9em Mono", "900 1em InterDisplay", "400 1.05em Anton", "400 1em DMSerifReta", "400 .95em Archivo"];
  const SANS = M.fonteTipo || 'InterDisplay';
  const cena = () => h(`<div class="cena"></div>`);
  const centro = (el, x = W / 2, y = H / 2, extra = {}) => tf(el, { x: x - el.offsetWidth / 2, y: y - el.offsetHeight / 2, ...extra });
  const pastaSVG = (w) => `<svg width="${w}" height="${w * 0.78}" viewBox="0 0 100 78"><path d="M4 10 Q4 4 10 4 L36 4 Q40 4 42 8 L45 13 L90 13 Q96 13 96 19 L96 70 Q96 76 90 76 L10 76 Q4 76 4 70 Z" fill="${PASTA}"/><path d="M4 24 Q4 19 10 19 L90 19 Q96 19 96 25 L96 70 Q96 76 90 76 L10 76 Q4 76 4 70 Z" fill="#9AD3F7"/></svg>`;
  const tecla = (txt, s) => `<div style="width:${s}px;height:${s}px;border-radius:${s * 0.18}px;background:linear-gradient(160deg,#ffffff,#e4e4e8 60%,#c9c9cf);box-shadow:inset 0 ${-s * 0.08}px 0 #b9b9c0,inset 0 ${s * 0.03}px 0 #fff,0 ${s * 0.12}px ${s * 0.25}px rgba(0,0,0,.25);display:flex;align-items:flex-start;justify-content:flex-start;padding:${s * 0.14}px ${s * 0.18}px;box-sizing:border-box;font:600 ${s * 0.34}px Inter;color:#333">${txt}</div>`;
  const B = {};

  // objeto: peças em linha (texto em fontes diferentes e imagens no lugar de letras) entram uma a uma; o objeto gira
  B.objeto = (c) => {
    const el = cena(), tam = (c.tamanho || 260) * U;
    const linha = h(`<div class="abs" style="left:0;top:0;display:flex;align-items:center;white-space:nowrap;color:${TINTA};font-size:${tam}px;line-height:1"></div>`); el.appendChild(linha);
    const ps = c.pecas.map((p) => { const d = p.img ? h(`<div style="display:inline-block;padding:0 ${tam * 0.04}px"><img src="${p.img}" style="height:${tam * (p.tam || 0.9)}px;display:block;filter:drop-shadow(0 ${tam * 0.06}px ${tam * 0.1}px rgba(0,0,0,.3))"></div>`)
      : h(`<div style="display:inline-block;font:${p.fonte || FONTES[0]};letter-spacing:-0.02em">${p.t}</div>`); linha.appendChild(d); return d; });
    const passo = c.passo ?? Math.min(0.35, (c.dur * 0.6) / ps.length);
    c.pecas.forEach((p, i) => ev(c.ini + i * passo, p.img ? 'impacto' : 'pop', p.img ? 0.6 : 0.7));
    return { el, update(lt) {
      ps.forEach((d, i) => { const k = seg(lt, i * passo, i * passo + 0.35), img = c.pecas[i].img;
        d.style.display = lt >= i * passo ? 'inline-block' : 'none';
        tf(d, img ? { s: backOut(k, 2.2), ry: lerp(-120, 0, expoOut(k)) + 14 * Math.sin(lt * 2.2), rz: -14 * (1 - expoOut(k)) + 4 * Math.sin(lt * 1.7) } : { s: 0.6 + 0.4 * backOut(k, 2), y: (1 - expoOut(k)) * 40 * U, blur: (1 - k) * 8 }); });
      centro(linha, W / 2, H * (c.y ?? 0.5), { s: lerp(1, c.encolhe ?? 0.75, inOut(seg(lt, ps.length * passo, c.dur))) });
    } };
  };

  // mesa: área de trabalho com pastas e fotos com contador; a palavra é digitada e fica selecionada (caixa azul com alças)
  B.mesa = (c) => {
    const el = cena(), n = c.n || 12, fotos = c.fotos || [], tam = (c.tamanho || 96) * U;
    const itens = [...Array(n)].map((_, i) => { const foto = i % 3 === 0 && fotos.length, s = (foto ? 160 : 170 + hash(i) * 80) * U;
      const d = h(foto ? `<div class="abs" style="left:0;top:0"><img src="${fotos[i % fotos.length]}" style="width:${s}px;height:${s}px;object-fit:cover;border-radius:${10 * U}px;box-shadow:0 8px 20px rgba(0,0,0,.18)"><div class="badge" style="position:absolute;right:${-12 * U}px;top:${-12 * U}px;min-width:${40 * U}px;height:${40 * U}px;border-radius:999px;background:#222;color:#fff;font:600 ${20 * U}px Inter;display:flex;align-items:center;justify-content:center;padding:0 ${8 * U}px">1</div></div>` : `<div class="abs" style="left:0;top:0">${pastaSVG(s)}</div>`);
      el.appendChild(d); const gc = 3, gr = Math.ceil(n / gc), gx = i % gc, gy = Math.floor(i / gc); return { d, foto, x: ((gx + 0.2 + 0.6 * hash(i * 3.7)) / gc) * W * 0.9 + W * 0.02, y: ((gy + 0.2 + 0.6 * hash(i * 5.9)) / gr) * H * 0.9 + H * 0.03, z: hash(i * 1.3) }; });
    itens.forEach((it) => { const dx = it.x - W / 2, dy = it.y - H / 2; if (Math.abs(dx) < W * 0.28 && Math.abs(dy) < H * 0.08) it.y += (dy < 0 ? -1 : 1) * H * 0.14; });
    const pal = h(`<div class="abs" style="left:0;top:0;font:700 ${tam}px ${SANS};letter-spacing:-0.02em;color:${TINTA};white-space:nowrap"><div class="sel abs" style="left:${-6 * U}px;top:${-2 * U}px;bottom:${-2 * U}px;background:${AZUL}44"></div><span class="t" style="position:relative"></span>
      <div class="c1 abs" style="left:${-6 * U}px;top:${-14 * U}px;width:${4 * U}px;bottom:${-2 * U}px;background:${AZUL}"><div style="position:absolute;left:${-8 * U}px;top:${-8 * U}px;width:${20 * U}px;height:${20 * U}px;border-radius:50%;background:${AZUL}"></div></div>
      <div class="c2 abs" style="top:${-2 * U}px;width:${4 * U}px;bottom:${-14 * U}px;background:${AZUL}"><div style="position:absolute;left:${-8 * U}px;bottom:${-8 * U}px;width:${20 * U}px;height:${20 * U}px;border-radius:50%;background:${AZUL}"></div></div></div>`); el.appendChild(pal);
    const txt = c.texto, t0 = 0.25, dt = 0.07, tS = t0 + txt.length * dt + 0.15; [...txt].forEach((ch, j) => ev(c.ini + t0 + j * dt, 'tecla', 0.7)); ev(c.ini + tS, 'clique', 0.8);
    itens.forEach((_, i) => { if (i % 3 === 0) ev(c.ini + 0.05 + i * 0.05, 'pop', 0.35); });
    return { el, update(lt) {
      itens.forEach((it, i) => { const e = backOut(seg(lt, 0.05 + i * 0.05, 0.4 + i * 0.05), 1.8), par = 1 + it.z * 0.6;
        tf(it.d, { x: it.x - W * 0.06 + (it.x - W / 2) * 0.12 * par * seg(lt, 0, c.dur), y: it.y + Math.sin(lt * 1.5 + i) * 8 * U, s: e * (0.85 + 0.3 * it.z), rz: (hash(i * 9) - 0.5) * 10 });
        const b = it.d.querySelector('.badge'); if (b) b.textContent = Math.floor(3 + hash(i) * 20 + lt * (8 + hash(i + 1) * 30)); });
      const n2 = clamp(Math.floor((lt - t0) / dt) + 1, 0, txt.length); pal.querySelector('.t').textContent = txt.slice(0, n2);
      const sel = seg(lt, tS, tS + 0.25), w = pal.querySelector('.t').offsetWidth;
      pal.querySelector('.sel').style.width = (w + 12 * U) * sel + 'px'; pal.querySelector('.c1').style.opacity = lt > t0 ? 1 : 0;
      const c2 = pal.querySelector('.c2'); c2.style.left = (w + 6 * U) * sel - 6 * U + 'px'; c2.style.opacity = sel > 0 ? 1 : 0;
      centro(pal, W / 2, H / 2, { s: 1 + 0.08 * seg(lt, 0, c.dur) });
    } };
  };

  // colagem: cada letra numa fonte, tamanho e giro diferentes; as fontes trocam rápido até travar (opcional: todas viram uma só no fim)
  B.colagem = (c) => {
    const el = cena(), tam = (c.tamanho || 220) * U, linhas = c.texto.split('|');
    const caixa = h(`<div class="abs" style="left:0;top:0;text-align:center;color:${TINTA};line-height:.92;font-size:${tam}px"></div>`); el.appendChild(caixa);
    const L = []; linhas.forEach((ln, li) => { const d = h(`<div style="white-space:nowrap"></div>`); caixa.appendChild(d);
      [...ln].forEach((ch, j) => { const s = h(`<span style="display:inline-block;white-space:pre">${ch}</span>`); d.appendChild(s); L.push({ s, ch, k: L.length, f: Math.floor(hash(li * 31 + j * 7.7) * FONTES.length), r: (hash(j * 3.3 + li) - 0.5) * 18, y: (hash(j * 1.9 + li) - 0.5) * 0.25, sz: 0.8 + hash(j * 2.7 + li) * 0.45 }); }); });
    const passo = Math.min(0.06, (c.dur * 0.4) / L.length), tF = c.unificaEm;
    L.forEach((l, i) => { ev(c.ini + 0.1 + i * passo, i % 2 ? 'tecla' : 'pop', 0.5); }); if (tF) ev(c.ini + tF, 'impacto', 0.6);
    const sub = c.sub ? h(`<div class="abs" style="left:0;top:0;font:600 ${(c.tamSub || 44) * U}px Inter;color:${TINTA};white-space:nowrap;letter-spacing:-0.01em">${c.sub}</div>`) : null; if (sub) el.appendChild(sub);
    return { el, update(lt) {
      L.forEach((l, i) => { const t0 = 0.1 + i * passo, trava = t0 + 0.25 + hash(i * 4.1) * 0.25, uni = tF != null && lt >= tF;
        const f = uni ? (c.fonteFinal || `700 1em ${SANS}`) : lt < trava ? FONTES[Math.floor(hash(i + Math.floor(lt * 14)) * FONTES.length)] : FONTES[l.f];
        l.s.style.font = f; l.s.style.fontSize = `${(uni ? 1 : l.sz) * (f.includes('Pixel') ? 0.82 : 1)}em`; l.s.style.letterSpacing = uni ? '-0.03em' : '0';
        const e = seg(lt, t0, t0 + 0.12); tf(l.s, { y: uni ? 0 : l.y * tam, rz: uni ? 0 : l.r, s: e, o: e }); });
      centro(caixa, W / 2, H * (c.y ?? 0.5), { s: 1 + 0.05 * seg(lt, 0, c.dur) });
      if (sub) { const r = caixa.getBoundingClientRect(); tf(sub, { x: W / 2 - sub.offsetWidth / 2, y: r.bottom + 24 * U + (1 - expoOut(seg(lt, (tF ?? 0) + 0.2, (tF ?? 0) + 0.6))) * 20 * U, o: seg(lt, (tF ?? 0) + 0.2, (tF ?? 0) + 0.4) }); }
    } };
  };

  // contas: letras em bolinhas pretas que começam amontoadas e se alinham numa onda
  B.contas = (c) => {
    const el = cena(), letras = [...c.texto.replace(/ /g, '')], d = (c.diametro || 86) * U, n = letras.length;
    const bs = letras.map((ch) => { const b = h(`<div class="abs" style="left:${-d / 2}px;top:${-d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:${TINTA};color:${PAPEL};font:700 ${d * 0.42}px Inter;display:flex;align-items:center;justify-content:center">${ch}</div>`); el.appendChild(b); return b; });
    ev(c.ini, 'pop', 0.8); ev(c.ini + c.dur * 0.35, 'whoosh', 0.6); letras.forEach((_, i) => { if (i % 3 === 0) ev(c.ini + c.dur * 0.35 + i * 0.03, 'pop', 0.3); });
    return { el, update(lt) {
      const k = inOut(seg(lt, c.dur * 0.3, c.dur * 0.65));
      bs.forEach((b, i) => { const a = hash(i * 7.3) * Math.PI * 2, r = Math.sqrt(hash(i * 2.1)) * d * 2.2, x0 = Math.cos(a) * r, y0 = Math.sin(a) * r;
        const x1 = (i - (n - 1) / 2) * d * 1.04, y1 = Math.sin(i * 0.7 + lt * 3) * d * 0.35, e = backOut(seg(lt, i * 0.03, 0.3 + i * 0.03), 2);
        tf(b, { x: W / 2 + lerp(x0, x1, k), y: H / 2 + lerp(y0, y1, k) + Math.sin(lt * 2 + i) * 6 * U, s: e * lerp(1.15, 1, k), rz: lerp((hash(i) - 0.5) * 80, Math.sin(i + lt * 3) * 15, k) }); });
      el.style.transform = `rotate(${(c.giro ?? -8) * seg(lt, c.dur * 0.6, c.dur)}deg)`;
    } };
  };

  // espiral: anéis concêntricos com a frase repetida, girando em sentidos opostos em volta de um objeto; a câmera entra
  B.espiral = (c) => {
    const el = cena(), frase = c.texto, R0 = (c.raio || 230) * U, passo = (c.passo || 150) * U, nA = c.aneis || 6, tam = passo * 0.82;
    const svgNS = 'http://www.w3.org/2000/svg', s = document.createElementNS(svgNS, 'svg'), S = (R0 + passo * nA) * 2.2;
    s.setAttribute('width', S); s.setAttribute('height', S); s.style.cssText = `position:absolute;left:${W / 2 - S / 2}px;top:${H / 2 - S / 2}px;overflow:visible`; el.appendChild(s);
    const aneis = [...Array(nA)].map((_, k) => { const R = R0 + k * passo, g = document.createElementNS(svgNS, 'g'); s.appendChild(g);
      const p = document.createElementNS(svgNS, 'path'); p.setAttribute('id', `an${c.i}_${k}`); p.setAttribute('d', `M${S / 2 - R},${S / 2} a${R},${R} 0 1,1 ${2 * R},0 a${R},${R} 0 1,1 ${-2 * R},0`); p.setAttribute('fill', 'none'); g.appendChild(p);
      const t = document.createElementNS(svgNS, 'text'); t.setAttribute('font-family', SANS); t.setAttribute('font-weight', 800); t.setAttribute('font-size', tam); t.setAttribute('fill', TINTA); t.setAttribute('letter-spacing', -tam * 0.03);
      const tp = document.createElementNS(svgNS, 'textPath'); tp.setAttribute('href', `#an${c.i}_${k}`); const vezes = Math.max(1, Math.round((2 * Math.PI * R) / (frase.length * tam * 0.5))); tp.textContent = (frase + ' ').repeat(vezes); t.appendChild(tp); g.appendChild(t); return g; });
    const obj = c.imagem ? h(`<div class="abs" style="left:0;top:0">${c.tecla ? tecla(c.tecla, 260 * U) : `<img src="${c.imagem}" style="width:${280 * U}px;display:block;filter:drop-shadow(0 20px 30px rgba(0,0,0,.25))">`}</div>`) : null; if (obj) el.appendChild(obj);
    ev(c.ini, 'whoosh', 0.9); ev(c.ini + 0.1, 'impacto', 0.6);
    return { el, update(lt) {
      aneis.forEach((g, k) => { const a = (k % 2 ? -1 : 1) * (lt * (20 + k * 6)) + k * 23; g.setAttribute('transform', `rotate(${a} ${S / 2} ${S / 2})`); g.style.opacity = seg(lt, k * 0.04, k * 0.04 + 0.15); });
      tf(s, { s: lerp(0.7, 1.25, expoOut(seg(lt, 0, c.dur))) });
      if (obj) centro(obj, W / 2, H / 2, { s: backOut(seg(lt, 0, 0.4), 2), rz: -12 + 18 * Math.sin(lt * 1.3), ry: 20 * Math.sin(lt * 1.1), rx: 15 });
    } };
  };

  // pixel: a palavra sai de blocos grossos (pixelada) até ficar nítida; lupa passa por cima e selos pulam
  B.pixel = (c) => {
    const el = cena(), tam = (c.tamanho || 220) * U, txt = c.texto, cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.style.cssText = 'position:absolute;left:0;top:0'; el.appendChild(cv);
    const g = cv.getContext('2d'), off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d');
    const nitido = h(`<div class="abs" style="left:0;top:0;font:800 ${tam}px ${SANS};letter-spacing:-0.04em;color:${TINTA};white-space:nowrap">${txt}</div>`); el.appendChild(nitido);
    const lupa = h(`<div class="abs" style="left:0;top:0"><svg width="${150 * U}" height="${150 * U}" viewBox="0 0 100 100"><circle cx="40" cy="40" r="26" fill="#ffffff66" stroke="${TINTA}" stroke-width="7"/><path d="M60 60 L88 88" stroke="${TINTA}" stroke-width="11" stroke-linecap="round"/></svg></div>`); el.appendChild(lupa);
    const selos = (c.selos || ['+', 'ON']).map((s, i) => { const d = h(`<div class="abs" style="left:0;top:0;min-width:${84 * U}px;height:${84 * U}px;border-radius:999px;${i % 2 ? `border:${5 * U}px solid ${TINTA};color:${TINTA};background:${PAPEL}` : `background:${TINTA};color:${PAPEL}`};font:800 ${36 * U}px Inter;display:flex;align-items:center;justify-content:center;padding:0 ${12 * U}px;box-sizing:border-box">${s}</div>`); el.appendChild(d); return d; });
    const tN = c.dur * 0.5; for (let k = 0; k < 6; k++) ev(c.ini + (k / 6) * tN, 'decode', 0.7); selos.forEach((_, i) => ev(c.ini + tN + 0.15 + i * 0.25, 'pop', 0.8));
    return { el, update(lt) {
      const x0 = W / 2 - nitido.offsetWidth / 2, y0 = H / 2 - nitido.offsetHeight / 2; tf(nitido, { x: x0, y: y0, o: seg(lt, tN - 0.05, tN) });
      g.clearRect(0, 0, W, H);
      if (lt < tN) { o.clearRect(0, 0, W, H); o.fillStyle = TINTA; o.font = `800 ${tam}px ${SANS}`; o.textBaseline = 'top'; o.letterSpacing = `${-0.04 * tam}px`; o.fillText(txt, x0, y0 + tam * 0.12);
        const b = Math.max(2, Math.round(lerp(34, 3, Math.pow(seg(lt, 0, tN), 0.7)) * U)), d = o.getImageData(0, 0, W, H).data; g.fillStyle = TINTA;
        for (let y = Math.floor(y0 / b) * b; y < y0 + tam * 1.4; y += b) for (let x = Math.floor(x0 / b) * b; x < x0 + nitido.offsetWidth + b; x += b) { const a = d[((y + (b >> 1)) * W + x + (b >> 1)) * 4 + 3]; if (a > 60 && hash(x * 0.37 + y * 0.11 + Math.floor(lt * 12)) < 0.25 + a / 255) g.fillRect(x, y, b - 1, b - 1); } }
      const lx = lerp(x0 - 80 * U, x0 + nitido.offsetWidth * 0.25, inOut(seg(lt, 0, c.dur * 0.6))); tf(lupa, { x: lx, y: y0 - 90 * U + Math.sin(lt * 4) * 10 * U, rz: -10 + 10 * Math.sin(lt * 2), o: seg(lt, 0, 0.15) });
      selos.forEach((d, i) => { const k = seg(lt, tN + 0.15 + i * 0.25, tN + 0.45 + i * 0.25); tf(d, { x: x0 + nitido.offsetWidth * (0.55 + i * 0.32), y: y0 + (i % 2 ? nitido.offsetHeight * 0.7 : -40 * U), s: backOut(k, 2.4), o: k > 0 ? 1 : 0 }); });
      el.style.transform = `scale(${1 + 0.05 * seg(lt, 0, c.dur)})`;
    } };
  };

  // chaves: "Palavra{ objeto }" com os objetos trocando dentro das chaves; no fim as chaves somem e a palavra se completa
  B.chaves = (c) => {
    const el = cena(), tam = (c.tamanho || 170) * U, objs = c.objetos || [], tF = c.completaEm ?? c.dur * 0.65;
    const linha = h(`<div class="abs" style="left:0;top:0;display:flex;align-items:center;white-space:nowrap;font:800 ${tam}px ${SANS};letter-spacing:-0.04em;color:${TINTA}">
      <span>${c.antes}</span><span class="ch" style="display:inline-flex;align-items:center;overflow:hidden"><span style="font-weight:500">{</span><span class="slot" style="position:relative;display:inline-block;width:${tam * 0.85}px;height:${tam}px">${objs.map((s) => `<img src="${s}" style="position:absolute;left:0;top:${tam * 0.08}px;width:${tam * 0.85}px;height:${tam * 0.85}px;object-fit:contain">`).join('')}</span><span style="font-weight:500">}</span></span><span class="dp" style="display:inline-block;overflow:hidden">${c.depois}</span></div>`); el.appendChild(linha);
    const imgs = [...linha.querySelectorAll('.slot img')], dO = (tF - 0.3) / Math.max(1, objs.length); objs.forEach((_, i) => ev(c.ini + 0.3 + i * dO, 'pop', 0.6)); ev(c.ini + tF, 'whoosh', 0.6);
    const ch = linha.querySelector('.ch'), dp = linha.querySelector('.dp'); let wCh = 0, wDp = 0;
    return { el, update(lt) {
      if (!wCh) { wCh = ch.scrollWidth; wDp = dp.scrollWidth; }
      const i = clamp(Math.floor((lt - 0.3) / dO), -1, objs.length - 1);
      imgs.forEach((im, j) => { const k = seg(lt, 0.3 + j * dO, 0.45 + j * dO); im.style.display = j === i ? 'block' : 'none'; im.style.transform = `scale(${backOut(k, 2.5)}) rotate(${(hash(j) - 0.5) * 30}deg)`; });
      const k = expoOut(seg(lt, tF, tF + 0.35)); ch.style.width = wCh * (1 - k) + 'px'; ch.style.opacity = 1 - k; dp.style.width = wDp * k + 'px';
      centro(linha, W / 2, H / 2, { s: 1 + 0.04 * seg(lt, 0, c.dur) });
    } };
  };

  // fatias: a palavra entra e sai em faixas horizontais desalinhadas, com barras pretas (glitch)
  B.fatias = (c) => {
    const el = cena(), tam = (c.tamanho || 190) * U, nF = c.faixas || 7;
    const box = h(`<div class="abs" style="left:0;top:0"></div>`); el.appendChild(box);
    const base = `font:800 ${tam}px ${SANS};letter-spacing:-0.04em;color:${TINTA};white-space:nowrap`;
    const medida = h(`<div style="${base};visibility:hidden">${c.texto}</div>`); box.appendChild(medida);
    const fs = [...Array(nF)].map((_, k) => { const d = h(`<div class="abs" style="left:0;top:0;${base};clip-path:inset(${(k / nF) * 100}% 0 ${100 - ((k + 1) / nF) * 100}% 0)">${c.texto}</div>`); box.appendChild(d); return d; });
    const barras = [...Array(6)].map(() => { const d = h(`<div class="abs" style="background:${TINTA}"></div>`); box.appendChild(d); return d; });
    ev(c.ini, 'decode', 0.9); ev(c.ini + 0.3, 'impacto', 0.5); ev(c.ini + c.dur - 0.3, 'decode', 0.8);
    return { el, update(lt) {
      const gl = Math.max(1 - seg(lt, 0, 0.35), seg(lt, c.dur - 0.3, c.dur)), q = Math.floor(lt * 24), w = medida.offsetWidth, hh = medida.offsetHeight;
      fs.forEach((d, k) => tf(d, { x: gl * (hash(k * 3.1 + q) - 0.5) * w * 0.6, o: gl > 0.95 && hash(k + q) < 0.5 ? 0 : 1 }));
      barras.forEach((d, k) => { const on = gl > 0.05 && hash(k * 7 + q) < gl; d.style.display = on ? 'block' : 'none'; if (on) { d.style.left = hash(k * 2 + q) * w + 'px'; d.style.top = hash(k * 5 + q) * hh + 'px'; d.style.width = (0.1 + hash(k + q * 3) * 0.4) * w + 'px'; d.style.height = (0.04 + hash(k * 9 + q) * 0.12) * hh + 'px'; } });
      centro(box, W / 2, H / 2); box.style.width = w + 'px'; box.style.height = hh + 'px';
    } };
  };

  // flash: quadro todo na tinta com um caractere no meio (pontuação da música)
  B.flash = (c) => {
    const el = cena(); el.appendChild(h(`<div class="abs" style="left:0;top:0;width:${W}px;height:${H}px;background:${TINTA}"></div>`));
    const t = h(`<div class="abs" style="left:0;top:0;font:800 ${(c.tamanho || 90) * U}px ${SANS};color:${PAPEL}">${c.texto || '?'}</div>`); el.appendChild(t); ev(c.ini, 'impacto', 0.9);
    return { el, update(lt) { centro(t, W / 2, H / 2, { s: 1 + 0.15 * seg(lt, 0, c.dur) }); } };
  };

  // blocos: caixas pretas e brancas (invertidas) com palavras, aparecendo rápido até cobrir a tela, depois se recolhem
  B.blocos = (c) => {
    const el = cena(), ws = c.textos || ['A', 'B', 'C'], n = c.n || 22;
    const bs = [...Array(n)].map((_, i) => { const inv = hash(i * 3.3) < 0.55, t = ws[i % ws.length], tam = (110 + hash(i * 1.7) * 200) * U;
      const d = h(`<div class="abs" style="left:0;top:0;padding:${tam * 0.12}px ${tam * 0.18}px;background:${inv ? TINTA : PAPEL};color:${inv ? PAPEL : TINTA};font:800 ${tam}px ${SANS};letter-spacing:-0.04em;line-height:1;white-space:nowrap">${t}</div>`); el.appendChild(d);
      return { d, x: hash(i * 5.1) * W, y: hash(i * 7.9) * H, t0: i * Math.min(0.06, (c.dur * 0.55) / n) }; });
    bs.forEach((b, i) => { if (i % 2 === 0) ev(c.ini + b.t0, 'pop', 0.5); }); ev(c.ini + c.dur * 0.7, 'whoosh', 0.7);
    return { el, update(lt) {
      const rec = inOut(seg(lt, c.dur * 0.68, c.dur * 0.95));
      bs.forEach((b, i) => { const on = lt >= b.t0, cx = W / 2 + (hash(i * 2.2) - 0.5) * 260 * U, cy = H / 2 + (hash(i * 4.4) - 0.5) * 260 * U;
        b.d.style.display = on && !(rec > 0.4 && i % 3) ? 'block' : 'none';
        tf(b.d, { x: lerp(b.x, cx, rec) - b.d.offsetWidth / 2, y: lerp(b.y, cy, rec) - b.d.offsetHeight / 2, s: lerp(1, 0.35, rec) }); });
    } };
  };

  // gigante: letras enormes num arco que varre a tela (a palavra passa duas vezes)
  B.gigante = (c) => {
    const el = cena(), txt = c.texto, tam = (c.tamanho || 620) * U, n = txt.length, R = (c.raio || 1250) * U, vezes = c.vezes || 2;
    const letras = []; for (let v = 0; v < vezes; v++) [...txt].forEach((ch, i) => { const d = h(`<div class="abs" style="left:0;top:0;font:400 ${tam}px ${c.fonte || 'Archivo'};color:${TINTA};line-height:1">${ch}</div>`); el.appendChild(d); letras.push({ d, k: v * (n + 1) + i }); });
    const dA = (c.espaco || 0.36) * (1080 / R) * U; ev(c.ini, 'whoosh', 1.1); ev(c.ini + c.dur * 0.5, 'whoosh', 0.9);
    return { el, update(lt) {
      const a0 = lerp(c.de ?? -1.2, c.ate ?? 0.6, inOut(seg(lt, 0, c.dur)));
      letras.forEach(({ d, k }) => { const a = a0 - k * dA, x = W / 2 + Math.sin(a) * R, y = H / 2 + R * 0.62 - Math.cos(a) * R; tf(d, { x: x - d.offsetWidth / 2, y: y - d.offsetHeight / 2, rz: a * 57.3 }); });
    } };
  };

  // teclas: teclas de teclado 3D com as letras caem girando e se alinham formando a palavra
  B.teclas = (c) => {
    const el = cena(), letras = [...c.texto], s = (c.tamanho || 190) * U, n = letras.length;
    const ks = letras.map((ch) => { const d = h(`<div class="abs" style="left:0;top:0">${tecla(ch, s)}</div>`); el.appendChild(d); return d; });
    letras.forEach((_, i) => ev(c.ini + 0.1 + i * 0.12 + 0.35, 'tecla', 1));
    return { el, update(lt) {
      ks.forEach((d, i) => { const t0 = 0.1 + i * 0.12, e = seg(lt, t0, t0 + 0.4), q = backOut(e, 1.4), x = W / 2 + (i - (n - 1) / 2) * s * 1.12 - s / 2, y = H / 2 - s / 2;
        tf(d, { x, y: lerp(-s * 2 - hash(i) * H * 0.3, y, q) + Math.sin(lt * 2 + i) * 6 * U, rx: lerp(70, 18, expoOut(e)), ry: lerp(-40, -10, expoOut(e)) + 6 * Math.sin(lt + i), rz: lerp((hash(i * 3) - 0.5) * 90, (hash(i) - 0.5) * 12, expoOut(e)), o: e > 0 ? 1 : 0 }); });
    } };
  };

  // etiquetas: a frase aparece e etiquetas de nome (pílulas escuras com ponta) se empilham por cima, como marcações
  B.etiquetas = (c) => {
    const el = cena(), tam = (c.tamanho || 150) * U, nomes = c.nomes || [];
    const linha = h(`<div class="abs" style="left:0;top:0;white-space:nowrap;color:${TINTA}"><span style="font:italic 700 ${tam}px Bodoni">${c.antes || ''}</span> <span class="b" style="font:800 ${tam}px ${SANS};letter-spacing:-0.04em">${c.texto}</span></div>`); el.appendChild(linha);
    const tags = nomes.map((n) => { const d = h(`<div class="abs" style="left:0;top:0;padding:${14 * U}px ${26 * U}px;border-radius:${14 * U}px;background:#2b2b2e;color:#fff;font:600 ${44 * U}px Inter;box-shadow:0 8px 20px rgba(0,0,0,.25);white-space:nowrap">${n.img ? `<img src="${n.img}" style="width:${44 * U}px;height:${44 * U}px;border-radius:50%;vertical-align:-0.25em;margin-right:${10 * U}px;background:#fff">` : ''}${n.nome || n}<div style="position:absolute;left:50%;top:${-10 * U}px;margin-left:${-10 * U}px;border:${10 * U}px solid transparent;border-top:0;border-bottom-color:#2b2b2e"></div></div>`); el.appendChild(d); return d; });
    const t0 = c.tagsEm ?? 0.5, dt = Math.min(0.12, (c.dur * 0.55) / Math.max(1, nomes.length)); ev(c.ini, 'pop', 0.7); nomes.forEach((_, i) => ev(c.ini + t0 + i * dt, 'pop', 0.45));
    return { el, update(lt) {
      centro(linha, W / 2, H / 2, { s: 1 + 0.05 * seg(lt, 0, c.dur), o: seg(lt, 0, 0.12) });
      const r = linha.querySelector('.b').getBoundingClientRect();
      tags.forEach((d, i) => { const k = seg(lt, t0 + i * dt, t0 + i * dt + 0.25), x = r.left + r.width * (0.1 + hash(i * 3.7) * 0.75), y = r.top + r.height * (0.55 + hash(i * 6.1) * 0.9);
        tf(d, { x: x - d.offsetWidth / 2, y: y, s: backOut(k, 2.2), rz: (hash(i) - 0.5) * 8, o: k > 0 ? 1 : 0 }); });
    } };
  };

  // creditos: linhas pequenas no meio, com uma tecla ou a marca em cima
  B.creditos = (c) => {
    const el = cena(), cx = h(`<div class="abs" style="left:0;top:0;text-align:center;color:${TINTA}">${c.imagem ? `<img src="${c.imagem}" style="width:${(c.tamImg || 220) * U}px;display:block;margin:0 auto ${24 * U}px;border-radius:${30 * U}px">` : c.tecla ? `<div style="display:inline-block;margin-bottom:${24 * U}px">${tecla(c.tecla, 130 * U)}</div>` : ''}${(c.linhas || []).map((l, i) => `<div style="font:${i ? 500 : 700} ${(i ? 40 : 64) * U}px Inter;line-height:1.35">${l}</div>`).join('')}</div>`); el.appendChild(cx);
    ev(c.ini, 'pop', 0.5);
    return { el, update(lt) { centro(cx, W / 2, H / 2, { o: seg(lt, 0, 0.2) * (1 - seg(lt, c.dur - 0.2, c.dur)), y: 0 }); tf(cx, { x: W / 2 - cx.offsetWidth / 2, y: H / 2 - cx.offsetHeight / 2 + (1 - expoOut(seg(lt, 0, 0.4))) * 20 * U, o: seg(lt, 0, 0.2) }); } };
  };
  return B;
}
