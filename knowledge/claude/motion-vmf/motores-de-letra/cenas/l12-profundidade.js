// Luna · L12 v2 (ajuste do Kim): palavra gigante lima em profundidade 3D, a gata na frente, linha pequena em cima.
// Três camadas da marca: atrás a palavra gigante (em perspectiva, com a câmera empurrando), no meio a gata,
// na frente a linha pequena e a serifa. A gata cobre no máximo um terço da palavra.
import * as THREE from "three";
const q = new URLSearchParams(location.search);
const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render"), U = W / 1080;
const DUR = 5.0, LIME = "#C8E06A";
await Promise.all(["600 40px PJS", "800 40px PJS", "italic 40px IS"].map((f) => document.fonts.load(f)));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
const oB = (k) => 1 - Math.pow(1 - k, 3), lerp = (a, b, k) => a + (b - a) * k, eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const out = document.getElementById("out"); out.width = W; out.height = H;
out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
const o = out.getContext("2d");
const gata = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "agentes/gata-recorte.png"; });
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("gl"), antialias: true, preserveDrawingBuffer: true, alpha: false });
renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070906);
// palavra gigante: textura com a palavra inteira, em camadas para dar espessura (extrusão falsa)
const wc = document.createElement("canvas"); wc.width = 2400; wc.height = 900; const w = wc.getContext("2d");
w.font = "800 760px PJS"; w.letterSpacing = "-40px"; w.textAlign = "center"; w.textBaseline = "alphabetic";
const mkTex = (fill) => { w.clearRect(0, 0, 2400, 900); w.fillStyle = fill; w.fillText("time", 1200, 720); const t = new THREE.CanvasTexture(wc); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const c2 = document.createElement("canvas"); c2.width = 2400; c2.height = 900; c2.getContext("2d").drawImage(wc, 0, 0); t.image = c2; t.needsUpdate = true; return t; };
const texFace = mkTex(LIME), texSide = mkTex("#5d6d22");
const grupo = new THREE.Group(); scene.add(grupo);
const PW = 22, PH = 8.25;
for (let i = 14; i >= 0; i--) {   // espessura: 15 camadas recuadas
  const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: i === 0 ? texFace : texSide, transparent: true, toneMapped: false, depthWrite: false, color: i === 0 ? 0xffffff : new THREE.Color().setScalar(0.55 + 0.03 * (14 - i)) }));
  m.position.z = -i * 0.06; grupo.add(m);
}
grupo.rotation.set(-0.08, -0.32, 0); grupo.position.set(0, 3.4, 0);
// chão com reflexo de luz
const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: 0x070906 })); chao.rotation.x = -Math.PI / 2; chao.position.y = -4.2; scene.add(chao);
const halo = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshBasicMaterial({ color: 0xc8e06a, transparent: true, opacity: 0.14, toneMapped: false, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.set(0, -4.19, 0); 
const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 400);
function letreiro(t) {
  const X = 96 * U, y = 760 * U, fl = 6 * U * Math.sin(t * 0.9), k = span(t, 0.15, 0.4);
  o.save(); o.globalAlpha = Math.min(1, k * 1.6); o.filter = `blur(${((1 - k) * 8 * U).toFixed(1)}px)`; o.font = `800 ${Math.round(76 * U)}px PJS`; o.fillStyle = "rgba(248,248,248,0.92)"; o.shadowColor = "rgba(0,0,0,0.6)"; o.shadowBlur = 20 * U;
  o.fillText("Seu", X, y + fl + (1 - oB(k)) * 14 * U); o.restore();
  const k2 = span(t, 2.6, 2.95); if (k2 > 0) { o.save(); o.globalAlpha = Math.min(1, k2 * 1.6); o.filter = `blur(${((1 - k2) * 10 * U).toFixed(1)}px)`; o.font = `italic ${Math.round(150 * U)}px IS`; o.fillStyle = "#F8F8F8"; o.shadowColor = "rgba(200,224,106,0.55)"; o.shadowBlur = 40 * U;
    o.textAlign = "right"; o.fillText("inteiro.", W - 80 * U, 1560 * U + fl); o.restore(); }
  const k3 = span(t, 3.1, 3.4); if (k3 > 0) { o.save(); o.globalAlpha = k3; o.font = `600 ${Math.round(42 * U)}px PJS`; o.fillStyle = "rgba(248,248,248,0.78)"; o.textAlign = "right"; o.fillText("trabalhando", W - 80 * U, 1640 * U + fl); o.fillText("por você.", W - 80 * U, 1692 * U + fl); o.restore(); }
}
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const k = eio(span(t, 0, DUR)), ent = oB(span(t, 0.3, 1.2));
  grupo.scale.setScalar(0.7 + 0.3 * ent); grupo.rotation.y = lerp(-0.55, -0.22, k); texFace.needsUpdate = false;
  grupo.children.forEach((m) => (m.material.opacity = ent));
  cam.position.set(lerp(-6, 4, k), lerp(1.5, 2.6, k), lerp(48, 41, k)); cam.lookAt(0, 6.2, 0);
  renderer.render(scene, cam);
  o.globalCompositeOperation = "copy"; o.drawImage(renderer.domElement, 0, 0); o.globalCompositeOperation = "source-over";
  const gg = o.createRadialGradient(W / 2, 1150 * U, 0, W / 2, 1150 * U, 700 * U); gg.addColorStop(0, `rgba(200,224,106,${0.22 * ent})`); gg.addColorStop(1, "rgba(0,0,0,0)"); o.globalCompositeOperation = "screen"; o.fillStyle = gg; o.fillRect(0, 0, W, H); o.globalCompositeOperation = "source-over";
  const v = o.createRadialGradient(W / 2, H * 0.55, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.6)"); o.fillStyle = v; o.fillRect(0, 0, W, H);
  // gata na frente, subindo pela borda de baixo, cobre o pé da palavra
  const gk = span(t, 1.3, 2.0); if (gk > 0) { const gw = 640 * U, gh = gw * gata.height / gata.width, gy = lerp(H, H - gh * 0.98, back(gk)) + 6 * U * Math.sin(t * 1.3);
    o.save(); o.shadowColor = "rgba(0,0,0,0.6)"; o.shadowBlur = 50 * U; o.drawImage(gata, W / 2 - gw / 2 - 170 * U, gy, gw, gh); o.restore(); }
  letreiro(t);
  return true;
}
window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
window.renderAt = renderAt; renderAt(0); window.ready = true;
