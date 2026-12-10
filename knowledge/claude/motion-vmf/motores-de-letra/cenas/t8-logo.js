// Luna · T8 v2 (ajuste do Kim): o fundo escurece, a palavra fica apagada atrás, a marca vem na frente
// e a gata sobe por trás do nome, apoia as patas em cima das letras e fica olhando. Em código, sem crédito.
(async () => {
  const q = new URLSearchParams(location.search);
  const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
  const U = W / 1080, DUR = 5.6, LIME = "#C8E06A", CREME = "#F8F8F8";
  const out = document.getElementById("out"); out.width = W; out.height = H; const c = out.getContext("2d");
  await Promise.all(["600 40px PJS", "800 40px PJS", "900 40px ARC"].map((f) => document.fonts.load(f)));
  const gata = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "agentes/gata-recorte.png"; });
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
  const oB = (k) => 1 - Math.pow(1 - k, 3), lerp = (a, b, k) => a + (b - a) * k, eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const back = (k, s = 1.70158) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
  const F = (w, px, fam = "PJS") => `${w} ${Math.round(px * U)}px ${fam}`;
  const T = { escurece: 1.0, marca: 1.3, espia: 2.0, pula: 3.0, url: 3.6 };
  const LS = 300, LY = 1260 * U;            // tamanho e linha de base do nome
  const GW = 600 * U;
  function fundo(t, d) {
    c.fillStyle = "#070906"; c.fillRect(0, 0, W, H);
    const g = c.createRadialGradient(W / 2, LY - 80 * U, 0, W / 2, LY - 80 * U, 820 * U); g.addColorStop(0, `rgba(200,224,106,${0.28 + 0.12 * d})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // palavra que fica apagada atrás
    c.save(); c.globalAlpha = 1 - 0.82 * d; c.font = F(800, 300); c.fillStyle = LIME; c.textBaseline = "alphabetic"; c.letterSpacing = `${-0.05 * 300 * U}px`;
    c.filter = `blur(${(d * 6 * U).toFixed(1)}px)`; c.fillText("time", 96 * U, 700 * U); c.restore();
    if (d > 0) { c.fillStyle = `rgba(5,7,4,${0.5 * d})`; c.fillRect(0, 0, W, H); }
  }
  function nome(t, k, dip) {
    c.save(); c.font = F(900, LS, "ARC"); c.letterSpacing = `${-0.06 * LS * U}px`; c.textBaseline = "alphabetic"; c.textAlign = "left";
    const w = c.measureText("Luna").width, x = W / 2 - w / 2; c.globalAlpha = k; c.filter = `blur(${((1 - k) * 12 * U).toFixed(1)}px)`;
    c.translate(W / 2, LY + dip); c.scale(0.9 + 0.1 * oB(k), 0.9 + 0.1 * oB(k) - dip / (600 * U)); c.translate(-W / 2, -LY);
    c.shadowColor = "rgba(200,224,106,0.35)"; c.shadowBlur = 40 * U; c.fillStyle = CREME; c.fillText("Luna", x, LY); c.restore();
    return { top: LY - LS * 0.72 * U + dip, w };
  }
  function gataY(t, top) {
    const gh = GW * gata.height / gata.width, apoio = top + 22 * U, base = top + gh * 0.3;   // escondida atrás do nome
    const espia = apoio - gh * 0.55, cima = apoio - gh * 0.88;
    if (t < T.espia) return { y: base, gh };
    if (t < T.pula) { const k = back(span(t, T.espia, T.espia + 0.5)); const look = 4 * U * Math.sin((t - T.espia) * 5) * span(t, T.espia + 0.5, T.espia + 0.7); return { y: lerp(base, espia, k) + look, gh }; }
    const k = span(t, T.pula, T.pula + 0.45), arco = Math.sin(Math.PI * clamp(k * 1.1)) * 70 * U;
    return { y: lerp(espia, cima, oB(k)) - arco + 3 * U * Math.sin(t * 1.4) * span(t, T.pula + 0.5, T.pula + 0.8), gh, apoiou: k >= 0.75 };
  }
  function renderAt(t) {
    t = clamp(t, 0, DUR - 1e-3);
    const d = eio(span(t, T.escurece, T.escurece + 0.5)), km = span(t, T.marca, T.marca + 0.35);
    const dipK = span(t, T.pula + 0.33, T.pula + 0.75), dip = Math.sin(Math.PI * dipK) * 14 * U * (dipK > 0 && dipK < 1 ? 1 : 0);
    fundo(t, d);
    // gata atrás do nome: corta abaixo da linha de cima das letras
    c.save(); c.font = F(900, LS, "ARC"); c.letterSpacing = `${-0.06 * LS * U}px`; const top = LY - LS * 0.72 * U + dip; c.restore();
    if (km > 0.6) { const g = gataY(t, top); c.save(); c.beginPath(); c.rect(0, 0, W, top + 40 * U); c.clip(); c.drawImage(gata, W / 2 - GW / 2, g.y, GW, g.gh); c.restore(); }
    nome(t, km, dip);
    // patas por cima das letras quando ela apoia
    if (km > 0.6) { const g = gataY(t, top); const pawTop = g.y + g.gh * 0.86; if (pawTop < top + 40 * U) { c.save(); c.beginPath(); c.rect(0, pawTop, W, Math.max(0, top + 40 * U - pawTop)); c.clip(); c.drawImage(gata, W / 2 - GW / 2, g.y, GW, g.gh); c.restore(); } }
    // site
    const ku = span(t, T.url, T.url + 0.3); if (ku > 0) { c.save(); c.globalAlpha = ku; c.font = F(600, 44); c.textAlign = "center"; c.fillStyle = "rgba(248,248,248,0.78)"; c.fillText("lunathecat.com", W / 2, LY + 120 * U + (1 - oB(ku)) * 14 * U); c.restore(); }
    return true;
  }
  window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
  window.renderAt = renderAt;
  out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
  renderAt(0); window.ready = true;
})();
