---
tags: [premiere, plugin, legendas, referencia, estudo, animacao]
criado: 2026-11-28
atualizado: 2026-11-28
fonte: claude-project-vmf
---
# 🔎 VMF Legendas — estudo da referência "Acende" (27/11/2026 à noite): palavras que acendem

> Pedido do VMF (27/11, 21:38): "Estilo de legenda nova", com um reel vertical (1080×1920, 24 fps, 21,8 s): entrevista no sofá, em português ("se você quer saber se uma pessoa tem inteligência emocional de verdade, repara na velocidade que essa pessoa trava e recomeça…"). Medido quadro a quadro (OpenCV: folha de contato a 3 fps, tiras quadro a quadro, máscaras HSV, recortes ampliados). Virou o modelo **"Acende"** e a entrada **"Acende por palavra"** da **0.3.3** (`claude/vmf-legendas-plugin-premiere.md`). Board `board_acende.jpg` e prévia `acende_previa_quadros.png` entregues no chat.

## O que a legenda faz

| Item | Medido | No plugin |
|---|---|---|
| Composição | **uma linha de 1–3 palavras**, centralizada; nunca empilha | `chunking.maxWords 3`, `maxChars 16`, `lineAlign center`, sem composições em pilha |
| Fonte | grotesca bold estilo **Helvetica Neue Bold** ("a" de dois andares, "c" com terminais retos, "i" com ponto quadrado), branca; corpo ≈ 94 px (cap 67 px) numa linha de 588 px ("mais claro fica") = **0,087 W** | `sans` = Helvetica Neue Bold no Premiere (TeX Gyre Heros na prévia sem ela); base 0,087 W no vertical |
| Acento | a palavra-chave de ~metade das linhas em **serifa itálica Didone** ("emocional", "velocidade", "recomeça", "intenção", "claro", "errou", "louváveis"), um pouco maior que a sans, num **degradê horizontal dourado → coral** (medianas: #E5C28D no início, #F1987C / #E06D59 no fim; "louváveis" mais dourada, "emocional" mais coral) com **brilho suave da própria cor** em volta | papel `serif` = Didot Italic 1,14× (Playfair na prévia), `gradient ["#EEC48E", "#F2735A"]` na prévia, `fill #EC9A72` chapado no Premiere, brilho = sombra do texto na cor da palavra sem deslocamento (`native.shadowRoles.serif`); escolhido pelo `emphasis.style: "accent"` (palavra mais forte da linha, a cada ≥ 1 s) ou à mão com `*palavra*` |
| Palavras apagadas | a linha inteira já está escrita desde o 1º quadro; as palavras ainda não faladas ficam a **≈ 30 % de opacidade** | preset `lit`: `dim 0.3` |
| Acender | cada palavra passa de 30 % a 100 % em **2 quadros** quando é falada, passando por um **lampejo quente** (rosa/pêssego, q338–339 de "fica"; dourado em "claro") | opacidade 30 → 100 em 2 quadros (nativo e prévia); lampejo só na prévia (`flash #FFC8A4`) |
| Entrada da linha | fade de **1 quadro** (q319 fraca, q320 cheia) com a 1ª palavra já acesa | `lineFadeFrames 1`; nativo: 0 → 30 % num quadro (0 → 100 % em 2 para a 1ª palavra) |
| Saída | fade de **2 quadros** (q316 meia, q317 fraca, q318 nada) | `animation.out fade 0.083 s` (2 quadros a 24 fps) |
| Sombra | nenhuma visível (talvez uma muito suave) | sombra preta suave a 45 % (ajustável) para legibilidade em fundo claro |
| Posição | varia (y 0,45–0,62) e o texto muda de tamanho junto com o **zoom da edição** (punch-in em q265 leva a legenda junto, "foi essa aqui"): a legenda está numa camada que o zoom da edição escala | posição fixa y 0,55 (vertical), arrastável; o zoom é da edição, não da legenda |
| Troca de linha | corte seco entre linhas (fade da que sai + fade da que entra, sem sobreposição) | idem |

## Linhas do vídeo (para conferir o corte)
se você quer · saber se · uma pessoa tem · inteligência · *emocional* · de verdade · repara na · *velocidade* que essa · pessoa trava · e *recomeça* · o quão *rápido* · ela · para e fala · pera · não · que eu quis · dizer · a minha *intenção* · foi essa aqui · quanto mais rápido · essa pessoa faz · isso · mais *claro* fica · essa pessoa não · tem *medo* de · admitir que *errou* · e admitir que · *errou* é uma · das atitudes mais · *louváveis* · que uma pessoa · pode ter.

## O que não dá em texto nativo do Premiere
- O degradê dentro do acento (fica coral #EC9A72 chapado) e o lampejo quente ao acender (fica só a opacidade).
- Posição variando por cartão para desviar das mãos (o editor arrasta o cartão; fase 4 da missão).

## Ferramentas do estudo
`/home/claude/work/ref5/`: `sheet.jpg` (3 fps), `strip.py` (tiras quadro a quadro por faixa), `st_sevoce.jpg`, `st_maisclaro.jpg`, `st_foiessa.jpg`, `zoom_maisclaro.jpg`, `zoom_emocional.jpg`, `zoom_louvaveis.jpg`, `board_acende.jpg`.
