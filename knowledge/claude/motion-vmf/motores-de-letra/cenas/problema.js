// Luna · peça única · Problema (3,5 a 15,5 s do roteiro): cartão de Liquid Glass com o código andando e a barra de uso
// enchendo; no limite a luz cai; quando volta, o texto some e começa do zero; fecha com "O problema não é o Claude."
(async () => {
  const LG = window.AgenticLiquidGlass;
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = Math.min(W, H) / 1080, DUR = 10.2, LIME = "#C8E06A";
  const out = document.getElementById("out"); out.width = W; out.height = H;
  if (!LG || !LG.supported()) { window.__error = "sem WebGL2"; return; }
  const { VPLiquidGlass, DEFAULTS, PRESETS, EASING } = LG;
  const ctx = out.getContext("2d");
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const base = mk(), bx = base.getContext("2d"), cGlass = mk();
  const lg = new VPLiquidGlass(cGlass, { unit: U, preserveDrawingBuffer: true });
  await Promise.all([500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px PJS`)));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const inOut = EASING.inOut, weight = EASING.gewicht, lerp = (a, b, k) => a + (b - a) * k;
  const F = (w, px) => `${w} ${Math.round(px * U)}px PJS, system-ui, sans-serif`, MONO = (px) => `500 ${Math.round(px * U)}px "DejaVu Sans Mono", ui-monospace, monospace`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const rnd = (i) => { let a = (i * 2654435761) >>> 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; };

  const T = { limite: 4.2, volta: 6.4, virada: 8.6 };
  const CODE = [
    "export function salvarPedido(pedido) {",
    "  const itens = pedido.itens.filter(ok);",
    "  const total = somar(itens);",
    "  if (!total) return erro(\"vazio\");",
    "  return banco.salvar({ ...pedido, total });",
    "}",
    "",
    "// próximo: tela de pagamento",
  ];
  const card = { x: 540 * U, y: 1010 * U, w: 940 * U, h: 860 * U, r: 56 * U };
  const cx0 = card.x - card.w / 2, cy0 = card.y - card.h / 2;

  function luz(t) { return 1 - 0.7 * weight(span(t, T.limite, T.limite + 0.5)) + 0.7 * inOut(span(t, T.volta - 0.3, T.volta + 0.2)) - 0.45 * inOut(span(t, T.virada, T.virada + 0.5)); }

  function backdrop(t) {
    const L = clamp(luz(t), 0.15, 1);
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.fillStyle = "#060804"; bx.fillRect(0, 0, W, H);
    bx.setTransform(U, 0, 0, U, 0, 0);
    const orb = (x, y, r, c) => { const g = bx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); bx.fillStyle = g; bx.fillRect(x - r, y - r, r * 2, r * 2); };
    orb(300 + 40 * Math.sin(t * 0.6), 360, 720, `rgba(200,224,106,${0.42 * L})`);
    orb(820, 1560, 600, `rgba(150,190,60,${0.3 * L})`);
    const st = 36;
    for (let gy = 0; gy < 1920; gy += st) for (let gx = 0; gx < 1080; gx += st) {
      const r = rnd(gx * 977 + gy), beam = 540 + 70 * Math.sin(gy / 520 + t * 0.6), near = Math.exp(-Math.abs(gx - beam) / 160);
      const a = (0.05 + 0.45 * near * (0.5 + 0.5 * Math.sin(t * (1.5 + r * 3) + r * 40))) * (r > 0.45 ? 1 : 0.35) * L;
      bx.fillStyle = `rgba(200,224,106,${a.toFixed(3)})`; bx.fillRect(gx, gy, 14, 14);
    }
    for (const [w, a] of [[90, 0.1], [36, 0.25], [12, 0.6], [4, 1]]) {
      bx.strokeStyle = a === 1 ? `rgba(244,255,208,${L})` : `rgba(200,224,106,${a * L})`; bx.lineWidth = w; bx.lineCap = "round"; bx.beginPath();
      for (let y = 0; y <= 1920; y += 40) { const x = 540 + 70 * Math.sin(y / 520 + t * 0.6); y ? bx.lineTo(x, y) : bx.moveTo(x, y); }
      bx.stroke();
    }
    bx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function typed(t) {                       // quantos caracteres do código estão na tela
    const total = CODE.join("\n").length;
    if (t < T.limite) return Math.floor(total * 0.92 * span(t, 0.3, T.limite));
    if (t < T.volta) return Math.floor(total * 0.92);
    return Math.floor(total * 0.35 * span(t, T.volta + 0.35, T.virada + 0.6));   // do zero, devagar
  }
  function uso(t) {
    if (t < T.limite) return lerp(0.18, 1, inOut(span(t, 0.3, T.limite)));
    if (t < T.volta) return 1;
    return lerp(0, 0.08, span(t, T.volta, T.virada));
  }

  function content(t) {
    const c = ctx; c.save(); c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 8 * U;
    const dim = 1 - 0.55 * inOut(span(t, T.virada, T.virada + 0.5));
    c.globalAlpha = dim;
    c.font = F(800, 40); c.fillStyle = LIME; c.fillText("●", cx0 + 48 * U, cy0 + 86 * U);
    c.font = F(800, 40); c.fillStyle = "#fff"; c.fillText("meu-projeto", cx0 + 96 * U, cy0 + 88 * U);
    c.font = F(500, 26); c.fillStyle = "rgba(255,255,255,0.6)"; c.fillText("salvar-pedido.ts", cx0 + 98 * U, cy0 + 128 * U);
    c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(cx0 + 40 * U, cy0 + 158 * U, card.w - 80 * U, 2 * U);
    // código
    let n = typed(t); c.font = MONO(27);
    const lines = CODE.join("\n").slice(0, n).split("\n");
    lines.forEach((ln, i) => {
      const y = cy0 + (222 + i * 50) * U;
      c.fillStyle = "rgba(255,255,255,0.35)"; c.fillText(String(i + 1).padStart(2, " "), cx0 + 46 * U, y);
      c.fillStyle = ln.trim().startsWith("//") ? "rgba(200,224,106,0.8)" : "rgba(255,255,255,0.92)"; c.fillText(ln, cx0 + 100 * U, y);
      if (i === lines.length - 1 && (Math.floor(t * 2.4) % 2 === 0 || t < T.limite)) { const w = c.measureText(ln).width; c.fillStyle = LIME; c.fillRect(cx0 + 104 * U + w, y - 26 * U, 4 * U, 32 * U); }
    });
    // barra de uso
    const by = cy0 + card.h - 120 * U, bw = card.w - 96 * U, u = uso(t), cheio = t >= T.limite && t < T.volta;
    c.font = F(600, 24); c.fillStyle = "rgba(255,255,255,0.7)"; c.fillText("uso da sessão", cx0 + 48 * U, by - 18 * U);
    c.textAlign = "right"; c.fillText(Math.round(u * 100) + "%", cx0 + 48 * U + bw, by - 18 * U); c.textAlign = "left";
    rr(c, cx0 + 48 * U, by, bw, 18 * U, 9 * U); c.fillStyle = "rgba(255,255,255,0.14)"; c.fill();
    c.save(); c.shadowColor = LIME; c.shadowBlur = cheio ? 0 : 18 * U; rr(c, cx0 + 48 * U, by, Math.max(18 * U, bw * u), 18 * U, 9 * U);
    c.fillStyle = cheio ? "rgba(255,255,255,0.45)" : LIME; c.fill(); c.restore();
    c.restore();
    // aviso de limite por cima
    const a = span(t, T.limite + 0.15, T.limite + 0.4) * (1 - span(t, T.volta - 0.3, T.volta));
    if (a > 0) {
      c.save(); c.globalAlpha = a; const w = 700 * U, h = 230 * U, x = card.x - w / 2, y = card.y - h / 2 - 40 * U + (1 - weight(a)) * 30 * U;
      c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 40 * U; rr(c, x, y, w, h, 36 * U); c.fillStyle = "rgba(14,16,12,0.94)"; c.fill(); c.shadowBlur = 0;
      c.lineWidth = 2 * U; c.strokeStyle = "rgba(255,255,255,0.2)"; c.stroke();
      c.textAlign = "center"; c.font = F(800, 46); c.fillStyle = "#fff"; c.fillText("Limite atingido", card.x, y + 100 * U);
      c.font = F(500, 32); c.fillStyle = "rgba(255,255,255,0.7)"; c.fillText("volte mais tarde", card.x, y + 160 * U);
      c.restore();
    }
  }

  // legendas da fala
  const LEG = [
    [0.2, 2.1, ["Você estava ", "no ritmo."]],
    [2.1, T.limite - 0.05, ["O código andando, ", "o texto saindo."]],
    [T.limite + 0.1, T.volta - 0.2, ["E aí: ", "limite atingido."]],
    [T.volta, T.virada - 0.1, ["E quando volta, ", "explica tudo de novo."]],
  ];
  function legenda(t) {
    const c = ctx; c.save(); c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 24 * U;
    for (const [a, b, [p1, p2]] of LEG) {
      const k = span(t, a, a + 0.25) * (1 - span(t, b - 0.2, b)); if (k <= 0) continue;
      c.globalAlpha = k; c.font = F(800, 52); const w1 = c.measureText(p1).width, w2 = c.measureText(p2).width;
      const y = H * 0.2 + (1 - k) * 18 * U;
      if (w1 + w2 < W * 0.9) { const xs = W / 2 - (w1 + w2) / 2; c.fillStyle = "#fff"; c.fillText(p1, xs, y); c.fillStyle = LIME; c.fillText(p2, xs + w1, y); }
      else { c.textAlign = "center"; c.fillStyle = "#fff"; c.fillText(p1.trim(), W / 2, y - 34 * U); c.fillStyle = LIME; c.fillText(p2, W / 2, y + 34 * U); c.textAlign = "left"; }
    }
    const k = span(t, T.virada + 0.2, T.virada + 0.6);
    if (k > 0) {
      c.globalAlpha = k; c.textAlign = "center"; c.font = F(800, 92); const y = card.y + (1 - weight(k)) * 30 * U;
      c.fillStyle = "#fff"; c.fillText("O problema", W / 2, y - 60 * U); c.fillStyle = LIME; c.fillText("não é o Claude.", W / 2, y + 50 * U);
    }
    c.restore();
  }


  // lettering pela regra do Conselho (05/12): zona fixa acima do cartão, pequeno sobre grande, uma palavra em caixa lima, pop curto no tempo da fala
  const REGRA = q.get("let") === "regra";
  const BEATS = [
    [0.2, 2.1, "Você estava", [["no", 0], ["ritmo.", 1]]],
    [2.1, T.limite - 0.05, "O código andando,", [["o", 0], ["texto", 0], ["saindo.", 1]]],
    [T.limite + 0.1, T.volta - 0.2, "E aí:", [["limite", 1], ["atingido.", 0]]],
    [T.volta, T.virada - 0.1, "E quando volta,", [["explica", 0], ["tudo", 0], ["de novo.", 1]]],
    [T.virada + 0.2, DUR + 1, "O problema", [["não", 0], ["é", 0], ["o", 0], ["Claude.", 1]]],
  ];
  const outB = (k) => 1 - Math.pow(1 - k, 3);
  function legendaRegra(t) {
    const c = ctx, X = 96 * U, MAXW = W - 2 * X, KS = 46, BS = 116, Y0 = 250 * U;
    c.save(); c.textBaseline = "alphabetic"; c.textAlign = "left";
    // final: o cartão escurece para a frase mandar
    const kd = span(t, T.virada, T.virada + 0.3);
    if (kd > 0) { c.globalAlpha = 0.5 * kd; c.fillStyle = "#050704"; rr(c, card.x - card.w / 2, card.y - card.h / 2, card.w, card.h, card.r); c.fill(); c.globalAlpha = 1; }
    for (const [a, b, kick, words] of BEATS) {
      if (t < a || t > b) continue;
      const out = 1 - span(t, b - 0.15, b);
      // linha pequena: fade de 0,15 s
      c.globalAlpha = span(t, a, a + 0.15) * out; c.font = F(600, KS); c.fillStyle = "rgba(248,248,248,0.88)";
      c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 20 * U;
      c.fillText(kick, X, Y0);
      // linha grande: quebra em até 2 linhas, entrelinha 0,9
      c.font = F(800, BS); c.letterSpacing = `${-0.035 * BS * U}px`; const sp = c.measureText(" ").width; const lines = [[]]; let lw = 0;
      for (const [w, st] of words) { const ww = c.measureText(w).width + (st ? 24 * U : 0); if (lw + ww > MAXW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, st, ww, lw]); lw += ww + sp; }
      let i = 0;
      lines.forEach((ln, li) => {
        const y = Y0 + (KS * 0.35 + BS * 0.95) * U + li * BS * 0.9 * U;
        for (const [w, st, ww, x0] of ln) {
          const ta = a + 0.12 + i * 0.13; i++;
          const k = span(t, ta, ta + 0.22); if (k <= 0) continue;
          const sc = 0.86 + 0.14 * outB(k), x = X + x0;
          c.save(); c.globalAlpha = Math.min(1, k * 1.6) * out; c.translate(x, y); c.scale(sc, sc);
          if (st) { c.shadowBlur = 0; c.fillStyle = LIME; rr(c, 0, -BS * 0.8 * U, ww, BS * 1.0 * U, 14 * U); c.fill(); c.fillStyle = "#0E0E10"; c.fillText(w, 12 * U, 0); }
          else { c.fillStyle = "#F8F8F8"; c.fillText(w, 0, 0); }
          c.restore();
        }
      });
    }
    c.restore();
  }

  const params = { ...DEFAULTS, ...PRESETS["Signature"] };
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    backdrop(t);
    const s = lerp(0.96, 1, weight(span(t, 0, 0.6)));
    lg.setBackground(base);
    lg.render([{ shapes: [{ x: card.x, y: card.y, w: card.w * s, h: card.h * s, r: card.r }], params }]);
    ctx.globalCompositeOperation = "copy"; ctx.drawImage(base, 0, 0); ctx.globalCompositeOperation = "source-over";
    ctx.save(); ctx.globalAlpha = span(t, 0, 0.4); ctx.drawImage(cGlass, 0, 0); ctx.restore();
    content(t);
    if (REGRA) legendaRegra(t); else legenda(t);
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
