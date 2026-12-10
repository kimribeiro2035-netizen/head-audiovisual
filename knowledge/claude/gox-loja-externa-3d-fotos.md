---
tags: [imobiliario, cliente/gox, projeto-3d, fotos, prompts, retomada]
criado: 2026-10-06
atualizado: 2026-10-06
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# GoX Loja Externa 3D — modo Fotos

A ferramenta de imagens que entrou na página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg) na versão 17, em 06/10/2026. Ela marca no terreno os pontos onde um carro pode ser fotografado, põe o carro e o personagem ali com o ângulo de câmera e a pose da biblioteca de referências, e entrega duas coisas: a imagem do cenário já enquadrada e o prompt para gerar a foto.

Volta para [[gox-loja-externa-3d-como-foi-feito]] · carros: [[gox-loja-externa-3d-carros]] · código: [[gox-loja-externa-3d-codigo]] · biblioteca de referências: [[gox-biblioteca-de-poses]].

## 1. O pedido

Eduardo, 06/10/2026, 15h37: "eu preciso criar uma ferramenta para gerar imagens no terreno da loja gox. com pontos onde o carro vai ficar posicionado em lugares diferentes no mapa do terreno e em angulos diferentes para gerarmos imagens com o terreno gox como cenario. preciso de varios pontos que podem ser locais para gerar imagens. use a biblioteca de referencias onde existe varias poses e carros diferentes para compor as cenas onde pode ser feito a foto."

## 2. Como se usa

O botão **Fotos** fica na barra de vistas, ao lado de "Seguir um carro". O endereço da página terminado em `#fotos` abre direto na ferramenta. **Voltar ao modelo** devolve a página como estava: trânsito, carro da pista e nomes.

São quatro passos. Em tela larga aparecem em dois painéis, um de cada lado da imagem; no celular, numa gaveta com quatro abas.

| Passo | O que se escolhe |
|---|---|
| **Ponto** | Um dos 17 lugares, pelo mapa do terreno ou pela lista. O mapa mostra o carro, a câmera e o cone de visão. Embaixo aparece "Ao fundo": o que entra no quadro naquele ângulo (fachada, torre, eletroposto, showroom) |
| **Cena** | O carro (os 19 da página, ou "sem carro", só o cenário) e a composição: uma das 25 cenas da biblioteca de referências, ou um dos 9 enquadramentos só do carro. A ficha da cena mostra a foto de referência, abre ela em tamanho grande e troca o carro pelo mais parecido da frota. O personagem pode sair de cena ou trocar de pose (32 poses) |
| **Câmera** | Ajuste fino: giro em volta do carro, altura da lente, quanto o carro ocupa do quadro, subir ou descer o quadro, lente (16 a 85 mm), giro do carro, lado do personagem. Arrastar na imagem gira e sobe a câmera; a roda do mouse (ou a pinça) aproxima. "Padrão do ponto" desfaz |
| **Saída** | Formato (9:16, 4:5, 1:1, 16:9), tamanho (1080, 1440 ou 2160 px no lado menor), PNG ou JPG, dia ou noite, o texto que descreve o personagem, o prompt e os botões |

Botões da saída:

- **Baixar imagem**: a imagem do quadro, no tamanho pedido. Nome do arquivo: `gox-<ponto>-<carro>-<cena>-<formato>-<dia ou noite>`, por exemplo `gox-fachada-porsche-911-carrera-s-r01-9x16-dia.png`.
- **Copiar prompt**: o prompt em inglês, que pode ser editado na própria tela antes.
- **Baixar todos os pontos** e **Baixar os ângulos deste ponto**: um zip com os 17 pontos, cada um no enquadramento de saída, ou com 10 ângulos do ponto atual. Vai junto um `prompts.txt` com o prompt de cada imagem.

## 3. Os 17 pontos

| Nº | Ponto | O que aparece | Carro de saída | Personagem | Câmera de saída |
|---|---|---|---|---|---|
| 1 | **Fachada principal** | Na pista, do lado da avenida. Atrás ficam os brises, o letreiro e a torre. | Porsche 911 Carrera S | Encostado no para-lama, braços cruzados | carro inteiro, 62°, lente a 1,0 m, 28 mm |
| 2 | **Fachada da R. Musas** | Na pista, do lado da R. Musas, com a fachada dos fundos e o letreiro atrás. A câmera fica no portão. | Porsche 911 GT3 RS | Braços cruzados ao lado | carro inteiro, 62°, lente a 1,0 m, 28 mm |
| 3 | **Sob o contêiner da frente** | Na pista, embaixo do contêiner amarelo que sai da torre, de frente e de baixo. | BMW M4 | sem personagem | frente, 20°, lente a 0,4 m, 20 mm |
| 4 | **Entrega ao assinante** | Embaixo do contêiner amarelo dos fundos, onde o assinante recebe o carro. | Porsche 911 Carrera S | Abrindo a porta | personagem e carro, 14°, lente a 1,0 m, 28 mm |
| 5 | **Chegando à loja** | Na entrada da rotatória, por trás do carro, com a loja inteira na frente. | Ferrari 550 Barchetta | De costas, olhando o carro | personagem e carro, 168°, lente a 1,7 m, 28 mm |
| 6 | **Vitrine do showroom** | De lado, rente ao vidro do showroom da avenida, com os carros da galeria atrás. | Corvette C7 | Encostado, mãos nos bolsos | personagem e carro, 70°, lente a 0,8 m, 35 mm |
| 7 | **Portão do showroom** (carro dentro do prédio) | Na vaga do portão do showroom da avenida: o carro saindo, visto de fora. | Ferrari SF90 XX | sem personagem | carro inteiro, 22°, lente a 0,9 m, 35 mm |
| 8 | **Em frente à torre** | Na travessia entre o posto e a loja, com a torre e o X subindo atrás, entre as palmeiras. | Range Rover Sport | Braços cruzados ao lado | carro inteiro, 79°, lente a 1,1 m, 50 mm |
| 9 | **Recarga no eletroposto** | Na terceira baia do eletroposto, embaixo da cobertura em V. | Tesla Model 3 | Olhando o relógio | personagem e carro, 40°, lente a 0,5 m, 24 mm |
| 10 | **Frente do posto** | No pátio da esquina, com as baias de recarga, a cobertura e o pilar em V atrás. | Corvette Stingray | Encostado no para-lama, braços cruzados | carro inteiro, 35°, lente a 0,9 m, 28 mm |
| 11 | **Saída entre as palmeiras** | Na faixa de saída, embaixo da cobertura, de frente, com a loja lá no fundo. | Porsche 911 Carrera 4S | sem personagem | frente, 0°, lente a 0,8 m, 70 mm |
| 12 | **Entrada pela alça** | No portão da alça da avenida, entrando, com o posto e a loja na frente. | Ferrari F40 | sem personagem | carro inteiro, 158°, lente a 1,5 m, 28 mm |
| 13 | **Entrada pela R. Musas** | No portão da R. Musas, entrando, com a fachada dos fundos na frente. | BMW M3 E30 | sem personagem | carro inteiro, 160°, lente a 1,4 m, 28 mm |
| 14 | **Estacionamento** | Na quinta vaga, com a fileira de carros, a loja e a torre atrás. | Porsche 911 Targa 4S | Mãos nos bolsos | carro inteiro, 104°, lente a 1,2 m, 28 mm |
| 15 | **Showroom do fundo** | No pátio dos fundos, em frente à galeria de vidro, com os carros expostos atrás. | Porsche 911 Turbo 930 | Cotovelo no carro | personagem e carro, 62°, lente a 1,0 m, 35 mm |
| 16 | **Pátio dos fundos** | No canto dos fundos do lado da R. Musas, com a quina da loja e o contêiner amarelo atrás. | Defender 110 | Encostado no para-lama, braços cruzados | carro inteiro, 38°, lente a 1,1 m, 28 mm |
| 17 | **Dentro da loja** (carro dentro do prédio) | No tablado do showroom, embaixo do vazio, com o lounge e a recepção em volta. | Porsche 911 Carrera S | sem personagem | carro inteiro, 14°, lente a 1,4 m, 28 mm |

O ângulo da câmera é o giro em volta do carro: 0° é de frente, 90° de lado, 180° por trás. Cada ponto tem os rumos em que o carro pode ficar (o sentido da faixa, ou livre nos pátios) e, em alguns, o quanto ele pode sair do eixo da faixa. Ao trocar de cena, a ferramenta escolhe o rumo e o lado que deixam o fundo do ponto no quadro.

## 4. Cenas, enquadramentos e poses

**25 cenas da biblioteca de referências.** Cada uma traz a pose do personagem, a parte do carro que a câmera mira, o ângulo, a altura e a lente da foto original.

| Ref. | Cena | Pose | Câmera | Carro da referência | Carro parecido na frota |
|---|---|---|---|---|---|
| R01 | Contrapicada no para-lama | Cotovelo no carro | personagem e carro, 38°, lente a 0,3 m, 24 mm | SUV branco | Range Rover Sport |
| R16 | Hero três quartos | Encostado no para-lama, braços cruzados | carro inteiro, 38°, lente a 1,1 m, 50 mm | Porsche Macan | Range Rover Sport |
| R36 | Autoridade | Encostado no para-lama, braços cruzados | personagem, 32°, lente a 0,4 m, 28 mm | Volvo XC | Range Rover Sport |
| R09 | Debruçado no capô | Debruçado no capô | grade, 24°, lente a 0,4 m, 24 mm | Peugeot 408 | Tesla Model 3 |
| R28 | Sentado no capô | Sentado no capô | personagem, 62°, lente a 0,5 m, 35 mm | Maserati MC20 | Ferrari SF90 XX |
| R32 | Zenital no capô | No capô, olhando para cima | personagem e carro, 18°, lente a 5,2 m, 35 mm | Porsche Cayenne | Range Rover Sport |
| R34 | De cima, no para-lama | Encostado, mãos nos bolsos | personagem e carro, 34°, lente a 4,4 m, 35 mm | Mercedes coupé | BMW M4 |
| R03 | Zenital com passagem | Andando para a câmera | carro inteiro, 55°, lente a 6,5 m, 35 mm | SUV roxo | Range Rover Sport |
| R15 | Perfil, cotovelo no carro | Cotovelo no carro | personagem e carro, 72°, lente a 1,0 m, 50 mm | Porsche Taycan | Tesla Model 3 |
| R25 | Traseira baixa | Encostado, mãos nos bolsos | personagem e carro, 138°, lente a 0,3 m, 24 mm | Mercedes G63 | Defender 110 |
| R17 | Sentado no porta-malas | Sentado no porta-malas | personagem e carro, 150°, lente a 0,6 m, 35 mm | Porsche Cayenne | Range Rover Sport |
| R04 | Na porta traseira | Mão no teto | personagem, 140°, lente a 0,4 m, 24 mm | Mercedes G-Class | Defender 110 |
| R10 | Roda em primeiro plano | Mão no teto | porta, 24°, lente a 0,3 m, 20 mm | Porsche | Porsche 911 Carrera S |
| R37 | Braço no teto | Mão no teto | personagem e carro, 58°, lente a 0,9 m, 35 mm | Porsche Cayenne | Range Rover Sport |
| R29 | Encostado, vista baixa | Encostado na porta | personagem, 28°, lente a 0,5 m, 35 mm | Clássico preto | Porsche 911 Turbo 930 |
| R30 | Olhando o relógio | Olhando o relógio | personagem, 112°, lente a 0,9 m, 50 mm | Mercedes AMG | BMW M4 |
| R07 | Passando na frente | Andando para a câmera | personagem e carro, 6°, lente a 0,9 m, 35 mm | Peugeot 408 | Tesla Model 3 |
| R31 | Chegada ao telefone | Andando ao telefone | personagem, 8°, lente a 1,0 m, 35 mm | SUV e helicóptero | Range Rover Sport |
| R05 | Primeiro plano, carro ao fundo | Mãos nos bolsos | personagem, 105°, lente a 1,0 m, 35 mm | BMW X5 | Range Rover Sport |
| R33 | Close pensativo | Sentado, mão no queixo | rosto, 74°, lente a 1,1 m, 85 mm | Porsche Cayenne | Range Rover Sport |
| R27 | Correndo para o carro | Correndo para o carro | personagem e carro, 100°, lente a 0,5 m, 35 mm | Sedã roxo | Tesla Model 3 |
| E1 | Braços cruzados, meio corpo | Braços cruzados ao lado | personagem, 84°, lente a 1,4 m, 85 mm | estúdio | — |
| E2 | Sentado no cubo | Sentado no cubo | personagem, 80°, lente a 0,8 m, 50 mm | estúdio | — |
| E3 | Apontando para a câmera | Apontando para a câmera | personagem, 90°, lente a 1,1 m, 35 mm | estúdio | — |
| E4 | Mãos nos bolsos | Mãos nos bolsos | personagem, 86°, lente a 1,0 m, 50 mm | estúdio | — |

As quatro últimas (E1 a E4) são as referências de estúdio da biblioteca, sem carro: na ferramenta o personagem fica em primeiro plano e o carro entra atrás.

**9 enquadramentos só do carro:** 3/4 de frente (35°, 1,0 m, 35 mm) · De lado (90°, 0,8 m, 50 mm) · 3/4 de trás (145°, 1,0 m, 35 mm) · De frente (0°, 0,8 m, 50 mm) · De trás (180°, 0,9 m, 50 mm) · Rasante (30°, 0,3 m, 24 mm) · Do alto (55°, 6,5 m, 35 mm) · Roda (75°, 0,4 m, 85 mm) · Farol (35°, 0,7 m, 85 mm).

**32 poses do personagem**, com a referência de cada uma: Encostado na porta (R25) · Encostado no para-lama, braços cruzados (R16) · Cotovelo no carro (R01) · Encostado, mãos nos bolsos (R34) · Braços cruzados ao lado (P02) · Braços cruzados à frente (R36) · Sentado no capô (R28) · No capô, olhando para cima (R32) · Debruçado no capô (R09) · Mãos nos bolsos (S01) · Olhando o relógio (E06) · Apresentando o carro (M03) · Apontando para o carro (M01) · Apontando para a câmera (E3) · Mão no teto (R10) · Abrindo a porta (R14) · Sentado no porta-malas (R17) · Agachado na roda · Andando para a câmera (E07) · Andando ao telefone (R31) · Chegando no carro (R02) · Correndo para o carro (R27) · De costas, olhando o carro (C04) · Sentado, mão no queixo (R33) · Sentado no cubo (E2) · Dedo para cima (M05) · Duas palmas para cima (M06) · Mão estendida (M07) · Punho fechado, comemorando (M08) · Ajustando a gola (P05) · Mãos juntas à frente (P03) · Em pé, braços soltos (C01).

O personagem é o manequim da biblioteca: corpo branco sem rosto, camiseta de tricô azul-marinho com XGOX, calça preta e tênis branco. Ele encosta, senta e apoia a mão na lataria do carro escolhido: a posição é calculada sobre a forma de cada modelo.

## 5. O prompt

O prompt sai em inglês e declara o papel de cada imagem. A primeira é a imagem baixada da ferramenta; a segunda, quando há cena da biblioteca, é a foto de referência (o botão da ficha baixa ela).

```
REFS: <<<image_1>>> base scene — keep the place, the car, the person's position and pose, and the camera angle · <<<image_2>>> styling and mood reference for the person.

A real photograph of the scene in <<<image_1>>>. The Porsche 911 Carrera S is on the circular track that rings the showroom, in front of its main façade. Behind it: the main façade of the two-storey shipping-container showroom, with yellow sun louvres and the GOX sign; the black tower with the X emblem at the top. The person — a faceless white mannequin in a navy knit T-shirt, black trousers and white sneakers — is leaning back against the front fender with arms crossed and ankles crossed, looking off to the side, styled as in <<<image_2>>>.

Camera: 28 mm lens, 1.1 m off the ground, at the front three-quarter of the car, 5.6 m from the car; the car fills about 113% of the frame width and sits in the lower part of the frame, with the buildings and the sky above it. Vertical 9:16 frame.

Light: late afternoon, low warm sun from the side, long soft shadows on the ground, clear sky with a few clouds.

Keep exactly as in <<<image_1>>>: the car (shape, colour, wheels, proportions), the buildings, the ground markings, the GOX lettering and the framing.

Forbidden: no cars or people other than the ones in <<<image_1>>>, no text overlays, no added logos, no change of camera angle, no illustration or CGI look.
```

O que muda sozinho: o carro, o lugar, o que há ao fundo, a pose, a lente, a altura, a distância, o formato e a luz (de noite, o texto da luz é outro). O trecho do personagem vem do campo de texto da saída: trocar ali o manequim pela descrição de quem vai aparecer.

Regras que o prompt segue, vindas das notas de geração do projeto:

- Nunca escrever "render" nem "3D". O texto pede uma fotografia real.
- Cada imagem de referência tem o papel declarado.
- O letreiro GOX entra na lista do que manter: letra de marca é a parte mais frágil da geração.
- Modelo previsto: Seedream 5.0 Pro Edit (de 1 a 10 imagens de referência, até 10 MB cada; prompt de até 4.096 caracteres).

**Nenhuma imagem foi gerada ainda.** Gerar no Higgsfield gasta créditos do Eduardo: só com o ok dele.

## 6. Como funciona por dentro

Para quem for continuar. O código está em `fontes/parts/p_foto.js` (a ferramenta) e `fontes/parts/p_fig.js` (o manequim); a marcação e os estilos, em `head.html` (tudo o que começa com `fx`).

- **Ponto.** Cada ponto guarda a posição no terreno (metros), os rumos permitidos (`as`), o giro máximo fora do eixo (`giro`) ou rumo livre (`livre`), o lado de saída do personagem (`s`), o rumo do fundo que vale a foto (`bg`), a câmera de saída e o carro de saída. Rumo: 0 aponta para a avenida, 90 para o fundo do lote, 180 para a R. Musas.
- **Câmera.** `cam = [parte do carro, giro, altura da lente, quanto ocupa, lente em mm]`. A conta é de câmera de verdade: sensor de 36 × 24 mm, deitado ou em pé, cortado no formato. A distância sai do tamanho da parte mirada, da lente e de quanto ela deve ocupar do quadro. O valor de "quanto ocupa" das cenas veio do Altera Garage e é multiplicado por 12/10,125 (lá a conta era sobre a largura do 9:16).
- **Subir o quadro.** É deslocamento de lente, não inclinação: a câmera continua nivelada e as verticais do prédio ficam em pé. Feito com `camera.setViewOffset`.
- **Encaixe automático.** Ao trocar de cena, `fitAuto` testa os rumos e os lados do ponto, do mais perto do fundo desejado para o mais longe, e abre a lente (da lente da cena até 20 mm) até a câmera ficar dentro do lote, fora das construções e vendo pelo menos 85% do carro e do personagem. Vidro, gradil e os outros carros contam como obstáculo.
- **Ao fundo.** Cada marco (fachadas, torre, eletroposto, showrooms, contêineres) tem pontos de amostra. Entra na lista o que está dentro do quadro e sem nada na frente, pesado pela distância. A mesma lista vira a frase "Behind it" do prompt.
- **Carro.** O carro do ponto é sempre a versão detalhada, com os materiais do arquivo do autor. Os outros carros da página continuam no lugar. Trânsito, carro da pista e nomes somem enquanto a ferramenta está aberta.
- **Noite.** Um refletor acompanha o carro, com a força calculada pela distância. Os refletores dos showrooms deixaram de perder força com a distância (antes estouravam o pátio perto da luz); isso vale também para o modo noite da página.
- **Imagem.** `render(largura, altura)` redimensiona a tela para o tamanho pedido, espera os modelos de perto, recalcula a sombra uma vez, copia o quadro e devolve tudo como estava.
- **Download.** A página declara a capacidade `downloads`. Quem vê confirma cada arquivo. Sem a capacidade (página aberta fora do Claude, por exemplo), a imagem abre na tela com a instrução para salvar.
- **Referências.** As miniaturas das cenas e das poses (41 arquivos, `refs/t/`) e as 25 fotos de referência (`refs/`) são arquivos da página. As fotos foram copiadas da biblioteca de referências pelo servidor, na publicação.

Na página publicada, `window.__gox.foto` tem: `open`, `close`, `setPonto`, `setCena`, `setCar`, `set`, `state`, `prompt`, `render`, `save`, `lote`.

## 7. O que foi conferido e o que não foi

Conferido em 06/10/2026, no navegador de teste (sem placa de vídeo), no código publicado:

- Tela de 1440 × 900 e de 400 × 800: mapa, 17 pinos, lista, 25 cenas com as miniaturas, 19 carros mais "sem carro", poses, controles, formatos, tamanhos, prompt, botões. Nenhum erro, nenhum arquivo faltando, sem rolagem lateral.
- Cada pino e cada item da lista levam ao ponto certo, com o carro dele. O carro escolhido à mão acompanha a troca de ponto.
- Cena da biblioteca: pose aplicada, câmera dentro do terreno, carro e personagem à vista; a referência abre em tamanho grande e fecha com Esc.
- Arrastar gira e sobe a câmera; a roda aproxima; nada disso dispara "seguir carro" nem a lista de carros.
- Download de PNG e de JPG, de dia e à noite, no tamanho pedido. Lote de 3 imagens com o `prompts.txt`. O estado volta ao que era depois de cada imagem.
- Com um substituto da capacidade de download: arquivo aceito, pedido recusado (a página avisa) e capacidade ausente (a imagem abre na tela).
- A página inteira continua passando: trânsito sem toque (147 carros), 76 faces no mesmo plano (as mesmas da versão 16), funções, clique para seguir, entrega, tela de computador e de celular.

Não conferido:

- **A página de verdade, no Claude:** o pedido de confirmação do download, a velocidade com placa de vídeo e o celular. No teste, uma imagem de 1080 × 1920 leva cerca de 30 s; com placa de vídeo deve ser muito menos, mas não foi medido.
- **A geração:** nenhuma imagem passou pelo gerador. Não se sabe ainda o quanto o modelo preserva o letreiro, o carro e o enquadramento.

## 8. O que já deu errado

- **Personagem dentro do carro.** O raio que procura a lateral passava por cima do para-lama dos esportivos baixos. Passou a medir em várias alturas e ficar com a mais larga.
- **Câmera fora do lote, atrás do gradil.** O encaixe só testava as construções. Entraram o vidro e o gradil como obstáculo, e a abertura de lente também para a câmera de saída do ponto.
- **Asfalto demais no 9:16.** Sem inclinar a câmera, o carro ficava no meio e o prédio saía cortado. Entrou o deslocamento de lente, com valor por ponto e por formato.
- **Cena de ângulo fechado perdia a fachada.** Em ponto de faixa, o carro pode girar alguns graus fora do eixo (`giro`).
- **Braço no ar em carro baixo.** Na pose "mão no teto", a abertura do braço passou a sair da altura do teto de cada carro.
- **"Ao fundo" citava o que não aparecia.** Refeito com pontos de amostra, teste de quadro e peso pela distância.
- **Noite estourada.** O refletor do carro estava 20 vezes forte demais; e os dos showrooms clareavam o pátio inteiro perto da luz.
- **Imagem lenta.** A sombra era recalculada a cada passada de espera. Passou a ser uma vez só por imagem.

## Relacionadas
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-codigo]]
- [[gox-loja-externa-3d-carros]]
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[gox-modelo-3d-loja]]
- [[gox-biblioteca-de-poses]]
- [[altera-garage]]
- [[nucleo-imobiliario]]
