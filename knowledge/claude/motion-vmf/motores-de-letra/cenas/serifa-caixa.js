// Luna · L7 v2 (ajuste pelas regras novas): serifa itálica + caixa de seleção estilo editor.
// Letreiro no terço de cima, linha pequena em cima e grande embaixo; a palavra entra com desfoque,
// a caixa de seleção se desenha com alças e rótulo, o cursor arrasta e a palavra ganha o lima.
(async () => {
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = W / 1080, DUR = 4.4, LIME = "#C8E06A", INK = "#0E0E10";
  const out = document.getElementById("out"); out.width = W; out.height = H; const c = out.getContext("2d");
  await Promise.all(["600 40px PJS", "800 40px PJS", "italic 40px IS"].map((f) => document.fonts.load(f)));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const oB = (k) => 1 - Math.pow(1 - k, 3), lerp = (a, b, k) => a + (b - a) * k, eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const F = (w, px, fam = "PJS") => `${w} ${Math.round(px * U)}px ${fam}`;
  const X = 96 * U, Y1 = 330 * U, S1 = 64, S2 = 190;
  function fundo(t) {
    c.fillStyle = "#070906"; c.fillRect(0, 0, W, H);
    const orb = (x, y, r, a) => { const g = c.createRadialGradient(x * U, y * U, 0, x * U, y * U, r * U); g.addColorStop(0, `rgba(200,224,106,${a})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); };
    orb(300 + 40 * Math.sin(t * 0.5), 520, 720, 0.24); orb(860, 1560, 640, 0.15);
    // grade de editor, bem leve
    c.strokeStyle = "rgba(248,248,248,0.04)"; c.lineWidth = 1; for (let x = 0; x < 1080; x += 60) { c.beginPath(); c.moveTo(x * U, 0); c.lineTo(x * U, H); c.stroke(); } for (let y = 0; y < 1920; y += 60) { c.beginPath(); c.moveTo(0, y * U); c.lineTo(W, y * U); c.stroke(); }
  }
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3); fundo(t);
    const fl = 6 * U * Math.sin(t * 0.9);
    c.save(); c.textBaseline = "alphabetic";
    // linha pequena
    const k1 = span(t, 0.15, 0.4); c.globalAlpha = Math.min(1, k1 * 1.6); c.filter = `blur(${((1 - k1) * 8 * U).toFixed(1)}px)`;
    c.font = F(800, S1); c.letterSpacing = `${-0.035 * S1 * U}px`; c.fillStyle = "#F8F8F8"; c.fillText("Seu time de IA,", X, Y1 + fl + (1 - oB(k1)) * 16 * U);
    c.restore();
    // palavra grande em serifa itálica
    const k2 = span(t, 0.45, 0.8), y2 = Y1 + (S1 * 0.4 + S2 * 0.9 + 70) * U + fl, sel = eio(span(t, 1.25, 1.85)), acc = span(t, 2.0, 2.3);
    c.save(); c.font = `italic ${Math.round(S2 * U)}px IS`; const pw = c.measureText("pronto.").width; c.restore();
    const bx = X - 18 * U, by = y2 - S2 * 0.78 * U, bw = pw + 36 * U, bh = S2 * 0.98 * U;
    // fundo lima da seleção (entra depois da caixa)
    if (acc > 0) { c.save(); c.globalAlpha = 0.9 * acc; c.shadowColor = "rgba(200,224,106,0.6)"; c.shadowBlur = 40 * U; c.fillStyle = LIME; c.beginPath(); c.roundRect(bx, by, bw * oB(acc), bh, 10 * U); c.fill(); c.restore(); }
    if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2 * 1.6); c.filter = `blur(${((1 - k2) * 12 * U).toFixed(1)}px)`; c.font = `italic ${Math.round(S2 * U)}px IS`;
      c.translate(X, y2); const s = 0.88 + 0.12 * oB(k2); c.scale(s, s); c.fillStyle = acc > 0.5 ? INK : LIME; if (acc <= 0.5) { c.shadowColor = "rgba(200,224,106,0.5)"; c.shadowBlur = 30 * U; } c.fillText("pronto.", 0, 0); c.restore(); }
    // caixa de seleção: traço se desenha, alças, rótulo
    if (sel > 0) {
      c.save(); c.strokeStyle = LIME; c.lineWidth = 3 * U; c.setLineDash([]); const per = 2 * (bw + bh), d = per * sel;
      c.beginPath(); c.rect(bx, by, bw, bh); c.setLineDash([d, per]); c.stroke(); c.setLineDash([]);
      const ha = span(t, 1.7, 1.95); if (ha > 0) { c.globalAlpha = ha; c.fillStyle = "#F8F8F8"; [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw / 2, by], [bx + bw / 2, by + bh]].forEach(([x, y]) => { c.fillRect(x - 9 * U, y - 9 * U, 18 * U, 18 * U); c.strokeRect(x - 9 * U, y - 9 * U, 18 * U, 18 * U); }); }
      const la = span(t, 1.8, 2.05); if (la > 0) { c.globalAlpha = la; c.font = F(800, 26); const txt = "Luna · palavra-chave", tw = c.measureText(txt).width + 28 * U; c.fillStyle = LIME; c.beginPath(); c.roundRect(bx, by - 54 * U, tw, 40 * U, 8 * U); c.fill(); c.fillStyle = INK; c.fillText(txt, bx + 14 * U, by - 25 * U);
        const t2 = `${Math.round(bw / U)} × ${Math.round(bh / U)}`; c.font = F(600, 22); const w2 = c.measureText(t2).width + 22 * U; c.fillStyle = "rgba(248,248,248,0.12)"; c.beginPath(); c.roundRect(bx + bw - w2, by + bh + 16 * U, w2, 36 * U, 8 * U); c.fill(); c.fillStyle = "#F8F8F8"; c.fillText(t2, bx + bw - w2 + 11 * U, by + bh + 41 * U); }
      c.restore();
    }
    // cursor que arrasta a seleção
    const ca = span(t, 1.0, 1.2) * (1 - span(t, 2.6, 2.9));
    if (ca > 0) { const m = eio(span(t, 1.25, 1.85)); const cx = lerp(bx - 10 * U, bx + bw + 6 * U, m), cy = lerp(by - 10 * U, by + bh + 6 * U, m);
      c.save(); c.globalAlpha = ca; c.translate(cx, cy); c.scale(1.5 * U, 1.5 * U); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 10;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 34); c.lineTo(9, 26); c.lineTo(16, 41); c.lineTo(22, 38); c.lineTo(15, 24); c.lineTo(27, 24); c.closePath(); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#111"; c.stroke(); c.restore(); }
    // linha de apoio
    const k3 = span(t, 2.4, 2.7); if (k3 > 0) { c.save(); c.globalAlpha = k3; c.filter = `blur(${((1 - k3) * 6 * U).toFixed(1)}px)`; c.font = F(600, 44); c.fillStyle = "rgba(248,248,248,0.8)"; c.fillText("para trabalhar hoje.", X, y2 + 160 * U + (1 - oB(k3)) * 12 * U); c.restore(); }
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
