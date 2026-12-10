# VMF Legendas · estudo das referências do Pinterest (18/11/2026)

Pedido do VMF: "estuda essas legendas que estão nesse link, tem vários vídeos aqui com modelo de legendas e efeitos aprovado. Fecha a referência do link e olhe mais 30 referências abaixo ali no scroll." Link: `br.pinterest.com/pin/987203180840955921/` (vídeo do Wesley Costa, "Transformando vídeo em edição dinâmica… #podcast #shots").

## O que foi feito
- Abri o pin no Chrome do Mac, rolei o feed "mais como este" e peguei os 43 pins seguintes (até 6.600 px de rolagem). 44 vídeos baixados com o yt-dlp da pasta VMF Ferramentas (4 eram só imagem) para `~/Downloads/VMF Legendas/_ref/pins/` (540×960, 24–60 fps). Prancha com 11 folhas de contato (8 quadros por vídeo) + tiras quadro a quadro nas entradas de legenda de 22 vídeos + medições de pixel (altura, posição, cor).
- Prancha das famílias: `legendas_pinterest_familias.jpg` (33 recortes, agrupados).
- Dos 44: 29 são cortes de podcast/fala com legenda em tela cheia; 11 são "antes × depois" de editores (legenda dentro de um celular desenhado — o estilo do "depois" é sempre uma das famílias abaixo); 4 sem legenda (fala sem texto, ignorados).

## As 6 famílias de legenda que se repetem (o "modelo aprovado")

### F1 · Sans pequena + serifa itálica grande (a família do pin)
- Exemplos: #40 Wesley Costa (o pin) "Quando tudo sai / **Do controle**", "EU / **Controlo isso**"; #38 Wesley "Do que / **vender mais**", "**tributário**"; #24 M4 Finanças "Não é / **trabalhar sem parar**"; #6 (alemão) "Moment,"; #7 visional "outras / **estratégias**"; #17 carlosheenri "não existe / **empreendedorismo**"; #31 "just renting / **his audience**"; #33 "was your **favorite**"; #2/#3/#42 (antes × depois) "**diferença**", "**Estamos**".
- Medidas (#40, quadro 540×960): linha sans ~2,1 % da altura (Helvetica/Inter Medium, branca, tracking normal); palavra em serifa itálica (Playfair Display Bold Italic / Didot) ocupando 8 % da altura e até 83 % da largura; bloco centrado a 56–58 % da altura (um pouco abaixo do meio, no peito). Sombra escura macia + um brilho suave ao redor (glow).
- Cor: branco; variante **amarela** na palavra em serifa (Wesley, carlosheenri): amarelo quente ≈ `#E8C62B` (medido RGB 232,198,43).
- Ritmo: 1–3 palavras por cartão, troca por **corte seco** (sem animação de entrada); a palavra-chave às vezes sozinha no cartão.
- No plugin: é o **Motivacional 01** (sans + serifa itálica, 1–3 palavras, corte seco). Falta só a opção de cor da palavra em serifa (amarelo) e o brilho.

### F2 · Linha pequena + UMA palavra enorme em bold
- Exemplos: #1 "This guy is a / **viral**" (Montserrat/Poppins Bold, 20 % da altura o bloco todo); #12 "The thing / **worst**"; #13 pilha "gonna make any / **never** / more / **clients**" (a pilha cresce palavra a palavra, tamanhos misturados: 1× → 4× → 1× → 6×); #32 beagl "Would you go to / **court** / without a lawyer?" (palavra em verde-menta); #23 "And we know there's / a **budget.**" (palavra em amarelo-ouro, bold grotesca); #30 "it doesn't do / **anything** / bad" (palavra em azul, outra em vermelho).
- Medidas: linha pequena 1,8–2,1 % da altura; palavra grande 3–6× a linha pequena; bloco a 60–70 % da altura; branco com sombra macia; a palavra grande pode levar cor (amarelo `#F2B33D`, verde, azul).
- Ritmo: corte seco; a palavra grande entra junto com a linha ou um instante depois.
- No plugin: **Manchete** chega perto (big 1,45×), mas a referência é mais extrema (2,4–3× ou mais) e leva cor na palavra.

### F3 · CAIXA ALTA de impacto com brilho (glow)
- Exemplos: #40 "NÃO COLOQUE / **EMOÇÃO**" e "QUAL PRÓXIMO / **PROBLEMA**" (bloco 9,7 % da altura, 64 % da largura, centro a 51 %); #37 "ATITUDE MAIS INTELIGENTE / **PRA SUA VIDA**" (linha grande em verde-neon com brilho) e cartão "QUANDO VOCÊ / NÃO **SABE**"; #5 (russo) "ЕСЛИ ЧЕРЕЗ 5 ЛЕТ" (amarelo com brilho); #21 "**CRISTO** de" (caps condensada dentro de uma tarja branca).
- Tipo: grotesca Black/Heavy em caixa alta (Helvetica Neue Black, Inter Black, Montserrat ExtraBold), linha de contexto em caixa alta fina e pequena por cima.
- Efeito próprio: **flash de brilho na entrada** — a palavra nasce com um brilho forte (bloom branco/colorido, ~3–6 quadros) que decai até o brilho de repouso. É isso que dá o "impacto".
- No plugin: não existe. (Brilho de repouso dá para fazer com a própria sombra do Premiere em branco, desfocada, sem deslocamento; o flash não, porque a sombra do texto não aceita quadro-chave.)

### F4 · Condensada em caixa alta, duas linhas, embaixo ("corte de podcast")
- Exemplos: #27 O Intuitivo "E QUANDO EU DIGO PRO MEU / CÉREBRO FAZER UMA COISA" (itálica condensada, branca com contorno/sombra preta, algumas palavras em amarelo, logo do canal embaixo); #28 Trajetória "TUDO **COMPORTAMENTO**" (vídeo P&B, caps condensada branca, palavra-chave **verde** dentro de uma tarja preta).
- Medidas: pequena (2–2,5 % da altura por linha), centrada a 75–85 % da altura.
- Tipo: Bebas Neue / Anton / Impact (condensadas). Corte seco.
- No plugin: não existe (nenhum template condensado). Precisa de uma fonte condensada instalada no Mac para o texto nativo (Impact já vem; Bebas Neue/Anton são OFL e o instalador pode instalar).

### F5 · Mínima: sans média, uma linha, branca
- Exemplos: #11 "a consistência", "O relacionamento" (Inter/SF Medium, 4 % da altura, centro a 62 %; palavra-chave só um pouco maior; entra com um pop/fade de 1–2 quadros); #44 "já sabe disso." (embaixo, 2 %); #8/#9 Tech Sales Club (monoespaçada pequena embaixo + nome do canal); #31 "who watch", "minimal edits"; #33 "part", "I'm" (fade de 2–3 quadros).
- Ritmo: 1–4 palavras, corte seco ou fade curto.
- No plugin: **Finch** é a mais próxima (uma linha), mas o Finch tem palavra em ouro e tracking justo; a Mínima é só texto, sem destaque.

### F6 · Cartão de tela cheia (a fala vira um cartaz)
- Exemplos: #12 fundo branco + "because" preto / fundo preto + "works?" branco; #13 "Some / people" (branco); #25 fundo **verde** que vira branco em 7 quadros com a palavra em serifa itálica; #40 "RAZÃO" amarelo com brilho no preto e "SÓ RAZÃO / **ZERO** EM"; #37 "QUANDO VOCÊ / NÃO **SABE**" verde-neon no preto; #31 "Video *Editors*" serifa preta no branco (palavras surgindo em fade); #17 "de LIÇÃO / APREN_" serifa com revelação glitch (franja RGB) no branco; #1 "Here's / what he does." (branco).
- Regra observada: 1–3 palavras, 0,3–0,8 s, no meio do quadro; sempre corte seco para dentro e para fora; usado para a palavra-chave da frase (1 a cada 10–15 s).
- No plugin: não existe. Agora é possível: a camada de retângulo do "Bold Title" (a mesma da entrada Caixa da 0.3.1) pode ser um retângulo de tela cheia atrás do texto.

## Efeitos que aparecem (além das famílias)
| Efeito | Onde | Medida | No plugin |
|---|---|---|---|
| Corte seco (sem entrada) | a maioria (F1, F2, F4, F6) | — | sim (Manchete/Motivacional nativo entram com fade curto; dá para zerar) |
| Flash de brilho na entrada | F3 (#40, #37) | bloom 3–6 quadros e decai | não (sombra sem quadro-chave) |
| "Pisca" de opacidade | #13 "clients": 100 % → ~60 % por 4 quadros → 100 % | 6 quadros | fácil (quadros-chave de opacidade) |
| Máquina de escrever | #30 (1 letra/quadro a 24 fps), #1 "One book" em amarelo itálico, #17 (com glitch) | 40 ms por letra | parecido = **Escrita** (0.3.1) |
| Fade palavra a palavra | #31 (cinza → preto em 4 quadros), #33 | 0,1–0,15 s | sim (revelar por palavra + fade) |
| Pop de 1–2 quadros | #11 | ~0,07 s | sim (`pop`) |
| Palavra com cor | #23 amarelo-ouro, #28/#32/#37 verde, #30 azul/vermelho, #40/#38 amarelo | — | parcial (Finch tem ouro; falta escolher a cor) |
| Tarja atrás da palavra | #28 (preta, palavra verde), #21 (branca, texto preto) | padding ~0,2 em | possível com a camada de forma (Bold Title) |
| Brilho de repouso (glow) | F1 (#40, #7), F3 | — | possível com sombra branca desfocada sem deslocamento |
| Pilha que cresce | #13 | palavra a palavra, tamanhos 1×/4×/1×/6× | parcial (Editorial empilha; sem tamanhos tão extremos) |
| Cartão de tela cheia | F6 | 0,3–0,8 s | possível com retângulo de tela cheia (Bold Title) |

## O que o plugin já cobre e o que falta
- **Cobre:** F1 (Motivacional 01), F5 quase (Finch sem ouro), F2 parcial (Manchete), entradas por fade/pop/palavra, e desde a 0.3.1 as entradas Quique/Escrita/Subida/Caixa.
- **Falta (por ordem de valor para os cortes de podcast que o VMF edita):**
  1. **Cor da palavra-chave** em qualquer template (amarelo `#E8C62B`, verde-neon, azul, ouro) — ajuste no Estilo; cobre F1 amarela, F2 colorida, F4. Pequeno.
  2. **Template "Caps impacto" (F3):** caixa alta Black branca, linha de contexto fina em caixa alta, brilho de repouso (sombra branca desfocada); palavra-chave opcionalmente verde-neon. Médio (template novo + sombra-brilho; o flash de entrada fica só na prévia ou vira um pop de escala).
  3. **Cartão de tela cheia (F6):** por cartão, um botão "Tela cheia" que põe um retângulo preto/branco/cor atrás do texto (camada de forma) com corte seco; texto em serifa ou caps conforme o template. Médio (a base já existe: BoxBase).
  4. **Template "Mínima" (F5):** sans média, uma linha, sem destaque, 4 % da altura, pop de 2 quadros. Pequeno (só JSON).
  5. **Template "Corte de podcast" (F4):** condensada caps, 2 linhas embaixo, contorno/sombra dura, palavra-chave amarela/verde, opção de tarja. Médio (fonte condensada: Impact já existe no Mac; Bebas Neue/Anton OFL pelo instalador).
  6. **"Palavra enorme" (F2 extrema):** ajuste do Manchete (big até 3×) + cor. Pequeno.
  7. **Tarja atrás da palavra** (F4/#21): forma colorida atrás da palavra-chave. Médio (BoxBase com a forma abaixo do texto).
  8. **Pisca de opacidade** (#13) como entrada extra. Pequeno.

## Referências (pin → o que mostra)
987203180840955921 (o pin, F1+F3+F6, Wesley) · 987203180839591163 (F1 amarela, Wesley) · 987203180838871775 (F3 verde) · 987203180838871202 / 987203180838871415 / 987203180838871421 / 987203180841199915 / 987203180848989308 / 987203180850712443 / 987203180840261987 (antes × depois do mesmo editor: F1/F2/F6) · 1023794927790166254 (F2 "viral", máquina de escrever amarela) · 1134555331144317181 e 1134555331144317216 (F2 pilha + F6) · 1129348044083642214 (F5) · 1090504497284020323 (F1 serifa só) · 1094515515724379906 (F1 com brilho + flash laranja entre cortes) · 689261918012098051 (F2 amarela) · 726838827407201734 (F1) · 730849845819695004 (F6 verde) · 895723813397733298 (F4) · 900508888004239622 (F4 tarja verde, P&B) · 911767887080790727 (F2 azul + máquina de escrever) · 958422364469848405 (F5 + F6 serifa) · 960603795542013109 (F2 verde-menta) · 973762750700849023 (F5/F1) · 991988255434994800 (F5 embaixo) · 1097330265487721795 / 1097330265488393944 (F5 mono) · 1079315866976332928 (F3 amarela, russo) · 579627414583466639 / 579627414583466853 (F1 amarela + F6 glitch) · 579627414586190854 (F3 tarja) · 579627414585765125 (estilizado roxo, fora do padrão) · 1037164989210560971 / 1037164989212942369 / 579627414584861357 / 579627414589146609 / 871868809126910657 / 908882768568352870 (antes × depois: F1/F2) · 1070238298982391936, 1123296332086950946, 1139692249611897145, 266416134202571035 (sem legenda) · 593278950955444612, 73113193947455011, 858991328975778023, 917889967818731317 (imagens, não baixaram).
