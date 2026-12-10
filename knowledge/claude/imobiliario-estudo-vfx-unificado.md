---
tags: [imobiliario, cliente/gox, video-ia, vfx, seedance, depth-map, metodo, retomada]
criado: 2026-10-07
atualizado: 2026-10-12
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# Estudo VFX imobiliário unificado — quatro referências e três modelos de montagem, no terreno da GoX

Página: **VFX Imobiliário** (https://claude.ai/artifact/5PzpD5WiZu1VmSRBDDSTzS), versão 4, de 12/10/2026 (a versão 3 era de 07/10). Ela junta as duas páginas de tutorial que este chat fez no começo (a própria “VFX Imobiliário”, do depth map, e a “Rising From The Earth”, do prédio que sobe do chão) com dois vídeos de referência novos, e já traz os arquivos do terreno da GoX. No alto da página, os três modelos de montagem (voo por dentro, drone que trava e rua) tocam juntos, no mesmo segundo; um botão troca para as três leituras de um modelo só. A página “Rising From The Earth” (https://claude.ai/artifact/VgMwnNSbFFcLjaX32uLLi7) continua no ar, como estava.

Método anterior, com as quatro receitas: [[imobiliario-metodo-video-ia]]. Prompts só da loja: [[gox-loja-externa-do-chao-ao-ceu]]. O modelo de onde tudo foi gravado: [[gox-loja-externa-3d-como-foi-feito]].

## 1. O pedido

Eduardo, 07/10/2026:

- 01h14: “eu quero o estudo de imobiliario vxf que foi feito no inicio a onde fizemos varios tutoriais para gerarmos videos de ia de um projeto 3d realista podendo gerar as fotos reais do ambiente e fazer o video da montagem do projeto em vxf usando a planta do terreno da gox.”
- 01h24: mandou o vídeo novo (instagram.com/p/DcyKuoKqpc8): “novo video e esse ta muito bom tbm”.
- 01h25: “junta esses tres em um só”.
- 01h26: mandou o arquivo do vídeo.

Eduardo, 12/10/2026:

- 10h41: “Nova referência de montagem” (instagram.com/reel/DeYziXZhCd_). 10h44: mandou o arquivo.
- 11h02: “Eu quero todos os modelos de montagem pra eu poder visualizar”. Leitura feita: os três modelos lado a lado, tocando juntos no terreno da GoX, no alto da página, e um vídeo único com os três para ver no chat.

## 2. As quatro referências

| Nº | Referência | O que ela ensina | O que ficou no método |
|---|---|---|---|
| 1 | Guia “67. Rising From The Earth” (vídeo: instagram.com/p/DdlgiK8SAdY) | Uma foto do prédio pronto define o último quadro; o vídeo começa no terreno vazio, com a gravidade invertida | A foto como quadro final, a gravidade invertida, cada peça saindo do chão logo abaixo de onde fica, áudio só de efeitos |
| 2 | “Villa Prompts”, de @keanu.visuals (tutorial do depth map) | A câmera e a obra são animadas num modelo 3D e o vídeo vira depth map; a IA copia o movimento e tira material e luz das fotos | O movimento resolvido no 3D, o depth map como guia, o prompt que manda seguir o guia até o último quadro |
| 3 | Vídeo de @abdelaziz_artwork (instagram.com/p/DcyKuoKqpc8), de 07/10 | Um take de 10 s em que a câmera entra na estrutura enquanto ela sobe, sai por cima e recua até a foto | O percurso por dentro do prédio e o formato “antes e depois” |
| 4 | Reel “Construction Animation” (ChatGPT × Pollo MCP, instagram.com/reel/DeYziXZhCd_), de 12/10 | Um take na altura dos olhos: a câmera anda pela rua enquanto as casas se constroem na ordem de uma obra de verdade, vira para cima, para, recua de costas e trava na foto real | A câmera de quem está a pé, a obra na ordem real, a pausa olhando para cima e o recuo que trava na foto. Virou o modelo **Rua** |

### A câmera da referência 3, medida

Arquivo de 720 × 1280, 24 quadros por segundo, 239 quadros, 10,0 s, sem corte. A tela é uma montagem: a foto “BEFORE” à esquerda e o vídeo “AFTER” num painel; a medida foi feita só no painel (recorte 364 × 648 a partir de x 291, y 418), com o roteiro de fluxo óptico da skill de decupagem. Em voo rápido os números servem para comparar os trechos, não como valor exato.

| Trecho | O que a câmera faz | Medida |
|---|---|---|
| 0–1 s | Rasante lento sobre o terreno de terra | avanço de 4,4 %/s |
| 1–3 s | Arrancada; a estrutura fura o chão e a câmera entra no pórtico de concreto | 116 e 216 %/s |
| 3–4 s | Dentro, subindo entre pilares, lajes flutuando | sobe 10,6 %/s |
| 4–6 s | Curvas entre pilares, andar por andar, até a laje do topo | lateral de 62 a 70 %/s |
| 6–7 s | Por fora, no alto | 83 a 120 %/s |
| 7–8 s | Mergulho pela fachada, inclinada | vertical 32 %/s, giro de −17°/s |
| 8–9 s | Perto do chão, olhando de baixo | recuo de 2 a 11 %/s |
| 9–10 s | Recuo até o outro lado da rua; para na foto | −66 %/s e trava |

### A câmera da referência 4, medida

Arquivo de 720 × 1280, 30 quadros por segundo, 465 quadros, 15,5 s, sem corte; o último meio segundo é a tela final do reel (“Comment Pollo…”). A tela também é montagem: a foto real das casas prontas (“Before”) num canto e o vídeo (“Result”) num painel; a medida foi feita só no painel (recorte 383 × 687 a partir de x 312, y 280), nos primeiros 15 s.

| Trecho | O que a câmera faz | Medida |
|---|---|---|
| 0–1 s | Começa a andar pela rua vazia, entre muros e canteiros | avanço de 5,5 %/s |
| 1–4 s | Anda mais rápido; as casas sobem: estrutura de concreto crua, depois varandas, vidros e ripados | avanço de 17 a 21 %/s |
| 4–5 s | Perto da fachada, vira rápido para o lado e para cima | avanço de 32 %/s, lateral de 134 %/s |
| 5–6 s | Para olhando para cima | 0,5 %/s |
| 6–11 s | Anda de costas; as casas vizinhas terminam de se montar | recuo de 12 a 36 %/s |
| 11–15 s | Travada na foto das casas prontas, com um ajuste curto perto dos 13 s | parada |

## 3. O método único

1. **O modelo 3D do projeto.** Para a GoX é a página GoX Loja Externa 3D, com a montagem animada.
2. **A câmera e a montagem, gravadas do modelo.** A câmera é desenhada no 3D com os tempos casados com as fases da montagem e gravada quadro a quadro em depth map. Um guia por modelo: voo por dentro, drone que trava e rua.
3. **As fotos reais.** O quadro final de cada guia, e o inicial no drone e na rua, vira foto num gerador de imagens. As fotos do ambiente saem do modo Fotos da página. As bases dos 15 pontos externos, de dia e de noite, foram tiradas em outra conversa em 07/10: nota `gox-fotos-externas-em-lote`, no projeto.
4. **O Seedance junta tudo.** Depth map como vídeo de referência (só movimento), fotos como imagens (material, cor e luz), foto do quadro final também no campo de último quadro (é o que faz a câmera parar); no drone e na rua, a foto do quadro inicial também no campo de primeiro quadro.
5. **Conferir e finalizar.** Rascunho em 720p, conferência contra o guia, e só o take aprovado sobe para 1080p.

## 4. Os três modelos de montagem (os guias do terreno)

Os três têm 12 s, 24 quadros por segundo, 720 × 1280, e a mesma montagem (piso, térreo, carros e móveis, escada, 2º pavimento, contêineres e fachada, torre e telhado, showrooms e posto, peças de fora suspensas a partir de 8,3 s, impacto aos 9,55 s). O voo e o drone terminam no mesmo quadro do alto: câmera em (16; 36; 66) olhando para (2; 4; −17), abertura vertical de 40°, o terreno inteiro visto da ponta; a câmera deles para aos 8,5 s. A rua termina noutro quadro, na altura dos olhos, e para aos 10,6 s.

**Voo por dentro** (o percurso da referência 3). Rasante pelo pátio a 0,9 m do chão → arrancada → entra pela porta da frente aos 2,6 s → passa rente ao 911 do tablado → sobe pelo vazio enquanto o 2º pavimento se monta → sai por cima aos 5 s, antes de o telhado fechar → passa ao lado da torre → recua até o quadro final. Lente larga (84° de abertura) no voo, fechando para 40° no recuo.

**Drone que trava** (a câmera do take “construindo”, medida antes). Uma aproximação só, sobre o eixo da lente: começa a 4,5 %/s e desacelera até parar aos 8,5 s; a loja cresce 19% no quadro.

**Rua** (o percurso da referência 4, em 12 s). Câmera a 1,65–1,7 m do chão. Começa logo depois do portão de entrada, em (16; 1,65; 12) olhando para (4; 3; −22), com 62° de abertura vertical → anda até a quina da loja, cada vez mais rápido, enquanto o térreo se monta → entre 4 e 5 s vira rápido para a torre e olha para cima → de 5 a 6 s fica parada, olhando para cima, enquanto a torre e o telhado fecham → de 6 a 10,6 s anda de costas até o lado do posto → trava em (12; 1,7; 19,5) olhando para (1,5; 5; −22), com 66° de abertura: a cobertura do posto no alto à esquerda, a loja e a torre no meio, o showroom à direita. Foi o enquadramento E de seis testados.

Cada guia sai em três leituras: **depth map** (claro é perto; vidro e tela do gradil ficam de fora para não virarem parede), **maquete** (os mesmos volumes em branco, com sombra) e **em cor** (para conferir a câmera e para a edição). Os três em cor também saíram num vídeo só, lado a lado e no mesmo segundo, com o nome de cada modelo no alto e a fase da montagem embaixo (`guia/modelos-cor.mp4`), para comparar e escolher.

| Arquivo publicado | O que é | Nome ao baixar | Tamanho |
|---|---|---|---|
| `guia/fpv-depth.mp4` | Voo por dentro · depth map | `gox-guia-voo-depth.mp4` | 1,8 MB |
| `guia/fpv-maquete.mp4` | Voo por dentro · maquete | `gox-guia-voo-maquete.mp4` | 2,9 MB |
| `guia/fpv-cor.mp4` | Voo por dentro · em cor | `gox-guia-voo-cor.mp4` | 8,5 MB |
| `guia/drone-depth.mp4` | Drone que trava · depth map | `gox-guia-drone-depth.mp4` | 0,6 MB |
| `guia/drone-maquete.mp4` | Drone que trava · maquete | `gox-guia-drone-maquete.mp4` | 1,7 MB |
| `guia/drone-cor.mp4` | Drone que trava · em cor | `gox-guia-drone-cor.mp4` | 5,6 MB |
| `guia/rua-depth.mp4` | Rua · depth map | `gox-guia-rua-depth.mp4` | 1,1 MB |
| `guia/rua-maquete.mp4` | Rua · maquete | `gox-guia-rua-maquete.mp4` | 1,8 MB |
| `guia/rua-cor.mp4` | Rua · em cor | `gox-guia-rua-cor.mp4` | 6,8 MB |
| `guia/modelos-cor.mp4` | Os três modelos lado a lado, em cor (1440 × 1020) | `gox-modelos-lado-a-lado.mp4` | 5,7 MB |

| Arquivo publicado | O que é | Nome ao baixar |
|---|---|---|
| `quadros/inicial-dia.jpg` | Do alto · quadro inicial, de dia: o lote antes dos prédios, com as luzes da loja apagadas | `gox-quadro-inicial-dia.jpg` |
| `quadros/inicial-por-do-sol.jpg` | Do alto · quadro inicial com luz de pôr do sol | `gox-quadro-inicial-por-do-sol.jpg` |
| `quadros/final-dia.jpg` | Do alto · quadro final, de dia | `gox-quadro-final-dia.jpg` |
| `quadros/final-por-do-sol.jpg` | Do alto · quadro final com luz de pôr do sol | `gox-quadro-final-por-do-sol.jpg` |
| `quadros/final-noite.jpg` | Do alto · quadro final à noite | `gox-quadro-final-noite.jpg` |
| `quadros/rua-inicial-dia.jpg` | Da rua · quadro inicial, de dia: logo depois do portão de entrada, antes dos prédios | `gox-quadro-rua-inicial-dia.jpg` |
| `quadros/rua-inicial-por-do-sol.jpg` | Da rua · quadro inicial com luz de pôr do sol | `gox-quadro-rua-inicial-por-do-sol.jpg` |
| `quadros/rua-final-dia.jpg` | Da rua · quadro final, de dia: do lado do posto | `gox-quadro-rua-final-dia.jpg` |
| `quadros/rua-final-por-do-sol.jpg` | Da rua · quadro final com luz de pôr do sol | `gox-quadro-rua-final-por-do-sol.jpg` |
| `quadros/rua-final-noite.jpg` | Da rua · quadro final à noite | `gox-quadro-rua-final-noite.jpg` |

Os quadros têm 1080 × 1920. São quadros do modelo, não fotos: servem de base para gerar a foto de cada um. No pôr do sol o sol está onde ele se põe de verdade neste lote (264° de bússola, 7° de altura), atrás da câmera nos dois pontos de vista.

### Como os guias foram gravados (para refazer)

Na pasta de trabalho deste chat, com a página de teste servida em `127.0.0.1:8765`:

```
CAM=fpv   python3 montagem.py depth  montagem/fpv_depth  tudo      # ou clay, ou render
CAM=drone python3 montagem.py depth  montagem/drone_depth tudo
CAM=rua   python3 montagem.py depth  montagem/rua_depth   tudo
./codifica.sh fpv depth depth 16        # quadros -> estudo/site/guia/fpv-depth.mp4 (H.264, crf 16) e o quadro de capa
python3 quadros.py estudo/site/quadros                      # quadro final em três luzes
python3 quadros.py estudo/site/quadros 1080 1920 inicial    # quadro inicial, com as luzes da loja apagadas
python3 quadros.py quadros_rua 1080 1920 tudo rua           # os mesmos, na altura dos olhos (rua-*.jpg)
python3 quadros.py quadros_rua 1080 1920 inicial rua
python3 mk_lado.py cor                                      # os três modelos lado a lado -> estudo/site/guia/modelos-cor.mp4
./estudo/fecha.sh                                           # codifica o que faltar, refaz o lado a lado e monta a página
python3 estudo/build_estudo.py                              # monta a página com o que existir em estudo/site
```

O `montagem.py` chama `setT(t)` e posiciona a câmera a cada quadro; um desenho por quadro basta (`DRAWS=1`), e ele espera o carro detalhado carregar antes de fotografar. O voo é uma curva que passa por 21 pontos (posição e mira), com abertura, inclinação e faixa de profundidade próprias em cada trecho. A fila `run_cadeia2.sh` grava um guia de cada vez e retoma do último quadro se o ambiente cair.

A versão 18 da página (ainda sem publicar) acrescenta à montagem o que os guias mostram: os carros de fora sobem, ficam suspensos e caem no impacto, como as outras peças de fora.

## 5. Os prompts

O vídeo dá só o movimento, as imagens dão o conteúdo, o texto dá a ordem, a física e as proibições. Nenhum usa as palavras que o Seedance trata como pedido de computação gráfica.

### Voo por dentro (Seedance 2.5, 12 s)

Uploads: `@Video 1` = guia do voo em depth map · `@Image 1` = foto real do quadro final (também no campo de último quadro) · `@Image 2` a `4` = fotos reais do ambiente, uma por arquivo.

```
One continuous 12-second take with no cuts.

@Video 1 is the motion reference: a depth-map recording of the exact flight and of the exact order in which every volume appears. Follow it to the last frame: same camera path, same speed, same timing, same framing. It carries no colour, no material and no light; take those only from the images. Do not shorten it, do not speed it up, do not end early.
@Image 1 is the final frame: a photograph of the finished GOX site seen from a high point beyond the tip of the lot. The take ends as an exact match to @Image 1 and holds it.
@Image 2, @Image 3 and @Image 4 are photographs of the finished site. Use them only for materials, colours, signage and light.

THE PLACE, FINISHED, AS IN @Image 1: a wedge-shaped corner lot paved in dark asphalt and closed by a green mesh fence. In the middle stands a two-storey car showroom made of black and yellow corrugated shipping containers, with floor-to-ceiling glass on the ground floor, yellow vertical sun louvres and a white GOX sign on the upper floor, inside a circular track with red-and-white kerbs. A tall black tower with a white X emblem rises at its near end. Behind it and along the right edge of the lot run two long glass car galleries with dark pitched roofs. In the foreground is an EV charging station under a yellow-and-orange V-shaped canopy. Palm trees stand on the planted islands and cars are parked in the bays.

THE LOT AT THE START: the asphalt, the painted bays and arrows, the kerbs, the circular track, the fence, the lamp posts, the two small yellow gate signs, the street, the houses and the trees outside the fence are already in place and never move. Everything else is missing. Where the showroom will stand there is a clean concrete pad.

INVERTED GRAVITY. Until 00:09 every missing piece rises from below the ground through clean steel hatches that slide open exactly under its final position and slide shut behind it. The pieces lock together with mechanical precision.

00:00–00:01 — The camera skims the empty asphalt at knee height, moving slowly toward the concrete pad far ahead.

00:01–00:03 — The camera accelerates hard across the lot. Ahead, hatches open in the pad and black steel frames and tall glass panels shoot up into the ground floor of the showroom. The camera banks left and flies in through the front doorway.

00:03–00:04 — Inside, timber floor boards slide into place and sports cars rise out of the floor on platforms. The camera passes just above the yellow sports coupe on the central platform and tilts up into the double-height opening above it.

00:04–00:05 — The camera climbs through the opening while the upper floor assembles around it: slabs slide in, white walls stand up, glass partitions snap into black frames, desks and chairs rise.

00:05–00:06 — The camera rises out through the open top and looks straight down at the upper floor plan. The roof deck drops and closes it like a lid. This happens quickly.

00:06–00:07 — Beside the camera the black tower stacks itself section by section and the yellow containers slide out into their cantilevers.

00:07–00:09 — The camera pulls back and up, away from the showroom, toward the tip of the lot. Below it the two glass galleries rise. The palm trees, the V-shaped canopy, the yellow louvres, the GOX letters, the X emblem and the cars of the open bays float up and hang a few metres above their places.

00:09–00:10 — Everything hangs still for an instant. Then gravity returns: the canopy, the palms, the louvres, the letters and the cars drop into place in one synchronized impact, and the cars settle on their suspension.

00:10–00:12 — The camera is locked on the framing of @Image 1 and only settling dust moves. The last frame is @Image 1.

CAMERA: three phases and no others, exactly as in @Video 1. Phase one, until 00:03: a fast low flight with the lens at knee height, straight across the lot and in through the front doorway. Phase two, from 00:03 to 00:06: a vertical climb through the building and out above the roof. Phase three, from 00:06 to 00:09: one long pull-back that arrives on the framing of @Image 1. From 00:09 to the end the camera is locked on that framing and only the pieces move. Wide lens during the flight. Constant fine vibration from speed during phase one, not a floating drone move. No whip pans, no handheld wobble, no orbit, no extra moves.

GRAVITY RULE — CRITICAL: until 00:09 pieces, sparks and dust move only upward. From 00:09 everything still suspended moves only downward. Never reverse this.

EMERGENCE RULE — CRITICAL: every piece comes out of a steel hatch directly below the place where it is installed. Nothing comes from the street, the houses, the sky or empty air. The asphalt, the paint, the kerbs, the fence and the neighbourhood never crack, move or change.

LIGHT: the light of @Image 1 from the first frame to the last. Late afternoon, low warm sun from behind the final camera position, long soft shadows falling toward the back of the lot, clear sky fading to peach at the horizon. Warm light inside the showroom once its ceiling is on.

AUDIO: rushing air, steel hatches sliding, hydraulic hiss, heavy steel locking, glass snapping into frames, corrugated metal sliding, one deep landing impact with tyres settling. No music.

NEVER: no soil, no dirt, no excavation, no cracked ground, no workers, no people, no cranes, no scaffolding, no extra floors, no extra containers, no extra buildings, nothing built on the empty plot behind the back fence, no text other than the GOX sign, the X emblem and the two small yellow gate signs, no change of colours, no morphing of the building, no cuts.
```

### Drone que trava (Seedance 2.5, 12 s)

Uploads: `@Video 1` = guia do drone em depth map · `@Image 1` = foto real do quadro inicial (também no campo de primeiro quadro) · `@Image 2` = foto real do quadro final (também no campo de último quadro).

```
One continuous 12-second aerial take with no cuts.

@Video 1 is the motion reference: a depth-map recording of the exact camera move and of the exact order in which every volume appears. Follow it to the last frame: same camera height, same angle, same speed, same framing. It carries no colour, no material and no light; take those only from the images. Do not shorten it, do not speed it up, do not end early.
@Image 1 is the opening frame: a photograph of the lot before the buildings exist. The take starts exactly on @Image 1.
@Image 2 is the final frame: a photograph of the finished GOX site from the same high point. The take ends as an exact match to @Image 2 and holds it.

THE PLACE, FINISHED, AS IN @Image 2: a wedge-shaped corner lot paved in dark asphalt and closed by a green mesh fence. In the middle stands a two-storey car showroom made of black and yellow corrugated shipping containers, with floor-to-ceiling glass on the ground floor, yellow vertical sun louvres and a white GOX sign on the upper floor, inside a circular track with red-and-white kerbs. A tall black tower with a white X emblem rises at its near end. Behind it and along the right edge of the lot run two long glass car galleries with dark pitched roofs. In the foreground is an EV charging station under a yellow-and-orange V-shaped canopy. Palm trees stand on the planted islands and cars are parked in the bays.

THE LOT AT THE START, AS IN @Image 1: the asphalt, the painted bays and arrows, the kerbs, the circular track, the fence, the lamp posts, the two small yellow gate signs, the street, the houses and the trees outside the fence are already in place and never move. Where the showroom will stand there is a clean concrete pad.

INVERTED GRAVITY. Until 00:09 every missing piece rises from below the ground through clean steel hatches that slide open exactly under its final position and slide shut behind it. The pieces lock together with mechanical precision.

00:00–00:01 — Seams of light open across the concrete pad and the first steel hatches slide open. This happens quickly.

00:01–00:03 — Black steel frames and tall glass panels shoot up and lock into the ground floor of the showroom. Timber floor boards slide into place and sports cars rise out of the floor on platforms.

00:03–00:05 — A staircase unfolds and the upper floor assembles: slabs slide in, white walls stand up, glass partitions snap into black frames. Yellow and black corrugated containers rise, rotate and stack around it.

00:05–00:07 — The black tower stacks itself section by section at the near end of the showroom, and the roof deck drops and closes the building like a lid.

00:07–00:09 — The two long glass galleries rise behind the showroom and along the right edge of the lot. The palm trees, the V-shaped canopy, the yellow louvres, the GOX letters, the X emblem and the cars of the open bays float up and hang a few metres above their places.

00:09–00:10 — Everything hangs still for an instant. Then gravity returns: the canopy, the palms, the louvres, the letters and the cars drop into place in one synchronized impact, and the cars settle on their suspension.

00:10–00:12 — The camera is locked on the framing of @Image 2 and only settling dust moves. The last frame is @Image 2.

CAMERA: one phase and no other, exactly as in @Video 1. A high aerial camera beyond the tip of the lot, about 36 metres up, looking down at about 25 degrees along the length of the lot. One slow push-in toward the showroom along the lens axis, about 4% per second at the start and easing out, so the showroom grows about 19% in size and the camera arrives on the framing of @Image 2 by 00:09. From 00:09 to the end the camera is locked on that framing and only the pieces move. No orbit, no fly-through, no tilt, no roll, no handheld wobble, no whip pans.

GRAVITY RULE — CRITICAL: until 00:09 pieces, sparks and dust move only upward. From 00:09 everything still suspended moves only downward. Never reverse this.

EMERGENCE RULE — CRITICAL: every piece comes out of a steel hatch directly below the place where it is installed. Nothing comes from the street, the houses, the sky or empty air. The asphalt, the paint, the kerbs, the fence and the neighbourhood never crack, move or change.

LIGHT: the light of @Image 2 from the first frame to the last. Late afternoon, low warm sun from behind the camera, long soft shadows falling toward the back of the lot, clear sky fading to peach at the horizon. Warm light inside the showroom once its ceiling is on.

AUDIO: low mechanical hum, steel hatches sliding, hydraulic hiss, heavy steel locking, glass snapping into frames, corrugated metal sliding, one deep landing impact with tyres settling. No music.

NEVER: no soil, no dirt, no excavation, no cracked ground, no workers, no people, no cranes, no scaffolding, no extra floors, no extra containers, no extra buildings, nothing built on the empty plot behind the back fence, no text other than the GOX sign, the X emblem and the two small yellow gate signs, no change of colours, no morphing of the building, no cuts.
```

### Rua (Seedance 2.5, 12 s)

Uploads: `@Video 1` = guia da rua em depth map · `@Image 1` = foto real do quadro inicial da rua (também no campo de primeiro quadro) · `@Image 2` = foto real do quadro final da rua (também no campo de último quadro) · `@Image 3` = foto do térreo de perto, do modo Fotos da página do terreno (a câmera passa rente à fachada).

```
One continuous 12-second take with no cuts, filmed at eye level by someone walking through the lot.

@Video 1 is the motion reference: a depth-map recording of the exact walk and of the exact order in which every building appears. Follow it to the last frame: same camera path, same height, same speed, same timing, same framing. It carries no colour, no material and no light; take those only from the images. Do not shorten it, do not speed it up, do not end early.
@Image 1 is the opening frame: an eye-level photograph of the lot before the buildings exist, taken just inside the entrance gate. The take starts exactly on @Image 1.
@Image 2 is the final frame: an eye-level photograph of the finished GOX site taken next to the EV charging station. The take ends as an exact match to @Image 2 and holds it.
@Image 3 is a close photograph of the showroom's ground floor. Use it only for materials, colours and signage.

THE PLACE, FINISHED, AS IN @Image 2: the slatted underside of a yellow-edged V-shaped EV charging canopy fills the top left corner, held by one black pillar. In the middle, behind palm trees on a planted island and a circular track with red-and-white kerbs, stands a two-storey car showroom made of black and yellow corrugated shipping containers, with floor-to-ceiling glass on the ground floor and a white GOX sign, next to a tall black tower with a white X emblem. On the right is the end of a long glass car gallery with a dark pitched roof and cars inside. Painted bays with yellow lines lie on the dark asphalt in the foreground; a green mesh fence, trees and houses beyond.

THE LOT AT THE START, AS IN @Image 1: the asphalt, the painted bays and arrows, the kerbs, the circular track, the fence, the lamp posts, the two small yellow gate signs, the street, the houses and the trees outside the fence are already in place and never move. Everything else is missing.

ACCELERATED CONSTRUCTION. Every building builds itself where it stands, like a construction time-lapse with no workers and no machines, in real construction order: first the concrete pad, then the black steel frame and the tall glass walls of the ground floor, then the cars and the furniture inside, the stairs, the upper floor, the corrugated container modules of the facade, the tower and the roof. The louvres, the GOX letters and the X emblem come last. Every piece grows up out of the ground or out of the floor below it, exactly under its final place.

00:00–00:01 — The camera starts walking at eye level from the entrance gate across the empty asphalt; the concrete pad of the showroom appears ahead.

00:01–00:04 — It walks faster toward the showroom while the ground floor builds itself: steel frame, then the glass walls. Sports cars appear inside on their platforms, and the walls of the upper floor follow.

00:04–00:05 — Close to the front corner, the camera turns quickly toward the tower and tilts up as the tower stacks itself section by section. This happens quickly.

00:05–00:06 — The camera rests, looking up at the tower, while the roof deck comes down onto the building like a lid.

00:06–00:09 — The camera walks backward toward the charging station, keeping the showroom in the middle, while the glass car gallery on the right and the pillar of the charging canopy build themselves. The canopy roof, the palm trees, the louvres, the GOX letters, the X emblem and the cars of the open bays rise a few metres above their places and hang there.

00:09–00:10 — They all come down into their places together in one quick, synchronized move, and the cars settle on their suspension.

00:10–00:12 — The camera arrives on the framing of @Image 2 and stays locked there; only the last dust settles. The last frame is @Image 2.

CAMERA: three phases and no others, exactly as in @Video 1. Phase one, from the first frame to 00:06: one walk forward at eye level, about 1.7 metres above the ground, getting faster, that ends close to the front corner of the showroom with one quick turn up toward the tower; the camera then rests there, looking up, for about one second. Phase two, from 00:06 to 00:10: one walk backward toward the charging station that arrives on the framing of @Image 2. Phase three, from 00:10 to the end: the camera is locked on that framing and only the dust moves. Gentle footstep sway from a handheld gimbal while walking, not a floating drone move. No orbit, no zoom, no whip pans, no extra turns, no slow creep after 00:10.

ORDER RULE — CRITICAL: structure first and finishes last. Nothing appears in mid-air except the roof deck, which comes down like a lid, and the pieces that hang from 00:08 and come down at 00:09. Nothing comes from the street, the houses or the sky. The asphalt, the paint, the kerbs, the fence and the neighbourhood never crack, move or change.

LIGHT: the light of @Image 2 from the first frame to the last. Late afternoon, low warm sun from behind the camera, long soft shadows falling toward the showroom, clear sky. Warm light inside the showroom once its ceiling is on.

AUDIO: footsteps on asphalt, distant traffic, steel bolts tightening, corrugated metal settling, glass panes clicking into frames, a soft wind. No music.

NEVER: no workers, no people, no cranes, no scaffolding, no trucks, no machines, no extra floors, no extra containers, no extra buildings, nothing built on the empty plot behind the back fence, no text other than the GOX sign, the X emblem and the two small yellow gate signs, no change of colours, no morphing of the building, no cuts.
```

### Fotos dos quadros (gerador de imagens)

Upload: o quadro do modelo. As duas fotos de um mesmo vídeo com a mesma luz; para pôr do sol ou noite, trocar a linha `Light` nos dois prompts.

Quadro final do alto (voo e drone):

```
REFS: <<<image_1>>> base scene — keep the place, the buildings, the cars and the camera angle.

A real aerial photograph of the scene in <<<image_1>>>: the finished GOX car showroom site on a wedge-shaped corner lot, seen from a high point beyond the tip of the lot. A two-storey showroom made of black and yellow corrugated shipping containers with floor-to-ceiling glass, yellow vertical sun louvres and a white GOX sign stands inside a circular track with red-and-white kerbs; a tall black tower with a white X emblem rises at its near end; two long glass car galleries with dark pitched roofs run behind it and along the right edge; an EV charging station under a yellow-and-orange V-shaped canopy is in the foreground; palm trees on the planted islands; cars parked in the bays; a green mesh fence around the lot; an empty paved plot behind the back fence; houses and trees beyond it.

Camera: high aerial view about 36 m above the ground, looking down at about 21 degrees along the length of the lot, normal lens, vertical 9:16 frame. The whole lot fits in the frame, with the charging station at the bottom and the horizon near the top.

Light: late afternoon, low warm sun from behind the camera, long soft shadows falling toward the back of the lot, clear sky fading to peach at the horizon.

Keep exactly as in <<<image_1>>>: the shape of the lot, the position and proportions of every building, the ground markings, the cars, the GOX lettering, the X emblem, the two small yellow gate signs, the empty plot behind the back fence and the framing.

Forbidden: no people, no extra cars, no extra buildings, nothing built on the empty plot, no text overlays, no added logos, no change of camera angle, no illustration or CGI look.
```

Quadro inicial do alto (drone):

```
REFS: <<<image_1>>> base scene — keep the place, the ground markings and the camera angle.

A real aerial photograph of the scene in <<<image_1>>>: a wedge-shaped corner lot ready for construction, seen from a high point beyond the tip of the lot. Dark asphalt with painted parking bays, white arrows, a blue accessible bay and a yellow hatched bay; a circular track with red-and-white kerbs around a clean paved pad where the showroom will stand; narrow planted islands with grass only; lamp posts; two small yellow gate signs at the entrance and at the exit; a green mesh fence around the lot; an empty paved plot behind the back fence; streets on both sides, houses and trees beyond.

Camera: high aerial view about 42 m above the ground, looking down at about 21 degrees along the length of the lot, normal lens, vertical 9:16 frame. The whole lot fits in the frame, with the tip of the lot at the bottom and the horizon near the top.

Light: the same light as the photo of the final frame. Late afternoon, low warm sun from behind the camera, long soft shadows falling toward the back of the lot, clear sky fading to peach at the horizon.

Keep exactly as in <<<image_1>>>: the shape of the lot, the ground markings, the kerbs, the islands, the lamp posts, the two small yellow gate signs, the empty plot behind the back fence and the framing.

Forbidden: no buildings on the lot, no showroom, no tower, no charging canopy, no cars, no palm trees, no people, no machines, no construction materials, nothing built on the empty plot, no text overlays, no added logos, no change of camera angle, no illustration or CGI look.
```

Quadro final da rua:

```
REFS: <<<image_1>>> base scene — keep the place, the buildings, the cars and the camera angle.

A real eye-level photograph of the scene in <<<image_1>>>: the finished GOX car showroom site on a corner lot, seen by someone standing on the asphalt next to the EV charging station. The slatted underside of the yellow-edged V-shaped charging canopy fills the top left corner, held by one black pillar. In the middle, behind palm trees on a planted island, a zebra crossing and a circular track with red-and-white kerbs, stands a two-storey showroom made of black and yellow corrugated shipping containers, with floor-to-ceiling glass and a white GOX sign, next to a tall black tower with a white X emblem. On the right, the end of a long glass car gallery with a dark pitched roof, with cars in front of it. A yellow hatched bay on the dark asphalt in the foreground; a green mesh fence, trees and houses beyond.

Camera: standing at eye level, about 1.7 m above the ground, wide lens, vertical 9:16 frame, horizon a little below the middle.

Light: late afternoon, low warm sun from behind the camera, long soft shadows falling toward the showroom, clear sky fading to peach at the horizon.

Keep exactly as in <<<image_1>>>: the position and proportions of every building, the ground markings, the cars, the GOX lettering, the X emblem and the framing.

Forbidden: no people, no extra cars, no extra buildings, no text overlays, no added logos, no change of camera angle, no illustration or CGI look.
```

Quadro inicial da rua:

```
REFS: <<<image_1>>> base scene — keep the place, the ground markings and the camera angle.

A real eye-level photograph of the scene in <<<image_1>>>: a corner lot ready for construction, seen by someone standing on the asphalt just inside the entrance gate. Dark asphalt with a painted white arrow in the foreground; a tall lamp post on the left; a long, low planted island with grass crossing the middle; beyond it, a circular track with red-and-white kerbs around an empty paved pad where the showroom will stand; a green mesh fence, then houses with terracotta roofs and round trees on the horizon.

Camera: standing at eye level, about 1.7 m above the ground, wide lens, vertical 9:16 frame, horizon just below the middle.

Light: the same light as the photo of the final frame. Late afternoon, low warm sun from behind the camera, long soft shadows falling away from the camera, clear sky fading to peach at the horizon.

Keep exactly as in <<<image_1>>>: the ground markings, the kerbs, the island, the lamp post, the fence, the houses and trees beyond, and the framing.

Forbidden: no buildings on the lot, no showroom, no tower, no charging canopy, no cars, no palm trees, no people, no machines, no construction materials, no text overlays, no added logos, no change of camera angle, no illustration or CGI look.
```

## 6. Ajustes e custo

Seedance 2.5 no Higgsfield, modo com referências (`omni_reference`), 9:16, 12 s, áudio ligado. Resoluções do 2.5: 480p, 720p e 1080p; existe um modo rascunho de 480p que pode ser finalizado em 1080p em até sete dias. O 4K só existe no Seedance 2.0.

Consulta de custo em 07/10/2026, sem as referências anexadas: **84 créditos** por geração de 12 s em 720p.

## 7. O que foi conferido e o que falta

Conferido:

- Os nove guias têm 288 quadros, 12 s, H.264. A continuidade dos três guias da rua foi medida quadro a quadro (sem salto isolado; o maior salto é no giro rápido para a torre, aos 4,4 s).
- A página (versão 4) foi aberta num navegador sem interface, em tela larga e de celular, clara e escura: 244 conferências, entre elas os três modelos em sincronia, a troca de leitura e de modelo, as duas formas de comparar, os sete prompts (abas e copiar), os dez quadros e o baixar.

Não conferido:

- **Nenhuma imagem e nenhum vídeo foi gerado.** Gasta crédito: só com o ok do Eduardo.
- Se o Seedance aceita o primeiro e o último quadro junto com o vídeo de referência, e se o campo de prompt aceita o texto inteiro (5,7 mil caracteres no voo, 5,6 mil na rua).
- Se o Seedance segue melhor o depth map ou a maquete neste terreno.
- O navegador de teste não toca H.264: o player foi conferido com cópias dos mesmos vídeos em outro formato. Falta ver os vídeos de verdade na página publicada.

## 8. Curadoria do interior antes de gerar (12/10)

Pedido do Eduardo, 12/10/2026, 14h03: fazer a curadoria da parte interna da loja antes de gerar os vídeos de montagem, porque o projeto real está nos renders arquivados, com uma apresentação de confirmação do 1º e do 2º andar; depois, gerar as imagens dos vídeos de montagem, incluindo a última referência (a rua).

Apresentação: **Interior da Loja GoX** (https://claude.ai/artifact/D3Rh434MjwPWKYSgZG64H2), 20 slides. Os 25 renders do interior recebidos em 01/10 (6 do 1º andar, 4 do showroom e 15 do 2º andar) aparecem ao lado da mesma área no modelo do terreno, com as vistas de cima dos dois andares (a do 2º ao lado da planta). Cada slide diz o que bate, o que corrigir e uma pergunta.

O que a comparação mostrou:

- 2º andar: a divisão das salas segue a planta; o acabamento não. No modelo, paredes brancas e forro claro; no projeto, madeira, ripado preto, persianas e forros com LED.
- 1º andar: no modelo, forro preto com LED reto; no projeto, tela amarela com setas de LED. O lounge, a TV, a recepção e os banheiros também diferem.
- Móveis: no modelo, blocos simples; no projeto, poltronas de couro, bancadas com monitores, F1 na parede, letreiros OUT! e o painel de marcas.
- Sem render: Reunião, Sala 02 e Atendimento 02.

As oito perguntas, ainda sem resposta: a recepção fica aberta para a loja, sem o biombo; o lounge tem seis poltronas, um sofá capitonê e a TV na parede da torre; os carros do 1º andar ficam os do modelo ou os dos renders; os sanitários do 1º andar ficam no lado da torre; o Comercial é a sala de 5,90 m (Reunião na planta) ou a Sala 03; o painel de marcas e o OUT! continuam; as letras TH viram GOX; e o que entra na Reunião, na Sala 02 e no Atendimento 02. Sem resposta, vale o que os renders mostram, e nos carros ficam os do modelo.

Ordem combinada: o Eduardo responde; o interior do modelo é corrigido, a forma primeiro (a IA copia a forma do depth map e tira cor e material das fotos); os três guias são regravados; e as fotos dos quadros e os vídeos dos três modelos, incluindo a rua, são gerados com o ok dele.

Para refazer as vistas, na pasta de trabalho: `python3 interior/vistas.py <saída> <lista.json> [largura altura]` (vistas da página de teste com a câmera em coordenadas da planta ou do terreno, com grupos escondidos nas vistas de cima) e `python3 interior/rotula.py` (os nomes das áreas nas vistas de cima). Os renders estão nos anexos do chat, com os nomes do arquivo original (PRIMEIRO_ANDAR…, SHORUM…, SEGUNDO_ANDAR…, SALA_TH…, SALA_ADM, COMERCIAL…, MARKETING…).

## Relacionadas
- [[imobiliario-metodo-video-ia]]
- [[gox-loja-externa-do-chao-ao-ceu]]
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-fotos]]
- [[altera-garage-terreno-gox]]
- [[imobiliario-demandas]]
- [[nucleo-imobiliario]]
