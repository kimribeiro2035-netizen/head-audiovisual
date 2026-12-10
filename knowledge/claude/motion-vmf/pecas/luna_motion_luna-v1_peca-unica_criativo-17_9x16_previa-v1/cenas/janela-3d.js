// Luna · Tela do app em 3D realista: a Janela de vidro do Agentic Liquid Glass vira uma placa de vidro com espessura
// no espaço (three.js, vidro físico com transmissão e reflexo), sobre o fundo de glow e pixel do mecanismo ao vivo.
// A câmera viaja até cada papel e volta ao plano aberto na Prova. renderAt(t) desenha tudo só a partir de t.
import * as THREE from "three";
import { RoundedBoxGeometry } from "./three/addons/RoundedBoxGeometry.js";
import { RoomEnvironment } from "./three/addons/RoomEnvironment.js";

const q = new URLSearchParams(location.search);
const W = +(q.get("w") || 1080), H = +(q.get("h") || 1920), RENDER = q.has("render");
while (!window.LUNA_FLAT && !window.__error) await new Promise((r) => setTimeout(r, 50));
if (window.__error) throw new Error(window.__error);
const L = window.LUNA_FLAT, { win, span, inOut, lerp } = L;

const out = document.getElementById("out"); out.width = W; out.height = H;
out.style.width = (RENDER ? W : W / 2) + "px"; out.style.height = (RENDER ? H : H / 2) + "px";
const octx = out.getContext("2d");

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("gl"), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// unidade: 100 px do mundo = 1
const PW = win.w / 100, PH = win.h / 100, DEP = 0.62;

// fundo: o glow e o pixel do mecanismo (o mesmo que o vidro refrata)
const bgTex = new THREE.CanvasTexture(L.base); bgTex.colorSpace = THREE.SRGBColorSpace;
const bg = new THREE.Mesh(new THREE.PlaneGeometry(10.8 * 2.6, 19.2 * 2.6), new THREE.MeshBasicMaterial({ map: bgTex, toneMapped: false }));
bg.position.set(0, (1000 - 960) / 100, -9); scene.add(bg);

// face da janela: recorte do quadro do Liquid Glass + conteúdo, com cantos redondos
const k = L.W / 1080, pad = 0;
const face = document.createElement("canvas"); face.width = Math.round(win.w * k); face.height = Math.round(win.h * k);
const fctx = face.getContext("2d");
const faceTex = new THREE.CanvasTexture(face); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 8;
const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, toneMapped: false }));
faceMesh.position.z = DEP / 2 + 0.002;

// a placa de vidro com espessura
const slabMat = new THREE.MeshPhysicalMaterial({
  color: 0xf2ffe0, metalness: 0, roughness: 0.06, transmission: 1, thickness: DEP, ior: 1.5,
  clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4, specularIntensity: 1, transparent: true,
  attenuationColor: new THREE.Color(0xc8e06a), attenuationDistance: 2.5,
});
const slab = new THREE.Mesh(new RoundedBoxGeometry(PW, PH, DEP, 8, 0.55), slabMat);
const panel = new THREE.Group(); panel.add(slab); panel.add(faceMesh); scene.add(panel);

// luzes do glow
const l1 = new THREE.PointLight(0xc8e06a, 60, 30); l1.position.set(-2, 6, 4); scene.add(l1);
const l2 = new THREE.PointLight(0xe8ffb0, 40, 30); l2.position.set(5, -5, 5); scene.add(l2);
scene.add(new THREE.AmbientLight(0xffffff, 0.25));

const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
const D0 = 36.5;

function cameraAt(t) {
  const c = L.camera(t);                                    // a mesma viagem da versão plana
  const tx = (c.x - win.cx) / 100, ty = -(c.y - win.cy) / 100;
  const d = D0 / Math.pow(c.s, 0.85);
  const zoom = span(c.s, 1, 1.4);
  const orbit = lerp(-0.3 + 0.06 * Math.sin(t * 0.45), 0.22 * Math.sin(t * 1.1 + 0.6), zoom);   // ângulo de lado
  const tilt = lerp(0.07, 0.12, zoom);
  return { target: new THREE.Vector3(tx, ty - 0.4 * (1 - zoom), 0), d, orbit, tilt };
}

function renderAt(t) {
  L.renderAt(t);                                            // quadro plano: fundo + Liquid Glass + conteúdo
  bgTex.needsUpdate = true;
  const x0 = (win.cx - win.w / 2) * k, y0 = (win.cy - win.h / 2) * k;
  fctx.clearRect(0, 0, face.width, face.height);
  fctx.save(); fctx.beginPath(); fctx.roundRect(0, 0, face.width, face.height, win.r * k); fctx.clip();
  fctx.drawImage(L.canvas, x0, y0, face.width, face.height, 0, 0, face.width, face.height); fctx.restore();
  faceTex.needsUpdate = true;

  const ga = L.ga(t);
  slab.visible = ga > 0.01; slab.scale.set(lerp(0.94, 1, ga), lerp(0.94, 1, ga), Math.max(0.01, ga));
  slabMat.opacity = ga;
  // a placa gira de leve, como objeto no espaço
  panel.rotation.set(0.04 * Math.sin(t * 0.7), -0.06 + 0.05 * Math.sin(t * 0.5), 0);

  const c = cameraAt(t);
  cam.position.set(c.target.x + Math.sin(c.orbit) * c.d, c.target.y + Math.sin(c.tilt) * c.d, Math.cos(c.orbit) * c.d);
  cam.lookAt(c.target);
  renderer.render(scene, cam);

  octx.globalCompositeOperation = "copy"; octx.drawImage(renderer.domElement, 0, 0); octx.globalCompositeOperation = "source-over";
  L.legenda(octx, t);
  return true;
}

window.SCENE = { duration: L.DUR, fps: 30, width: W, height: H };
window.renderAt = renderAt;
if (!RENDER) { const t0 = performance.now(); const tick = (n) => { renderAt(((n - t0) / 1000) % L.DUR); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
renderAt(0);
window.ready = true;
