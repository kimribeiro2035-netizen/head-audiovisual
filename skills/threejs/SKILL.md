---
name: "threejs"
description: "Usar ao escrever, revisar ou corrigir código Three.js (cenas 3D, WebGL/WebGPU, TSL, shaders, GLTF, controles, pós-processamento) segundo as regras oficiais do repositório mrdoob/three.js."
---

# Three.js — regras oficiais para IA

Fonte: `docs/llms.txt` e `docs/llms-full.txt` do repositório oficial github.com/mrdoob/three.js (branch `dev`). Versão de referência: r187 (`three@0.187.0`). Antes de fixar versão num projeto novo, confira a última release em https://github.com/mrdoob/three.js/releases e use ela.

## 1. Import maps, nunca o CDN antigo

ERRADO (padrão velho, não usar):
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
```

CERTO:
```html
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
  }
}
</script>
<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
</script>
```

Com npm: `npm install three` e os mesmos caminhos (`three`, `three/addons/...`, `three/webgpu`, `three/tsl`).

## 2. WebGLRenderer ou WebGPURenderer

**WebGLRenderer** (padrão, maduro): máxima compatibilidade, a maioria dos exemplos e tutoriais.
```js
import * as THREE from 'three';
const renderer = new THREE.WebGLRenderer( { antialias: true } );
```

**WebGPURenderer** quando precisar de: materiais/shaders custom com TSL, compute shaders, materiais avançados por nós.
```js
import * as THREE from 'three/webgpu';
const renderer = new THREE.WebGPURenderer();
await renderer.init();
```
WebGPURenderer cai para WebGL 2 sozinho quando o navegador não tem WebGPU.

## 3. TSL em vez de GLSL cru (com WebGPURenderer)

```js
import { texture, uv, color } from 'three/tsl';
const material = new THREE.MeshStandardNodeMaterial();
material.colorNode = texture( myTexture ).mul( color( 0xff0000 ) );
```
Vantagens: roda nos dois backends, sem manipular string nem `onBeforeCompile`, nós composáveis e otimizados.

## 4. Materiais Node (para TSL)

`MeshBasicNodeMaterial`, `MeshStandardNodeMaterial`, `MeshPhysicalNodeMaterial`, `LineBasicNodeMaterial`, `SpriteNodeMaterial`. Com TSL, usar estes, não os materiais clássicos.

## Esqueleto mínimo (WebGL)

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 60, innerWidth / innerHeight, 0.1, 100 );
camera.position.set( 3, 2, 5 );

const renderer = new THREE.WebGLRenderer( { antialias: true } );
renderer.setPixelRatio( Math.min( devicePixelRatio, 2 ) );
renderer.setSize( innerWidth, innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const controls = new OrbitControls( camera, renderer.domElement );
controls.enableDamping = true;

scene.add( new THREE.HemisphereLight( 0xffffff, 0x444444, 2 ) );
const sun = new THREE.DirectionalLight( 0xffffff, 3 );
sun.position.set( 5, 10, 5 );
scene.add( sun );

const mesh = new THREE.Mesh( new THREE.BoxGeometry(), new THREE.MeshStandardMaterial( { color: 0x44aa88 } ) );
scene.add( mesh );

addEventListener( 'resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize( innerWidth, innerHeight );
} );

function animate( time ) {
  mesh.rotation.y = time / 1000;
  controls.update();
  renderer.render( scene, camera );
}
```
Usar `renderer.setAnimationLoop` (obrigatório com WebGPU e XR) em vez de `requestAnimationFrame` manual.

## Boas práticas que valem sempre

- Modelos: GLTF/GLB com `GLTFLoader` (`three/addons/loaders/GLTFLoader.js`); se comprimido, ligar `DRACOLoader` / `KTX2Loader`.
- Muitas cópias do mesmo objeto: `InstancedMesh`, não milhares de `Mesh`.
- Liberar memória ao remover: `geometry.dispose()`, `material.dispose()`, `texture.dispose()`.
- Texturas de cor: `texture.colorSpace = THREE.SRGBColorSpace`.
- Sombras: `renderer.shadowMap.enabled = true`, `light.castShadow`, `mesh.castShadow/receiveShadow`, e ajustar a câmera de sombra da luz.
- Limitar `pixelRatio` a 2 para não matar o celular.
- Nada de `THREE.Geometry` (removido) nem APIs de versões antigas (r1xx < 150) copiadas de tutoriais velhos.

## Quando precisar de mais detalhe (TSL, pós-processamento, compute, etc.)

A referência completa oficial (~380 KB: exemplos completos + referência inteira de TSL: sintaxe, operadores, Fn, controle de fluxo, compute, storage, uniforms, acessores, luzes, sombras, fog, background, Pass/MRT, pós-processamento, RTT, utilidades) está em `docs/llms-full.txt`. Não carregar inteira no contexto: baixar e buscar só a seção necessária.

```bash
mkdir -p /tmp/threejs-ref && cd /tmp/threejs-ref
git clone --depth 1 --filter=blob:none --sparse https://github.com/mrdoob/three.js.git
cd three.js && git sparse-checkout set --no-cone /docs/llms-full.txt /docs/llms.txt
grep -n '^## ' docs/llms-full.txt          # índice das seções
sed -n '4871,5160p' docs/llms-full.txt      # exemplo: ler só a seção Post-Processing
```
Se o git não estiver disponível, usar WebFetch em https://threejs.org/docs/llms-full.txt pedindo só a seção necessária.

Outros links oficiais: manual https://threejs.org/manual/ · guia TSL https://threejs.org/tsl/ · docs da API https://threejs.org/docs/ · exemplos https://threejs.org/examples/ (código em `examples/` no repo).

## Checklist antes de entregar

1. Import map / imports modernos, versão fixa e atual.
2. Renderer certo para o caso (WebGL padrão; WebGPU + TSL se tem shader custom ou compute).
3. `setAnimationLoop`, resize tratado, pixelRatio limitado.
4. Abrir a página no navegador e olhar o console: zero erros e cena visível.