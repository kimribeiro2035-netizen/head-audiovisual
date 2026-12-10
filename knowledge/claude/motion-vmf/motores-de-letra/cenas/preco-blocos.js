// Luna · L16 preço em blocos, 4 câmeras (ajuste do Kim): notebook na mesa, preço revelado por blocos de pixel acima.
// ?cam=1 frontal perto · 2 baixo na mesa 3/4 · 3 alto e longe · 4 órbita lateral
import * as THREE from "three";
import { RoundedBoxGeometry } from "./three/addons/RoundedBoxGeometry.js";
import { RoomEnvironment } from "./three/addons/RoomEnvironment.js";
const q = new URLSearchParams(location.search);
const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render"), CAM = +(q.get("cam") || 1);
const DUR = 5.2, LIME = "#C8E06A", U = W / 1080;
await Promise.all(["600 40px PJS", "800 40px PJS", "italic 40px IS"].map((f) => document.fonts.load(f)));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (t, a, b) => clamp((t - a) / (b - a));
const ease = (k) => 1 - Math.pow(1 - k, 3), eio = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, lerp = (a, b, k) => a + (b - a) * k;
const out = document.getElementById("out"); out.width = W; out.height = H;
out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
const o = out.getContext("2d");
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("gl"), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070906);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.fog = new THREE.Fog(0x070906, 70, 160);
// palavra gigante atrás (serifa itálica)
const bw = document.createElement("canvas"); bw.width = 2400; bw.height = 1000; const b = bw.getContext("2d");
const gg = b.createLinearGradient(0, 0, 2400, 0); gg.addColorStop(0, "#3d4a1c"); gg.addColorStop(0.5, LIME); gg.addColorStop(1, "#2d3a14");
b.fillStyle = gg; b.font = "italic 900px IS"; b.textAlign = "center"; b.textBaseline = "middle"; b.fillText("Luna", 1200, 520);
const bt = new THREE.CanvasTexture(bw); bt.colorSpace = THREE.SRGBColorSpace;
const back = new THREE.Mesh(new THREE.PlaneGeometry(96, 40), new THREE.MeshBasicMaterial({ map: bt, transparent: true, opacity: 0.55, toneMapped: false, depthWrite: false }));
back.position.set(0, 16, -34); scene.add(back);
// tela do notebook
const tela = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "tela-r01.png"; });
const sc = document.createElement("canvas"); sc.width = 1600; sc.height = 1000; const s = sc.getContext("2d");
(function () {
  const g = s.createLinearGradient(0, 0, 1600, 1000); g.addColorStop(0, "#0d1408"); g.addColorStop(1, "#050704"); s.fillStyle = g; s.fillRect(0, 0, 1600, 1000);
  const r = s.createRadialGradient(500, 300, 0, 500, 300, 800); r.addColorStop(0, "rgba(200,224,106,0.3)"); r.addColorStop(1, "rgba(0,0,0,0)"); s.fillStyle = r; s.fillRect(0, 0, 1600, 1000);
  if (tela) { s.save(); s.beginPath(); s.roundRect(80, 60, 560, 880, 36); s.clip(); s.drawImage(tela, 0, 1920 * 0.2, 1080, 1920 * 0.62, 80, 60, 560, 950); s.restore(); s.strokeStyle = "rgba(200,224,106,0.5)"; s.lineWidth = 3; s.beginPath(); s.roundRect(80, 60, 560, 880, 36); s.stroke(); }
  s.fillStyle = "#fff"; s.font = "800 120px PJS"; s.fillText("Seu time", 720, 400); s.fillStyle = LIME; s.fillText("pronto.", 720, 530);
  s.fillStyle = "rgba(255,255,255,0.7)"; s.font = "600 44px PJS"; s.fillText("Agentes trabalhando juntos.", 724, 620);
  s.fillStyle = LIME; s.beginPath(); s.roundRect(724, 690, 420, 92, 46); s.fill(); s.fillStyle = "#0b0f06"; s.font = "800 40px PJS"; s.fillText("Testar 7 dias", 790, 750);
})();
const scrTex = new THREE.CanvasTexture(sc); scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = 8;
// mesa
const mesaMat = new THREE.MeshPhysicalMaterial({ color: 0x1a1410, roughness: 0.5, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.35 });
const mesa = new THREE.Mesh(new RoundedBoxGeometry(70, 1.6, 30, 4, 0.3), mesaMat); mesa.position.set(0, -0.8, 2); scene.add(mesa);
const frente = new THREE.Mesh(new THREE.BoxGeometry(70, 14, 0.4), new THREE.MeshStandardMaterial({ color: 0x0d0f10, roughness: 0.6 })); frente.position.set(0, -8.6, 16.8); scene.add(frente);
const piso = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ color: 0x060805, roughness: 0.8 })); piso.rotation.x = -Math.PI / 2; piso.position.y = -15.6; scene.add(piso);
// notebook
const alu = new THREE.MeshPhysicalMaterial({ color: 0xb9bcc0, metalness: 0.9, roughness: 0.28, clearcoat: 0.3, envMapIntensity: 1.2 });
const nb = new THREE.Group(); scene.add(nb);
const base = new THREE.Mesh(new RoundedBoxGeometry(16, 0.5, 10.6, 6, 0.24), alu); base.position.y = 0.25; nb.add(base);
const deck = new THREE.Mesh(new THREE.PlaneGeometry(14.6, 5.2), new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.7 })); deck.rotation.x = -Math.PI / 2; deck.position.set(0, 0.505, -1.6); nb.add(deck);
const pad = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.4), new THREE.MeshStandardMaterial({ color: 0x9a9da0, roughness: 0.4, metalness: 0.6 })); pad.rotation.x = -Math.PI / 2; pad.position.set(0, 0.506, 3.0); nb.add(pad);
const hinge = new THREE.Group(); hinge.position.set(0, 0.5, -5.2); nb.add(hinge);
const lid = new THREE.Mesh(new RoundedBoxGeometry(16, 10.4, 0.32, 6, 0.16), alu); lid.position.set(0, 5.2, 0); hinge.add(lid);
const bezel = new THREE.Mesh(new THREE.PlaneGeometry(15.4, 9.8), new THREE.MeshBasicMaterial({ color: 0x050505 })); bezel.position.set(0, 5.2, 0.165); hinge.add(bezel);
const screen = new THREE.Mesh(new THREE.PlaneGeometry(14.6, 9.12), new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false })); screen.position.set(0, 5.25, 0.17); hinge.add(screen);
hinge.rotation.x = -0.22;
// luzes
const glow = new THREE.PointLight(0xc8e06a, 140, 40); glow.position.set(0, 6, 7); scene.add(glow);
const key = new THREE.SpotLight(0xffffff, 420, 90, 0.55, 0.6); key.position.set(-10, 26, 14); scene.add(key);
const rim = new THREE.PointLight(0xc8e06a, 160, 60); rim.position.set(14, 10, -14); scene.add(rim);
scene.add(new THREE.AmbientLight(0xffffff, 0.18));
const halo = new THREE.Mesh(new THREE.CircleGeometry(11, 48), new THREE.MeshBasicMaterial({ color: 0xc8e06a, transparent: true, opacity: 0.1, toneMapped: false, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.set(0, 0.02, 3); scene.add(halo);
// câmeras: [ang, dist, hgt, alvoY] início → fim, deslocamento do quadro para baixo
const CAMS = {
  1: { nome: "frontal perto", a: [0, 50, 8, 4.2], b: [0, 42, 7, 4.4], off: 0.14 },
  2: { nome: "baixo na mesa 3/4", a: [-0.8, 46, 1.6, 4.6], b: [-0.55, 40, 2.2, 4.4], off: 0.12 },
  3: { nome: "alto e longe", a: [0.18, 62, 40, 2], b: [0.05, 50, 32, 2.4], off: 0.2 },
  4: { nome: "órbita lateral", a: [0.95, 52, 12, 4], b: [-0.35, 46, 10, 4.2], off: 0.14 },
};
const C = CAMS[CAM] || CAMS[1];
const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 400);
cam.setViewOffset(W, H, 0, -H * C.off, W, H);
// preço em blocos
const PX = Math.round(250 * U), pc = document.createElement("canvas"); pc.width = W; pc.height = Math.round(PX * 1.2); const p = pc.getContext("2d");
p.fillStyle = "#fff"; p.font = `800 ${PX}px PJS`; p.textBaseline = "alphabetic"; p.fillText("R$59", 0, PX * 0.95);
const pw = Math.ceil(p.measureText("R$59").width);
const BL = Math.round(26 * U), cols = Math.ceil(pw / BL), rows = Math.ceil(pc.height / BL);
const ordem = []; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const r = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; ordem.push({ i, j, t: (i / cols) * 0.55 + (r - Math.floor(r)) * 0.45 }); }
const X0 = Math.round(84 * U), Y0 = Math.round(210 * U);
function letreiro(t) {
  o.save(); o.textBaseline = "alphabetic";
  const a1 = ease(span(t, 0.15, 0.55));
  o.globalAlpha = a1; o.fillStyle = "#fff"; o.font = `800 ${Math.round(74 * U)}px PJS`; o.fillText("Luna Pro", X0, Y0 - (1 - a1) * 20 * U);
  const a2 = ease(span(t, 0.45, 0.8)); o.globalAlpha = a2; o.fillStyle = LIME; o.font = `700 ${Math.round(30 * U)}px PJS`;
  o.letterSpacing = `${Math.round(9 * U)}px`; o.fillText("POR APENAS", X0 + 4 * U, Y0 + 58 * U); o.letterSpacing = "0px"; o.globalAlpha = 1;
  // blocos: cada bloco passa de vazio → bloco cheio lima → pixel borrado → nítido
  const py = Y0 + 82 * U, k0 = 0.8, k1 = 2.3;
  for (const c of ordem) {
    const tb = k0 + c.t * (k1 - k0), u = span(t, tb, tb + 0.38); if (u <= 0) continue;
    const x = X0 + c.i * BL, y = py + c.j * BL;
    if (u < 0.35) { o.fillStyle = `rgba(200,224,106,${0.85 * (u / 0.35)})`; o.fillRect(x + 1, y + 1, BL - 2, BL - 2); }
    else if (u < 0.7) { const m = p.getImageData(c.i * BL + BL / 2, c.j * BL + BL / 2, 1, 1).data; o.fillStyle = m[3] > 40 ? "#fff" : "rgba(200,224,106,0.25)"; o.fillRect(x, y, BL, BL); }
    else { o.drawImage(pc, c.i * BL, c.j * BL, BL, BL, x, y, BL, BL); }
  }
  // brilho final
  const g = span(t, 2.5, 3.1); if (g > 0) { o.save(); o.globalAlpha = 0.5 * Math.sin(g * Math.PI); o.shadowColor = LIME; o.shadowBlur = 50 * U; o.drawImage(pc, X0, py); o.restore(); }
  // pílula
  const a3 = ease(span(t, 2.7, 3.2)); if (a3 > 0) {
    const tx = "por mês · 7 dias grátis"; o.font = `700 ${Math.round(34 * U)}px PJS`; const w = o.measureText(tx).width + 56 * U, hh = 66 * U, yy = py + pc.height + 14 * U;
    o.globalAlpha = a3; o.save(); o.translate(X0, yy + hh / 2); o.scale(lerp(0.85, 1, a3), lerp(0.85, 1, a3));
    o.fillStyle = "rgba(255,255,255,0.08)"; o.strokeStyle = "rgba(200,224,106,0.8)"; o.lineWidth = 2 * U; o.beginPath(); o.roundRect(0, -hh / 2, w, hh, hh / 2); o.fill(); o.stroke();
    o.fillStyle = "#fff"; o.fillText(tx, 28 * U, 12 * U); o.restore();
  }
  o.restore();
}
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const k = eio(span(t, 0, DUR)), A = C.a, B = C.b;
  const ang = lerp(A[0], B[0], k), dist = lerp(A[1], B[1], k), hgt = lerp(A[2], B[2], k), ly = lerp(A[3], B[3], k);
  cam.position.set(Math.sin(ang) * dist, hgt, Math.cos(ang) * dist + 2); cam.lookAt(0, ly, -1);
  renderer.render(scene, cam);
  o.globalCompositeOperation = "copy"; o.drawImage(renderer.domElement, 0, 0); o.globalCompositeOperation = "source-over";
  const v = o.createLinearGradient(0, 0, 0, H * 0.45); v.addColorStop(0, "rgba(5,7,4,0.75)"); v.addColorStop(1, "rgba(5,7,4,0)"); o.fillStyle = v; o.fillRect(0, 0, W, H * 0.45);
  letreiro(t);
  if (q.has("rotulo")) { o.fillStyle = "rgba(255,255,255,0.5)"; o.font = `600 ${Math.round(26 * U)}px PJS`; o.fillText(`L16 · câmera ${CAM}: ${C.nome}`, X0, H - 70 * U); }
  return true;
}
window.SCENE = { duration: DUR, fps: 30, width: W, height: H };
window.renderAt = renderAt; renderAt(0); window.ready = true;
