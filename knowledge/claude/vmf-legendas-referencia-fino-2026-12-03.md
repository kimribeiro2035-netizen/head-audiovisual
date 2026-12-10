---
tags: [premiere, plugin, legendas, referencia, estudo, animacao]
criado: 2026-12-03
atualizado: 2026-12-03
fonte: claude-project-vmf
---
# 🔎 VMF Legendas — estudo da referência "Fino" (03/12/2026): legenda pequena, palavra por palavra em fade

> Pedido do VMF (03/12, 00:42): "Modelo de legenda", com um reel vertical (1080×1920, 30 fps, 60 s): empresário em escritório falando de resposta a leads ("Pô, mandei mensagem há 10 minutos e ninguém me responde… Responder um lead em até 5 minutos aumenta a chance de venda em 21 vezes… Tem que ser mais barato do que isso…"), com motion gráfico de edição (relógio, "5 → 21×", sinal de proibido) e trechos de gravação de tela. Virou o modelo **"Fino"** da **0.3.4**; em 03/12 às 05:40 o VMF pediu que **espaçamento entre letras, entre linhas, quantidade de linhas (2 ou 3) e a composição das letras fossem batidos** — refeito e medido linha a linha na **0.3.5** (`claude/vmf-legendas-plugin-premiere.md`). Boards: `board_fino.jpg` (0.3.4) e `fino_lado_a_lado.jpg` (0.3.5: referência em cima, plugin embaixo, 6 cartões).

## Medidas por linha (0.3.5, OpenCV por componentes conexos agrupados pela linha de base; 1080×1920)

| O quê | Referência | Plugin 0.3.5 (sonda, Heros/Playfair; no Mac Helvetica Neue Medium/Didot) |
|---|---|---|
| Linha de contexto (sans) nas composições | x-altura 41–44 px → corpo ≈ **79 px = 0,073 W**; "Pô, mandei mensagem" 766 px de largura, "e ninguém me" 477, "O empresário" 457 | 78,8 px; larguras 780 / 482 / 460 (tracking −0,02 em, espaço 0,3 em) |
| Frase-chave (serifa itálica) | x-altura 55–57 px → ≈ **120 px = 1,55×** ("responde" sozinha 2,0×, "mais barato" 1,42×) | 122 px = 1,55× (controle 1,1–2,2) |
| Cauda ("do que isso") | x-altura 65 px → ≈ 1,25× do contexto | 98,5 px = 1,25× (`roles.small.afterBig`) |
| Linha simples (cartão de 1 linha) | x-altura **36 px → ≈ 68 px = 0,86×** do contexto; linha de base em **0,707 H** (1357–1359 px), parada | 67,8 px (`roles.normal.size 0.86`); base 0,703 H |
| Entrelinha sans → serifa | base a base **87–96 px** (a ascendente da serifa encosta na base de cima) | 101–104 com Playfair (ascendente mais alta); com Didot no Mac ≈ 90 (`pitch 0.5`, `descShare 0`, `minGap 0.04`) |
| Entrelinha serifa → cauda | **94 px** (0,78 × corpo da serifa) | 91–94 (`gapAfterBig 0.16`) |
| Alinhamento | linhas **centradas uma na outra** em 5 de 6 composições; bloco centrado (cx 534–562) | `stackAlign: center`, bloco centrado (cx 540); "esquerda" fica como opção |
| Primeira base das composições | 1302–1308 px (0,68 H) no quadro em que o cartão nasce | 1302–1304 px |
| Quantidade de linhas | **2** (contexto 1–3 palavras + frase-chave 1–3) ou **3** (+ cauda 2–3 palavras, só quando a frase-chave não fecha a frase); nunca mais de 3 palavras por linha | igual (`maxBefore 3`, `maxAfter 3`, `tailOnlyAtEnd`, `maxWords 3`, `mergeMax 3`) |
| Pontuação | vírgula fica ("Pô, mandei mensagem"), ponto final não aparece | `text.stripPunctuation: "final"` |

### A subida lenta (descoberta na medição quadro a quadro)
As composições **não ficam paradas**: o bloco sobe devagar durante toda a vida do cartão, desacelerando — "Pô, mandei mensagem" base 1308 (q8) → 1291 (q18) → 1281 (q28) → 1274 (q38) → 1268 (q48); "Responder / um lead" 1302 → 1252 em 1 s; "pior ainda" 1414 → 1374 em 0,85 s. Largura constante (não é zoom). Ajuste exponencial: **amplitude 50–75 px (≈ 0,03 H), constante de tempo ≈ 0,8 s**. As linhas simples (0,707 H) **não se movem** (1358 → 1359 por 2,5 s). A serifa aparece depois da sans (palavra por palavra) e a primeira linha **não pula** quando a segunda chega: o bloco já nasce com a geometria final. No plugin: `animation.hold {type:"rise", amount 0.03, tau 0.8, only:"emphasis"}` — prévia e Posição com quadros-chave no Premiere (a cada 2 quadros até assentar; a palavra que entra depois pega a curva onde o bloco está).

## Composição da transcrição de referência (saída do plugin 0.3.5 = referência)
Pô, mandei mensagem / **há 10 minutos** · e ninguém me / **responde** · Responder / **um lead** · em até · aumenta · a chance · de venda · em 21 vezes · E eu · aposto que · a sua empresa · demora / **bem mais** · E se você · vende para empresas · pior ainda · O empresário / **que decide** · Tem que ser / **mais barato** / do que isso. (Diferenças que ficaram: a referência tem "pior ainda" só em serifa e "vende para / empresas" em dois cartões.)

## O que a legenda faz (resumo do estudo de 00:42, com as correções da 0.3.5)

| Item | Medido | No plugin |
|---|---|---|
| Fonte | **Helvetica Neue Medium** branca; frase-chave em **Didone itálica** (Didot/Playfair; bola no "a", alto contraste) | `sans` = HelveticaNeue-Medium (TeX Gyre Heros Regular + engrossamento na prévia sem ela), `big` = Didot Italic |
| Entrada | **cada palavra surge em fade de ~3 quadros na sua vez**, já na posição final; a frase-chave idem, ~4 quadros | `animation.in fade 0,1 s`, `reveal: word` (gráfico por palavra, opacidade 0 → 100 em 3 quadros, sem crescer: `scaleFrom 100`) |
| Saída | fade de **1–2 quadros** no corte | `animation.out fade 0,067 s` |
| Sombra | leve halo escuro (visível sobre o fundo claro das gravações de tela) | sombra preta 55 %, suavidade 50, 3 px |
| Cor | branca; sobre os fundos claros do fim ("O lead das 22h é atendido") o texto vira **preto** | cor única no Estilo (fase 4 da missão: contraste automático) |

## Ferramentas do estudo
`/home/claude/work/ref6/`: `ref.mov`, `sheet*.jpg` (2 fps), `strip.py`, `st_*.jpg`, `zoom_*.jpg`, `board_fino.jpg`; **sonda** `tools/e2e/probe.html` + `probe_main.js` do plugin (`VMF_PROBE=probe/spec.json`: transcrição com tempos → geometria por linha + quadros sobre os frames da referência em `probe/bg_*.png`; `probe/lado_a_lado.jpg`). A transcrição com tempos ficou em `tools/e2e/fixtures/fino_ref_words.json` e é o que o cenário e2e "fino" usa para conferir a composição.
