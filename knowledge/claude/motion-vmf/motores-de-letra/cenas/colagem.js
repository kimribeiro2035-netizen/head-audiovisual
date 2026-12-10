// Luna · L14 v2 tipografia em colagem (ajuste do Kim): 3 palavras em recorte, depois o título pela regra e 3 linhas de 5 palavras.
(async () => {
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = W / 1080, DUR = 7.4, LIME = "#C8E06A", INK = "#0E0E10";
  const out = document.getElementById("out"); out.width = W; out.height = H; const c = out.getContext("2d");
  await Promise.all(["600 40px PJS", "700 40px PJS", "800 40px PJS", "italic 40px IS", "800 40px ARC"].map((f) => document.fonts.load(f)));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const oB = (k) => 1 - Math.pow(1 - k, 3), lerp = (a, b, k) => a + (b - a) * k, eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const back = (k) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const F = (w, px, fam = "PJS") => `${w} ${Math.round(px * U)}px ${fam}`;
  const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  // estilos de recorte por letra: [fundo, tinta, fonte]
  const EST = [["#F4F1E8", INK, (s) => F(800, s, "ARC")], [LIME, INK, (s) => F(800, s)], [INK, "#F8F8F8", (s) => `italic ${Math.round(s * 1.15 * U)}px IS`], ["#F8F8F8", INK, (s) => F(800, s)], ["#2A3312", LIME, (s) => F(800, s, "ARC")]];
  const PAL = ["Atende.", "Vende.", "Agenda."];
  const S1 = 150, YW = [700, 900, 1100];
  function papel(x, y, w, h, fill, seed) {           // papel com borda irregular e sombra
    c.save(); c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 18 * U; c.shadowOffsetY = 8 * U; c.fillStyle = fill; c.beginPath();
    const n = 5; for (let i = 0; i <= n; i++) c.lineTo(x + w * i / n, y + (rnd(seed + i) - 0.5) * 6 * U);
    for (let i = 0; i <= n; i++) c.lineTo(x + w + (rnd(seed + 20 + i) - 0.5) * 6 * U, y + h * i / n);
    for (let i = n; i >= 0; i--) c.lineTo(x + w * i / n, y + h + (rnd(seed + 40 + i) - 0.5) * 6 * U);
    for (let i = n; i >= 0; i--) c.lineTo(x + (rnd(seed + 60 + i) - 0.5) * 6 * U, y + h * i / n);
    c.closePath(); c.fill(); c.restore();
  }
  function palavraColagem(t, w, wi, cx, cy, sz, t0) {
    const letras = [...w]; c.save(); c.textBaseline = "middle"; c.textAlign = "center";
    const ws = letras.map((ch, i) => { const e = EST[(wi * 3 + i) % EST.length]; c.font = e[2](sz); return Math.max(c.measureText(ch).width + 26 * U, sz * 0.5 * U); });
    const tot = ws.reduce((a, b) => a + b, 0) - (letras.length - 1) * 6 * U; let x = cx - tot / 2;
    letras.forEach((ch, i) => {
      const e = EST[(wi * 3 + i) % EST.length], k = span(t, t0 + i * 0.045, t0 + i * 0.045 + 0.32); const w0 = ws[i];
      if (k > 0) { const s = back(k), rot = (rnd(wi * 50 + i) - 0.5) * 0.22, dy = (rnd(wi * 70 + i) - 0.5) * 22 * U, hh = sz * 1.2 * U;
        c.save(); c.translate(x + w0 / 2, cy + dy); c.rotate(rot * (1 + 2 * (1 - k))); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2);
        papel(-w0 / 2, -hh / 2, w0, hh, e[0], wi * 100 + i * 7); c.fillStyle = e[1]; c.font = e[2](sz); c.fillText(ch, 0, 4 * U); c.restore(); }
      x += w0 - 6 * U;
    });
    c.restore();
  }
  const LIN = [[["Seus", 0], ["agentes", 1], ["fazem", 0], ["o", 0], ["trabalho.", 0]], [["Respondem", 0], ["o", 0], ["cliente", 0], ["na", 0], ["hora.", 1]], [["E", 0], ["você", 0], ["só", 0], ["aprova", 1], ["tudo.", 0]]];
  function titulo(t, a) {
    const X = 96 * U, KS = 46, BS = 116, Y0 = 300 * U, BIG = [["sem", 0], ["contratar.", 1]];
    c.save(); c.textBaseline = "alphabetic"; c.textAlign = "left"; c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U;
    c.globalAlpha = span(t, a, a + 0.15); c.font = F(600, KS); c.fillStyle = "rgba(248,248,248,0.88)"; c.fillText("Um time inteiro,", X, Y0);
    c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width; let x = X; const y = Y0 + (KS * 0.35 + BS * 0.95) * U;
    BIG.forEach(([w, st], i) => { const ta = a + 0.25 + i * 0.13, k = span(t, ta, ta + 0.22), ww = c.measureText(w).width + (st ? 24 * U : 0);
      if (k > 0) { const sc = 0.86 + 0.14 * oB(k); c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x, y + 6 * U * Math.sin(t * 0.9 + i * 0.7)); c.scale(sc, sc); c.filter = `blur(${((1 - k) * 10 * U).toFixed(1)}px)`;
        if (st) { c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 30 * U; c.fillStyle = LIME; rr(0, -BS * 0.8 * U, ww, BS * 1.0 * U, 14 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.fillText(w, 12 * U, 0); }
        else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); } c.restore(); }
      x += ww + sp; });
    c.restore();
  }
  function linhas(t, a) {
    const X = 96 * U, LH = 104 * U, Y0 = 860 * U; c.save(); c.textBaseline = "alphabetic";
    let FS = 66; c.font = F(800, FS); let sp = c.measureText(" ").width;
    const larg = (ln) => ln.reduce((n, [w, key]) => n + c.measureText(w).width + sp + (key ? 28 * U : 0), -sp);
    const mx = Math.max(...LIN.map(larg)); if (mx > W - 2 * X) { FS = FS * (W - 2 * X) / mx; c.font = F(800, FS); sp = c.measureText(" ").width; }
    LIN.forEach((ln, li) => { let x = X; ln.forEach(([w, key], wi) => { if (key && wi > 0) x += 14 * U; const ta = a + li * 0.42 + wi * 0.075, k = span(t, ta, ta + 0.26), ww = c.measureText(w).width;
      if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x, Y0 + li * LH + (1 - oB(k)) * 26 * U); c.filter = `blur(${((1 - k) * 8 * U).toFixed(1)}px)`;
        if (key) { c.shadowColor = "rgba(200,224,106,0.65)"; c.shadowBlur = 26 * U; c.fillStyle = LIME; rr(-10 * U, -FS * 0.84 * U, ww + 20 * U, FS * 1.08 * U, 10 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; } else c.fillStyle = "#F8F8F8";
        c.fillText(w, 0, 0); c.restore(); }
      x += ww + sp + (key ? 14 * U : 0); }); });
    c.restore();
  }
  function fundo(t) {
    c.fillStyle = "#070906"; c.fillRect(0, 0, W, H);
    const orb = (x, y, r, a) => { const g = c.createRadialGradient(x * U, y * U, 0, x * U, y * U, r * U); g.addColorStop(0, `rgba(200,224,106,${a})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); };
    orb(240 + 50 * Math.sin(t * 0.5), 600, 700, 0.22); orb(880, 1500, 620, 0.14);
    // grão de papel
    for (let i = 0; i < 260; i++) { const x = rnd(i) * W, y = rnd(i + 999) * H, a = 0.03 + 0.05 * rnd(i + 7); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, 2 * U, 2 * U); }
  }
  const TV = 2.75;   // as 3 palavras viram faixa no rodapé
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3); fundo(t);
    const m = eio(span(t, TV, TV + 0.7));
    PAL.forEach((w, i) => { const sz = lerp(S1, 50, m), cx = lerp(540, 185 + i * 355, m) * U, cy = lerp(YW[i], 1560 + (i % 2) * 22, m) * U + 6 * U * Math.sin(t * 0.9 + i);
      palavraColagem(t, w, i, cx, cy, sz, 0.25 + i * 0.55); });
    titulo(t, TV + 0.35); linhas(t, TV + 1.05);
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
