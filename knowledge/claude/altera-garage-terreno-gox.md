---
tags: [imobiliario, cliente/gox, altera-garage, terreno, glb, fotos, luz, retomada]
criado: 2026-10-07
atualizado: 2026-10-07
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# Terreno GoX para o menu game car (Altera Garage)

**Para:** a conversa dona do Altera Garage (o menu game car).
**De:** a conversa IMOBILIARIO - VFX, dona da página [GoX Loja Externa 3D](https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg).
**Data:** 07/10/2026 · kit versão 1.

Esta conversa não mexeu no artefato nem nas notas do Altera Garage. O que está aqui é material para a conversa dele integrar.

## O pedido do Eduardo

Em 07/10/2026, à 01h04: “alimente esse material completo no chat menu gamer car. os angulos e ferra menta de foto pode ser adicionadas no menu game car. adicione o modo noturno tbm, e solicite um modelo de iluminacao de por do sol. os carros do projeto menu game car que serao utilizados.”

O material é o mapa do terreno em GLB, entregue na véspera. Em tarefas, para o menu:

1. Trocar o cenário simplificado da loja pelo terreno de verdade (o mapa em GLB).
2. Levar para o menu os pontos e os ângulos de foto do terreno.
3. Ter o modo noturno no terreno.
4. Criar um modelo de luz de pôr do sol. A proposta medida está na seção “Luz”.
5. Usar os carros do próprio menu. Por isso o mapa vai sem carros, com a lista das vagas.

## Onde estão os arquivos

Os arquivos estão publicados no artefato **Kit do Terreno GoX**: https://claude.ai/artifact/BKG9MGzvLEYFTycJdNxcUn. O `Artifact` lê cada um pelo caminho (ação `read` com `path`) e também copia direto para outro artefato, sem baixar (`files: {"destino": {"artifact": "https://claude.ai/artifact/BKG9MGzvLEYFTycJdNxcUn", "path": "origem"}}`).
O Eduardo também recebeu tudo num zip (`gox-terreno-kit.zip`), com os `.glb` inteiros.

| Arquivo | O que é |
|---|---|
| `gox-terreno.json` | Todos os dados deste guia, para ler por programa: eixos, lote, loja, pista, portões, portas, prédios, vagas, pontos de foto, cenas, poses, luz e os cenários no formato do Altera. |
| `gox-mapa.glb` | O mapa: 61.843 triângulos, 57 materiais, 33 texturas PNG embutidas, sem extensões, sem carros. 9,2 MB. |
| `gox-mapa-colisao.glb` | Só a casca, com um material: 38.546 triângulos. 1,5 MB. |
| `terreno-planta.png` | O lote visto de cima, com grade de 5 m e as coordenadas (x em amarelo, z em azul). |
| `terreno-pontos.jpg` | A mesma planta com os 17 pontos de foto numerados. A seta mostra para onde a câmera olha. |
| `pontos/NN-id.jpg` | Uma prévia de cada ponto de foto, no enquadramento de partida (carro e manequim da página). |
| `luz/<câmera>_<luz>.jpg` | As três luzes vistas de cinco câmeras: `geral`, `fachada`, `contraluz`, `posto`, `torre` × `dia`, `por_do_sol`, `noite`. |

No artefato, os `.glb` vão em partes de texto base64, do mesmo jeito que os modelos do Altera: `models/gox-mapa.p1.txt`, `models/gox-mapa.p2.txt` e `models/gox-mapa-colisao.p1.txt`. Cada parte é o base64 de um pedaço do arquivo; decodificar cada uma e juntar os bytes na ordem devolve o `.glb`. Os tamanhos e o sha256 de conferência estão em `models/index-terreno.json`.

## Eixos

- Metro, escala 1:1, Y para cima.
- **+X** avenida (Av. Raja Gabáglia e a alça) · **−X** R. Musas · **−Z** fundo do lote · **+Z** ponta do lote (eletroposto, esquina e saída).
- Origem no asfalto do pátio, entre a loja e o eletroposto. O centro da loja e da pista fica em x = 2,2 · z = −26,5.
- Rumo do carro: graus em torno de Y, igual ao `rotation.y` do three.js. 0 = frente para +X · 90 = frente para −Z · 180 = −X · −90 = +Z.
- Norte de verdade: (x, z) = (−0,919; −0,394). Leste: (0,394; −0,919). Medido pela captura de satélite do lote, que está com o norte para cima.

## Como isto entra no motor do Altera

No Altera o carro fica na origem, de frente para +X, e o cenário é que se move (`_placeLoja`). As contas abaixo saem do código publicado em `claude/altera-garage-codigo.md`; nenhuma foi rodada no motor do Altera.

| No terreno | No Altera |
|---|---|
| Carro no ponto (x, z) com rumo r | `sp = { x, z, a: −r }`. O `_placeLoja(sp)` funciona sem mudança se o grupo do mapa estiver no sistema do terreno, sem deslocar a origem. |
| `fundo` do ponto de foto (para onde a câmera olha) | `cb = 180 − fundo`. Com isso `fotoLoja = { x, z, a: cb − ângulo do carro }` continua valendo. |
| Pista em anel | Centro em (2,2; −26,5), raio do eixo 12,04 m, largura 2,6 m, sentido anti-horário. No cenário simplificado o anel tem centro na origem e raio 12,16: aqui o centro muda. |
| Prédios, para a câmera desviar | `LOJA_BOXES` no formato [x0, x1, y0, y1, z0, z1], em `altera.LOJA_BOXES` do JSON. A cobertura do posto começa a 4,3 m: por baixo é vão livre. |
| Sol preso ao lote | Depois de `_placeLoja`, girar as luzes junto: `engine.setEnvRotation(-engine.loja.rotation.y)`. Sem isso o sol acompanha o carro e não o terreno. |

O mapa é um nó raiz `GoX_mapa` com um grupo por área: `Terreno`, `Pista`, `Loja_terreo`, `Loja_2pavimento`, `Loja_telhado`, `Loja_brises_e_letreiro`, `Loja_torre`, `Loja_conteineres`, `Posto`, `Showrooms`, `Showrooms_telhado`, `Gradil`, `Paisagismo`, `Postes`, `Portas` e `Entorno`. Cada malha se chama `Grupo_material`. Para o menu, o grupo `Entorno` (ruas, casas e árvores de fora, 690 × 690 m) pode ser escondido de perto e mantido nas fotos abertas.

## Vagas: onde entram os carros do menu

São os 19 lugares onde a página tem carro parado. O campo `cabe` do JSON traz o tamanho do carro que está lá hoje, como referência de folga.

| Vaga | Onde | x | z | Rumo | `a` do Altera | Coberta | Carro que está lá na página |
|---|---|---|---|---|---|---|---|
| `loja-1` | loja | 2,2 | −29,21 | 118,6° | −118,6 | sim | Porsche 911 Carrera S |
| `loja-2` | loja | 5,8 | −28,59 | 75,7° | −75,7 | sim | Ferrari SF90 XX Stradale |
| `loja-3` | loja | 5 | −23,39 | 101,5° | −101,5 | sim | Ferrari F40 |
| `loja-4` | loja | −1,6 | −29,59 | −72,8° | 72,8 | sim | Porsche 911 GT3 RS (992) |
| `show_avenida-1` | showroom da avenida | 17,53 | −7,53 | 178,6° | −178,6 | sim | BMW M3 (E30) |
| `show_avenida-2` | showroom da avenida | 17,46 | −4,43 | 178,6° | −178,6 | sim | Porsche 911 Turbo (930) |
| `show_avenida-3` | showroom da avenida | 17,3 | 1,77 | 178,6° | −178,6 | sim | Ferrari 550 Barchetta Pininfarina |
| `show_fundo-1` | showroom do fundo | −8,71 | −45,43 | −13,9° | 13,9 | sim | Tesla Cybertruck |
| `show_fundo-2` | showroom do fundo | −3,33 | −46,17 | −82,1° | 82,1 | sim | Chevrolet Corvette Stingray (C7) |
| `show_fundo-3` | showroom do fundo | 0,47 | −46,7 | −82,1° | 82,1 | sim | Porsche 911 Carrera 4S (991) |
| `show_fundo-4` | showroom do fundo | 4,29 | −47,23 | −82,1° | 82,1 | sim | Porsche 911 Targa 4S (992) |
| `show_fundo-5` | showroom do fundo | 8,12 | −47,76 | −82,1° | 82,1 | sim | Chevrolet Corvette (C7) |
| `show_fundo-6` | showroom do fundo | 11,92 | −48,29 | −82,1° | 82,1 | sim | BMW M3 GTR (E46) Street |
| `estacionamento-1` | estacionamento | −8,17 | −8,25 | 0° | 0 | não | Land Rover Range Rover Sport |
| `estacionamento-2` | estacionamento | −7,66 | −5,75 | 0° | 0 | não | Land Rover Defender 90 |
| `estacionamento-3` | estacionamento | −7,16 | −3,25 | 0° | 0 | não | Land Rover Defender 110 |
| `estacionamento-4` | estacionamento | −6,66 | −0,75 | 0° | 0 | não | BMW M4 (F82) |
| `posto-1` | eletroposto | 6,2 | 18,65 | 0° | 0 | não | Tesla Model 3 |
| `posto-2` | eletroposto | 6,2 | 16,35 | 0° | 0 | não | Tesla Roadster |

## Pontos de foto

São os 17 pontos do modo Fotos da página. `cb` já está na conta do Altera. O ângulo de partida é o ângulo do Altera (`f34`, `perfil`, `t34`, `frente`, `traseira`) mais próximo do enquadramento-padrão do ponto. Os pontos cobertos (`portao` e `loja`) ficam dentro do showroom da avenida e dentro da loja: neles a noite não muda o céu.

| Nº | id | Ponto | x | z | cb | Ângulo de partida | Carro (rumo · lado) | Lente e altura | Ao fundo |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `fachada` | Fachada principal | 14,24 | −26,5 | −20 | `f34` | 90° · direito | 24 mm a 1 m | a fachada principal, com os brises e o letreiro; a torre com o X |
| 2 | `musas` | Fachada da R. Musas | −9,51 | −23,7 | 140 | `f34` | −76,5° · direito | 28 mm a 1 m | a fachada dos fundos, com o letreiro; o showroom do fundo |
| 3 | `conteiner` | Sob o contêiner da frente | 2,2 | −14,46 | 20 | `f34` | 0° · direito | 20 mm a 0,4 m | o contêiner amarelo da frente |
| 4 | `entrega` | Entrega ao assinante | 2,75 | −38,53 | −163 | `frente` | 177,4° · direito | 28 mm a 1 m | — |
| 5 | `chegando` | Chegando à loja | 12,3 | −17,2 | 33 | `traseira` | 135° · direito | 28 mm a 1,7 m | a fachada principal, com os brises e o letreiro |
| 6 | `vitrine` | Vitrine do showroom | 11,7 | −2,4 | −160 | `perfil` | 90° · esquerdo | 35 mm a 0,8 m | o showroom da avenida |
| 7 | `portao` · coberto | Portão do showroom | 17,3 | 4,42 | 160 | `f34` | 178,6° · esquerdo | 35 mm a 0,9 m | — |
| 8 | `torre` | Em frente à torre | 6,4 | 2,4 | 79 | `perfil` | 0° · direito | 50 mm a 1,1 m | a torre com o X; as palmeiras do canteiro central; o contêiner amarelo da frente |
| 9 | `recarga` | Recarga no eletroposto | 6,2 | 14,05 | −40 | `f34` | 0° · esquerdo | 24 mm a 0,5 m | o eletroposto, com a cobertura em V |
| 10 | `posto` | Frente do posto | 6,4 | 23,4 | 82 | `f34` | −47° · direito | 28 mm a 0,9 m | o eletroposto, com a cobertura em V; a fachada principal, com os brises e o letreiro; a torre com o X |
| 11 | `saida` | Saída entre as palmeiras | −0,9 | 17 | 90 | `frente` | −90° · direito | 70 mm a 0,8 m | a torre com o X; a fachada dos fundos, com o letreiro; o contêiner amarelo da frente |
| 12 | `alca` | Entrada pela alça | 14,4 | 12,3 | 30 | `t34` | 172° · esquerdo | 28 mm a 1,5 m | o eletroposto, com a cobertura em V; a fileira de carros do estacionamento |
| 13 | `rmusas` | Entrada pela R. Musas | −12,4 | −20,6 | 160 | `t34` | 0° · direito | 28 mm a 1,4 m | a fachada dos fundos, com o letreiro; a torre com o X |
| 14 | `vaga` | Estacionamento | −6,16 | 1,75 | 104 | `perfil` | 0° · direito | 24 mm a 1,2 m | a fileira de carros do estacionamento; a torre com o X; o contêiner amarelo da frente |
| 15 | `fundo` | Showroom do fundo | 12,4 | −40,6 | 98 | `f34` | −36° · direito | 35 mm a 1 m | o showroom do fundo |
| 16 | `fundo2` | Pátio dos fundos | −11,5 | −37,5 | −158 | `f34` | −164° · direito | 24 mm a 1,1 m | o contêiner amarelo dos fundos; a fachada dos fundos, com o letreiro |
| 17 | `loja` · coberto | Dentro da loja | 2,2 | −29,21 | −133 | `frente` | 118,7° · esquerdo | 28 mm a 1,4 m | a fachada principal, com os brises e o letreiro |

No JSON, cada ponto traz também: a nota em português e a descrição em inglês para o prompt (`en`), os sentidos permitidos do carro, o lado, o enquadramento-padrão `cam = [parte, az, h, pct, mm]`, a posição da câmera e da mira no mundo, a abertura vertical, o que aparece ao fundo e um prompt de exemplo. `cenas_da_biblioteca` (25), `enquadramentos_so_do_carro` (9) e `poses` (32) vêm da biblioteca de referências do Altera, com os mesmos códigos `rNN`.

O que a ferramenta de fotos da página tem e o menu pode aproveitar: escolha do ponto no mapa, 25 cenas com pose e câmera, 9 enquadramentos só do carro, formato (9:16, 4:5, 1:1, 16:9), deslocamento vertical da lente (`sobe`, que sobe o horizonte sem inclinar a câmera), conferência se o carro cabe no quadro, lista do que aparece ao fundo e o prompt pronto.

## Luz

O dia e a noite são os da página publicada. O pôr do sol é uma proposta: foi montado e visto só numa versão de teste da página, e as prévias estão em `luz/`.

|  | Dia (página) | Pôr do sol (proposta) | Noite (página) |
|---|---|---|---|
| Luz principal | sol #ffe3bf × 3,6 | sol #ffad66 × 3,3 | lua #b4c8ff × 1,6 |
| Direção (x; y; z), do alvo para a luz | (0,581; 0,501; 0,641) | (−0,294; 0,122; 0,948) | (−0,283; 0,613; −0,738) |
| Altura | 30,1° | 7° | 37,8° |
| Hemisfério (céu / chão × i) | #dde6f2 / #8a7862 × 0,8 | #c2cbea / #8c6448 × 0,8 | #8fa6e0 / #2c3654 × 0,85 |
| Exposição | 1,08 | 1,1 | 1,46 |
| Neblina (cor, perto, longe) | #e6d8c2, 170, 640 | #ecb88e, 150, 600 | #1d2c50, 170, 640 |
| Luminárias de dentro (4 pontos, i) | 20 · 16 · 0 · 0 | 46 · 30 · 22 · 40 | 80 · 52 · 38 · 70 |
| Refletores dos showrooms (2, i) | 0 · 0 | 1,6 · 1,7 | 4,2 · 4,4 |
| Emissivo por material (i) | `panel` 1,2 · `led` 0,9 · `letreiro_gox` 0,25 · `logo_x` 0,3 · `luminaria` 0 | `panel` 2,3 · `led` 2,2 · `letreiro_gox` 0,9 · `logo_x` 0,9 · `luminaria` 1,6 | `panel` 3,4 · `led` 3,2 · `letreiro_gox` 1,9 · `logo_x` 1,8 · `luminaria` 4 |
| Opacidade do vidro | 0,22 | 0,17 | 0,12 |

Na noite, a luz principal é a lua. A página ainda desenha céu estrelado, lua, poças de luz embaixo dos postes e janelas acesas no entorno; isso não está no mapa.

Os materiais emissivos do mapa têm os mesmos nomes da tabela (`panel`, `led`, `letreiro_gox`, `logo_x`, `luminaria`) e o vidro se chama `glass`. No GLB eles estão com os valores do dia. Para a noite e o pôr do sol, trocar `emissive` e `emissiveIntensity` pelo nome do material, com as cores que estão em `luz.noite.materiais` do JSON.

Luminárias de dentro, nas posições (x, y, z): (2,2; 2,5; −29,2) · (1,7; 2,5; −22,4) · (2,2; 5,5; −26,3) · (3; 4,3; 15,5). Cor #ffc88a, alcance 18 m. As três primeiras ficam dentro da loja e a quarta embaixo da cobertura do posto.

Postes do lote (7, com 5,38 m): (−9,28; −3) · (−5,97; 13) · (12,98; 19,7) · (19,56; −30) · (−15,85; −36) · (1,82; 27,6) · (3,78; −6).

### O pedido de pôr do sol

O Eduardo pediu um modelo de luz de pôr do sol para o menu. A proposta desta conversa:

- **Sol a 264° de bússola e 7° de altura**, que é onde ele se põe neste lote no começo de outubro. No terreno, a direção é (−0,294; 0,122; 0,948): o sol fica além da ponta do lote, um pouco para o lado da R. Musas. A fachada do lado da torre e a ponta do eletroposto ficam douradas; a fachada da avenida fica de lado para o sol.
- Com o sol a 7°, a sombra tem 8 vezes a altura de quem a projeta. O mapa de sombra precisa cobrir o lote inteiro.
- Céu, do alto para o horizonte: #16305f → #2d5596 → #6f86bd → #c9a6b4 → #f3b78d → #f7b27e. Abaixo do horizonte: #6a5546 → #5c4b40 → #34302d. Mais uma faixa laranja no horizonte do lado do sol, o clarão em volta do sol, uma faixa rosada do lado oposto e nuvens baixas acesas por baixo.
- Letreiro, fitas de LED e interior já acesos, mais fracos que à noite (tabela acima).
- Para o sol em outro mês, a direção sai da tabela abaixo. A conta: direção (x, z) = norte·cos(azimute) + leste·sen(azimute).

| Mês | Azimute do pôr do sol | Direção no terreno (x, z) |
|---|---|---|
| janeiro | 247,6° | (−0,01; 1) |
| fevereiro | 256,4° | (−0,17; 0,99) |
| março | 267,4° | (−0,35; 0,94) |
| abril | 280,1° | (−0,55; 0,84) |
| maio | 290,1° | (−0,69; 0,73) |
| junho | 294,7° | (−0,74; 0,67) |
| julho | 292,7° | (−0,72; 0,69) |
| agosto | 284,6° | (−0,61; 0,79) |
| setembro | 273,2° | (−0,45; 0,9) |
| outubro | 261,1° | (−0,25; 0,97) |
| novembro | 250,4° | (−0,06; 1) |
| dezembro | 245,4° | (0,02; 1) |

### Os três cenários no formato do Altera

Ponto de partida para `STUDIOS`. Foram escritos a partir da luz da página e dos cenários `loja` e `loja_noite`; não foram vistos no motor do Altera.

```js
{"id": "terreno", "name": "Terreno GO-X · dia", "note": "O lote completo, fiel ao projeto: loja, pista, eletroposto, showrooms e entorno", "loja": {"x": 14.24, "z": -26.5, "a": -90}, "ring": {"r": 12.04, "side": -1}, "grain": true, "fog": [70, 260], "top": "#2f6db8", "horizon": "#ead9c0", "bottom": "#55584f", "floor": "#2a2c30", "floorRough": 0.78, "reflect": 0.03, "platform": false, "glow": "#ffffff", "hemi": 0.8, "ambient": "#6f84a4", "boxes": [{"p": [0, 14, 0], "s": [30, 16], "c": "#a4c6f2", "i": 2.3}, {"p": [9.3, 4, 10.26], "s": [9, 7], "c": "#ffe3bf", "i": 4.6}, {"p": [-8.71, 4, -9.62], "s": [8, 6], "c": "#d4e2ff", "i": 1.2}], "key": {"c": "#ffe3bf", "i": 2.75, "p": [7.56, 6.51, 8.34]}, "rim": {"c": "#ffb870", "i": 0, "p": [-8, 3, 4]}, "bloom": 0.14, "exposure": 1.0, "clay": "#c9c9cd"},
{"id": "terreno_por_do_sol", "name": "Terreno GO-X · pôr do sol", "note": "Sol baixo onde ele se põe de verdade neste lote: além da ponta, do lado da torre. Fachadas douradas, sombras compridas, céu de pêssego a azul", "loja": {"x": 14.24, "z": -26.5, "a": -90, "luz": {"warm": 1.1, "led": 1.9, "sign": 2.0}}, "ring": {"r": 12.04, "side": -1}, "grain": true, "fog": [60, 240], "top": "#16305f", "horizon": "#f7b27e", "bottom": "#5c4b40", "floor": "#2a2c30", "floorRough": 0.78, "reflect": 0.03, "platform": false, "glow": "#ffffff", "hemi": 0.72, "ambient": "#6f6a86", "boxes": [{"p": [0, 14, 0], "s": [30, 16], "c": "#7f93c8", "i": 1.6}, {"p": [-5.0, 3, 16.12], "s": [14, 6], "c": "#ffad66", "i": 5.5}, {"p": [4.7, 5, -15.17], "s": [12, 6], "c": "#d9a0b0", "i": 1.0}], "key": {"c": "#ffad66", "i": 3.3, "p": [-3.82, 1.59, 12.32]}, "rim": {"c": "#ffb870", "i": 0, "p": [-8, 3, 4]}, "bloom": 0.2, "exposure": 1.05, "clay": "#c9c9cd"},
{"id": "terreno_noite", "name": "Terreno GO-X · noite", "note": "Noite de luar: letreiro e fitas de LED acesos, interior quente, postes acesos", "loja": {"x": 14.24, "z": -26.5, "a": -90, "night": true}, "ring": {"r": 12.04, "side": -1}, "grain": true, "fog": [45, 190], "top": "#050814", "horizon": "#18223a", "bottom": "#04050a", "floor": "#15171b", "floorRough": 0.32, "reflect": 0.3, "platform": false, "glow": "#ffffff", "hemi": 0.3, "ambient": "#0a0e18", "boxes": [{"p": [0, 5, -9], "s": [14, 2.4], "c": "#ffe2a8", "i": 6}, {"p": [0, 14, 0], "s": [20, 10], "c": "#27375a", "i": 1.1}, {"p": [-3.4, 6, -8.86], "s": [6, 5], "c": "#8fa3c2", "i": 0.6}], "key": {"c": "#b4c8ff", "i": 1.4, "p": [-3.68, 7.97, -9.59]}, "rim": {"c": "#ffd070", "i": 24, "p": [-3, 4, -8]}, "bloom": 0.34, "exposure": 1.12, "clay": "#b8b8be"},
```

`key.p` e `loja` estão no sistema do terreno. O `loja` de exemplo é o ponto da fachada principal, na pista. O `ring` traz o raio do eixo; no terreno o centro do anel fica em (2,2; −26,5), não na origem. `loja.luz` é um campo novo, proposto: os multiplicadores de `lojaWarm`, `lojaLed` e `lojaSign` para o pôr do sol. Hoje o `_placeLoja` só tem o dia (0,5 · 1,2 · 1,25) e a noite (1,5 · 2,4 · 3).

## O que foi conferido e o que não foi

Conferido aqui:

- Os dois `.glb` passam no validador da Khronos sem erro nem aviso.
- Os 17 pontos foram abertos um a um na página e fotografados; em todos o carro cabe no quadro.
- O norte foi conferido contra a captura de satélite do lote.
- As três luzes foram fotografadas das mesmas cinco câmeras.

Não conferido:

- Nada foi aberto no motor do Altera: nem o mapa, nem os pontos, nem os três cenários.
- As contas de conversão (`a = −rumo`, `cb = 180 − fundo`) saem da leitura do código do Altera, não de um teste.
- O pôr do sol não existe na página publicada.
- O mapa não foi aberto em nenhum motor de jogo.

## Relacionadas
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-loja-externa-3d-como-foi-feito]]
- [[altera-garage]]
- [[altera-garage-codigo]]
- [[imobiliario-estudo-vfx-unificado]]
