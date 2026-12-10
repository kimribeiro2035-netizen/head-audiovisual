// Luna · Motor Luna v1 · Tela do app + Prova (trecho 15,5 a 24,5 s da peça)
// A tela nasce do pixel com glow do mecanismo ao vivo, vira a Janela de vidro em Liquid Glass (refração real)
// e a câmera vai a cada papel citado. Na Prova, a janela em plano aberto, o glow de três agentes ao mesmo tempo,
// o clique em Aprovar e o anel. renderAt(t) desenha o quadro inteiro só a partir de t.
(async () => {
  const LG = window.AgenticLiquidGlass;
  const q = new URLSearchParams(location.search);
  const M3 = window.LUNA_3D || null, K3 = M3 ? M3.k : 1;
  const W = Math.round(+(q.get("w") || 1080) * K3), H = Math.round(+(q.get("h") || 1920) * K3), RENDER = q.has("render");
  const U = Math.min(W, H) / 1080, DUR = 7.2, LIME = "#C8E06A";
  const out = document.getElementById(M3 ? "flat" : "out"); out.width = W; out.height = H;
  if (!LG || !LG.supported()) { window.__error = "sem WebGL2"; return; }
  const { VPLiquidGlass, DEFAULTS, PRESETS, EASING } = LG;
  const ctx = out.getContext("2d");
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const base = mk(), bx = base.getContext("2d"), cGlass = mk();
  const lg = new VPLiquidGlass(cGlass, { unit: U, preserveDrawingBuffer: true });

  // ---------- dados da peça ----------
  const P0 = {
    canal: "meu-projeto", sub: "3 agentes · todos com o Claude", voce: "Você", hora: "20:00",
    pedido: (window.LUNA_3D && window.LUNA_3D.pedido) || "Luna, continua o meu projeto de onde parou.",
    luna: "dividiu em 3 tarefas",
    papeis: [
      { area: "Tech lead", ag: "Luna", img: "luna", linha: "com a memória do projeto", cap: ["um ", "tech lead"] },
      { area: "Escreve", ag: "Dev", img: "theo", linha: "com a memória do projeto", cap: ["um que ", "escreve"] },
      { area: "Testa", ag: "Revisora", img: "lola", linha: "com a memória do projeto", cap: ["um que ", "testa"] },
    ],
    fim: ["Todos ", "ao mesmo tempo."],
    fimRegra: ["Todos", [["ao", 0], ["mesmo", 0], ["tempo.", 1]]],
  };
  const P = Object.assign(P0, (window.LUNA_3D && window.LUNA_3D.dados) || {});
  const imgs = {};
  await Promise.all(["luna", ...P.papeis.map((p) => p.img)].map((n) => new Promise((ok) => {
    const i = new Image(); i.onload = () => { imgs[n] = i; ok(); }; i.onerror = ok; i.src = `agentes/agente-${n}.png`;
  })));
  await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px PJS`)));

  // ---------- ajudas ----------
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const inOut = EASING.inOut, weight = EASING.gewicht;
  const lerp = (a, b, k) => a + (b - a) * k;
  const F = (w, px) => `${w} ${px}px PJS, system-ui, sans-serif`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const rnd = (i) => { let a = (i * 2654435761) >>> 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; };

  // ---------- janela (mundo = 1080 x 1920) ----------
  const win = { cx: 540, cy: 1000, w: 940, h: 1260, r: 60 };
  const x0 = win.cx - win.w / 2, y0 = win.cy - win.h / 2;
  const card = (j) => ({ x: x0 + 40, y: y0 + 430 + j * 196, w: win.w - 80, h: 176 });
  const btn = { x: win.cx - 200, y: y0 + win.h - 170, w: 400, h: 104 };

  // ---------- tempos ----------
  const VIS = [1.25, 2.35, 3.45];          // câmera em cada papel
  const PROVA = 4.4, PRONTO = 5.4, CLIQUE = 6.1;

  function camera(t) {
    const wide = { s: 1, x: win.cx, y: 960 + 40 };
    const at = (j) => { const c = card(j); return { s: 1.4, x: c.x + c.w / 2, y: c.y + c.h / 2 - 60 }; };
    let a = wide, b = wide, k = 0;
    if (t < VIS[0] - 0.4) return { s: lerp(1.06, 1, inOut(span(t, 0, 0.85))), x: wide.x, y: wide.y };
    for (let j = 0; j < VIS.length; j++) {
      const t0 = VIS[j] - 0.4, t1 = VIS[j];
      if (t >= t0 && t < t1) { a = j ? at(j - 1) : wide; b = at(j); k = inOut(span(t, t0, t1)); return mix(a, b, k); }
      if (t >= t1 && t < (VIS[j + 1] || PROVA) - 0.4) return at(j);
    }
    if (t < PROVA + 0.3) return mix(at(VIS.length - 1), wide, inOut(span(t, PROVA - 0.4, PROVA + 0.3)));
    return { s: lerp(1, 0.97, span(t, PROVA + 0.3, DUR)), x: wide.x, y: wide.y };
    function mix(a, b, k) { return { s: lerp(a.s, b.s, k), x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) }; }
  }
  const toS = (cam, x, y) => [(x - cam.x) * cam.s * U + W / 2, (y - cam.y) * cam.s * U + H / 2];

  // ---------- fundo: glow, feixe e pixels do mecanismo ao vivo ----------
  function backdrop(t, cam) {
    const k = 0.35, s = 1 + (cam.s - 1) * k, fx = lerp(540, cam.x, k), fy = lerp(960, cam.y, k);
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.fillStyle = "#060804"; bx.fillRect(0, 0, W, H);
    bx.setTransform(s * U, 0, 0, s * U, W / 2 - fx * s * U, H / 2 - fy * s * U);
    const orb = (x, y, r, c) => { const g = bx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); bx.fillStyle = g; bx.fillRect(x - r, y - r, r * 2, r * 2); };
    orb(330 + 40 * Math.sin(t * 0.7), 300, 700, "rgba(200,224,106,0.42)");
    orb(820, 1500 + 60 * Math.cos(t * 0.5), 620, "rgba(150,190,60,0.30)");
    // grade de pixels
    const st = 36;
    for (let gy = -400; gy < 2320; gy += st) for (let gx = -400; gx < 1480; gx += st) {
      const i = ((gx + 400) / st) * 977 + (gy + 400) / st, r = rnd(i);
      const beam = 540 + 70 * Math.sin(gy / 520 + t * 0.6);
      const near = Math.exp(-Math.abs(gx - beam) / 160);
      const tw = 0.5 + 0.5 * Math.sin(t * (1.5 + r * 3) + r * 40);
      const a = (0.05 + 0.5 * near * tw) * (r > 0.45 ? 1 : 0.35);
      bx.fillStyle = `rgba(200,224,106,${a.toFixed(3)})`; bx.fillRect(gx, gy, 14, 14);
    }
    // feixe vertical
    bx.save(); bx.lineCap = "round";
    for (const [w, a] of [[90, 0.10], [36, 0.25], [12, 0.6], [4, 1]]) {
      bx.strokeStyle = a === 1 ? "#F4FFD0" : `rgba(200,224,106,${a})`; bx.lineWidth = w; bx.beginPath();
      for (let y = -400; y <= 2320; y += 40) { const x = 540 + 70 * Math.sin(y / 520 + t * 0.6); y === -400 ? bx.moveTo(x, y) : bx.lineTo(x, y); }
      bx.stroke();
    }
    bx.restore();
    bx.setTransform(1, 0, 0, 1, 0, 0);
  }

  // ---------- nascimento em pixel ----------
  function pixels(t, cam) {
    if (t > 1.2) return;
    const c = 30;
    ctx.save(); ctx.setTransform(cam.s * U, 0, 0, cam.s * U, W / 2 - cam.x * cam.s * U, H / 2 - cam.y * cam.s * U);
    ctx.shadowColor = LIME; ctx.shadowBlur = 18;
    for (let y = y0; y < y0 + win.h; y += c) for (let x = x0; x < x0 + win.w; x += c) {
      const i = (x - x0) * 31 + (y - y0), r = rnd(i + 7);
      const dist = Math.hypot(x - win.cx, y - win.cy) / 900;
      const ta = dist * 0.3 + r * 0.2;
      const on = span(t, ta, ta + 0.08), off = 1 - span(t, ta + 0.3 + r * 0.2, ta + 0.55 + r * 0.2);
      const a = on * off; if (a <= 0.01) continue;
      ctx.globalAlpha = a * (r > 0.3 ? 1 : 0.5); ctx.fillStyle = r > 0.8 ? "#F4FFD0" : LIME;
      ctx.fillRect(x + 3, y + 3, c - 6, c - 6);
    }
    ctx.restore();
  }

  // ---------- conteúdo da janela (nítido, por cima do vidro) ----------
  function text(c, s, x, y, f, col, al = "left") { c.font = f; c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); }
  function avatar(c, n, x, y, d) {
    c.save(); c.beginPath(); c.arc(x + d / 2, y + d / 2, d / 2, 0, Math.PI * 2); c.fillStyle = "rgba(255,255,255,0.14)"; c.fill(); c.clip();
    if (imgs[n]) c.drawImage(imgs[n], x, y, d, d); c.restore();
  }
  function statusPill(c, x, y, pronto, t, glow) {
    const lbl = pronto ? "Pronto" : "Trabalhando", w = pronto ? 150 : 210, h = 50;
    c.save(); rr(c, x, y, w, h, 25); c.fillStyle = pronto ? LIME : "rgba(255,255,255,0.12)"; c.fill();
    if (!pronto) { c.strokeStyle = glow ? LIME : "rgba(255,255,255,0.25)"; c.lineWidth = 2; c.stroke(); }
    if (pronto) { c.strokeStyle = "#16200a"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(x + 22, y + 26); c.lineTo(x + 32, y + 36); c.lineTo(x + 48, y + 16); c.stroke(); }
    else { const a = t * 6; c.strokeStyle = LIME; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); c.arc(x + 30, y + 25, 11, a, a + 4.2); c.stroke(); }
    text(c, lbl, x + 58, y + 34, F(700, 24), pronto ? "#16200a" : "#fff"); c.restore();
  }
  function content(t, cam, alpha) {
    if (alpha <= 0) return;
    const c = ctx; c.save();
    c.setTransform(cam.s * U, 0, 0, cam.s * U, W / 2 - cam.x * cam.s * U, H / 2 - cam.y * cam.s * U);
    c.globalAlpha = alpha; c.textBaseline = "alphabetic";
    c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 10;
    // topo
    text(c, "#", x0 + 50, y0 + 92, F(800, 46), LIME); text(c, P.canal, x0 + 96, y0 + 92, F(800, 46), "#fff");
    text(c, P.sub, x0 + 52, y0 + 136, F(500, 26), "rgba(255,255,255,0.72)");
    c.shadowBlur = 0; c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(x0 + 40, y0 + 168, win.w - 80, 2); c.shadowBlur = 10;
    // pedido
    const ap = span(t, 0.65, 0.9);
    c.globalAlpha = alpha * ap; rr(c, x0 + 40, y0 + 194, win.w - 80, 116, 26); c.fillStyle = "rgba(200,224,106,0.16)"; c.fill();
    c.beginPath(); c.arc(x0 + 92, y0 + 252, 26, 0, Math.PI * 2); c.fillStyle = "#f6c7dc"; c.fill();
    text(c, "V", x0 + 92, y0 + 262, F(800, 26), "#a0285c", "center");
    text(c, P.voce, x0 + 136, y0 + 240, F(800, 26), "#ff9cc8"); text(c, P.hora, x0 + 222, y0 + 240, F(500, 22), "rgba(255,255,255,0.6)");
    const n = P.pedido.length;
    text(c, P.pedido.slice(0, n), x0 + 136, y0 + 282, F(600, 30), "#fff");
    // Luna
    const al = span(t, 0.8, 1.0); c.globalAlpha = alpha * al;
    avatar(c, "luna", x0 + 46, y0 + 334, 60);
    text(c, "Luna", x0 + 122, y0 + 362, F(800, 28), "#fff");
    rr(c, x0 + 196, y0 + 338, 74, 32, 10); c.fillStyle = LIME; c.fill(); text(c, "Líder", x0 + 233, y0 + 362, F(800, 20), "#16200a", "center");
    text(c, P.luna, x0 + 122, y0 + 396, F(500, 24), "rgba(255,255,255,0.75)");
    // cartões
    P.papeis.forEach((p, j) => {
      const cd = card(j), ta = 0.9 + 0.08 * j, a = span(t, ta, ta + 0.3);
      if (a <= 0) return;
      const visita = t >= VIS[j] - 0.2 && t < (VIS[j + 1] || PROVA) - 0.2;
      const prova3 = t >= PROVA + 0.3 && t < PRONTO + 0.3;
      const glow = visita ? span(t, VIS[j] - 0.2, VIS[j] + 0.2) : prova3 ? 0.7 + 0.3 * Math.sin((t - PROVA) * 7 + j) : 0;
      const pronto = t >= PRONTO;
      c.save(); c.globalAlpha = alpha * a; c.translate(0, (1 - weight(a)) * 30);
      if (glow > 0) { c.shadowColor = LIME; c.shadowBlur = 50 * glow; }
      rr(c, cd.x, cd.y, cd.w, cd.h, 30); c.fillStyle = `rgba(14,18,9,${0.45 + 0.1 * glow})`; c.fill();
      c.lineWidth = glow > 0 ? 3 : 2; c.strokeStyle = glow > 0 ? `rgba(200,224,106,${0.4 + 0.6 * glow})` : "rgba(255,255,255,0.22)"; c.stroke();
      c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 8;
      avatar(c, p.img, cd.x + 28, cd.y + 40, 96);
      text(c, p.ag, cd.x + 148, cd.y + 70, F(800, 38), "#fff");
      const wa = (c.font = F(800, 38), c.measureText(p.ag + "  ").width);
      text(c, p.area, cd.x + 148 + wa, cd.y + 70, F(700, 28), LIME);
      text(c, p.linha, cd.x + 148, cd.y + 112, F(500, 28), "rgba(255,255,255,0.88)");
      statusPill(c, cd.x + cd.w - 236, cd.y + 22, pronto, t, glow > 0);
      c.restore();
    });
    // botão Aprovar
    const ab = span(t, PRONTO + 0.1, PRONTO + 0.5);
    if (ab > 0) {
      const clicado = t >= CLIQUE, press = clicado ? 1 - 0.06 * Math.exp(-(t - CLIQUE) * 9) * Math.sin(Math.min(1, (t - CLIQUE) * 12) * Math.PI) : 1;
      c.save(); c.globalAlpha = alpha * ab; c.translate(btn.x + btn.w / 2, btn.y + btn.h / 2 + (1 - weight(ab)) * 40); c.scale(press, press);
      c.shadowColor = LIME; c.shadowBlur = clicado ? 60 : 24;
      rr(c, -btn.w / 2, -btn.h / 2, btn.w, btn.h, 52); c.fillStyle = clicado ? LIME : "rgba(200,224,106,0.22)"; c.fill();
      c.lineWidth = 3; c.strokeStyle = LIME; c.stroke(); c.shadowBlur = 0;
      text(c, clicado ? "Aprovado" : "Aprovar", 0, 13, F(800, 38), clicado ? "#16200a" : "#fff", "center");
      c.restore();
      // anel do clique
      if (t >= CLIQUE && t < CLIQUE + 1) {
        const k = span(t, CLIQUE, CLIQUE + 0.9);
        for (const d of [0, 0.15]) {
          const kk = span(t, CLIQUE + d, CLIQUE + 0.9 + d);
          c.save(); c.globalAlpha = alpha * (1 - kk); c.strokeStyle = LIME; c.lineWidth = 6 * (1 - kk) + 1; c.shadowColor = LIME; c.shadowBlur = 30;
          c.beginPath(); c.ellipse(btn.x + btn.w / 2, btn.y + btn.h / 2, btn.w / 2 + 160 * EASING.out(kk), btn.h / 2 + 160 * EASING.out(kk), 0, 0, Math.PI * 2); c.stroke(); c.restore();
        }
        void k;
      }
      // cursor
      const cm = span(t, PRONTO + 0.3, CLIQUE - 0.08), cx = lerp(btn.x + btn.w + 160, btn.x + btn.w * 0.62, inOut(cm)), cy = lerp(btn.y + 260, btn.y + btn.h * 0.6, inOut(cm));
      const ca = span(t, PRONTO + 0.3, PRONTO + 0.5) * (1 - span(t, CLIQUE + 0.7, CLIQUE + 0.95));
      if (ca > 0) {
        const sc = t >= CLIQUE && t < CLIQUE + 0.12 ? 0.88 : 1;
        c.save(); c.globalAlpha = alpha * ca; c.translate(cx, cy); c.scale(sc * 1.4, sc * 1.4); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 10;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 34); c.lineTo(9, 26); c.lineTo(16, 41); c.lineTo(22, 38); c.lineTo(15, 24); c.lineTo(27, 24); c.closePath();
        c.fillStyle = "#fff"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#111"; c.stroke(); c.restore();
      }
    }
    c.restore();
  }

  // ---------- legendas (tela) ----------
  function legenda(t) { return legendaOn(ctx, t); }
  function legendaOn(ctx, t) { return (q.get("let") === "regra") ? legendaRegraOn(ctx, t) : legendaVelhaOn(ctx, t); }
  // kit de letra do Vidro (regra do Conselho 05/12): legenda par no peito com pop palavra a palavra, letreiro fixo em cima com a palavra-chave em caixa lima
  function legendaRegraOn(ctx, t) {
    const U = ctx.canvas.width / 1080, W2 = ctx.canvas.width, H2 = ctx.canvas.height, oB = (k) => 1 - Math.pow(1 - k, 3);
    ctx.save(); ctx.textBaseline = "alphabetic"; ctx.textAlign = "left"; ctx.shadowColor = "rgba(0,0,0,0.65)"; ctx.shadowBlur = 22 * U;
    P.papeis.forEach((p, j) => {
      const a0 = VIS[j] + 0.05, b0 = (VIS[j + 1] || PROVA) - 0.2;
      if (t < a0 || t > b0) return;
      const out = 1 - span(t, b0 - 0.15, b0), CS = Math.round(50 * U); ctx.font = F(800, CS);
      const ws = []; p.cap[0].trim().split(" ").forEach((w) => ws.push([w, 0])); p.cap[1].trim().split(" ").forEach((w) => ws.push([w, 1]));
      const sp = ctx.measureText(" ").width; let tw = 0; ws.forEach(([w]) => (tw += ctx.measureText(w).width + sp)); tw -= sp;
      let x = W2 / 2 - tw / 2; const y = H2 * 0.925;
      ws.forEach(([w, st], i) => {
        const ta = a0 + i * 0.12, k = span(t, ta, ta + 0.2), ww = ctx.measureText(w).width;
        if (k > 0) { const sc = 0.86 + 0.14 * oB(k); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6) * out; ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = st ? LIME : "#F8F8F8"; ctx.fillText(w, 0, 0); ctx.restore(); }
        x += ww + sp;
      });
    });
    const a = PROVA + 0.2;
    if (t >= a) {
      const X = 96 * U, KS = Math.round(42 * U), BS = Math.round(96 * U), Y0 = 150 * U;
      ctx.globalAlpha = span(t, a, a + 0.15); ctx.font = F(600, KS); ctx.fillStyle = "rgba(248,248,248,0.88)"; ctx.fillText(P.fimRegra[0], X, Y0);
      ctx.font = F(800, BS); ctx.letterSpacing = `${-0.035 * BS}px`; const sp = ctx.measureText(" ").width; let x = X; const y = Y0 + KS * 0.35 + BS * 0.95;
      P.fimRegra[1].forEach(([w, st], i) => {
        const ta = a + 0.12 + i * 0.13, k = span(t, ta, ta + 0.22), ww = ctx.measureText(w).width + (st ? 24 * U : 0);
        if (k > 0) { const sc = 0.86 + 0.14 * oB(k); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6); ctx.translate(x, y); ctx.scale(sc, sc);
          if (st) { ctx.shadowBlur = 0; ctx.fillStyle = LIME; rr(ctx, 0, -BS * 0.8, ww, BS * 1.0, 14 * U); ctx.fill(); ctx.fillStyle = "#0E0E10"; ctx.fillText(w, 12 * U, 0); }
          else { ctx.fillStyle = "#F8F8F8"; ctx.fillText(w, 0, 0); }
          ctx.restore(); }
        x += ww + sp;
      });
    }
    ctx.restore();
  }
  function legendaVelhaOn(ctx, t) {
    const U = ctx.canvas.width / 1080, W2 = ctx.canvas.width, H2 = ctx.canvas.height;
    ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 24 * U;
    P.papeis.forEach((p, j) => {
      const a = span(t, VIS[j] + 0.05, VIS[j] + 0.3) * (1 - span(t, (VIS[j + 1] || PROVA) - 0.4, (VIS[j + 1] || PROVA) - 0.2));
      if (a <= 0) return;
      ctx.globalAlpha = a; const y = ctx.canvas.height * 0.86 + (1 - a) * 20 * U;
      ctx.font = F(800, Math.round(54 * U)); ctx.fillStyle = LIME;
      const w1 = ctx.measureText(p.cap[0]).width; ctx.font = F(800, Math.round(54 * U)); const w2 = ctx.measureText(p.cap[1]).width;
      ctx.textAlign = "left"; const xs = W2 / 2 - (w1 + w2) / 2;
      ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = "rgba(6,9,4,0.62)"; rr(ctx, xs - 34 * U, y - 66 * U, w1 + w2 + 68 * U, 96 * U, 48 * U); ctx.fill(); ctx.restore();
      if (w1 + w2 > W2 * 0.9) { ctx.textAlign = "center"; ctx.fillStyle = LIME; ctx.fillText(p.ag, W2 / 2, y - 36 * U); ctx.fillStyle = "#fff"; ctx.fillText(p.linha, W2 / 2, y + 40 * U); }
      else { ctx.fillStyle = "#fff"; ctx.fillText(p.cap[0], xs, y); ctx.fillStyle = LIME; ctx.fillText(p.cap[1], xs + w1, y); }
    });
    const af = span(t, PROVA + 0.2, PROVA + 0.5);
    if (af > 0) {
      ctx.globalAlpha = af; ctx.font = F(800, Math.round(84 * U)); const y = H2 * 0.12 + (1 - af) * 24 * U;
      const w1 = ctx.measureText(P.fim[0]).width, w2 = ctx.measureText(P.fim[1]).width, xs = W2 / 2 - (w1 + w2) / 2;
      ctx.textAlign = "left"; ctx.fillStyle = "#fff"; ctx.fillText(P.fim[0], xs, y); ctx.fillStyle = LIME; ctx.fillText(P.fim[1], xs + w1, y);
    }
    ctx.restore();
  }

  const params = { ...DEFAULTS, ...PRESETS["Signature"] };
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    const cam = M3 ? { s: 1, x: win.cx, y: 960 } : camera(t);
    backdrop(t, cam);
    ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over";
    const ga = weight(span(t, 0.35, 0.9));
    if (ga > 0) {
      const [sx, sy] = toS(cam, win.cx, win.cy), sc = cam.s * U * lerp(0.94, 1, ga);
      lg.setBackground(base);
      lg.render([{ shapes: [{ x: sx, y: sy, w: win.w * sc, h: win.h * sc, r: win.r * sc }], params }]);
      ctx.save(); ctx.globalAlpha = ga; ctx.drawImage(cGlass, 0, 0); ctx.restore();
    }
    pixels(t, cam);
    content(t, cam, span(t, 0.6, 0.85));
    if (!M3) legenda(t);
    return true;
  }

  if (M3) { window.LUNA_FLAT = { renderAt, canvas: out, base, legenda: (c, t) => { const o = ctx; return legendaOn(c, t); }, win, card, btn, VIS, PROVA, PRONTO, CLIQUE, DUR, U, W, H, camera, span, inOut, weight, lerp, ga: (t) => weight(span(t, 0.35, 0.9)) }; renderAt(0); return; }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  if (!RENDER) { const t0 = performance.now(); const tick = (n) => { renderAt(((n - t0) / 1000) % DUR); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  renderAt(0);
  window.ready = true;
})();
