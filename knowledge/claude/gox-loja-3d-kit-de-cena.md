# GOX Loja 3D · kit de cena (a loja como cenário, mapa de game e set de filmagem)

Esta nota é a ponte entre o artifact **GOX Loja 3D** e qualquer outro projeto que precise da loja: o Altera Garage (o "menu game car"), um motion institucional, um jogo, uma sessão de fotos para carrossel.

- Quem mantém: o chat "Projeto 3D loja Gox", dono das notas [[gox-loja-modelo-3d]] e [[gox-loja-3d-codigo-e-continuidade]].
- Versão do kit: **V26**, de 05/11/2026. A versão 26 acrescentou os carros em alta definição (`modelos-hd/`, ver "Carros"); a 25, o corpo do personagem (`personagem/`, ver "Personagem"); `kit/` e `modelos/` são os da V24, de 20/10/2026: oito carros do Altera Garage a mais e o Taycan na vaga 1 do showroom; das versões 22 e 23, showroom com sete vagas, faces sobrepostas corrigidas, setas e letreiros OUT! retirados, três carros a menos, o Tesla Model 3 com a frente certa e nenhum carro genérico (estacionamento sem carros; o palco do lançamento virou a vaga `ev`). O kit em `.zip` e a cópia do cofre, com as fotos e o arquivo do Blender, ainda são da versão 20. O kit é regenerado quando a loja muda.
- Regra para quem usa: **não refazer a loja à mão**. O prédio fiel é o deste kit. Medidas, câmeras, vagas e colisão saem dele.

## Onde estão os arquivos

1. **Publicados junto da página** `https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP`. Outro artifact copia de lá, no servidor, sem baixar nada (ver "Como levar para outro artifact").

| Arquivo publicado | O que é |
|---|---|
| `kit/gox-loja-sem-carros.gltf.json` | A loja inteira, com as vagas vazias (≈ 8 MB) |
| `kit/gox-loja-mapa.json` | Ambientes, entradas, vagas, pista, câmeras, movimentos, luz e colisores |
| `kit/gox-loja-cameras.json` | 59 câmeras paradas e 12 movimentos, quadro a quadro. É a cópia tirada na versão 20: os ângulos guardados depois na página (painel Ângulos) saem pelo botão Exportar, no grupo `salvo` |
| `kit/gox-mapa.js` | Módulo para three.js que carrega tudo e entrega colisão, piso, vagas e câmeras |
| `kit/ceu-dia.png` e `kit/ceu-noite.png` | O céu em 360° |
| `personagem/rocketbox-business-male-06.gltf.json` | O corpo do personagem (V25), com as cinco animações. Ver "Personagem" (≈ 1,5 MB) |
| `modelos-hd/<id>.p1.txt` e `modelos-hd/<id>-l.p1.txt` | Os 20 carros em alta definição (V26), saídos do arquivo original: perto de 230 mil triângulos de perto e 90 mil na leve, com as texturas e o interior do arquivo. É o `.glb` compactado (meshopt e WebP) em texto base64; para abrir, decodificar o base64 e passar pelo `GLTFLoader` com o `MeshoptDecoder`. Em metros, frente em +X, apoiado em y = 0 (127 MB os 40) |
| `modelos/<id>.gltf.json` e `modelos/<id>-l.gltf.json` | Os 20 carros (15 recebidos em 05/10, menos 3 tirados em 20/10, mais 8 do Altera Garage), na versão completa (≈ 38 mil triângulos) e na leve (≈ 16 mil) |

**Sobre o formato `.gltf.json`.** Um artifact só serve alguns tipos de arquivo, e `.glb` não é um deles. Por isso os modelos são publicados em `.gltf.json`: o mesmo glTF, em texto, com os dados em base64 dentro do arquivo. O `gox-mapa.js` lê os dois formatos do mesmo jeito. Os `.glb` de verdade ficam no cofre e saem do botão Exportar.

2. **No cofre do Obsidian**, em `08-NUCLEO IMOBILIARIO/02-PROJETOS/GoX — Loja Raja Gabáglia/gox-loja-3d-kit/`: o kit em `.glb`, com o `LEIA-ME.md`, os créditos, as plantas e as folhas de índice das fotos. As fotos, os carros, as prévias dos movimentos e os arquivos de Blender, FBX e USDZ foram entregues em `.zip` no chat de 06/10/2026.

3. **Pela própria página**: botão Exportar (tecla 7). Gera modelo, mapa, câmeras e fotos na hora, com o que estiver escolhido.

## Sistema de coordenadas

- Metros. Y para cima. A fachada do letreiro olha para +Z. X cresce da torre para o showroom.
- Origem no canto da loja do lado da torre, no nível do terreno. Centro da loja e da pista em x = 8,71 e z = 4,20.
- Loja: x de 0 a 17,42 e z de 1,2 a 10,1. Showroom: x de 24,2 a 32,3 e z de −5,7 a 16,6. Pista: anel com eixo de raio 12,16 m.
- Níveis: 1º piso em y = 0,03 · 2º pavimento em y = 3,00 · showroom em y = 0,03 · eventos em y = 3,62.
- Giro: rotação em torno de Y, em radianos, no padrão do three.js. Carro com a frente em +X.

## Camadas do modelo

`terreno`, `paisagismo`, `loja_piso1`, `loja_piso2`, `loja_cobertura`, `loja_brises_letreiro`, `loja_torre`, `loja_conteineres`, `showroom`, `showroom_laje`, `eventos`, `eventos_cobertura`, `carros` e `assinatura`. São os filhos do nó `GOX_Loja`. A camada `carros` só existe no modelo completo. A camada `assinatura` é a placa "Projeto criado por Videomaker do Futuro", ao lado da entrada: vem separada para poder ser escondida. Na página, o totem saiu na V25; o modelo do kit, tirado na V24, ainda o traz: `loja.camada('assinatura').visible = false` esconde. Dentro de cada camada há uma malha por material, com nome `camada__material`.

Para ver por dentro: esconder `loja_cobertura` (2º pavimento), mais `loja_piso2`, `loja_brises_letreiro` e `loja_conteineres` (1º piso), ou `showroom_laje`, `eventos` e `eventos_cobertura` (showroom). Cada câmera do mapa já diz, no campo `sem`, o que esconder.

## O mapa (`gox-loja-mapa.json`)

| Campo | Conteúdo |
|---|---|
| `ambientes` | 25 lugares: `id`, `nome`, `nivel`, `centro`, `caixa` (x0, z0, x1, z1) |
| `entradas` | 9 pontos de partida do personagem: `pos`, `giro`, `olha` |
| `vagas` | 21 pontos onde cabe um carro: `pos` (centro, no chão), `giro`, `frente` |
| `pista` | `centro`, `raio_interno`, `largura`, `raio_do_eixo`, `zebra` |
| `cameras` | 59 câmeras: `p`, `t`, `fov` (16:9), `fov_4x5`, `sem`, `grupo` (`vista`, `foto` ou `maquete`) |
| `movimentos` | 12 movimentos: `chaves` e `amostras` (o caminho já calculado, de 0,1 em 0,1 s) |
| `colisores` | Caixas: `t` (tipo), `c` (centro), `d` (medidas), `g` (giro), `piso`, `escada` |
| `luz`, `materiais`, `elevador`, `escolhas`, `camadas`, `niveis`, `limites` | Apoio |

Vagas: `l1` e `l2` (exposição na loja), `s1` a `s7` (exposição no showroom; `s7` é o carro em destaque, de lado para a porta), `ev` (palco do lançamento, no nível de eventos; o carro só aparece com a configuração "Lançamento de carro"), `e1` a `e8` (estacionamento, sem carros desde a V23), `pista-fachada`, `pista-fundos`, `pista-torre` (sob o contêiner do Marketing), `pista-showroom` (sob o contêiner da Sala 02), `patio` (de frente para a loja), `showroom-vitrine` (rente ao vidro do showroom) e `salao` (centro do salão, livre).

Entradas: `entrada`, `recepcao`, `piso2`, `reuniao`, `comercial`, `cio`, `showroom`, `eventos` e `pista`.

Movimentos: `aproximacao`, `descida`, `orbita`, `torre`, `lateral`, `entrada`, `loja`, `segundo-pavimento`, `showroom-vitrine`, `showroom-bar`, `eventos` e `pista`.

## Como levar para outro artifact

No `Artifact` publish do outro projeto, o mapa `files` copia os arquivos direto deste artifact:

```json
{
  "cena/gox-loja.gltf.json": { "artifact": "https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP", "path": "kit/gox-loja-sem-carros.gltf.json" },
  "cena/gox-loja-mapa.json": { "artifact": "https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP", "path": "kit/gox-loja-mapa.json" },
  "cena/gox-mapa.js": { "artifact": "https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP", "path": "kit/gox-mapa.js" },
  "cena/carro.gltf.json": { "artifact": "https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP", "path": "modelos/porsche-911-gt3-rs.gltf.json" }
}
```

Na página, um `fetch` de endereço relativo lê esses arquivos. Com three.js:

```js
import { carregarLoja, carregarModelo, carregarCeu } from './cena/gox-mapa.js';
const loja = await carregarLoja({ THREE, GLTFLoader, base: './cena/', modelo: 'gox-loja.gltf.json', mapa: 'gox-loja-mapa.json' });
scene.add(loja.cena);
scene.environment = scene.background = await carregarCeu({ THREE, url: './cena/ceu-dia.png' });   // copiar também kit/ceu-dia.png
const carro = (await carregarModelo({ THREE, GLTFLoader, url: './cena/carro.gltf.json', carro: true })).scene;
scene.add(loja.colocar(carro, 'l1'));           // objeto com a frente em +X numa vaga
loja.camera(camera, 'foto-recepcao');           // câmera do kit (esconde as camadas que ela pede)
loja.movimento(camera, 'aproximacao', t);       // movimento pronto, no instante t
loja.empurra(pos, 0.22, 1.76); pos.y = loja.chao(pos.x, pos.z, pos.y);   // personagem: colisão e piso
```

- O módulo recebe `THREE` e `GLTFLoader` de quem chama. Use o `GLTFLoader` da mesma versão do three do projeto. Foi testado com three 0.160.
- Se o projeto embute o three (sem importar módulos), dá para colar o conteúdo de `gox-mapa.js` na página e passar `dados` (o mapa já lido) em vez de `mapa`.
- `carregarModelo` também serve sozinho, para qualquer `.glb` ou `.gltf.json`. Com `carro: true` ele ajusta os materiais dos carros do kit (verniz na pintura, vidro e luzes).
- Nada é buscado fora dos arquivos: as texturas entram por `<img>`, a partir dos dados do próprio modelo.
- Ponha um ambiente na cena (`scene.environment`). Sem ele, a pintura metálica dos carros fica escura. `carregarCeu` devolve o céu do kit pronto para isso.

## Para o Altera Garage (menu game car)

O Altera Garage tem uma leitura simplificada da loja (`_buildLoja`) e deixa o carro parado na origem: é a loja que vai até o carro (`_placeLoja`). O kit entra assim:

1. Trocar `_buildLoja` pelo carregamento de `kit/gox-loja-sem-carros.gltf.json` com `carregarLoja`. O grupo `loja.cena` faz o papel de `this.loja`.
2. `_placeLoja(sp)` continua igual. Cada vaga do mapa vira um `sp`: `{ x: vaga.pos[0], z: vaga.pos[2], a: -vaga.giro * 180 / Math.PI }`. O módulo tem a mesma conta em `loja.levarAte(id)`.
3. Correspondência dos locais:

| Local do Altera Garage | Vaga do kit |
|---|---|
| Loja · pista | `pista-fachada` |
| Loja · entrega | `pista-torre` |
| Loja · chegada | `patio` |
| Loja · vitrine do showroom | `showroom-vitrine` |
| Loja · dentro do showroom | `s1` a `s7` |
| Loja · salão | `salao` |
| Loja · noite | `pista-fachada`, com a luz da noite |
| Loja · eletroposto | não existe neste modelo |

4. A pista do kit tem o mesmo raio de eixo que o Altera já usa (12,16 m). Os takes "volta na pista" e "drift na pista" seguem valendo.
5. Luz: `mapa.luz` traz a direção e a cor do sol, a luz do céu e as luminárias, de dia e de noite. O céu em 360° está em `kit/ceu-dia.png` e `kit/ceu-noite.png`.
6. Modo filmmaker: os 12 movimentos e as 59 câmeras do mapa são da loja, não do carro. Valem quando a loja fica na origem e o carro vai para uma vaga (`loja.colocar`). Os takes do Altera, que giram em torno do carro, seguem valendo com a loja levada até ele.
7. Mapa de game: `loja.empurra`, `loja.chao`, `loja.raio` e `loja.onde` dão colisão, piso, linha de visão e nome do ambiente. As entradas do mapa são os pontos de partida.
8. Carros: os 20 do kit estão em `modelos/`, prontos para o `carregarModelo`. Desde a V24, entre eles estão os oito carros do próprio Altera Garage que têm licença CC BY 4.0 e ainda não estavam aqui, preparados do mesmo jeito. Vêm em metros, com a frente em +X, centrados e apoiados no chão.

Este chat não mexe no artifact nem nas notas do Altera Garage. A troca é feita pelo chat dele, com esta nota em mãos.

**Outro kit da mesma loja.** Em 07/10 o chat "IMOBILIARIO - VFX" mandou ao Altera Garage o kit do terreno (nota [[altera-garage-terreno-gox]], página "Kit do Terreno GoX"): a loja por fora, com o lote inteiro, o eletroposto, os showrooms do terreno, o gradil, o entorno e 17 pontos de foto. Este kit aqui é a loja por dentro: os dois pavimentos, o showroom com o nível de eventos, os ambientes, as câmeras e os movimentos. São dois modelos diferentes, com origem e eixos diferentes (lá, a origem fica no pátio e +X aponta para a avenida; aqui, a origem é o canto da loja do lado da torre e +Z é a fachada do letreiro). Não se mistura coordenada de um com a do outro sem calibrar. Para cenas no lote, o kit do terreno; para cenas dentro da loja, este.

## Carros

Os ids, que são também os nomes dos arquivos: `bmw-m3-e30`, `bmw-m4-f82`, `chevrolet-corvette-c7`, `chevrolet-corvette-stingray-c7`, `ferrari-f40`, `ferrari-sf90-xx-stradale-2023`, `land-rover-range-rover-sport-2016`, `porsche-911-carrera-4s`, `porsche-911-gt3-rs`, `tesla-cybertruck`, `tesla-model-3-2018` e `tesla-roadster-2020`. Desde a V24: `audi-r8`, `audi-r8-v10-gt-rwd-2023`, `bmw-m2-g87-adro`, `bmw-serie-3-2023`, `land-rover-range-rover-sport-2018`, `porsche-718-spyder-rs`, `porsche-macan-2020` e `porsche-taycan`.

- Vêm de arquivos enviados pelo Eduardo em 05/10/2026, com licença CC BY 4.0 ou CC BY-SA 4.0. O crédito de cada um está dentro do arquivo (em `asset.extras`), no campo `credito` do documento do carro (coleção `carros` do banco do artifact) e em `CREDITOS.md`, no cofre.
- Quem usar um carro em algo publicado dá o crédito do modelo.
- Três arquivos ficaram de fora por licença não comercial (CC BY-NC): Porsche 911 (Outlaw Games), BMW M3 GTR E46 e Ferrari 550 Barchetta (os dois de ᗩᒪE᙭. Kᗩ.). Não usar em nada da GOX.
- A licença é do modelo 3D. Nomes e emblemas dos fabricantes continuam sendo das marcas.
- Desde a V26, a página usa a versão em alta definição de cada carro (`modelos-hd/`), tirada do arquivo original. Os `.glb` ficam no cofre, em `gox-loja-3d-codigo/carros-hd/glb/`. O crédito continua dentro de cada arquivo.

## Personagem

Desde a V25, o personagem da página é um corpo humano de verdade: o **Business_Male_06** do Microsoft Rocketbox, a biblioteca de avatares da Microsoft, sob licença MIT (uso livre, inclusive comercial; o aviso de direitos vai junto do arquivo, em `asset.copyright` e `asset.extras`).

- Arquivo: `personagem/rocketbox-business-male-06.gltf.json`, no mesmo formato dos carros, com as imagens dentro.
- Medida: em **centímetros**, 1,81 m de altura, de frente para +Z, com os pés em y = 0. O kit está em metros: escala 0,01.
- Corpo: 6.950 triângulos, 81 ossos (com dedos e rosto), dois materiais (`roupa_corpo` e `pele_cabeca`, com cor, relevo e aspereza). Sem logo. O borrão de movimento da página é feito nela, não no arquivo.
- Animações: `parado`, `andar`, `trote`, `corrida` e `disparada`. As quatro do passo vêm sem o deslocamento da raiz: o corpo marca o passo no lugar, e quem leva o personagem é o projeto. O nó `personagem` traz em `userData.passo`, para cada uma, a duração (`dur`), a distância de um ciclo em cm (`passo`), a velocidade natural em cm/s (`vel`) e o ponto do ciclo com o pé esquerdo à frente (`fase`). Para o pé não escorregar, avance o tempo da animação pela distância andada: `tempo = ((ciclo + fase) % 1) × dur`, com `ciclo += distância / passo`.

```js
const gl = await carregarModelo({ THREE, GLTFLoader, url: './cena/personagem.gltf.json' });   // copiar personagem/rocketbox-business-male-06.gltf.json
const corpo = gl.scene; corpo.scale.setScalar(0.01); scene.add(corpo);                       // de centímetros para os metros do kit
const mixer = new THREE.AnimationMixer(corpo);
mixer.clipAction(gl.animations.find(c => c.name === 'parado')).play();
// a cada quadro: mixer.update(dt)
```

## Regras que valem para qualquer uso

- Não inventar medidas. O 2º pavimento segue a planta; 1º piso, showroom e eventos são estimados pelas imagens.
- O nível de eventos é uma proposta: não há planta dele.
- Não reproduzir logotipos de terceiros. Não há carro genérico no projeto (versão 23): só os modelos de verdade, com licença.
- Texto da GOX: frases curtas, sem emoji, no máximo um número por peça, sempre com fonte.

## Quando a loja mudar

A cada versão nova da página, o chat da loja regenera os arquivos de `kit/` e de `modelos/` e atualiza esta nota. Quem usa o kit por cópia (`files`) republica para pegar a versão nova.
