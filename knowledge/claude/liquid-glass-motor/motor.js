// VMF · motor Liquid Glass
// Um plano (JSON) vira um filme: renderAt(t) desenha o quadro inteiro a partir do tempo t, sem relógio e sem estado
// do quadro anterior. A prévia ao vivo chama com o relógio; o gravador (gravar.py) chama quadro a quadro.
//
// Ordem de cada quadro:
//   1. fundo            → o que o vidro refrata (nativo do plugin, faixas, orbes, cor, imagem ou vídeo)
//   2. atrás            → letras, linhas, cartões e imagens ATRÁS do vidro (também são refratados)
//   3. vidros           → vidro 2D do plugin (VPLiquidGlass), em passos: o passo 1 refrata o passo 0 já pronto
//   4. por cima         → texto, ícones, números e barras presos a cada vidro
//   5. corpo 3D         → corpo de vidro por raytracing (VPGlass3D) sobre o quadro inteiro
//   6. câmera           → zoom, deslocamento, giro e tremor
//   7. frente           → legendas e assinatura (não são refratadas)
//   8. acabamento       → vinheta, grão e borrão de movimento
//
// Os arquivos em lib/ são do plugin Agentic Liquid Glass e não são alterados.
(() => {
  "use strict";
  const LG = window.AgenticLiquidGlass, G3 = window.AgenticGlass3D;
  const Q = new URLSearchParams(location.search);
  const RENDER = Q.has("render");
  const num = (k, d) => (Q.has(k) && Q.get(k) !== "" && isFinite(+Q.get(k)) ? +Q.get(k) : d);
  const RAIZ = new URL(".", document.currentScript ? document.currentScript.src : location.href).href;
  const avisos = [];
  const avisar = (m) => { if (!avisos.includes(m)) { avisos.push(m); console.warn("[motor] " + m); } };

  // ------------------------------------------------------------------ contas
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
  const TAU = Math.PI * 2, GRAU = Math.PI / 180;
  const FACIL = {
    linear: (x) => x,
    entra: (x) => x * x * x,                                              // sai devagar, chega rápido (saídas)
    sai: (x) => 1 - Math.pow(1 - x, 3),                                    // sai rápido, pousa suave
    suave: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    peso: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)) / (1 - Math.pow(2, -10)),   // chega com peso, sem borracha
    volta: (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2),          // passa um pouco e volta (só para estalos)
    degrau: (x) => (x < 1 ? 0 : 1),
  };
  Object.assign(FACIL, { in: FACIL.entra, out: FACIL.sai, inOut: FACIL.suave, gewicht: FACIL.peso, back: FACIL.volta });
  const mistura = (a, b, k) => Array.isArray(a) && Array.isArray(b) ? a.map((v, i) => mistura(v, b[i] ?? v, k))
    : typeof a === "number" && typeof b === "number" ? a + (b - a) * k : k < 1 ? a : b;
  // chaves: [[tempo, valor, curva], …]. A curva vale para o trecho que COMEÇA naquela chave (padrão "suave").
  function trecho(ch, t) {
    if (t <= ch[0][0]) return [ch[0][1], ch[0][1], 0];
    for (let i = 0; i < ch.length - 1; i++) {
      const [t0, v0, f] = ch[i], [t1, v1] = ch[i + 1];
      if (t <= t1) return [v0, v1, (FACIL[f || "suave"] || FACIL.suave)(span(t, t0, t1))];
    }
    const u = ch[ch.length - 1][1]; return [u, u, 1];
  }
  const valorEm = (ch, t) => { if (!ch || !ch.length) return undefined; const [a, b, k] = trecho(ch, t); return mistura(a, b, k); };
  function definir(obj, caminho, v) {
    const p = caminho.split("."); let o = obj;
    for (let i = 0; i < p.length - 1; i++) {
      const k = /^\d+$/.test(p[i]) ? +p[i] : p[i];
      if (o[k] == null) o[k] = /^\d+$/.test(p[i + 1]) ? [] : {};
      o = o[k];
    }
    const u = p[p.length - 1]; o[/^\d+$/.test(u) ? +u : u] = v;
  }
  // devolve uma cópia do elemento com todas as chaves aplicadas no tempo t ("preset" é tratado à parte)
  function resolver(el, t) {
    const c = structuredClone(el);
    if (el.chaves) for (const [cam, ch] of Object.entries(el.chaves)) if (cam !== "preset") definir(c, cam, valorEm(ch, t));
    return c;
  }
  const noTempo = (el, t) => !(el.de != null && t < el.de) && !(el.ate != null && t >= el.ate);
  const prng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  function rgba(cor, a) {
    if (!cor) return `rgba(255,255,255,${a})`;
    if (cor[0] === "#") {
      let h = cor.slice(1); if (h.length === 3) h = h.split("").map((c) => c + c).join("");
      const n = parseInt(h.slice(0, 6), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }
    return cor;
  }

  // ------------------------------------------------------------------ estado
  const MARCA_PADRAO = { nome: "VMF", degrade_titulo: ["#F8FFB8", "#E9F56A", "#B6D62A"], acento: "#E9F56A", texto: "#FFFFFF", barra_neutra: "#9AA0A6",
    fonte_titulo: "Archivo.ttf", eixos_titulo: { Weight: 900 }, fonte_texto: "PlusJakartaSans.ttf", eixos_texto: { Weight: 600 },
    assinatura: { texto: "VMF", sub: "motor Liquid Glass" }, fundo: { base: "#040605", cores: ["#E9F56A", "#34E0C4", "#F8FFB8", "#7BE06A"] } };
  let P, M, BASE, W, H, Wi, Hi, m, U, SS, DUR, FPS;
  let base, bx, quadro, fx, cVidro, c3d, pronto3d, p3x, recorte, rcx, saida, ox, acum, ax, graoT;
  let lg, fundoGL = null, g3 = null, R3 = 1;
  const midia = new Map(), sdfs = new Map();
  let QUAL, AA, AMOSTRAS, REBOTES, BORRAO;
  const tela = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

  const pesoDe = (papel) => (papel === "texto" ? M.eixos_texto?.Weight ?? 600 : M.eixos_titulo?.Weight ?? 900);
  const fonte = (papel, peso, px) => `${peso ?? pesoDe(papel)} ${Math.max(1, px).toFixed(2)}px ${papel === "texto" ? '"MarcaTexto"' : '"MarcaTitulo"'}, system-ui, "Segoe UI", Helvetica, Arial, sans-serif`;
  function pintura(ctx, cor, y0, y1) {
    if (cor === "marca") {
      const d = M.degrade_titulo || [M.acento, M.acento], g = ctx.createLinearGradient(0, y0, 0, y1);
      d.forEach((c, i) => g.addColorStop(d.length > 1 ? i / (d.length - 1) : 0, c)); return g;
    }
    if (cor === "acento") return M.acento;
    return cor || M.texto || "#fff";
  }

  // ------------------------------------------------------------------ carregar
  async function carregarMarca(ref) {
    if (ref && typeof ref === "object") return { ...MARCA_PADRAO, ...ref };
    const nome = ref || "vmf";
    try { const r = await fetch(new URL(`marcas/${nome}.json`, RAIZ)); if (!r.ok) throw 0; return { ...MARCA_PADRAO, ...(await r.json()) }; }
    catch (e) { if (nome !== "vmf") avisar(`marca "${nome}" não carregou; usando a VMF embutida`); return MARCA_PADRAO; }
  }
  async function carregarFontes() {
    for (const [fam, arq] of [["MarcaTitulo", M.fonte_titulo], ["MarcaTexto", M.fonte_texto]]) {
      if (!arq) continue;
      try { const f = new FontFace(fam, `url("${new URL("fontes/" + encodeURIComponent(arq), RAIZ).href}")`, { weight: "100 900" }); await f.load(); document.fonts.add(f); }
      catch (e) { avisar(`fonte ${arq} não carregou; usando a do sistema`); }
    }
  }
  function refsDeMidia() {
    const r = [];
    const ver = (o) => { if (o && o.arquivo) r.push(o); };
    ver(P.fundo); (P.atras || []).forEach(ver); (P.frente || []).forEach(ver);
    (P.vidros || []).forEach((v) => (v.porcima || []).forEach(ver));
    return r;
  }
  async function carregarMidia() {
    for (const o of refsDeMidia()) {
      if (midia.has(o.arquivo)) continue;
      const url = new URL(o.arquivo, BASE).href, video = /\.(mp4|webm|mov|m4v)(\?|$)/i.test(o.arquivo);
      try {
        if (video) {
          const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous"; v.src = url;
          await new Promise((ok, erro) => { v.addEventListener("loadeddata", ok, { once: true }); v.addEventListener("error", () => erro(new Error("vídeo")), { once: true }); });
          midia.set(o.arquivo, { video: v, w: v.videoWidth, h: v.videoHeight });
        } else {
          const i = new Image(); i.crossOrigin = "anonymous"; i.src = url; await i.decode();
          midia.set(o.arquivo, { img: i, w: i.naturalWidth, h: i.naturalHeight });
        }
      } catch (e) { avisar(`mídia ${o.arquivo} não carregou`); midia.set(o.arquivo, null); }
    }
  }
  function buscarVideo(v, t) {
    const alvo = clamp(t, 0, Math.max(0, (v.duration || 1e9) - 0.02));
    if (Math.abs(v.currentTime - alvo) < 1e-3 && v.readyState >= 2) return Promise.resolve();
    return new Promise((ok) => { const f = () => { v.removeEventListener("seeked", f); ok(); }; v.addEventListener("seeked", f); v.currentTime = alvo; setTimeout(f, 3000); });
  }

  // ------------------------------------------------------------------ 1. fundo
  function cobrir(ctx, src, sw, sh, F) {
    const k = Math.max(Wi / sw, Hi / sh) * (F.zoom ?? 1), w = sw * k, h = sh * k;
    ctx.drawImage(src, (Wi - w) * (F.x ?? 0.5), (Hi - h) * (F.y ?? 0.5), w, h);
  }
  function fundoFaixas(ctx, F, t) {       // faixas de luz na diagonal, nas cores da marca; fecham em laço em F.ciclo segundos
    const cores = F.cores || M.fundo?.cores || [M.acento, "#ffffff"], diag = Math.hypot(Wi, Hi), n = F.quantidade ?? 9, rnd = prng(F.semente ?? 7);
    const ciclo = F.ciclo ?? DUR, tempo = F.tempo ?? 1, forcaG = F.forca ?? 1;
    ctx.fillStyle = F.base || M.fundo?.base || "#040605"; ctx.fillRect(0, 0, Wi, Hi);
    ctx.save(); ctx.translate(Wi / 2, Hi / 2); ctx.rotate((F.angulo ?? 32) * GRAU); ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < n; i++) {
      const p0 = rnd(), larg = (0.05 + rnd() * 0.17) * diag, cor = cores[i % cores.length], forca = (0.3 + rnd() * 0.55) * forcaG;
      const voltas = Math.round((1 + Math.floor(rnd() * 2)) * tempo) * (rnd() < 0.5 ? 1 : -1), nucleo = rnd() < 0.6;
      const pos = (((p0 + (voltas * t) / ciclo) % 1) + 1) % 1, x = (pos - 0.5) * (diag + larg * 2);
      let g = ctx.createLinearGradient(x - larg / 2, 0, x + larg / 2, 0);
      g.addColorStop(0, rgba(cor, 0)); g.addColorStop(0.5, rgba(cor, forca)); g.addColorStop(1, rgba(cor, 0));
      ctx.fillStyle = g; ctx.fillRect(x - larg / 2, -diag, larg, diag * 2);
      if (nucleo) {
        const ln = larg * 0.14; g = ctx.createLinearGradient(x - ln / 2, 0, x + ln / 2, 0);
        g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, `rgba(255,255,255,${0.55 * forca})`); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.fillRect(x - ln / 2, -diag, ln, diag * 2);
      }
    }
    ctx.restore();
    const v = ctx.createRadialGradient(Wi / 2, Hi / 2, Math.min(Wi, Hi) * 0.3, Wi / 2, Hi / 2, diag * 0.62);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${F.borda ?? 0.55})`); ctx.fillStyle = v; ctx.fillRect(0, 0, Wi, Hi);
  }
  function fundoOrbes(ctx, F, t) {        // manchas de cor que passeiam em laço
    const cores = F.cores || M.fundo?.cores || [M.acento], a = (TAU * t) / (F.ciclo ?? DUR), rnd = prng(F.semente ?? 3);
    ctx.fillStyle = F.base || M.fundo?.base || "#040605"; ctx.fillRect(0, 0, Wi, Hi);
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < (F.quantidade ?? 4); i++) {
      const x0 = 0.2 + rnd() * 0.6, y0 = 0.2 + rnd() * 0.6, ax_ = 0.06 + rnd() * 0.12, ay = 0.05 + rnd() * 0.1, f = rnd() * TAU, r = (0.45 + rnd() * 0.35) * m, vez = 1 + Math.floor(rnd() * 2);
      const x = Wi * (x0 + ax_ * Math.cos(a * vez + f)), y = Hi * (y0 + ay * Math.sin(a + f * 1.7));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(cores[i % cores.length], (F.forca ?? 0.8))); g.addColorStop(1, rgba(cores[i % cores.length], 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, Wi, Hi);
    }
    ctx.restore();
  }
  const GLN = new Set(LG ? Object.keys(LG.GL_HINTERGRUENDE || {}) : []);
  function fundoNativo(ctx, F, t) {
    const nome = F.nome || "wellen", tt = t * (F.tempo ?? 1) + (F.inicio ?? 0);
    if (GLN.has(nome)) {
      if (!fundoGL) { const c = tela(Wi, Hi), l = new LG.VPLiquidGlass(c, { unit: U, preserveDrawingBuffer: true }); fundoGL = { c, l, hg: new LG.HintergrundGL(l) }; }
      fundoGL.hg.zeichne(tt, nome); fundoGL.l.render([]); ctx.drawImage(fundoGL.c, 0, 0, Wi, Hi);
    } else LG.zeichne(ctx, nome, tt, Wi, Hi);
  }
  async function fundo(ctx, t) {
    const F0 = P.fundo || { tipo: "faixas" }, F = resolver(F0, t), tipo = F.tipo || "faixas";
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.filter = "none";
    if (tipo === "nativo") fundoNativo(ctx, F, t);
    else if (tipo === "orbes") fundoOrbes(ctx, F, t);
    else if (tipo === "cor") { ctx.fillStyle = F.cor || "#000"; ctx.fillRect(0, 0, Wi, Hi); }
    else if (tipo === "imagem" || tipo === "video") {
      const md = midia.get(F.arquivo); ctx.fillStyle = F.cor || "#000"; ctx.fillRect(0, 0, Wi, Hi);
      if (md && md.video) { let tv = t * (F.ritmo ?? 1) + (F.inicio ?? 0); if (F.laco !== false && md.video.duration) tv %= md.video.duration; await buscarVideo(md.video, tv); cobrir(ctx, md.video, md.w, md.h, F); }
      else if (md) cobrir(ctx, md.img, md.w, md.h, F);
    } else fundoFaixas(ctx, F, t);
    if (F.escurecer) { ctx.fillStyle = `rgba(0,0,0,${F.escurecer})`; ctx.fillRect(0, 0, Wi, Hi); }
  }

  // ------------------------------------------------------------------ texto e itens
  function escrever(ctx, it, px) {        // texto centrado na origem
    ctx.font = fonte(it.fonte || "titulo", it.peso, px);
    ctx.textAlign = it.alinhar === "esquerda" ? "left" : it.alinhar === "direita" ? "right" : "center"; ctx.textBaseline = "middle";
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${((it.espaco ?? 0) * px).toFixed(2)}px`;
    const linhas = String(it.texto ?? "").split("\n"), el = (it.entrelinha ?? 1.05) * px;
    linhas.forEach((ln, i) => { const y = (i - (linhas.length - 1) / 2) * el; ctx.fillStyle = pintura(ctx, it.cor, y - px / 2, y + px / 2); ctx.fillText(ln, 0, y); });
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  }
  function formatar(v, it) {
    const f = it.formato || "inteiro"; let s;
    if (f === "porcento") s = Math.round(v) + "%";
    else if (f === "tempo") { const seg = Math.max(0, Math.round(v)); s = Math.floor(seg / 60) + ":" + String(seg % 60).padStart(2, "0"); }
    else if (f === "moeda") s = "R$ " + Math.round(v).toLocaleString("pt-BR");
    else if (f === "decimal") s = (+v).toFixed(it.casas ?? 1).replace(".", ",");
    else s = Math.round(v).toLocaleString("pt-BR");
    return (it.prefixo || "") + s + (it.sufixo || "");
  }
  const ICONES = {        // 24 × 24; "t" = traço, "c" = cheio
    play: ["c", "M8 5.5v13l11-6.5z"], pausa: ["c", "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"],
    proximo: ["c", "M5 5.5v13l9-6.5zM16 5h3v14h-3z"], anterior: ["c", "M19 5.5v13l-9-6.5zM5 5h3v14H5z"],
    mais: ["t", "M12 5v14M5 12h14"], x: ["t", "M6 6l12 12M18 6 6 18"], seta: ["t", "M5 12h14M13 6l6 6-6 6"], certo: ["t", "M5 12.5l4.5 4.5L19 7.5"],
    casa: ["t", "M4 11.5 12 4l8 7.5M6.5 10v9.5h11V10"], busca: ["t", "M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0zM15.3 15.3 20 20"],
    coracao: ["t", "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"],
    usuario: ["t", "M16 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0zM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"],
    sino: ["t", "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2 2 0 0 0 4 0"],
    estrela: ["t", "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"],
    raio: ["t", "M13 3 5 13.5h6L10 21l8.5-11h-6z"], lua: ["t", "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"],
    sol: ["t", "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"],
    musica: ["t", "M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z"],
    camera: ["t", "M4 8h3l1.5-2.5h7L17 8h3v11H4zM15.5 13.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0z"],
    ajustes: ["t", "M5 7h9M18 7h1M5 17h1M10 17h9M14 7a2 2 0 1 0 4 0a2 2 0 0 0-4 0zM6 17a2 2 0 1 0 4 0a2 2 0 0 0-4 0z"],
  };
  const caminhos = new Map();
  function item(ctx, it, mm) {            // desenha um item centrado na origem; mm = lado menor em pixels
    if (it.sombra !== false && it.tipo !== "barra") { ctx.shadowColor = "rgba(0,0,0,.3)"; ctx.shadowBlur = 0.012 * mm; ctx.shadowOffsetY = 0.004 * mm; }
    if (it.tipo === "texto") escrever(ctx, it, (it.tamanho ?? 0.04) * mm);
    else if (it.tipo === "numero") escrever(ctx, { ...it, texto: formatar(it.valor ?? 0, it) }, (it.tamanho ?? 0.08) * mm);
    else if (it.tipo === "icone") {
      const ic = ICONES[it.nome]; if (!ic) { avisar(`ícone "${it.nome}" não existe`); return; }
      const s = ((it.tamanho ?? 0.05) * mm) / 24; if (!caminhos.has(it.nome)) caminhos.set(it.nome, new Path2D(ic[1]));
      ctx.scale(s, s); ctx.translate(-12, -12);
      if (ic[0] === "c") { ctx.fillStyle = pintura(ctx, it.cor, 0, 24); ctx.fill(caminhos.get(it.nome)); }
      else { ctx.strokeStyle = pintura(ctx, it.cor, 0, 24); ctx.lineWidth = it.traco ?? 2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(caminhos.get(it.nome)); }
    } else if (it.tipo === "barra") {
      const w = (it.l ?? 0.5) * mm, h = (it.a ?? 0.014) * mm, v = clamp(it.valor ?? 0);
      ctx.fillStyle = it.trilho || "rgba(255,255,255,.24)"; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
      if (v > 0) { ctx.fillStyle = pintura(ctx, it.cor || "acento", -h, h); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, Math.max(h, w * v), h, h / 2); ctx.fill(); }
    } else if (it.tipo === "ponto") { ctx.fillStyle = pintura(ctx, it.cor || "acento", -1, 1); ctx.beginPath(); ctx.arc(0, 0, ((it.tamanho ?? 0.012) * mm) / 2, 0, TAU); ctx.fill(); }
    else if (it.tipo === "imagem") { const md = midia.get(it.arquivo); if (md && md.img) { const w = (it.l ?? 0.3) * mm, h = (w * md.h) / md.w; ctx.drawImage(md.img, -w / 2, -h / 2, w, h); } }
  }

  // ------------------------------------------------------------------ 2. atrás do vidro
  function atras(ctx, it0, t) {
    if (!noTempo(it0, t)) return;
    const it = resolver(it0, t), op = it.opacidade ?? 1; if (op <= 0.003) return;
    ctx.save(); ctx.globalAlpha = op;
    if (it.tipo === "linhas") {
      const passo = (it.passo ?? 0.045) * m, diag = Math.hypot(Wi, Hi), desl = (((it.velocidade ?? 0) * t * passo) % passo + passo) % passo;
      ctx.translate(Wi / 2, Hi / 2); ctx.rotate((it.angulo ?? -28) * GRAU); ctx.strokeStyle = it.cor || "rgba(255,255,255,.14)"; ctx.lineWidth = (it.espessura ?? 0.002) * m; ctx.beginPath();
      for (let x = -diag / 2 - passo + desl; x < diag / 2 + passo; x += passo) { ctx.moveTo(x, -diag / 2); ctx.lineTo(x, diag / 2); }
      ctx.stroke();
    } else if (it.tipo === "grade") {
      const passo = (it.passo ?? 0.04) * m, r = ((it.tamanho ?? 0.004) * m) / 2; ctx.fillStyle = it.cor || "rgba(255,255,255,.2)";
      for (let y = passo / 2; y < Hi; y += passo) for (let x = passo / 2; x < Wi; x += passo) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    } else {
      ctx.translate((it.x ?? 0.5) * Wi, (it.y ?? 0.5) * Hi); if (it.rot) ctx.rotate(it.rot * GRAU); if (it.escala != null) ctx.scale(it.escala, it.escala);
      if (it.tipo === "cartao") {
        const w = (it.l ?? 0.6) * m, h = (it.a ?? 0.3) * m; ctx.fillStyle = pintura(ctx, it.cor || "rgba(255,255,255,.1)", -h / 2, h / 2);
        ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min((it.r ?? 0.05) * m, w / 2, h / 2)); ctx.fill();
      } else if (it.tipo === "anel") {
        ctx.strokeStyle = pintura(ctx, it.cor || "acento", -1, 1); ctx.lineWidth = (it.espessura ?? 0.01) * m; ctx.beginPath(); ctx.arc(0, 0, ((it.l ?? 0.3) * m) / 2, 0, TAU); ctx.stroke();
      } else item(ctx, { sombra: false, ...it }, m);
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ 3. vidros
  function presenca(el, t) {              // entrada e saída prontas: escala, deslocamento e opacidade
    const r = { visivel: noTempo(el, t), escala: 1, dx: 0, dy: 0, op: 1 };
    const mover = (tipo, d, dist) => { if (tipo === "sobe") r.dy += d * dist * Hi; else if (tipo === "desce") r.dy -= d * dist * Hi; else if (tipo === "esquerda") r.dx += d * dist * Wi; else if (tipo === "direita") r.dx -= d * dist * Wi; };
    const e = el.entra, s = el.sai;
    if (e) {                              // "sobe" = entra subindo (vem de baixo); "esquerda" = entra indo para a esquerda (vem da direita)
      if (t < e.em) r.visivel = false;
      const k = span(t, e.em, e.em + (e.dur ?? 0.7)), tipo = e.tipo || "escala";
      if (tipo === "escala") { r.escala *= 0.5 + 0.5 * FACIL.volta(k); r.op *= FACIL.sai(span(k, 0, 0.45)); }
      else if (tipo === "some") r.op *= FACIL.suave(k);
      else { mover(tipo, 1 - FACIL.peso(k), e.dist ?? 0.5); r.op *= span(k, 0, 0.25); }
    }
    if (s) {                              // "desce" = sai descendo
      const k = span(t, s.em, s.em + (s.dur ?? 0.5)), tipo = s.tipo || "escala";
      if (k >= 1) r.visivel = false;
      if (tipo === "escala") { r.escala *= 1 - 0.45 * FACIL.entra(k); r.op *= 1 - FACIL.suave(span(k, 0.2, 1)); }
      else if (tipo === "some") r.op *= 1 - FACIL.suave(k);
      else { mover(tipo, -FACIL.entra(k), s.dist ?? 0.5); r.op *= 1 - span(k, 0.7, 1); }
    }
    return r;
  }
  const presetDe = (nome) => (LG.PRESETS[nome] ? LG.PRESETS[nome] : (avisar(`preset "${nome}" não existe; usando Signature`), LG.PRESETS[LG.STANDARD_PRESET || "Signature"]));
  function paramsDe(el0, el, t) {         // preset (ou mistura de dois presets no tempo) + params do elemento
    let p;
    const cp = el0.chaves && el0.chaves.preset;
    if (cp && cp.length) {
      const [a, b, k] = trecho(cp, t), A = presetDe(a), B = presetDe(b); p = { ...A };
      if (a !== b) for (const key of Object.keys(B)) p[key] = mistura(A[key] ?? B[key], B[key], k);
    } else p = presetDe(el.preset || "Signature");
    return { ...LG.DEFAULTS, ...p, ...(el.params || {}) };
  }
  function formaPx(f, pr, ancoras) {
    const esc = (f.escala ?? 1) * pr.escala;
    let w = (f.l ?? 0.3) * m * esc, h = (f.a ?? f.l ?? 0.3) * m * esc;
    if (f.forma === "circulo") h = w;
    let r = f.forma === "cartao" || (f.forma !== "circulo" && f.r != null) ? (f.r ?? 0.06) * m * esc : Math.min(w, h) / 2;
    r = Math.min(r, w / 2, h / 2);
    let x = (f.x ?? 0.5) * Wi, y = (f.y ?? 0.5) * Hi;
    if (f.ancora) { const a = ancoras[f.ancora] && ancoras[f.ancora][f.ancora_forma || 0]; if (!a) return null; x = a.x + (f.dx || 0) * m; y = a.y + (f.dy || 0) * m; }
    return { x: x + pr.dx, y: y + pr.dy, w, h, r, rot: f.rot || 0 };
  }
  function sdfDe(tx) {
    const px = (tx.tamanho ?? 0.25) * m, f = fonte(tx.fonte || "titulo", tx.peso, px), chave = `${tx.texto}|${f}|${tx.espaco || 0}`;
    if (!sdfs.has(chave)) sdfs.set(chave, LG.textSDF(String(tx.texto), { font: f, pad: Math.ceil(0.06 * m), letterSpacing: (tx.espaco || 0) * px }));
    return sdfs.get(chave);
  }
  function prepararVidro(el0, t, ancoras) {
    const pr = presenca(el0, t); if (!pr.visivel || pr.escala < 0.02) return null;
    const el = resolver(el0, t), params = paramsDe(el0, el, t);
    params.opacity = (params.opacity ?? 100) * pr.op; params.shadowOpacity = (params.shadowOpacity ?? 0) * pr.op;
    params.quality = Math.max(params.quality || 1, QUAL);
    const formas = (el.formas || []).map((f) => formaPx(f, pr, ancoras));
    if (formas.some((f) => !f)) return null;
    if (el0.id) ancoras[el0.id] = formas;
    let textoG = null, sdf = null;
    if (el.texto && el.texto.texto) {
      sdf = sdfDe(el.texto); params.normalMix = Math.max(params.normalMix || 0, 60);
      textoG = { x: (el.texto.x ?? 0.5) * Wi + pr.dx, y: (el.texto.y ?? 0.5) * Hi + pr.dy, scale: (el.texto.escala ?? 1) * pr.escala, rot: el.texto.rot || 0 };
    }
    if (!formas.length && !textoG) return null;
    return { el0, passo: el.passo | 0, formas, params, textoG, sdf, pr };
  }
  const copia = (ctx, src) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = "none"; ctx.globalCompositeOperation = "copy"; ctx.drawImage(src, 0, 0); ctx.globalCompositeOperation = "source-over"; };
  function porCima(ctx, v, t) {           // 4. conteúdo preso a uma forma do vidro
    for (const it0 of v.el0.porcima || []) {
      if (!noTempo(it0, t)) continue;
      const it = resolver(it0, t), op = (it.opacidade ?? 1) * v.pr.op; if (op <= 0.003) continue;
      const f = v.formas[it.forma || 0] || v.textoG; if (!f) continue;
      ctx.save(); ctx.globalAlpha = op; ctx.translate(f.x, f.y); if (f.rot) ctx.rotate(f.rot * GRAU);
      ctx.translate((it.dx || 0) * m * v.pr.escala, (it.dy || 0) * m * v.pr.escala);
      const s = v.pr.escala * (it.escala ?? 1); ctx.scale(s, s); if (it.rot) ctx.rotate(it.rot * GRAU);
      item(ctx, it, m); ctx.restore();
    }
  }
  function vidros(t) {
    copia(fx, base);
    const ancoras = {}, prontos = (P.vidros || []).map((e) => prepararVidro(e, t, ancoras)).filter(Boolean);
    for (const p of [...new Set(prontos.map((v) => v.passo))].sort((a, b) => a - b)) {
      const grupo = prontos.filter((v) => v.passo === p), comTexto = grupo.filter((v) => v.textoG), primeiro = comTexto[0];
      lg.setBackground(quadro);           // tudo o que já está pronto é o fundo deste passo
      lg.setText(primeiro ? primeiro.sdf : null);
      const g = grupo.filter((v) => !v.textoG).map((v) => ({ shapes: v.formas, params: v.params }));
      if (primeiro) g.push({ shapes: primeiro.formas, text: primeiro.textoG, params: primeiro.params });
      lg.render(g); copia(fx, cVidro);
      for (const v of comTexto.slice(1)) { lg.setText(v.sdf); lg.render([{ shapes: v.formas, text: v.textoG, params: v.params }], { glassOnly: true }); fx.drawImage(cVidro, 0, 0); }
      for (const v of grupo) porCima(fx, v, t);
    }
  }

  // ------------------------------------------------------------------ 5. corpo 3D
  function iniciar3D() {
    const C = P.corpo3d; if (!C) return;
    if (!G3) { avisar("vp-glass-3d.js não carregou; o corpo 3D fica de fora"); return; }
    try { g3 = new G3.VPGlass3D(c3d, { preset: "Neon Lens", size: [Wi, Hi], preserveDrawingBuffer: true }); }
    catch (e) { avisar("o corpo 3D não iniciou: " + e.message); g3 = null; return; }
    R3 = 250 * U;
    g3.setBackdrop(quadro, { width: 6 });
    // luz de estúdio: duas caixas de luz de borda firme (brilho nítido no vidro) e uma de preenchimento; ambiente neutro e escuro
    g3.set({ position: [0, 0, 0], wobble: 0, float: 0, spin: 0, fog: [40, 0], backdropTilt: 0, samples: AMOSTRAS, bounces: REBOTES, aa: AA, exposure: C.exposicao ?? 1.12,
      env: { top: [0.012, 0.013, 0.014], bottom: [0.003, 0.003, 0.004] },
      lights: [{ az: -50, el: 22, w: 0.42, h: 0.8, soft: 0.16, color: [1, 1, 1], intensity: 7 }, { az: 62, el: 30, w: 0.26, h: 0.5, soft: 0.14, color: [1, 1, 1], intensity: 5 },
        { az: 150, el: -35, w: 1.1, h: 0.5, soft: 0.7, color: [1, 1, 1], intensity: 1.6 }],
      camera: { distance: D3, fov: (2 * Math.atan(Hi / 2 / R3 / D3) * 180) / Math.PI, target: [0, 0, 0], orbit: [0, 0] } });
  }
  const D3 = 8;                           // distância da câmera ao corpo, em unidades do mundo
  function corpo3D(t) {                   // o corpo fica na origem; a câmera e a imagem de fundo andam juntas, pixel a pixel
    const C = resolver(P.corpo3d, t), ve = noTempo(P.corpo3d, t), rpx = (C.raio ?? 0.14) * m, rad = rpx / R3;
    // distância do fundo em RAIOS do corpo. 2 a 3 = bola de cristal: imagem invertida e nítida (padrão 2,4).
    // 1,1 a 1,6 fica perto do foco da esfera e vira um preenchimento liso; acima de 3,5 a imagem encolhe e a borda escurece.
    const BD = clamp((C.distancia_fundo ?? 2.4) * rad, 0.5, 8), K = (D3 + BD) / D3;
    const px = ve ? (C.x ?? 0.5) * Wi : Wi / 2, py = ve ? (C.y ?? 0.5) * Hi : -Hi - rpx * 3;
    const c = [(Wi / 2 - px) / R3, (py - Hi / 2) / R3], o = { shape: C.forma || "sphere", radius: rad, ior: C.ior ?? 1.5, dispersion: C.dispersao ?? 0.16,
      ripple: C.ondulacao ?? 0, rippleScale: C.escala_onda ?? 1.6, rippleSpeed: C.ritmo_onda ?? 3, rotation: C.rot || [18, 0, 8], exposure: C.exposicao ?? 1.12, reflection: C.reflexo ?? 1,
      backdropDistance: BD, camera: { target: [c[0], c[1], 0] }, scene: { width: (Wi * K) / R3, height: (Hi * K) / R3, offset: c, gain: 1, outside: 1 } };
    if (C.comprimento != null) o.length = C.comprimento; if (C.espessura != null) o.thickness = C.espessura; if (C.domo != null) o.dome = C.domo;
    // 1ª passada, quadro inteiro, 1 amostra por pixel: o fundo sai nítido, pixel a pixel (com antisserrilhado ele amolece ~9%)
    const fino = ve && AA > 1;
    g3.set({ ...o, ...(C.opcoes || {}), aa: 1, samples: ve ? (fino ? 3 : AMOSTRAS) : 1 }); g3.render(t);
    if (!fino) return c3d;
    // 2ª passada só para o corpo: antisserrilhado e todas as amostras de cor; entra por uma máscara redonda de borda suave
    copia(p3x, c3d);
    g3.set({ aa: AA, samples: AMOSTRAS }); g3.render(t);
    const alcance = rpx * Math.max(1, C.comprimento ?? 1) * (1 + (C.ondulacao ?? 0)), r0 = alcance * 1.1, r1 = alcance * 1.38;
    const x0 = Math.max(0, Math.floor(px - r1)), y0 = Math.max(0, Math.floor(py - r1)), x1 = Math.min(Wi, Math.ceil(px + r1)), y1 = Math.min(Hi, Math.ceil(py + r1));
    if (x1 <= x0 || y1 <= y0) return pronto3d;
    rcx.setTransform(1, 0, 0, 1, 0, 0); rcx.globalAlpha = 1; rcx.globalCompositeOperation = "copy"; rcx.drawImage(c3d, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    const g = rcx.createRadialGradient(px, py, r0, px, py, r1); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
    rcx.globalCompositeOperation = "destination-in"; rcx.fillStyle = g; rcx.fillRect(x0, y0, x1 - x0, y1 - y0); rcx.globalCompositeOperation = "source-over";
    p3x.drawImage(recorte, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    return pronto3d;
  }

  // ------------------------------------------------------------------ 7. frente
  function legenda(ctx, L, t) {           // palavras sobem uma a uma, com peso; saem juntas
    const dur = L.dur_entrada ?? 0.55, atraso = L.atraso ?? 0.07, sai = L.dur_saida ?? 0.3;
    if (t < L.de || (L.ate != null && t > L.ate + sai)) return;
    const mo = Math.min(W, H), px = (L.tamanho ?? 0.07) * mo;
    ctx.save(); ctx.font = fonte(L.fonte || "titulo", L.peso, px); ctx.textBaseline = "middle"; ctx.textAlign = "left";
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${((L.espaco ?? -0.02) * px).toFixed(2)}px`;
    const esp = ctx.measureText(" ").width, larguraMax = (L.largura ?? 0.88) * W, linhas = [[]]; let lw = 0;
    for (const bloco of String(L.texto).split("\n")) {
      if (lw) { linhas.push([]); lw = 0; }
      for (const p of bloco.split(/\s+/).filter(Boolean)) { const w = ctx.measureText(p).width; if (lw + w > larguraMax && linhas[linhas.length - 1].length) { linhas.push([]); lw = 0; } linhas[linhas.length - 1].push({ p, w }); lw += w + esp; }
    }
    const el = (L.entrelinha ?? 1.02) * px, dest = new Set([].concat(L.destaque || []).map((s) => String(s).toLowerCase())), ks = L.ate != null ? span(t, L.ate, L.ate + sai) : 0;
    let i = 0;
    linhas.forEach((ln, li) => {
      const total = ln.reduce((s, o) => s + o.w, 0) + esp * (ln.length - 1);
      let x = (L.x ?? 0.5) * W - (L.alinhar === "esquerda" ? 0 : L.alinhar === "direita" ? total : total / 2);
      const y0 = (L.y ?? 0.14) * H + (li - (linhas.length - 1) / 2) * el;
      for (const o of ln) {
        const k = L.entrada === "corte" ? 1 : span(t, L.de + i * atraso, L.de + i * atraso + dur), a = FACIL.sai(span(k, 0, 0.6)) * (1 - ks);
        if (a > 0.003) {
          const y = y0 + (1 - FACIL.peso(k)) * 0.55 * px - FACIL.entra(ks) * 0.25 * px, b = (1 - k) * 0.12 * px + ks * 0.08 * px;
          ctx.save(); ctx.globalAlpha = a; if (b > 0.4) ctx.filter = `blur(${b.toFixed(1)}px)`;
          if (L.sombra !== false) { ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 0.03 * mo; ctx.shadowOffsetY = 0.006 * mo; }
          ctx.fillStyle = dest.has(o.p.toLowerCase().replace(/[.,!?;:]/g, "")) ? pintura(ctx, "marca", y - px / 2, y + px / 2) : L.cor || M.texto || "#fff";
          ctx.fillText(o.p, x, y); ctx.restore();
        }
        x += o.w + esp; i++;
      }
    });
    ctx.restore();
  }
  function assinatura(ctx, A, t) {
    const sai = 0.35; if (t < A.de || (A.ate != null && t > A.ate + sai)) return;
    const mo = Math.min(W, H), k = FACIL.peso(span(t, A.de, A.de + 0.7)), ks = A.ate != null ? span(t, A.ate, A.ate + sai) : 0, a = FACIL.sai(span(t, A.de, A.de + 0.4)) * (1 - ks);
    const tx = A.texto ?? M.assinatura?.texto ?? M.nome, sub = A.sub ?? M.assinatura?.sub ?? "", px = (A.tamanho ?? 0.085) * mo;
    ctx.save(); ctx.globalAlpha = a; ctx.translate((A.x ?? 0.5) * W, (A.y ?? 0.86) * H + (1 - k) * 0.03 * mo);
    ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 0.03 * mo; ctx.shadowOffsetY = 0.006 * mo;
    escrever(ctx, { texto: tx, cor: "marca", fonte: "titulo", espaco: 0.04 }, px);
    if (sub) { ctx.translate(0, px * 0.86); escrever(ctx, { texto: sub.toUpperCase(), fonte: "texto", peso: 600, espaco: 0.22, cor: "rgba(255,255,255,.82)" }, px * 0.26); }
    ctx.restore();
  }
  function frente(ctx, t) {
    for (const it0 of P.frente || []) {
      if (it0.tipo === "legenda") { legenda(ctx, it0, t); continue; }
      if (it0.tipo === "assinatura") { assinatura(ctx, it0, t); continue; }
      if (!noTempo(it0, t)) continue;
      const it = resolver(it0, t), op = it.opacidade ?? 1; if (op <= 0.003) continue;
      ctx.save(); ctx.globalAlpha = op; ctx.translate((it.x ?? 0.5) * W, (it.y ?? 0.5) * H); if (it.rot) ctx.rotate(it.rot * GRAU); if (it.escala != null) ctx.scale(it.escala, it.escala);
      item(ctx, it, Math.min(W, H)); ctx.restore();
    }
  }

  // ------------------------------------------------------------------ 6 e 8. câmera e acabamento
  function grao(ctx, forca, t) {
    if (!graoT) { graoT = tela(256, 256); const g = graoT.getContext("2d"), d = g.createImageData(256, 256), r = prng(1234); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    const r = prng(Math.round(t * FPS) + 99), dx = Math.floor(r() * 256), dy = Math.floor(r() * 256);
    const g = Math.max(1, Math.round(Math.min(W, H) / 720));     // grão de 2 px em 1080p: aparece mais e pesa menos no arquivo
    ctx.save(); ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = clamp(forca * 3.2); ctx.imageSmoothingEnabled = false; ctx.scale(g, g); ctx.translate(-dx, -dy);
    ctx.fillStyle = ctx.createPattern(graoT, "repeat"); ctx.fillRect(0, 0, W / g + 256, H / g + 256); ctx.restore();
  }
  async function compor(t) {              // um quadro completo no tempo t → `saida`
    await fundo(bx, t);
    for (const it of P.atras || []) atras(bx, it, t);
    vidros(t);
    let pronto = quadro;
    if (g3) pronto = corpo3D(t);
    const cam = P.camera ? resolver(P.camera, t) : {}, z = cam.zoom ?? 1, tr = cam.tremor ?? 0, mo = Math.min(W, H);
    const sx = tr ? tr * mo * (Math.sin(t * 97.3) + Math.sin(t * 61.7 + 1.3)) / 2 : 0, sy = tr ? tr * mo * (Math.sin(t * 83.1 + 0.7) + Math.sin(t * 53.9 + 2.1)) / 2 : 0;
    ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalAlpha = 1; ox.globalCompositeOperation = "source-over"; ox.filter = "none"; ox.fillStyle = "#000"; ox.fillRect(0, 0, W, H);
    ox.save(); ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = "high";
    ox.translate(W / 2 + (cam.x ?? 0) * W + sx, H / 2 + (cam.y ?? 0) * H + sy); if (cam.giro) ox.rotate(cam.giro * GRAU); ox.scale((z * W) / Wi, (z * H) / Hi);
    ox.drawImage(pronto, -Wi / 2, -Hi / 2); ox.restore();
    frente(ox, t);
    const A = P.acabamento || {};
    if (A.vinheta) { const d = Math.hypot(W, H), v = ox.createRadialGradient(W / 2, H / 2, d * 0.28, W / 2, H / 2, d * 0.6); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${A.vinheta})`); ox.fillStyle = v; ox.fillRect(0, 0, W, H); }
    if (A.grao) grao(ox, A.grao, t);
  }
  let fila = Promise.resolve();
  function renderAt(t) {                  // em fila: um quadro de cada vez, mesmo se chamarem dois juntos
    const r = fila.then(async () => {
      if (P.laco !== false) t = ((t % DUR) + DUR) % DUR; else t = clamp(t, 0, DUR);
      if (BORRAO <= 1) { await compor(t); return true; }
      const obt = (P.acabamento?.obturador ?? 0.5) / FPS;
      for (let k = 0; k < BORRAO; k++) { await compor(t + ((k + 0.5) / BORRAO - 0.5) * obt); ax.globalAlpha = 1 / (k + 1); ax.drawImage(saida, 0, 0); }
      ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalAlpha = 1; ox.drawImage(acum, 0, 0); return true;
    });
    fila = r.catch(() => {}); return r;
  }

  // ------------------------------------------------------------------ início
  async function iniciar(plano, baseUrl) {
    if (!LG || !LG.supported()) throw new Error("sem WebGL2: o vidro não roda neste navegador");
    P = plano; BASE = baseUrl; DUR = P.duracao ?? 8; FPS = num("fps", P.fps ?? 30);
    const f0 = (P.formatos && P.formatos[0]) || [1080, 1920];
    W = Math.round(num("w", f0[0])); H = Math.round(num("h", f0[1])); SS = Math.max(1, num("ss", 1));
    Wi = Math.round(W * SS); Hi = Math.round(H * SS); m = Math.min(Wi, Hi); U = m / 1080;
    QUAL = num("q", RENDER ? 3 : 1); AA = num("aa", RENDER ? 2 : 1); AMOSTRAS = num("amostras", RENDER ? 16 : 6); REBOTES = num("rebotes", RENDER ? 4 : 3);
    BORRAO = RENDER ? Math.max(1, Math.round(num("borrao", P.acabamento?.borrao ?? 1))) : 1;
    M = await carregarMarca(P.marca); await carregarFontes(); await carregarMidia();
    base = tela(Wi, Hi); bx = base.getContext("2d"); quadro = tela(Wi, Hi); fx = quadro.getContext("2d");
    cVidro = tela(Wi, Hi); c3d = tela(Wi, Hi); acum = tela(W, H); ax = acum.getContext("2d");
    pronto3d = tela(Wi, Hi); p3x = pronto3d.getContext("2d"); recorte = tela(Wi, Hi); rcx = recorte.getContext("2d");
    saida = document.getElementById("saida"); saida.width = W; saida.height = H; ox = saida.getContext("2d");
    lg = new LG.VPLiquidGlass(cVidro, { unit: U, preserveDrawingBuffer: true });
    iniciar3D();
    let placa = "";
    try { const gl = cVidro.getContext("webgl2"), e = gl.getExtension("WEBGL_debug_renderer_info"); placa = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ""; } catch (e) { /* sem informação */ }
    window.SCENE = { duration: DUR, fps: FPS, width: W, height: H, name: P.nome || "filme" };
    window.renderAt = renderAt;
    window.motor = { plano: P, marca: M, avisos, info: { placa, largura: W, altura: H, fps: FPS, duracao: DUR, corpo3d: !!g3, qualidade: QUAL, aa: AA, borrao: BORRAO },
      quadro: async (t, q) => { await renderAt(t); return saida.toDataURL("image/jpeg", q ?? 0.93); } };
    await renderAt(0);
    window.ready = true;
    if (!RENDER) previa();
  }

  // ------------------------------------------------------------------ prévia ao vivo
  function previa() {
    const barra = document.getElementById("barra"), tempo = document.getElementById("tempo"), cursor = document.getElementById("cursor"), botao = document.getElementById("tocar");
    document.body.classList.add("previa"); document.getElementById("nome").textContent = `${P.nome || "filme"} · ${W}×${H} · ${DUR}s`;
    const caber = () => { const s = Math.min(innerWidth / W, (innerHeight - (barra ? barra.offsetHeight : 0)) / H); saida.style.width = W * s + "px"; saida.style.height = H * s + "px"; };
    caber(); addEventListener("resize", caber);
    let t = 0, tocando = true, ultimo = 0, ocupado = false;
    cursor.max = DUR; cursor.step = 1 / FPS;
    const mostra = () => { cursor.value = t; tempo.textContent = `${t.toFixed(2)} s`; };
    cursor.addEventListener("input", () => { tocando = false; botao.textContent = "▶"; t = +cursor.value; renderAt(t); mostra(); });
    const alterna = () => { tocando = !tocando; botao.textContent = tocando ? "❚❚" : "▶"; ultimo = 0; };
    botao.addEventListener("click", alterna);
    addEventListener("keydown", (e) => { if (e.code === "Space") { e.preventDefault(); alterna(); } else if (e.code === "ArrowRight" || e.code === "ArrowLeft") { tocando = false; botao.textContent = "▶"; t = clamp(t + (e.code === "ArrowRight" ? 1 : -1) / FPS, 0, DUR); renderAt(t); mostra(); } });
    const tique = async (agora) => {
      requestAnimationFrame(tique);
      if (!tocando || ocupado) { if (!tocando) ultimo = 0; return; }
      const dt = ultimo ? Math.min(0.1, (agora - ultimo) / 1000) : 0; ultimo = agora; t = (t + dt) % DUR;
      ocupado = true; try { await renderAt(t); } finally { ocupado = false; } mostra();
    };
    requestAnimationFrame(tique);
  }

  async function partida() {
    const erro = (msg) => { window.__error = msg; const e = document.getElementById("erro"); if (e) { e.textContent = msg; e.hidden = false; } };
    try {
      if (window.PLANO) return await iniciar(window.PLANO, location.href);
      const u = Q.get("plano");
      if (u) { const url = new URL(u, location.href), r = await fetch(url); if (!r.ok) throw new Error(`plano ${u}: erro ${r.status}`); return await iniciar(await r.json(), url.href); }
      // sem plano na barra de endereço: espera um arquivo .json arrastado para a página
      document.body.classList.add("espera");
      addEventListener("dragover", (e) => e.preventDefault());
      addEventListener("drop", async (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (!f) return; try { document.body.classList.remove("espera"); await iniciar(JSON.parse(await f.text()), location.href); } catch (x) { erro(x.message); } });
    } catch (e) { erro(e.message || String(e)); }
  }
  partida();
})();
