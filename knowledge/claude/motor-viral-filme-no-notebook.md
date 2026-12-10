# Motor viral "filme no notebook": engenharia reversa e ferramentas

Engenharia reversa medida, quadro a quadro, de 6 reels do @holcdenis feitos com a skill 3D Animator (27/11/2026): **Vault** (cofre), **Flight Deck** (cockpit), **TVs retrô**, **Arcade** (fliperama), **CRT Desk** (mesa com CRT) e **Typewriter** (máquina de escrever). Tudo o que está aqui foi medido nos arquivos, não estimado de olho.

## 1. O formato em uma frase

Um filme 3D de 12 a 22 s, feito 100 % em código, toca na tela de um notebook filmado "à mão". Cada palavra da narração vira um objeto físico dentro do filme. O último quadro monta o pedido "comente PALAVRA", e um end card de 4 s com o @ fecha o vídeo.

## 2. Os 6 reels medidos

| Reel | Total | Filme | Palavras | Palavras/s | Mundo | Mecânica | Palavra do comentário |
|---|---|---|---|---|---|---|---|
| Vault | 18,9 s | 14,9 s | 32 | 2,61 | cofre de banco | jogo: o dial para em 3 dígitos que a voz não diz | os 3 números (738) |
| Flight Deck | 18,9 s | 14,9 s | 29 | 2,09 | painel de cockpit | interruptores: cada ferramenta velha "OFF", Claude "ON" | FLY |
| TVs retrô | 16,7 s | 12,7 s | 34 | 2,85 | parede de TVs neon | "você acha que é X? NOPE." | CODE |
| Arcade | 20,1 s | 16,1 s | 39 | 2,55 | fliperamas neon | história de origem com números (5 → 44 máquinas) | PLAY |
| CRT Desk | 25,6 s | 21,6 s | 42 | 2,03 | mesa com sol pela persiana | manifesto + antes/depois (3D chapado × cinematográfico) | SKILL |
| Typewriter | 26,6 s | 22,6 s | 43 | 1,97 | máquina de escrever | tutorial: zoom no notebook mostra o Claude Code | STYLE |

## 3. O que é igual em todos (a moldura)

É um template: só o filme muda. A mesma tremida, o mesmo end card e o mesmo áudio final aparecem em vários reels.

**Foto do notebook.** Notebook de frente, mesa de madeira com sol entrando pela persiana, planta à esquerda e caneca à direita. Na versão "tutorial" a foto é noturna, com chuva na janela e luminária. A tela ocupa x 102–980 e y 636–1134 num quadro de 1080x1920 (16:9, 878x498 px).

**Tremida de mão.** É a **mesma gravação reaplicada** em 5 dos 6 reels (correlação de 0,95 a 1,00 entre eles). Amplitude (em 1080): de −9 a +12 px na horizontal e de −15 a +26 px na vertical, mais um leve giro. Velocidade média de 0,5 px por quadro, com 95 % dos quadros abaixo de 2 px. **Só a foto treme.** Ícones, legenda e marca d'água ficam parados, como texto posto no editor (medido: 0,0 px de movimento). A tremida congela quando entra o end card.

**Camada fixa** (em pixels de 1080x1920):
- Topo: ícone da ferramenta velha com um X vermelho (centro 362, 449; ~140 px) → seta branca (530, 450) → azulejo laranja arredondado da ferramenta nova (707, 449; 173 px, raio 38). A fileira é centrada.
- Legenda: "No Blender. Just Claude 😮‍💨", branca e bold com sombra escura suave, centro em y ≈ 1252, largura de 136 a 864. É a mesma em todos os reels: virou assinatura da série.

**Marca d'água anti-repost.**
- Canto superior direito (ícone em 977, 462; 52 px, com o @ embaixo alinhado à direita). O ícone se desenha entre 0,17 e 0,6 s: quadrado, depois a lente, depois o ponto. Entre 2,0 e 4,7 s ele ganha o gradiente colorido e volta a branco.
- Em **9,2 s pula** para o canto inferior esquerdo (103, ~1170). Mudar de lugar no meio do vídeo dificulta recortar a marca.

**End card.** Exatamente **4,0 s** em todos os reels. Corte seco: o último quadro congela e tudo cai para **25 % de brilho**. No centro da tela, o logo do Instagram (138 px) se desenha, fica colorido de 0,55 a 2,4 s e volta a branco, com o @ embaixo.

**Áudio do end card.** É o mesmo arquivo nos 6 reels (correlação 1,0). O filme termina e vêm **0,3 s de silêncio**. Depois entra um impacto grave de ~40 Hz que vira um zumbido de ~130 Hz, com pico em 0 dBFS, segura ~0,8 s e some em ~1,8 s. O filme em si fica em **−14 LUFS**; o reel inteiro dá −13,3 por causa do impacto.

## 4. A fórmula do filme

1. **A palavra é o objeto.** Cada palavra falada aparece como coisa física no mundo, no exato quadro em que é dita: placa de cockpit, tela de TV, letreiro de fliperama, dígito do cofre, papel datilografado. Não há legenda por cima do filme. A palavra existe dentro da cena.
2. **A câmera se move nos respiros.** A fala vem em frases de 2 a 4 palavras separadas por respiros de 0,4 a 0,8 s. Nos reels de câmera rápida, o movimento forte se concentra nos respiros: no Flight Deck, 39 % dele cai durante a fala, que ocupa 51 % do tempo; no Typewriter, 49 % contra 57 %. A câmera chicoteia, mergulha ou gira no silêncio e pousa na próxima palavra quando ela é dita. Nos de câmera lenta (Arcade, TVs), ela desliza também durante a fala; o que cai exatamente no quadro da palavra é o objeto.
3. **Movimento no quadro 0.** A voz entra em até 0,3 s e a imagem já está se mexendo no primeiro quadro (energia de câmera no 1º segundo de 2 a 14 px/quadro).
4. **Lista de três.** Quase todo roteiro tem um trio de benefícios ou de verbos, cada um com seu próprio movimento ou objeto: "tilts, dives, spins", "camera, light, sound", "camera, light, motion, sound".
5. **O final monta o pedido.** As últimas palavras se arrumam num quadro-placa dentro do mundo: "COMMENT / FLY / I'LL SEND YOU THE SKILL", "COMMENT "PLAY" / PLAYER 2 GETS THE SKILL". O quadro fica parado de 0,8 a 1 s depois da última palavra (2,7 s no Vault, porque a porta ainda abre).
6. **Um mundo só, que cresce.** O cenário é um lugar inteiro (cofre, cockpit, fliperama) em que a câmera viaja num plano quase contínuo. A escala sobe no fim: 5 máquinas viram 44, um painel vira o cockpit inteiro.
7. **Som.** Um "clack" 0,06 s antes de cada palavra que aparece, ar em cada movimento de câmera, trilha abaixada sob a voz e master em −14 LUFS (detalhes na receita de cada filme no 3D Animator).

## 5. O roteiro

**Números a cumprir** (o `cues.py` confere sozinho):

| Medida | Faixa nos originais |
|---|---|
| Palavras | 29 a 43 |
| Palavras por segundo | 1,95 a 2,9 |
| Palavras por frase | 2,0 a 3,6 (nenhuma frase com mais de 8) |
| Frases | 11 a 16 |
| Respiro mediano entre frases | 0,35 a 0,8 s |
| Voz começa | até 0,35 s |
| Pedido de comentário | 1,9 a 4,8 s antes do fim do filme |
| Silêncio depois da última palavra | 0,8 a 1,0 s (até 2,7 s se houver ação) |

**Estrutura em quatro tempos:**
1. **Provocação** (0–3 s): nega uma suposição ou cria um mistério. "This isn't footage." "They locked the skill in a vault." "Blender? Off."
2. **Prova** (3–9 s): a mecânica acontece na tela (os dígitos, os interruptores, as TVs).
3. **Virada**: a ferramenta nova entra com nome. "Claude Code? On!" "No Blender. Just Claude Code."
4. **Pedido + promessa** (últimos 3–4 s): "Comment X" + "I'll send you the skill/file". A palavra do comentário é curta, em maiúsculas e ligada ao mundo do filme (FLY no cockpit, PLAY no fliperama).

**Os seis moldes** (modelos em português para adaptar):
- **Jogo (Vault):** "Trancaram a skill num cofre. Três números. Olha o dial... Ali. Ali. Peguei. Entrei. Sem After. Só Claude. Comenta os três números. Te mando a skill." A resposta nunca é dita, então quem assiste revê o vídeo e comenta (os comentários do original viram as respostas: "738").
- **Liga/desliga (Flight Deck):** "After Effects? Desligado. Premiere? Desligado. Claude Code? Ligado! Uma skill pilota a câmera. Inclina. Mergulha. Gira. Comenta VOA. Te mando a skill."
- **Você acha que é? (TVs):** "Esse filme inteiro é código. Você acha que é After Effects? Blender? Nope. E não é só isso. Com essa skill vem câmera, luz e som. Comenta CÓDIGO que eu te mando os arquivos."
- **História de origem (Arcade):** "O Claude construiu esse fliperama. Começou com duas palavras. Pedi uma ideia. Ele sugeriu isso e eu disse: sim! 20 minutos depois, cinco máquinas. Agora são 44. Comenta JOGA. O jogador 2 ganha a skill."
- **Manifesto + antes/depois (CRT Desk):** "Isso não é filmagem. Não é Blender. É código. Cada quadro. Pede 3D pro Claude: sai isso [cena chapada]. Com a minha skill, o Claude vira animador. Câmera. Luz. Movimento. Som. Um arquivo. Comenta SKILL e eu te mando."
- **Tutorial (Typewriter):** "Eu disse ao Claude: deixa cinematográfico. Depois: põe atmosfera. Abre o Claude Code, arrasta minha skill, digita o que quer. Esse é o seu filme. E o melhor: ele muda o estilo. Comenta ESTILO e eu te mando." Aqui a moldura dá zoom na tela do notebook para mostrar a conversa (`zoom` no config).

## 6. O funil

1. Comentário com palavra-chave → o autor fixa um comentário com o link do Drive (o zip da skill + um PDF de instalação em 1 minuto). Dá para trocar por resposta automática na DM (ManyChat ou similar).
2. A promessa "te mando a skill" é o ímã. O material entregue tem valor de verdade: a skill completa e a receita exata do próprio reel.
3. **Série reconhecível:** a mesma moldura, a mesma legenda e o mesmo end card em todos os posts. Quem viu um reconhece o próximo no primeiro quadro.
4. O jogo (Vault) transforma o pedido de comentário na própria brincadeira: comentar é dar a resposta.

## 7. Como usar o motor

```
1. Roteiro       molde da seção 5; 29 a 43 palavras, frases de 2 a 4, trio de benefícios, COMENTA + promessa
2. Voz           um take inteiro, sem cortar nem acelerar (ElevenLabs ou o clone da VMF)
3. Tempos        python3 cues.py voz.mp3 saida/            -> tl.js (V = {...}), cues.json e a checagem
4. Filme 16:9    skill 3d-animator: cada palavra vira objeto no quadro em que é dita; câmera nos respiros
5. Tremida       grave 30 s com o celular apontado para um notebook e rode
                 python3 phone_motion.py celular.mp4 motion.csv 2 30   (kit/present do 3d-animator)
6. Moldura       python3 moldura.py config.json            -> reel 1080x1920 com end card e áudio final
7. Conferir      no celular, com som; legenda nativa do Instagram desligada; palavra do comentário também na 1ª linha da legenda do post
```

`config.json` de exemplo em `config_exemplo.json`. Campos: `film`, `plate`, `out`, `screen` (os 4 cantos da tela na foto), `motion`, `old_icon`, `new_icon`, `new_tile_color`, `caption`, `emoji`, `handle`, `wm_jump`, `endcard`, `endcard_dim`, `zoom`, `lufs`, `sting`.

**Foto do notebook (placa).** Gerar uma vez e usar em toda a série. Prompt para o Nano Banana ou o Magnific (pedir aprovação de crédito antes):
> Vertical 9:16 photo, 1080x1920. A space-grey laptop seen straight from the front at desk height, lid open, the screen is pure black and fills most of the frame width, centred slightly above the middle. Warm wooden desk, late-afternoon sun through window blinds casting diagonal stripes across the wall and desk, a green plant on the left edge, a ceramic mug on the right edge, beige wall. Shallow depth of field, natural phone-camera look, no text, no logos, no reflections on the screen.

Depois meça os 4 cantos da área preta e ponha em `screen`.

## 8. Cuidados

- **Não copiar o que é dele:** @, legenda idêntica e a gravação de tremida. A tremida usada no teste foi medida do reel dele só para conferir a amplitude e **não vai no pacote**: grave a sua.
- **Logos de terceiros** (Blender, Claude, Instagram) são marcas. Para um post da própria VMF falando da ferramenta, mostrar o ícone é uso de referência comum. Em peça de cliente, use o ícone do cliente ou um ícone genérico, e o ícone de câmera desenhado pela ferramenta (não é o logo oficial do Instagram).
- **Tremida falsa denuncia.** Sem gravação real, deixe a foto parada.
- O impacto do end card dos originais bate 0 dBFS (clipa em alguns celulares). A ferramenta usa −1 dBFS.
- A marca d'água no canto de baixo dos originais encosta na legenda. Aqui ela fica logo acima.

## 9. Arquivos

- `moldura.py`: a moldura completa (filme na tela, tremida, ícones, legenda, marca d'água que pula, end card, áudio).
- `cues.py`: voz → tabela de tempos + checagem do roteiro contra os números da seção 5.
- `assets/emoji_exhale.png`: emoji 😮‍💨 (Noto Emoji, licença Apache 2.0, via emoji-datasource-google, MIT).
- `config_exemplo.json`, `teste/fazer_placa_teste.py` (foto provisória para testar a geometria).
- Teste de 27/11: `reel_teste.mp4` = filme inicial do kit (6 s × 2) + foto provisória. Bateu o layout com o original. Filme em −14,0 LUFS, end card de 4,0 s, impacto com o envelope do original.
