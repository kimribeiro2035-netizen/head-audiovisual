// Luna · botão em glass com glow (ajuste do Kim no L6 e L17): letreiro pela regra em cima, botão de Liquid Glass com glow,
// clique com glow e onda, e a gata sobe por trás e se apoia no botão. Sem logo em cima.
(async () => {
  const LG = window.AgenticLiquidGlass;
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const SPLIT = q.get("split") === "1", CUT = 2.4, SHIFT = CUT - 0.7;
  const U = Math.min(W, H) / 1080, DUR = SPLIT ? 6.2 + SHIFT : 6.2, LIME = "#C8E06A";
  const out = document.getElementById("out"); out.width = W; out.height = H;
  if (!LG || !LG.supported()) { window.__error = "sem WebGL2"; return; }
  const { VPLiquidGlass, PRESETS, EASING } = LG;
  const ctx = out.getContext("2d");
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const base = mk(), bx = base.getContext("2d"), cGlass = mk();
  const lg = new VPLiquidGlass(cGlass, { unit: U, preserveDrawingBuffer: true });
  await Promise.all([500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px PJS`)));
  const gata = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "agentes/gata-recorte.png"; });
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const inOut = EASING.inOut, lerp = (a, b, k) => a + (b - a) * k, oB = (k) => 1 - Math.pow(1 - k, 3);
  const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const F = (w, px) => `${w} ${Math.round(px * U)}px PJS, system-ui, sans-serif`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const rnd = (i) => { let a = (i * 2654435761) >>> 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; };
  const T = { botao: 0.9, clique: 2.7, gata: 3.15 };
  const btn = { x: 540 * U, y: (SPLIT ? 1080 : 1240) * U, w: 640 * U, h: 156 * U };

  function backdrop(t, burst) {
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.fillStyle = "#060804"; bx.fillRect(0, 0, W, H);
    bx.setTransform(U, 0, 0, U, 0, 0);
    const orb = (x, y, r, c) => { const g = bx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); bx.fillStyle = g; bx.fillRect(x - r, y - r, r * 2, r * 2); };
    orb(300 + 40 * Math.sin(t * 0.6), 420, 720, `rgba(200,224,106,${0.3 + 0.25 * burst})`);
    orb(820, 1600, 600, "rgba(150,190,60,0.22)");
    for (let gy = 0; gy < 1920; gy += 36) for (let gx = 0; gx < 1080; gx += 36) {
      const r = rnd(gx * 977 + gy), d = Math.hypot(gx - 540, gy - 1240), wave = burst > 0 ? Math.exp(-Math.abs(d - burst * 900) / 70) * (1 - burst) : 0;
      const a = (0.04 + 0.22 * (0.5 + 0.5 * Math.sin(t * (1.5 + r * 3) + r * 40)) + 0.9 * wave) * (r > 0.45 ? 1 : 0.35);
      bx.fillStyle = `rgba(200,224,106,${Math.min(1, a).toFixed(3)})`; bx.fillRect(gx, gy, 14, 14);
    }
    bx.setTransform(1, 0, 0, 1, 0, 0);
  }

  const KICK = "Você pede, a Luna organiza,", BIG = [["o", 0], ["time", 0], ["entrega.", 1]];
  function letreiro(t) {
    const c = ctx, X = 96 * U, KS = 46, BS = 116, Y0 = 300 * U, a = 0.15;
    c.save(); c.textBaseline = "alphabetic"; c.textAlign = "left"; c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U;
    c.globalAlpha = span(t, a, a + 0.15); c.font = F(600, KS); c.fillStyle = "rgba(248,248,248,0.88)"; c.fillText(KICK, X, Y0);
    c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width; let x = X; const y = Y0 + (KS * 0.35 + BS * 0.95) * U;
    BIG.forEach(([w, st], i) => {
      const ta = a + 0.25 + i * 0.13, k = span(t, ta, ta + 0.22), ww = c.measureText(w).width + (st ? 24 * U : 0);
      if (k > 0) { const sc = 0.86 + 0.14 * oB(k); c.save(); c.globalAlpha = Math.min(1, k * 1.6); c.translate(x, y); c.scale(sc, sc); c.filter = `blur(${((1 - k) * 10 * U).toFixed(1)}px)`;
        if (st) { c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 30 * U; c.fillStyle = LIME; rr(c, 0, -BS * 0.8 * U, ww, BS * 1.0 * U, 14 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = "#0E0E10"; c.fillText(w, 12 * U, 0); }
        else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); }
        c.restore(); }
      x += ww + sp;
    });
    c.restore();
  }

  function letreiroCentro(t) {     // cena 1 do L17 dividido: o letreiro sozinho, no centro
    const c = ctx, KS = 54, BS = 132, fl = 6 * U * Math.sin(t * 0.9), out = 1 - span(t, CUT - 0.35, CUT);
    c.save(); c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U; c.globalAlpha = out;
    c.font = F(600, KS); const kw = c.measureText(KICK).width, yK = 880 * U;
    c.save(); c.globalAlpha = out * span(t, 0.15, 0.3); c.fillStyle = "rgba(248,248,248,0.9)"; c.fillText(KICK, W / 2 - kw / 2, yK + fl); c.restore();
    c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width;
    const ws = BIG.map(([w, st]) => c.measureText(w).width + (st ? 28 * U : 0)), tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let x = W / 2 - tot / 2; const y = yK + (KS * 0.35 + BS * 0.95) * U;
    BIG.forEach(([w, st], i) => { const ta = 0.4 + i * 0.13, k = span(t, ta, ta + 0.22);
      if (k > 0) { const sc = 0.86 + 0.14 * oB(k); c.save(); c.globalAlpha = out * Math.min(1, k * 1.6); c.translate(x, y + fl); c.scale(sc, sc); c.filter = `blur(${((1 - k) * 10 * U).toFixed(1)}px)`;
        if (st) { c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 34 * U; c.fillStyle = LIME; rr(c, 0, -BS * 0.8 * U, ws[i], BS * 1.0 * U, 16 * U); c.fill(); c.shadowBlur = 0; c.fillStyle = "#0E0E10"; c.fillText(w, 14 * U, 0); }
        else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); } c.restore(); }
      x += ws[i] + sp; });
    c.restore();
  }

  // nascimento em pixel glow (assinatura do Grupo Future): os pixels lima acendem e montam a forma do botão, e o vidro nasce por cima
  function pixelNasce(t, by) {
    const a0 = T.botao - 0.6, a1 = T.botao + 0.25, f0 = T.botao + 0.35, f1 = T.botao + 0.9;
    if (t < a0 || t > f1) return;
    const P = 16 * U, gap = 3 * U, w = btn.w, h = btn.h, x0 = btn.x - w / 2, y0 = by - h / 2, fade = 1 - span(t, f0, f1);
    ctx.save(); ctx.shadowColor = LIME; ctx.shadowBlur = 18 * U;
    let i = 0;
    for (let yy = 0; yy < h; yy += P + gap) for (let xx = 0; xx < w; xx += P + gap, i++) {
      const cx = xx + P / 2 - w / 2, cy = yy + P / 2 - h / 2, rx = w / 2 - h / 2;   // dentro da cápsula
      const dx = Math.max(0, Math.abs(cx) - rx); if (dx * dx + cy * cy > (h / 2) * (h / 2)) continue;
      const r = rnd(i * 31 + 7), d = Math.hypot(cx / w, cy / h), st = a0 + (a1 - a0) * (0.15 + 0.55 * d + 0.3 * r);
      const k = span(t, st, st + 0.18); if (k <= 0) continue;
      const flick = 0.75 + 0.25 * Math.sin(t * 30 + r * 50);
      ctx.globalAlpha = Math.min(1, k * 1.4) * fade * flick;
      ctx.fillStyle = r > 0.8 ? "#F4FFD0" : LIME;
      const off = (1 - oB(k)) * 60 * U * (r - 0.5);
      ctx.fillRect(x0 + xx + off, y0 + yy - off, P, P);
    }
    ctx.restore();
  }
  const params = { ...PRESETS["Signature"], thickness: 30, tintOpacity: 10, rimLight: 40, intensity: 170 };
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    if (SPLIT) {
      if (t < CUT) { backdrop(t, 0); ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over"; letreiroCentro(t); return true; }
      t = t - SHIFT;
    }
    const burst = t > T.clique ? span(t, T.clique, T.clique + 1.1) : 0;
    backdrop(t, burst);
    const kin = back(span(t, T.botao + 0.2, T.botao + 0.75)), press = t >= T.clique && t < T.clique + 0.3 ? 1 - 0.07 * Math.sin(Math.PI * span(t, T.clique, T.clique + 0.3)) : 1;
    const s = (0.6 + 0.4 * kin) * press, fy = 8 * U * Math.sin(t * 0.8), bw = btn.w * s, bh = btn.h * s, by = btn.y + fy;
    // glow do botão no fundo (o vidro refrata o glow)
    if (kin > 0.01) {
      const g = (0.5 + 0.2 * Math.sin(t * 2.2)) * clamp(kin) + 0.8 * (1 - burst) * (t > T.clique ? 1 : 0);
      bx.save(); bx.filter = `blur(${Math.round(70 * U)}px)`; bx.globalAlpha = Math.min(1, g); bx.fillStyle = LIME; rr(bx, btn.x - bw * 0.45, by - bh * 0.35, bw * 0.9, bh * 0.7, bh * 0.35); bx.fill(); bx.restore();
    }
    ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over";
    // gata sobe por trás do botão e apoia as patas na borda de cima
    const gk = span(t, T.gata, T.gata + 0.7);
    if (gk > 0) {
      const gw = 430 * U, gh = gw * gata.height / gata.width, rest = by - bh / 2 + 18 * U;   // patas na borda de cima do botão
      const gy = lerp(rest + gh * 0.2, rest - gh, back(gk));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, rest); ctx.clip(); ctx.drawImage(gata, btn.x - gw / 2, gy, gw, gh); ctx.restore();
    }
    if (kin > 0.01) {
      lg.setBackground(out);
      lg.render([{ shapes: [{ x: btn.x, y: by, w: bw, h: bh, r: bh / 2 }], params: { ...params, lightAngle: -100 + 60 * burst } }]);
      ctx.save(); ctx.globalAlpha = clamp(kin * 1.5); ctx.drawImage(cGlass, 0, 0); ctx.restore();
      // rótulo do botão
      ctx.save(); ctx.globalAlpha = clamp(kin * 1.5); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = F(700, 50 * s); ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 14 * U;
      ctx.fillStyle = t > T.clique ? LIME : "#F8F8F8"; ctx.fillText(t > T.clique ? "Time montado" : "Montar meu time", btn.x, by + 2 * U); ctx.restore();
      // anel de glow no clique
      if (burst > 0 && burst < 1) { ctx.save(); ctx.globalAlpha = (1 - burst) * 0.9; ctx.strokeStyle = LIME; ctx.lineWidth = 6 * U; ctx.shadowColor = LIME; ctx.shadowBlur = 30 * U;
        rr(ctx, btn.x - bw / 2 - burst * 120 * U, by - bh / 2 - burst * 120 * U, bw + burst * 240 * U, bh + burst * 240 * U, bh / 2 + burst * 120 * U); ctx.stroke(); ctx.restore(); }
    }
    pixelNasce(t, by);
    // patas por cima do vidro (a gata se apoia no botão)
    if (gk > 0) {
      const gw = 430 * U, gh = gw * gata.height / gata.width, rest = by - bh / 2 + 18 * U, gy = lerp(rest + gh * 0.2, rest - gh, back(gk));
      const pawTop = gy + gh * 0.86;
      ctx.save(); ctx.beginPath(); ctx.rect(0, pawTop, W, Math.max(0, rest + 30 * U - pawTop)); ctx.clip();
      ctx.drawImage(gata, btn.x - gw / 2, gy, gw, gh); ctx.restore();
    }
    // cursor
    const cm = span(t, 1.6, T.clique - 0.05), ca = span(t, 1.5, 1.7) * (1 - span(t, T.clique + 0.5, T.clique + 0.7));
    if (ca > 0) {
      const cx = lerp(btn.x + 420 * U, btn.x + 120 * U, inOut(cm)), cy = lerp(btn.y + 380 * U, btn.y + 30 * U, inOut(cm)), sc = press < 1 ? 0.88 : 1;
      ctx.save(); ctx.globalAlpha = ca; ctx.translate(cx, cy); ctx.scale(sc * 1.5 * U, sc * 1.5 * U); ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineTo(9, 26); ctx.lineTo(16, 41); ctx.lineTo(22, 38); ctx.lineTo(15, 24); ctx.lineTo(27, 24); ctx.closePath();
      ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#111"; ctx.stroke(); ctx.restore();
    }
    if (!SPLIT) letreiro(t);
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
