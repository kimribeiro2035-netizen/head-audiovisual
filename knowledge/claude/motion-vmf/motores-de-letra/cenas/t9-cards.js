// Luna · T9 v2 (ajuste do Kim): título composto no centro, acima do personagem, cards de Liquid Glass animados
// em volta e a legenda do peito pequena, no tempo da fala.
(async () => {
  const LG = window.AgenticLiquidGlass;
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = Math.min(W, H) / 1080, DUR = 5.4, LIME = "#C8E06A", INK = "#0E0E10";
  const out = document.getElementById("out"); out.width = W; out.height = H;
  if (!LG || !LG.supported()) { window.__error = "sem WebGL2"; return; }
  const { VPLiquidGlass, PRESETS } = LG;
  const ctx = out.getContext("2d");
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const base = mk(), bx = base.getContext("2d"), cGlass = mk();
  const lg = new VPLiquidGlass(cGlass, { unit: U, preserveDrawingBuffer: true });
  await Promise.all([500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px PJS`)));
  const img = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = s; });
  const gata = await img("agentes/gata-recorte.png"), av = await Promise.all(["lola", "pipa", "fred"].map((n) => img(`agentes/agente-${n}.png`)));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const oB = (k) => 1 - Math.pow(1 - k, 3), lerp = (a, b, k) => a + (b - a) * k;
  const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const F = (w, px) => `${w} ${Math.round(px * U)}px PJS, system-ui, sans-serif`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const GW = 660 * U, GX = 540 * U, GTOP = 760 * U;   // personagem: topo da cabeça em ~GTOP
  function backdrop(t, cs) {
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.fillStyle = "#070906"; bx.fillRect(0, 0, W, H);
    const orb = (x, y, r, c) => { const g = bx.createRadialGradient(x * U, y * U, 0, x * U, y * U, r * U); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); bx.fillStyle = g; bx.fillRect(0, 0, W, H); };
    orb(540, 1150 + 20 * Math.sin(t), 700, "rgba(200,224,106,0.34)"); orb(180, 500, 520, "rgba(150,190,60,0.2)"); orb(920, 1500, 520, "rgba(150,190,60,0.2)");
    // faixas de luz atrás (o vidro refrata)
    for (let i = 0; i < 6; i++) { const yy = (620 + i * 170 + 20 * Math.sin(t * 0.6 + i)) * U, xx = (((t * (90 + i * 25) + i * 260) % 1500) - 300) * U;
      const g = bx.createLinearGradient(xx, 0, xx + 380 * U, 0); g.addColorStop(0, "rgba(200,224,106,0)"); g.addColorStop(0.5, "rgba(200,224,106,0.4)"); g.addColorStop(1, "rgba(200,224,106,0)"); bx.fillStyle = g; bx.fillRect(xx, yy, 380 * U, 8 * U); }
    if (gata) { const gh = GW * gata.height / gata.width, k = oB(span(t, 0, 0.6)); bx.globalAlpha = k; bx.drawImage(gata, GX - GW / 2, GTOP + (1 - k) * 60 * U + 5 * U * Math.sin(t * 1.3), GW, gh); bx.globalAlpha = 1; }
    cs.forEach((c) => { bx.save(); bx.globalAlpha = clamp(c.k) * 0.72; bx.fillStyle = "#050704"; bx.filter = `blur(${Math.round(10 * U)}px)`; rr(bx, c.cx - c.w / 2, c.cy - c.h / 2, c.w, c.h, 36 * U); bx.fill(); bx.restore(); });
  }
  // título centrado acima da cabeça
  function titulo(t) {
    const c = ctx, KS = 54, BS = 132, yK = 440 * U, yB = yK + (KS * 0.35 + BS * 0.95) * U, fl = 6 * U * Math.sin(t * 0.9);
    c.save(); c.textBaseline = "alphabetic"; c.textAlign = "left"; c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U;
    c.font = F(600, KS); const kw = c.measureText("Seu time").width; c.globalAlpha = span(t, 0.15, 0.3); c.fillStyle = "rgba(248,248,248,0.9)"; c.fillText("Seu time", GX - kw / 2, yK + fl);
    c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width;
    const BIG = [["de", 0], ["IA.", 1]], ws = BIG.map(([w, st]) => c.measureText(w).width + (st ? 28 * U : 0)), tot = ws[0] + sp + ws[1]; let x = GX - tot / 2;
    BIG.forEach(([w, st], i) => { const ta = 0.4 + i * 0.13, k = span(t, ta, ta + 0.22);
      if (k > 0) { const sc = 0.86 + 0.14 * oB(k); c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x, yB + fl); c.scale(sc, sc); c.filter = `blur(${((1 - k) * 10 * U).toFixed(1)}px)`;
        if (st) { c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 34 * U; c.fillStyle = LIME; rr(c, 0, -BS * 0.8 * U, ws[i], BS * 1.0 * U, 16 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.fillText(w, 14 * U, 0); }
        else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); } c.restore(); }
      x += ws[i] + sp; });
    c.restore();
  }
  // cards de vidro em volta do personagem
  const CARDS = [{ n: "Lola", f: "respondeu às 21h37", x: 255, y: 880, t: 1.0, dx: -1 }, { n: "Pipa", f: "proposta enviada", x: 835, y: 1110, t: 1.35, dx: 1 }, { n: "Fred", f: "visita marcada", x: 255, y: 1370, t: 1.7, dx: -1 }];
  const params = { ...PRESETS["Signature"], thickness: 30, tintOpacity: 12, rimLight: 40, intensity: 160, softness: 18 };
  function legenda(t) {
    const fala = [["pede", 2.3], ["uma", 2.5], ["vez", 2.68], ["e", 3.15], ["o", 3.28], ["time", 3.42, 1], ["entrega.", 3.75]];
    const grp = t < 3.05 ? fala.slice(0, 3) : fala.slice(3), S = 50, c = ctx; c.save(); c.font = F(700, S); c.textBaseline = "alphabetic";
    const tot = grp.reduce((a, [s]) => a + c.measureText(s + " ").width, 0); let x = GX - tot / 2;
    grp.forEach(([s, ta, acc]) => { const k = span(t, ta, ta + 0.15); if (k > 0) { c.globalAlpha = k; c.shadowColor = "rgba(0,0,0,0.7)"; c.shadowBlur = 16 * U; c.fillStyle = acc ? LIME : "#F8F8F8"; c.fillText(s, x, 1600 * U - (1 - k) * 10 * U); } x += c.measureText(s + " ").width; });
    c.restore();
  }
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    const cs = CARDS.map((c, i) => { const k = back(span(t, c.t, c.t + 0.6)); return { ...c, k, cx: (c.x + c.dx * (1 - k) * 160) * U, cy: (c.y + 10 * Math.sin(t * 1.1 + i * 1.7)) * U, w: 390 * U * (0.8 + 0.2 * k), h: 124 * U * (0.8 + 0.2 * k) }; }).filter((c) => c.k > 0.02);
    backdrop(t, cs); ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over";
    if (cs.length) { lg.setBackground(out); lg.render([{ shapes: cs.map((c) => ({ x: c.cx, y: c.cy, w: c.w, h: c.h, r: 36 * U })), params: { ...params, lightAngle: -110 + 30 * Math.sin(t * 0.6) } }]);
      ctx.save(); ctx.globalAlpha = 1; ctx.drawImage(cGlass, 0, 0); ctx.restore(); }
    cs.forEach((c, i) => { const ia = CARDS.indexOf(CARDS.find((d) => d.n === c.n)), a = clamp(c.k * 1.4), r = 38 * U, ax = c.cx - c.w / 2 + 28 * U + r;
      ctx.save(); ctx.globalAlpha = a; if (av[ia]) { ctx.save(); ctx.beginPath(); ctx.arc(ax, c.cy, r, 0, 7); ctx.clip(); ctx.drawImage(av[ia], ax - r, c.cy - r, r * 2, r * 2); ctx.restore(); }
      ctx.strokeStyle = LIME; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.arc(ax, c.cy, r, 0, 7); ctx.stroke();
      ctx.textBaseline = "middle"; ctx.fillStyle = "#F8F8F8"; ctx.font = F(800, 32); ctx.fillText(c.n, ax + r + 18 * U, c.cy - 17 * U);
      ctx.fillStyle = LIME; ctx.font = F(600, 26); ctx.fillText("✓ " + c.f, ax + r + 18 * U, c.cy + 19 * U); ctx.restore(); });
    titulo(t); legenda(t);
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
