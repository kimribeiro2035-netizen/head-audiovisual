// Luna · A14 v2 "prompt que se digita" no glass do Grupo Future (ajuste do Kim): campo de Liquid Glass com glow,
// o pedido se digita com as palavras-chave marcadas em lima, o botão de enviar pulsa e os agentes saem em pílulas de vidro.
(async () => {
  const LG = window.AgenticLiquidGlass;
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = Math.min(W, H) / 1080, DUR = 7, LIME = "#C8E06A";
  const out = document.getElementById("out"); out.width = W; out.height = H;
  if (!LG || !LG.supported()) { window.__error = "sem WebGL2"; return; }
  const { VPLiquidGlass, PRESETS, EASING } = LG;
  const ctx = out.getContext("2d");
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const base = mk(), bx = base.getContext("2d"), cGlass = mk();
  const lg = new VPLiquidGlass(cGlass, { unit: U, preserveDrawingBuffer: true });
  await Promise.all([500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px PJS`)));
  const ag = await Promise.all(["lola", "pipa", "fred"].map((n) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `agentes/agente-${n}.png`; })));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const inOut = EASING.inOut, lerp = (a, b, k) => a + (b - a) * k, oB = (k) => 1 - Math.pow(1 - k, 3);
  const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const F = (w, px) => `${w} ${Math.round(px * U)}px PJS, system-ui, sans-serif`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const rnd = (i) => { let a = (i * 2654435761) >>> 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; };

  // pedido: palavras, [texto, chave?]
  const PED = [["Monta", 0], ["um", 0], ["time", 1], ["que", 0], ["responde", 0], ["meus", 0], ["leads", 1], ["no", 0], ["WhatsApp", 1], ["na", 0], ["hora.", 1]];
  const T0 = 1.0, CPS = 22, FS = 54, campo = { x: 540 * U, y: 1060 * U, w: 940 * U, h: 420 * U };
  const totalCh = PED.reduce((n, [w]) => n + w.length + 1, 0), TEND = T0 + totalCh / CPS, TSEND = TEND + 0.35;
  const AG = [["Lola", "Atendimento"], ["Pipa", "Vendas"], ["Fred", "Agenda"]];

  function backdrop(t, burst) {
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.fillStyle = "#060804"; bx.fillRect(0, 0, W, H);
    bx.setTransform(U, 0, 0, U, 0, 0);
    const orb = (x, y, r, c) => { const g = bx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); bx.fillStyle = g; bx.fillRect(x - r, y - r, r * 2, r * 2); };
    orb(260 + 60 * Math.sin(t * 0.5), 760, 640, `rgba(200,224,106,${0.34 + 0.25 * burst})`);
    orb(860 + 40 * Math.cos(t * 0.4), 1260, 560, "rgba(150,190,60,0.26)");
    // linhas de luz que passam atrás do vidro (o vidro refrata)
    for (let i = 0; i < 7; i++) { const yy = 700 + i * 90 + 30 * Math.sin(t * 0.7 + i), xx = ((t * (120 + i * 30) + i * 300) % 1600) - 300;
      const g = bx.createLinearGradient(xx, 0, xx + 420, 0); g.addColorStop(0, "rgba(200,224,106,0)"); g.addColorStop(0.5, `rgba(200,224,106,${0.35 + 0.1 * (i % 2)})`); g.addColorStop(1, "rgba(200,224,106,0)");
      bx.fillStyle = g; bx.fillRect(xx, yy, 420, 6 + (i % 3) * 4); }
    for (let gy = 0; gy < 1920; gy += 40) for (let gx = 0; gx < 1080; gx += 40) {
      const r = rnd(gx * 977 + gy), d = Math.hypot(gx - 540, gy - 960), wave = burst > 0 ? Math.exp(-Math.abs(d - burst * 1000) / 80) * (1 - burst) : 0;
      const a = (0.03 + 0.12 * (0.5 + 0.5 * Math.sin(t * (1.2 + r * 2.5) + r * 40)) + 0.8 * wave) * (r > 0.5 ? 1 : 0.3);
      bx.fillStyle = `rgba(200,224,106,${Math.min(1, a).toFixed(3)})`; bx.fillRect(gx, gy, 12, 12);
    }
    bx.setTransform(1, 0, 0, 1, 0, 0);
  }
  function letreiro(t) {
    const c = ctx, X = 96 * U, KS = 46, BS = 116, Y0 = 300 * U, a = 0.15, BIG = [["a", 0], ["Luna", 0], ["monta.", 1]];
    c.save(); c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U;
    c.globalAlpha = span(t, a, a + 0.15); c.font = F(600, KS); c.fillStyle = "rgba(248,248,248,0.88)"; c.fillText("Você pede,", X, Y0);
    c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width; let x = X; const y = Y0 + (KS * 0.35 + BS * 0.95) * U;
    BIG.forEach(([w, st], i) => {
      const ta = a + 0.25 + i * 0.13, k = span(t, ta, ta + 0.22), ww = c.measureText(w).width + (st ? 24 * U : 0);
      if (k > 0) { const sc = 0.86 + 0.14 * oB(k); c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x, y + 6 * U * Math.sin(t * 0.9 + i * 0.7)); c.scale(sc, sc); c.filter = `blur(${((1 - k) * 10 * U).toFixed(1)}px)`;
        if (st) { c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 30 * U; c.fillStyle = LIME; rr(c, 0, -BS * 0.8 * U, ww, BS * 1.0 * U, 14 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = "#0E0E10"; c.fillText(w, 12 * U, 0); }
        else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); }
        c.restore(); }
      x += ww + sp;
    });
    c.restore();
  }
  function texto(t, cy) {
    const c = ctx, L = campo.x - campo.w / 2 + 56 * U, R = campo.x + campo.w / 2 - 56 * U; let x = L, y = cy - campo.h / 2 + 110 * U, lh = FS * 1.5 * U, n = 0;
    c.save(); c.font = F(700, FS); c.textBaseline = "alphabetic"; const sp = c.measureText(" ").width; let cx = L, cyy = y;
    const vis = Math.floor(clamp((t - T0) * CPS, 0, totalCh));
    for (const [w, key] of PED) {
      const ww = c.measureText(w).width; if (key && x > L) x += 12 * U; if (x + ww > R) { x = L + (key ? 12 * U : 0); y += lh; }
      const shown = clamp(vis - n, 0, w.length); n += w.length + 1;
      if (shown > 0) {
        const part = w.slice(0, shown), pw = c.measureText(part).width;
        if (key && shown === w.length) { const tk = span(t, T0 + n / CPS - 0.02, T0 + n / CPS + 0.25), k = oB(tk);
          c.save(); c.shadowColor = "rgba(200,224,106,0.7)"; c.shadowBlur = 26 * U * k; c.fillStyle = `rgba(200,224,106,${0.95 * k})`; rr(c, x - 10 * U, y - FS * 0.86 * U, (ww + 20 * U) * (0.4 + 0.6 * k), FS * 1.14 * U, 12 * U); c.fill(); c.restore();
          c.fillStyle = k > 0.5 ? "#0E0E10" : "#F8F8F8"; }
        else c.fillStyle = "#F8F8F8";
        c.fillText(part, x, y); cx = x + pw; cyy = y;
      }
      x += ww + sp + (key ? 12 * U : 0);
    }
    // cursor de texto
    if (t < TSEND + 0.2 && (Math.floor(t * 2.6) % 2 === 0 || (t > T0 && t < TEND))) { c.fillStyle = LIME; c.fillRect(cx + 6 * U, cyy - FS * 0.8 * U, 5 * U, FS * 0.98 * U); }
    if (t < T0) { c.globalAlpha = 0.45; c.fillStyle = "#F8F8F8"; c.fillText("Peça qualquer coisa à Luna…", L, y); }
    c.restore();
  }
  const params = { ...PRESETS["Signature"], thickness: 34, tintOpacity: 12, rimLight: 40, intensity: 160, softness: 18 };
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    const burst = t > TSEND ? span(t, TSEND, TSEND + 1.2) : 0;
    backdrop(t, burst);
    const kin = back(span(t, 0.35, 0.95)), fy = 8 * U * Math.sin(t * 0.8), sc = 0.9 + 0.1 * kin;
    const cw = campo.w * sc, ch = campo.h * sc, cy = campo.y + fy - 60 * U * span(t, TSEND, TSEND + 0.6) * 0;
    // glow atrás do campo
    bx.save(); bx.filter = `blur(${Math.round(80 * U)}px)`; bx.globalAlpha = clamp(kin) * (0.35 + 0.15 * Math.sin(t * 1.8)) + 0.4 * (1 - burst) * (t > TSEND ? 1 : 0); bx.fillStyle = LIME; rr(bx, campo.x - cw * 0.4, cy - ch * 0.3, cw * 0.8, ch * 0.6, 60 * U); bx.fill(); bx.restore();
    ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over";
    // vidro: campo + botão enviar + pílulas dos agentes
    const send = { x: campo.x + cw / 2 - 90 * U, y: cy + ch / 2 - 80 * U, s: 112 * U * (t >= TSEND && t < TSEND + 0.3 ? 1 - 0.1 * Math.sin(Math.PI * span(t, TSEND, TSEND + 0.3)) : 1) };
    const shapes = [{ x: campo.x, y: cy, w: cw, h: ch, r: 56 * U }, { x: send.x, y: send.y, w: send.s, h: send.s, r: send.s / 2 }];
    const pills = AG.map((a, i) => { const k = back(span(t, TSEND + 0.3 + i * 0.22, TSEND + 0.85 + i * 0.22)); const w = 300 * U, h = 140 * U;
      return { k, x: 540 * U + (i - 1) * 320 * U, y: cy + ch / 2 + 190 * U + (1 - k) * 120 * U + 6 * U * Math.sin(t * 1.1 + i), w: w * (0.7 + 0.3 * k), h: h * (0.7 + 0.3 * k) }; });
    pills.forEach((p) => { if (p.k > 0.02) shapes.push({ x: p.x, y: p.y, w: p.w, h: p.h, r: p.h / 2 }); });
    lg.setBackground(out);
    lg.render([{ shapes, params: { ...params, lightAngle: -110 + 40 * Math.sin(t * 0.5) + 60 * burst } }]);
    ctx.save(); ctx.globalAlpha = clamp(kin * 1.5); ctx.drawImage(cGlass, 0, 0); ctx.restore();
    // ícone de enviar
    ctx.save(); ctx.globalAlpha = clamp(kin * 1.5); ctx.translate(send.x, send.y); ctx.strokeStyle = t > TEND - 0.1 ? LIME : "rgba(248,248,248,0.7)"; ctx.lineWidth = 8 * U; ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (t > TEND - 0.1) { ctx.shadowColor = LIME; ctx.shadowBlur = 24 * U; }
    ctx.beginPath(); ctx.moveTo(0, 22 * U); ctx.lineTo(0, -22 * U); ctx.moveTo(-18 * U, -4 * U); ctx.lineTo(0, -22 * U); ctx.lineTo(18 * U, -4 * U); ctx.stroke(); ctx.restore();
    if (burst > 0 && burst < 1) { ctx.save(); ctx.globalAlpha = (1 - burst) * 0.9; ctx.strokeStyle = LIME; ctx.lineWidth = 6 * U; ctx.shadowColor = LIME; ctx.shadowBlur = 30 * U; ctx.beginPath(); ctx.arc(send.x, send.y, send.s / 2 + burst * 260 * U, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    if (kin > 0.3) texto(t, cy);
    // pílulas: avatar + nome
    pills.forEach((p, i) => { if (p.k <= 0.02) return; ctx.save(); ctx.globalAlpha = clamp(p.k * 1.4); const r = p.h * 0.34, ax = p.x - p.w / 2 + p.h / 2;
      if (ag[i]) { ctx.save(); ctx.beginPath(); ctx.arc(ax, p.y, r, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(ag[i], ax - r, p.y - r, r * 2, r * 2); ctx.restore(); }
      ctx.strokeStyle = LIME; ctx.lineWidth = 3 * U; ctx.beginPath(); ctx.arc(ax, p.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.textBaseline = "middle"; ctx.fillStyle = "#F8F8F8"; ctx.font = F(800, 34); ctx.fillText(AG[i][0], ax + r + 16 * U, p.y - 16 * U);
      ctx.fillStyle = LIME; ctx.font = F(600, 24); ctx.fillText(AG[i][1], ax + r + 16 * U, p.y + 20 * U); ctx.restore(); });
    letreiro(t);
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
