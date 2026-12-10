---
tags: [premiere, plugin, legendas, templates, gox]
criado: 2026-10-20
atualizado: 2026-12-03
fonte: claude-project-vmf
---
# 🎬 VMF Legendas — plugin de legendas automáticas para o Premiere Pro

> Missão "Plugin de Legendas Inteligentes com Templates Personalizados". Protótipo 0.1.0 entregue em 20/10/2026. A **versão 0.2.0** é de 21/10/2026: legendas como texto nativo e editável do Premiere, sem renderização, com Ctrl+Z, e o template novo "Manchete". A **0.3.0** (03/11/2026) abre a missão de novembro (`claude/vmf-legendas-missao-melhorias.md`): fase 1, não perder trabalho. A **0.3.1** (17–18/11/2026, ainda não demonstrada no Premiere) traz as entradas das letras, o instalador com dois cliques e a atualização pelo .zip. A **0.3.2** (27/11/2026, ainda não demonstrada no Premiere) traz o modelo "Relevo" (Poppins, palavra-chave em caixa alta com relevo 3D), a entrada "Deslize com rastro", o zoom de espera, a saída em fade e a cor por palavra. A **0.3.3** (28/11/2026, idem) traz o modelo "Acende" (uma linha em Helvetica cujas palavras acendem quando são faladas, acento em serifa itálica dourado-coral) e a entrada "Acende por palavra". A **0.3.4** (03/12/2026, idem) traz o modelo "Fino" (legenda pequena e centrada, Helvetica Neue Medium + frase-chave em Didot itálico, palavra por palavra em fade). A **0.3.5** (03/12/2026, idem) bate o Fino na referência linha a linha: composição (2 ou 3 linhas, ≤ 3 palavras), tamanhos, entrelinha, linhas centradas, pontuação e a subida lenta das composições.

## Estado (0.2.0)

| Item | Situação |
|---|---|
| Transcrição | Mac Apple Silicon: mlx-whisper na GPU (large-v3-turbo); 52,6 s de áudio em 16,6 s, já contando a carga do modelo. Outros computadores: faster-whisper na CPU |
| Aplicar | texto nativo do Premiere: destaques viram gráficos de texto (`importMGT`); o resto vai para uma trilha de legendas nativa (`createCaptionTrack`). Modo "Tudo em gráfico" opcional |
| Edição | duplo clique no texto no monitor de programa ou no painel Propriedades. Ctrl+Z desfaz um gráfico por vez; "Desfazer aplicação" desfaz tudo de uma vez |
| Templates | "Motivacional 01" (referência `motivacional_1.mp4`) e "Manchete" (5 referências de manchete enviadas pelo editor em 21/10) |
| Testes | e2e no Electron com Premiere simulado (`tools/e2e`): passa nos dois templates; quadros conferidos no Premiere 2026 real |
| After Effects | não é necessário |

## Feedback do editor que levou à 0.2 (21/10/2026)

- "Não consigo editar a legenda na sequência", "pra que renderizar?", "não consigo dar Ctrl+Z", "o processo demora muito": a 0.1 renderizava um ProRes por cartão. A 0.2 coloca texto nativo e não renderiza nada.
- "A legenda não tem um design de posicionamento usando frases importantes": os destaques viram composições (frase de contexto pequena + palavra-chave grande).
- "A linha dos textos tá muito grande, deixando as letras muito distantes": o Premiere usa entrelinha automática de 120% do corpo, e os gráficos saíam bem mais soltos que o layout. Corrigido (ver abaixo).
- Escolhas do editor: formato "Nativa + destaques"; destaques por regras automáticas (sem marcação manual obrigatória).

## Como o texto do Premiere funciona (medido no Premiere 2026, 21/10)

Os gráficos são gerados a partir do "Basic Title.mogrt" do próprio Premiere (pasta `Essential Graphics` do aplicativo):
- O `.mogrt` é um zip com `definition.json` e `project.prgraphic` (outro zip, com um `.prproj` em gzip).
- O texto ("Source Text") é base64 de 8 bytes de tamanho + JSON em UTF-16LE: `mTextParam.mStyleSheet` com trechos `[[índice, valor], …]` por atributo (`mFontName`, `mFontSize`, `mTracking`, `mFillColor`, `mBaselineShift`…).
- O atributo `BinaryHash` precisa existir, senão o texto não aparece.

| Regra | Valor medido |
|---|---|
| Posição | ponta esquerda / centro / ponta direita da linha de base da **1ª linha** |
| `mAlignment` | 0 = esquerda, 1 = direita, 2 = centro |
| Entrelinha | cada linha desce 1,2 × o maior corpo da linha + `mLeading` (px, um valor para o texto todo; vale para qualquer fonte) |
| `mBaselineShift` | positivo sobe os caracteres sem mexer nas outras linhas |
| `mTracking` | 1/1000 em, somado depois de cada caractere. Aceita valores muito altos (9000 testado) |
| Sombra (`mShadow*`) | `mShadowBlur` B = gaussiano de σ = B/10 px; `mShadowSize` S = engrossa S/2 px; `mShadowOpacity` em % multiplica o alfa (acima de 100 fica mais densa); `mShadowAngle` 0 = cima, 90 = direita, 180 = baixo. A 1ª versão usava blur 22 / opacidade 55 / ângulo 90, que dava sombra quase invisível; o editor apontou "falta sombra" |
| Duração na importação | vem de `definition.json → sourceInfoLocalized.*.duration` (escala 12000). O Basic Title tem ~4,9 s e cobria o que vinha depois na trilha; agora cada gráfico entra com a duração do cartão |

**Como o plugin usa isso:**
- Uma `mLeading` igual à média das correções e um deslocamento de linha base por linha: cada linha cai exatamente onde o layout manda (erro < 0,1 px no teste).
- Linha com alinhamento próprio dentro do bloco começa com um espaço cujo tracking dá o recuo exato.
- Se todas as linhas têm o mesmo alinhamento, usa o alinhamento do próprio Premiere, que é mais limpo para editar.
- A entrada (opacidade 0→100 e escala 96→100 em 0,27 s) fica gravada em quadros-chave dentro do gráfico. O gráfico começa em ~3600 s de mídia.
- A prévia do painel usa as mesmas fontes do sistema (`HelveticaNeue-Bold`, `HelveticaNeue-Medium`, `Didot-Italic`) e bate com o quadro exportado do Premiere pixel a pixel.

## Rodada 21/10 à noite: palavra por palavra, entrada subindo, posição e tamanho por cartão

Pedidos do editor: "cada palavra surge individualmente", "o mesmo modelo de intro da referência, surgindo de baixo pra cima de forma suave", "mudar a posição e o tamanho dos letreiros de forma individual", "barra de progresso do início ao fim".

| Item | Como ficou |
|---|---|
| Palavra por palavra | um gráfico nativo por palavra, posicionado exatamente onde a palavra fica na frase inteira (o prefixo "w1 w2 … " é medido com a mesma fonte, corpo e tracking). Cada um começa quando a palavra é falada e vai até o fim da frase. Como se sobrepõem no tempo, ficam em **trilhas empilhadas**: k-ésima palavra de cada frase na trilha base + k (o `importMGT` sobrescreve o que está na mesma trilha). A trilha de legendas nativa recebe uma deixa por palavra com o texto acumulado |
| Entrada | opacidade 0→100 nos primeiros 25% e posição subindo 0,36 em com easeOutCubic, gravada em quadros-chave de Position (formato `ticks,x,y,0,0,0,0,0,0,5,4,0,0,0,0;`), um por quadro |
| Posição / tamanho por cartão | `card.dx/dy/scale` no projeto; arrastar na prévia (todos = `user.dx/dy` do template; Alt ou "só este" = o cartão), A−/A+ ou roda do mouse = tamanho do cartão. Vale para a prévia e para o Premiere |
| Progresso | barra em 4 passos (áudio, modelo, transcrição, cartões) presa embaixo do botão; o decodificador MLX avisa a cada janela de 30 s (hook no tqdm do mlx_whisper) e entre avisos a barra avança na velocidade esperada |
| Prévia | nunca passa de 40% da altura do painel (sequência vertical ficava com 1000 px e empurrava tudo para fora) |

**Cuidado aprendido:** `qe.project.getActiveSequence()` é a sequência ativa, não a do plugin. Ao testar numa sequência que não era a ativa, `addTracks` criou trilhas vazias (V4–V7) no PROJETO 2 do editor. Agora o host acha a sequência no QE pelo guid (`vmf_qeSeq`).

## 24/10: sequência vertical saía errada

O editor aplicou numa sequência 1080×1920 e o texto saiu pequeno, no meio e "com outro estilo". Causa: o "Basic Title.mogrt" é uma composição **1920×1080**; importado numa sequência vertical ele entra deitado e centralizado, então x = 9% virou fora da tela, y = 60% virou 56% e o corpo de 108 px virou 5% da altura. Correção: o plugin reescreve os três `<FrameRect>0,0,1920,1080</FrameRect>` do .prproj e o `framesize` do definition.json com o quadro da sequência. Conferido no Premiere numa sequência 9:16 de teste ("VMF_teste_vertical", criada com `qe.project.newSequence(nome, preset .sqpreset)`; **`app.project.createNewSequence` abre o diálogo "Nova sequência" e trava o ExtendScript**).

Também: os clipes passaram a se chamar "VMF n · texto" (`trackItem.name`), e remoção/substituição acham os gráficos por esse nome quando o registro se perde. Painel responsivo: largo = prévia à esquerda com a altura toda; alto = prévia em cima.

## 24/10 (2): legendas 5,6 s atrasadas

Depois da correção do quadro, "tá dando errado": as palavras entravam 5,6 s depois da fala. Causa: o painel mandava `inout: S.range === 'inout'`, mas o valor do seletor é `'io'`; com "Entre In e Out" o Premiere exportava a sequência inteira (a partir de 0) e o painel somava o In (5,64 s) a todas as palavras. A conferência `got > 0.5 × want` deixava passar com um aviso no console. Correções: flag certa; se o áudio exportado for maior que o trecho e do tamanho da sequência, o plugin recorta o trecho com ffmpeg (`-ss/-t`); se a duração ainda não bater em 0,75 s, erro claro em vez de legenda fora de sincronia. Cenário novo no e2e (`VMF_IO=5,12`, o Premiere simulado exporta tudo). No projeto do editor, corrigi `rangeStart` para 0 e reapliquei (86 palavras, V8–V11): "Mais uma" em 0,45 s, "o Brasil" em 61,7 s, batendo com os clipes de áudio.

## 24/10 (3): varredura

Pedido: "faz uma varredura e verifique se ainda tem erros". Conferido na sequência do editor: os 86 clipes batem um a um com os cartões revisados (nome, trilha, início e fim). Testes automáticos passando em 16:9, 9:16, 1:1, mixagem de reserva e In/Out. Correções preventivas:

- Trilha com clipes do editor é recusada pelo host e aparece desativada no seletor ("3 clipes seus — não dá"): o `importMGT` sobrescreveria o que está embaixo.
- Toda chamada que mexe na timeline leva o `seqId` do projeto; se o editor trocou de sequência no meio, o host recusa em vez de aplicar na sequência errada. O mesmo para a transcrição: o resultado fica guardado com a sequência de origem.
- `saveProject` capturava `S.seq.id` só na hora de disparar (400 ms depois): trocando de sequência nesse intervalo o registro ia para a sequência errada ou se perdia. Provável origem do `applied` perdido.
- Trilhas só com arquivos de áudio (mp3/wav…) ficam desmarcadas por padrão e aparecem como "música?".
- Filtro de palavras fora do VAD menos agressivo: só descarta palavra com confiança < 0,5 ou em silêncio ≥ 2 s (uma trilha sonora pode esconder fala do VAD).
- Legendas nativas palavra por palavra: deixa mínima de 60 ms.
- Detecção dos clipes do plugin unificada pelo nome ("VMF …") em todo o host.

Revisão independente do código (agente separado, 36 leituras, ~19 min) achou mais 10 pontos; corrigidos e cobertos pelo e2e:
- Sinal da antecipação (`timing.lead`) invertido entre prévia e gráficos nativos (prévia `+lead`, nativo `-lead`); legenda nativa palavra por palavra ignorava o lead.
- Trilha era validada depois de remover os gráficos anteriores: uma recusa deixava a timeline sem nada. Agora valida antes.
- Reaplicar no modo misto empilhava trilhas de legendas (a API não apaga trilha de legendas): agora desfaz a aplicação anterior antes, se o projeto não mudou; se mudou, avisa.
- Quando nenhum cartão vira gráfico, os gráficos anteriores não eram removidos.
- Falha no meio da aplicação deixava `applied` apontando para clipes já removidos; agora grava o que foi colocado (parcial).
- Re-transcrever perdia o `applied` (trilha padrão voltava para "Nova trilha" e as anteriores acumulavam).
- Substituição por posições gravadas falhava se o editor movesse um clipe: agora sempre pelo nome.
- Ver cartões depois de aplicar invalidava "Desfazer aplicação": o `setMute` da exportação de quadro gera passos de desfazer (medido: 2 por quadro). O host devolve o intervalo e o painel estende `applied.undoTo`.
- Pontuação solta no início virava cartão vazio; antecipação negativa podia dar início < 0; Esc nas configurações salvava.
- Confirmado no Premiere: `createCaptionTrack(item, start)` usa segundos; o mudo/desmudo de trilha entra no undo.
- Limpeza de `tmp/` (wav, png, json com mais de 3 dias) ao abrir.

## 26/10: "não está legendando o vídeo por completo"
Sequência C2148 (2160×3840, 73,8 s): a fala alterna entre A1, A2 e A3 (cortes escalonados). O painel transcrevia só a A1 → o WAV exportado tinha silêncio digital em 0–8, 21–55 e 66–74 s e o Whisper devolveu 41 palavras (22 cartões). O padrão já era "todas as trilhas audíveis", mas a marcação fixava no primeiro estado visto/salvo da sequência.
- `VMF_getSequenceInfo` devolve `spans` (clipes habilitados) por trilha de áudio.
- As marcas seguem a timeline enquanto o editor não mexer nelas (`S.tracksManual`, salvo no projeto); "voltar ao automático" desfaz a escolha manual.
- Nota sob as trilhas (`#trackNote`) + aviso laranja no status quando uma trilha desmarcada tem fala em trechos que as marcadas não cobrem (`uncovered()`).
- Com A1+A2+A3: 226 palavras, 105 cartões, 0,0–72,5 s, sem buracos. e2e novo: `VMF_SPLIT=1` (fala alternando A1/A3).

## 0.3.0 (03/11/2026) — missão de novembro, fase 1: não perder trabalho
Missão: `claude/vmf-legendas-missao-melhorias.md`. Regra nº 1: só testar no projeto próprio `~/Movies/Edicao/_TESTES_VMF_LEGENDAS/VMF_Legendas_TESTE.prproj`, com cópias leves (`media/teste_16x9.mp4`, `teste_9x16.mp4`, `teste_1x1.mp4`, de 60 s do C2186 a partir de 20 s; `musica_teste.wav`; `grafico_teste.png`), nunca nos projetos de trabalho (teste.prproj da pasta Edicao é de trabalho, apesar do nome).
- **Trecho (In/Out) não apaga o resto:** `apply()` detecta `rangePartial()` e manda `previous: {byName, spans:[[lo, hi]]}`; o host (`vmf_removeByName(seq, spans)`) só remove clipes "VMF …" que se sobrepõem ao trecho; os gráficos do trecho são cortados em `rangeEnd` (o hold do último cartão invadia o gráfico seguinte); o registro `applied.graphics.starts` mantém o que ficou fora. `#applyScopeHint` avisa no passo Aplicar.
- **Só um cartão:** `apply({only:[i]})` — botão ⇪ no cartão e "Aplicar só o cartão atual"; spans = [início, fim] do cartão; nomes dos clipes passam a usar o número do cartão na lista (`S.project.cards.indexOf`). No modo misto, cartão que vai para a trilha de legendas é recusado com explicação.
- **Sequência duplicada:** `VMF_scanGraphics` lista os clipes do plugin; em `refreshSeq` (sequência mudou) `checkStrayGraphics` compara com o registro e, se houver clipes fora dele, procura em `store.listProjects()` um projeto cujo registro bata (≥ 70% dos inícios, em décimos) → faixa `#seqNote` no cabeçalho: "Usar a revisão de X" (clona o projeto com `applied` adotado: track/lanes/starts dos clipes), "Só registrar" ou "Remover". A causa provável da legenda dobrada antes: o registro por sequência não existia na cópia e o editor transcrevia de novo; aplicar com `previous byName` deveria substituir — a ser confirmado no projeto de teste (sequência duplicada de verdade).
- **Versão visível:** `VERSION`/`VERSION_DATE` em app.js → `#verTag`; manifest 0.3.0; `CHANGELOG.md` no pacote; instaladores (Mac e Windows) mostram a versão nova e a instalada.
- e2e: `phase1()` no cenário genérico (um cartão, trecho 8–13 s com clipes de fora intactos e último gráfico parando em 13,00 s, sequência duplicada reconhecida e aplicada sem dobrar).
- Descoberta no caminho: o gráfico de um cartão podia invadir 1 quadro do seguinte quando os dois entravam em momentos diferentes (o `importMGT` é uma edição de sobrescrever; o início arredonda para o quadro mais próximo e a duração não). Agora início e fim caem na grade de quadros (`startSnap`/`endSnap`) e a duração do .mogrt também; o host devolve `removedStarts` e o painel poda o registro só do que saiu de fato.
- **Demonstração no Premiere (03/11, projeto de teste `~/Movies/Edicao/_TESTES_VMF_LEGENDAS.prproj`, criado pelo editor; T1–T6 montadas por `tools/mac/setup_teste.jsx`):**
  - T1 inteira: 82 gráficos em V4–V8. In 20 / Out 30 + "Entre In e Out": 7 cartões; aplicar → "Só o trecho 00:20–00:30": 62 clipes de fora **idênticos** (nome, início, fim), 20 de dentro trocados por 26; quadros em 35 s e 50 s com 0 pixels diferentes, 25 s com o texto novo.
  - ⇪ num cartão ("SÓ ESTE quebram por falta"): saíram os 3 clipes dele, entraram 5; os outros 85 intactos.
  - `T1.clone()` → "Cópia de T1 16x9": faixa "79 gráficos do plugin (V4–V8) que não estão no registro — parece uma cópia de T1"; "Usar a revisão" copiou os 28 cartões e registrou os 79; aplicar → 79 clipes (não 158).
  - Cabeçalho: "v0.3.0 · 03/11/2026". Backup da 0.2 instalada em `~/Downloads/VMF Legendas/backup_0.2.x_…`.
  - Observação para a fase 4: no 16:9 de teste a legenda cai na boca (y 0,5–0,6).

## 0.3.5 (03/12/2026) — Fino batido na referência: composição, espaçamento e a subida lenta
Pedido do VMF (03/12, 05:40): "o espaçamento entre as letras, entre as linhas… tem que ser batido isso aí em questão de quantidade de linhas, se é só 2, se é só 3… o design de composição das letras". Medido linha a linha com uma **sonda sem Premiere** (`tools/e2e/probe.html` + `probe_main.js`: transcrição com tempos → geometria por linha + quadros do plugin sobre os frames da referência). Medidas no estudo `claude/vmf-legendas-referencia-fino-2026-12-03.md`. Feita no contêiner, Mac na ponte mas Premiere/painel não abertos: **não demonstrada no Premiere**. Pacote `VMF_Legendas_v0.3.5.zip` (+ instaladores).
- **Composição** (cards.js): `goodComp` passa a olhar a frase-chave inteira (antes rejeitava "que decide"/"um lead"/"mais barato" porque a palavrinha antes do destaque ficava "solta"); opções novas `emphasis.maxWindow` (8), `maxBefore` (3), `maxAfter` (3), `tailOnlyAtEnd` (a cauda só existe quando a frase-chave não fecha a frase; a pontuação penaliza o comprimento até a frase-chave e dá +0,2 para fechar nela); regra do intensificador no fim ("bem mais", "pior ainda" viram a frase-chave); `chunking.mergeMax 3` (linhas simples não se juntam além de 3 palavras), `maxWords 3 / maxChars 19 / minShow 0,4`. Na transcrição da referência saem **as mesmas 6 composições** ("Pô, mandei mensagem / **há 10 minutos**", "e ninguém me / **responde**", "Responder / **um lead**", "demora / **bem mais**", "O empresário / **que decide**", "Tem que ser / **mais barato** / do que isso"); diferenças que ficaram: "pior ainda" (referência só em serifa) e "vende para / empresas" (dois cartões na referência).
- **Espaçamento** (template + layout.js): base 0,073 W (sans 79 px, tracking −0,02 em: "Pô, mandei mensagem" 780 px vs 766 na referência), serifa 1,55× (122 px), **cauda 1,25×** (novo: `roles.small.afterBig`, linha sans depois da linha de destaque), **linha simples 0,86×** (68 px, base a 0,707 H — a referência usa corpo menor nos cartões de 1 linha); entrelinha `pitch 0.5 / descShare 0 / minGap 0.04` (a ascendente da linha que entra encosta na base da de cima: sans → serifa ≈ 90 px com Didot) e **`layout.gapAfterBig 0.16`** (serifa → cauda 94 px, como medido); `stackAlign center` (linhas centradas uma na outra, como em 5 das 6 composições); y 0,69.
- **Subida lenta** (novo `animation.hold {type:"rise", amount 0.03, tau 0.8, only:"emphasis"}`): medido quadro a quadro, o bloco de 2–3 linhas sobe ≈ 0,03 H ao longo da vida do cartão, desacelerando (exponencial, τ 0,8 s); as linhas simples ficam paradas. render.js `holdRise` (translação do bloco na prévia; `isStatic` sabe que o bloco se move até assentar); native.js `lifeKeys` grava Posição a cada 2 quadros até 4τ (o gráfico de uma palavra que começa depois entra na curva onde o bloco já está: `sp.sinceCard`, `sp.emphasis` vindos do app.js); app.js liga os life keys também para `hold.amount > 0` e descreve "Subida lenta das composições" no resumo.
- **Pontuação "final"** (`text.stripPunctuation: "final"`): `lineMarkup`/`composeAccent` tiram só o `.!?…;:` que fecha a linha; a vírgula fica. Os outros modelos (`true`) seguem iguais.
- **Sonda:** `tools/e2e/probe.html` ganhou `spec.patch` (sobrepor chaves do template só na sonda — no contêiner o fontconfig troca "Helvetica Neue" por Inter e a largura saía 6 % maior; com `fonts.sans.source: "file"` mede com a Heros embutida). `probe_main.js` renderiza os quadros 0,2 s antes do fim do cartão (fora do fade de saída).
- **Testes:** cenário `fino` com **32 checagens** (`tools/e2e/fixtures/fino_ref_words.json` = transcrição da referência com tempos: as 6 composições, ≤ 3 linhas e ≤ 3 palavras por linha, vírgula/ponto; geometria do cartão de 3 linhas 1/1,55/1,25, centradas, entrelinha serifa → cauda 0,77; linhas centradas e bloco centrado; subida na prévia (21 px da prévia em 1 s, linha simples parada) e nas chaves de Posição do .mogrt (Δ esperado pela exponencial, x fixo, chave a cada 2 quadros); opacidade 0 → 100 em 3 quadros / 100 → 0 nos 2 últimos sem Escala; fontes, sombra, desfazer). Regressão completa: **13 cenários OK** (export 74, mixdown 72, io 7, split 82, finch 19, editorial 15, relevo 32, acende 28, fino 32, bounce 25, write 21, slide 22, box 26 com o Bold Title real) + `host_mock`, `node_side` e `update` OK. Pacote (com `probe.html` e `fixtures/fino_ref_words.json` em `ferramentas-dev/e2e`) copiado para `~/Downloads/VMF Legendas/pacotes/` (0.3.5 + instaladores).

## 0.3.4 (03/12/2026) — modelo "Fino": pequeno, centrado, palavra por palavra em fade
Pedido do VMF (03/12, 00:42): "Modelo de legenda", com um reel vertical a 30 fps (empresário falando de leads, com motion da edição). Estudo em `claude/vmf-legendas-referencia-fino-2026-12-03.md`. Feita no contêiner, Mac fora da ponte: **não demonstrada no Premiere**. Pacote `VMF_Legendas_v0.3.4.zip` (+ instaladores).
- **Modelo "Fino"** (`templates/fino-01`, nome provisório): base 0,065 W no vertical (y 0,64), `sans` = HelveticaNeue-Medium (prévia: Helvetica Neue do sistema ou TeX Gyre Heros Regular + `embolden 0.012`), `big` = Didot Italic 1,32× (sem `fit`), `serif` inline 1,15; `firstLineAlign/stackAlign left` com bloco `align center` (controle `layout.stackAlign`); `pitch 1.05`; sombra 55/50/1/3; `animation.in fade 0,1 s` + `reveal word`, `out fade 0,067 s`; `native.animation.scaleFrom: 100` (só fade, sem crescer); `text.stripPunctuation: false` (a referência mantém vírgulas e pontos); chunking 4 palavras / 20 caracteres.
- **`emphasis.bigPhrase`** em cards.js (`bigSpan`): a linha de destaque absorve até 2 palavras-cola antes (`GLUE_BEFORE`: artigos, preposições, "mais/menos/bem/tão/pior/melhor", "que/não/já/só", possessivos, números) e 1 depois (`GLUE_AFTER`: "ainda/mesmo/demais/também/…"); se a cauda é "cola + palavra forte" com pontuação ≥ a do destaque − 0,5, a forte vira o destaque e a cola vai junto. `composeStack` passa a escrever `**frase**` com `lineMarkup`.
- **`scaleFrom: 100`** = entrada só em fade: `nativeEntrance` dá pop de 1,0 (invisível), `lifeKeys` não grava Escala; os modelos antigos (scaleFrom 0 → 96) seguem iguais.
- **Testes:** cenário `fino` (24 checagens: composições, regra das palavras coladas na frase da referência ("**há 10 minutos**", "me / **responde**"), linhas alinhadas à esquerda e bloco centrado, serifa 1,32×, fontes, sombra, gráficos começando na vez de cada palavra, chaves de opacidade `[0:0, 3q:100, D−2q:100, D:0]` sem posição/escala, prévia (palavra ausente → fade em 3 quadros; saída), desfazer). `run_all.sh` agora apaga `reveal/mode/track` do settings.json entre cenários (a preferência "Frase inteira" de um cenário vazava para o seguinte). 12 cenários OK. Com o Mac de volta à ponte (03/12, 01:00), o Basic Title e o Bold Title reais do Premiere 2026 foram copiados de novo para o contêiner e fino/acende/relevo/**box** (Caixa, 26 checagens)/export passaram com eles. Pacote copiado para `~/Downloads/VMF Legendas/pacotes/VMF_Legendas_v0.3.4.zip` (+ instaladores "0.3.4"); os dois comandos da ponte de desenvolvimento que estavam na fila desde 18/11 foram arquivados (`dev/*.stale.json`) — o painel não foi aberto desde então.
- **Na referência, mas não no plugin:** o bloco sobe meia linha quando ganha uma linha; texto preto sobre fundo claro; a posição varia por cartão.

## 0.3.3 (28/11/2026) — modelo "Acende": as palavras acendem quando são faladas
Pedido do VMF (27/11, 21:38): "Estilo de legenda nova", com um reel vertical a 24 fps (entrevista no sofá, em português). Estudo em `claude/vmf-legendas-referencia-acende-2026-11-27.md`. Também feita no contêiner, Mac fora da ponte: **não demonstrada no Premiere**. Pacote `VMF_Legendas_v0.3.3.zip` (+ instaladores).
- **Modelo "Acende"** (`templates/acende-01`, nome provisório): uma linha de 1–3 palavras centralizada em Helvetica Neue Bold branca (base 0,087 W no vertical, y 0,55), `lineAlign center`, sem composições em pilha; papel `serif` = Didot Italic 1,14× em coral #EC9A72 (`roles.serif.gradient ["#EEC48E", "#F2735A"]` só na prévia) com brilho da própria cor (`native.shadowRoles.serif`: colorFromFill 1, opacidade 70, suavidade 60, deslocamento 0); sombra preta suave a 45 % nas outras palavras; `native.splitWords`; saída em fade de 2 quadros (0,083 s).
- **Entrada "Acende por palavra"** (`lit` em entrance.js, 6ª opção de "Entrada das letras"): `together: true` (os gráficos de todas as palavras começam com o cartão; `plan()` usa o tempo da palavra como base mesmo em "Frase inteira" e `wordSpecs` passa `delay = at − card.start`), `dim 0.3`, acende em 2 quadros, `lineFadeFrames 1`, `flash #FFC8A4` (lampejo só na prévia: `Renderer.flashFill` troca o sprite por um da cor misturada). Nativo: só opacidade — 0 → 30 num quadro, 30 até a vez, 100 em 2 quadros; sem efeitos de clipe. `segState` deixa a peça visível (apagada) antes da vez quando o preset é `together`.
- **`emphasis.style: "accent"`** em cards.js (`accentLine`/`composeAccent`): a palavra mais forte da linha (não stop word, ≥ 3 letras, `scoreWord` ≥ `minScore` 4,4, dourada ganha +3) vira `*acento*`, respeitando `every` (1 s); nada de tamanho nem pilha; `mergeShortCards` recompõe com o mesmo estilo.
- Motor: `shadowOf` e `previewShadows` agora resolvem sombra por papel (`native.shadowRoles`), além do `shadowBig`; `buildSprite` pinta degradê por papel (`roles.<papel>.gradient`) quando a palavra não tem cor própria.
- **Testes:** cenário `acende` (28 checagens: linhas curtas, 10/17 com acento, centralização (na largura da prévia, que trabalha a 720×1280 para 1080×1920), um gráfico por palavra do início ao fim do cartão, atraso contado do início do cartão, brilho do acento, prévia quadro a quadro (apagada 77/255 antes, 255 depois; fade de entrada e de saída), gráficos começando juntos em trilhas distintas, chaves de opacidade `[0:0, 1q:30, d:30, d+2q:100, D−2q:100, D:0]`, acento coral Didot com brilho, nenhum efeito de clipe, desfazer); os outros 10 cenários continuam passando (`run_all.sh`: 11 ok; box pulado sem o Bold Title).
- **Na referência, mas não no plugin:** a posição da legenda varia por cartão e o texto acompanha o zoom da edição (punch-in): é uma camada de ajuste da edição, não a legenda.

## 0.3.2 (27/11/2026) — modelo "Relevo" e animações da referência "Mía"
Pedido do VMF (27/11, 04:01): "Estilo de legenda e animotions", com um anúncio vertical em espanhol (1080×1920, 30 fps, 26,9 s; produto "Mía"/WhatsApp). Estudo em `claude/vmf-legendas-referencia-mia-2026-11-27.md`. Feito no contêiner com o Mac fora da ponte: **ainda não demonstrada no Premiere** (pendente, como a 0.3.1). Pacote: `VMF_Legendas_v0.3.2.zip` (+ `Instalar VMF Legendas (Mac).zip` e `(Windows).exe`).
- **Modelo "Relevo"** (`templates/relevo-01`, nome provisório — o VMF pode renomear): Poppins embutida (Medium/Bold/Black, OFL) com chaves de fonte `sans`/`serif`/`black`; contexto `small` 0,65 × base (base 0,1 W no vertical → ~70 px), palavra-chave `big` em Poppins Black **caixa alta** (`roles.big.case: "upper"`), `fit` {others 1,05, target 5, min 1,6, max 2,8, maxWidth 8} (ESTO sai com ~227 px = a referência), cor `roles.big.fill` #F7882E; acento `serif` = Poppins Bold na mesma cor; `firstLineAlign: left`, `stackAlign: right`, `pitch` 0,74; bloco centrado em y 0,72 (vertical), 0,70 (16:9), 0,68 (1:1).
- **Relevo 3D** = sombra do texto do Premiere, dura (`native.shadowBig`: `colorFromFill` 0,52, `offsetEm` 0,055, ângulo 225° = baixo-esquerda, blur 0); como a sombra é uma por gráfico, `native.splitWords: true` faz um gráfico por palavra mesmo em "Frase inteira" (`shadowOf` em native.js escolhe a sombra por papel; `effects.shadowBig` em render.js desenha o mesmo na prévia e nas miniaturas).
- **Entrada "Deslize com rastro"** (`slideblur` em entrance.js, 5ª opção de "Entrada das letras" para qualquer modelo): dx −0,35 em → 0 em 3 quadros (easeOutCubic), opacidade 35 → 85 → 100, rastro = Desfoque direcional a **90°** com comprimento = 1,1 × o deslocamento do quadro; 1 quadro entre palavras. Prévia: `dx`/`mblurX`/`alpha` no estado da entrada (cópias deslocadas em x).
- **Zoom de espera** (`animation.hold {type: zoom, rate 0.02, max 0.08}`) e **saída em fade** (`animation.out {fade, 0.1 s}`) agora nativos: `native.lifeKeys(tpl, spec, nk, D, fps, anim)` junta entrada (preset ou fade/subida/crescimento do modelo), espera (Escala 100 → 100·(1+z) e Posição = C + (P − C)·z, 2 chaves lineares, para o bloco crescer em torno do centro `lay.center`) e saída (opacidade 100 em D − 3 quadros, 0 em D) numa lista por parâmetro; `mogrt.js` grava `keys.scale`. Os modelos antigos sem espera/saída continuam no caminho `fadeIn` de sempre (regressão intacta). A prévia aplica `holdZoom` como transformação do cartão inteiro.
- **Cor por palavra:** `card.wordFx[i].color` (layout.js aplica em `seg.fill`; nativo usa `seg.fill` e o relevo escurece essa cor); barra da palavra com 6 cores + `input type=color` (`#wordColors`, `setWordColor`, histórico "cor"); `VMF.app.selectWord/setWordColor` exportados para testes.
- **Fonte Poppins:** `native.fontFiles` + `native.fontFamily`; `js/node/fonts.js` (pasta de fontes do usuário por sistema, `missing`, `install` com `reg add` no Windows); aviso `#tplFontNote` no Estilo com botão "Instalar Poppins agora" quando a família não é detectada pelo canvas; `instalar_core.sh` (`vmf_install_fonts`, env `VMF_FONT_DIR`) e `instalar_windows.ps1` copiam as TTF dos modelos (menos a TeX Gyre Heros) nas instalações. O Premiere só lê fontes ao abrir.
- **Limites (texto nativo):** degradê/textura dentro das letras e o brilho que varre a palavra-chave não existem — fica cor chapada. Na referência o contexto às vezes sai antes da palavra-chave; no plugin o cartão sai junto.
- **Testes:** o contêiner foi trocado e as cópias do Basic/Bold Title sumiram dos uploads → `tools/e2e/make_fixture.js` gera um "Basic Title" de teste com a estrutura que o mogrt.js lê (Source Text base64 + BinaryHash, Posição/Escala/Opacidade da camada, 3 FrameRect); `main.js` usa o original quando existe. `tools/e2e/run_all.sh` roda tudo: export 74, mixdown 72, io 7, split 82, finch 19, editorial 15, **relevo 32** (novo), bounce 25, write 21, slide 22 checagens OK; **box** precisa do Bold Title real (pulado fora do Mac). `update.test.js` e `host_mock.test.js` OK. Pacote aberto e conferido: bits de execução, versão, fontes, `update.inspect`, `vmf_install` em modo de teste copiando as 3 fontes.
- **A calibrar no Premiere real (junto com a 0.3.1):** ponto de ancoragem da camada de texto do Basic Title (a Escala deve crescer a partir do canto esquerdo da base da palavra — se for o centro do quadro, trocar a conta de `lifeKeys`), direção do Desfoque direcional (90° = horizontal?) e a escala do comprimento, e a Poppins sendo achada pelo Premiere depois de instalada em `~/Library/Fonts`.

## 0.3.1 (17–18/11/2026) — entradas das letras, instalador com dois cliques, atualização pelo .zip
Pedidos do VMF: "quero esses efeitos de intro de letras" (post do Instagram @artzenmedia "5 text effects", Premiere 2027, carrossel de 12 vídeos baixado com o yt-dlp da pasta VMF Ferramentas e lido quadro a quadro) e "cria um instalador para uma instalação facilitada do plugin". Ainda **não demonstrada no Premiere** (pendente: projeto de teste aberto + OK para copiar o painel; os arquivos estão em `~/Downloads/VMF Legendas/v031`, o pacote em `~/Downloads/VMF Legendas/pacotes/VMF_Legendas_v0.3.1.zip`, os scripts de calibração em `_dev/calib_entradas*`).
- **"Entrada das letras"** no Estilo, para qualquer template (`js/core/entrance.js` tem as medidas; a prévia e os gráficos usam o mesmo plano): **Quique** (sobe de 1,3 em abaixo com desfoque de movimento, passa do lugar em −0,3 e assenta em 14 quadros — curva medida na referência; 5 quadros entre palavras), **Escrita** (varredura da esquerda com começo devagar, 0,9 largura de quadro/s, 0,25–0,45 s, no máximo metade do cartão), **Subida por palavra** (0,6 em em 0,2 s, easeOutQuart, sem esmaecer, 0,1 s entre palavras), **Caixa piscante** (retângulo cheio nos quadros 1 e 3, palavra no 2 e do 4 em diante; 5 quadros entre palavras). As três por palavra viram um gráfico por palavra (trilhas empilhadas), como "Palavra por palavra".
- **No Premiere:** quadros-chave gravados no .mogrt a partir de **3600 s − 1 quadro** (`clock(fps)`: um gráfico começa um quadro antes de 3600 s, então as chaves caem exatamente nos quadros); palavra que entra depois fica com opacidade 0 até a sua vez. Quique leva ainda "Desfoque direcional (herdado)" (AE.ADBE Motion Blur: direção 0, comprimento por quadro) e Escrita a "Abertura linear (herdada)" (AE.ADBE Linear Wipe: conclusão por quadro, ângulo 90, suavização), pelo mesmo caminho QE do desfoque do Finch (`vmf_fxIn`, efeitos achados pelo nome traduzido, preferindo os "(herdado)"; propriedades pela posição conferida pelo nome). **Caixa** usa o "Bold Title.mogrt" do Premiere (Titles/; igual no 2026 e no 2027) como base (`BoxBase`): fica a 1ª camada de texto + a camada de forma (`AE.ADBE Shape`: caminho binário = int32 versão 2, int32 nº de vértices, 7 floats por vértice, byte "fechado"; aparência em JSON como o texto; posição normalizada = canto da caixa — **a conferir no Premiere**), o 2º texto e o desfoque do original são removidos da cadeia; opacidade das duas camadas por quadro. `findBaseMogrt` agora prefere o Premiere que está rodando (há um 2027 instalado ao lado do 2026).
- Lição do caminho: `device_commit_files` reaproveita o conteúdo antigo quando o `stagedPath` se repete — sempre um `deploy_vN` novo. E as pastas de saída (`/mnt/user-data/outputs`) não guardam o bit de execução: o pacote tem que ser montado no diretório de trabalho (senão o `.command` e o app chegam sem permissão de execução).
- **Instalador com dois cliques:** `Instalar VMF Legendas.app` (bundle cujo executável é um script bash: janelas pelo osascript, etapas nas notificações, log em `~/Library/Application Support/VMF Legendas/instalacao.log`, pede para fechar o Premiere, oferece `xcode-select --install` se não houver Python, botão "Abrir o Premiere" no fim; leva o plugin dentro de `Contents/Resources`; ícone gerado por `tools/make_icon.py`); `Instalar VMF Legendas.bat` no Windows. Os passos vivem em `installer/mac/instalar_core.sh` (usado também pelo `instalar_mac.command`). Gatekeeper: o app não é assinado — na 1ª abertura o macOS 15 pede Ajustes > Privacidade e Segurança > "Abrir Mesmo Assim" (13/14: botão direito > Abrir); só assinatura + notarização com conta Apple Developer (US$ 99/ano) tira isso.
- **Atualizar pelo .zip…** (Configurações): `js/node/update.js` acha a pasta `com.vmf.legendas` dentro do pacote, desempacota em `tmp/`, guarda a versão atual em `…/VMF Legendas/backup/<versão>_<data>`, põe a nova no lugar (mantendo `dev.json`), instala `worker/requirements.txt` em segundo plano e recarrega o painel. Teste: `tools/tests/update.test.js`.
- Estudo das referências do Pinterest (18/11): `claude/vmf-legendas-referencias-pinterest-2026-11.md` — 6 famílias de legenda e a lista do que falta no plugin (cor da palavra-chave, template Caps impacto, cartão de tela cheia, Mínima, Corte de podcast).

## 29/10: revisão por palavra, desfazer no plugin, sem cartões-relâmpago, template "Editorial", transcrição sem pular
Pedidos do editor (29/10): prévia mostrar a composição pronta sem dar play; marcar palavra (grande/serifa/menor) sem digitar asteriscos; Ctrl+Z desfazendo no plugin e não na timeline; tamanho e posição por palavra; miniaturas do Estilo animadas; cartões de 2–3 letras passando rápido demais; e trechos pulados na transcrição (2,08→4,52 s em "ANTES DE EXPANDIR").
- Prévia em repouso: `restTime(c)` = fim do cartão (todas as palavras, entrada concluída); ▶ mostra a entrada; ao parar volta ao repouso.
- Palavra: clique na prévia (`hitWord` com layout perWord) → barra `#wordTools` (Normal/Grande/Serifa/Pequena, A−/A+, ↺); `text.js` ganhou `flatten/unflatten/setWordRole/setWordScale/wordInfo`; posição por palavra em `card.wordFx[i] = {dx, dy}` (Shift + arrastar, Shift + setas), aplicada em `layout.js` (força split por palavra) e no Premiere via `wordSpecs(c, lead, {together: true})` (um gráfico por palavra mesmo em "Frase inteira").
- Histórico `Hist` (80 passos, edições do mesmo tipo em 900 ms viram um passo): ↶ ↷, Ctrl/Cmd+Z e Shift+…; no CEP o painel registra interesse nas teclas via `window.__adobe_cep__.registerKeyEventsInterest` (o CSInterface.js empacotado é antigo e não tem o método).
- Miniaturas do Estilo: renderer por template, frase de exemplo animada em loop (24 fps, só com a aba Estilo visível), no formato da sequência.
- Cartões-relâmpago: `chunking.minShow` (0,7 s) — penalidade no DP do `chunk()` pelo tempo em tela (até a próxima palavra), `mergeShort` nos chunks e `mergeShortCards` nos cartões (conjunção vai com o seguinte, vírgula com o anterior, nunca atravessa fim de frase); frases só quebram em vírgula se houver pausa ≥ 0,12 s. Na transcrição real de "ANTES DE EXPANDIR": 50 cartões, nenhum abaixo de 0,5 s (antes 76 com 20 abaixo).
- Transcrição sem pular: (1) diálogo antes de transcrever quando uma trilha desmarcada tem áudio descoberto ("Incluir A2 e transcrever" é o padrão) — as duas vezes em que "pulou" (C2148 e ANTES DE EXPANDIR) a voz alternava A1/A2 e a A2 estava desmarcada; (2) no worker, `find_holes` (VAD × palavras) → 2ª passada por trecho sem filtros de silêncio; (3) 3ª passada com faster-whisper na CPU (modelo já em disco) no que sobrar; (4) `holes` e `speech` voltam no JSON e a aba Revisar mostra o aviso com os segundos; (5) `media.silentSpans` detecta silêncio digital no WAV onde uma trilha marcada tem clipe (clipe mudo/volume -∞) e avisa.
- Template "Editorial" (referência @editclass.ai, 16:9): composição empilhada numa cor (#C7161F), contexto Helvetica Neue Bold à direita (`layout.firstLineAlign`), palavra-chave em Didot Italic 2,6×, cauda à direita, fade + desfoque leve por linha, sem sombra.

## Template "Finch" (28/10/2026)
Pedido: "adicione esse estilo de legenda" com uma gravação de tela (stories do @thiagofinch); o nome é "Finch". Medido nos quadros:
- Uma linha centralizada a ~54% da altura, Helvetica Neue Bold branca, tracking justo; contexto pequeno (≈0,56 do grande) + palavra-chave e fim da frase grandes, na mesma base ("isso primeiro **vai sair**", "Resultado **é individual**"). Frases curtas todas grandes ("foi isso"). Dourado #D6BF72 em valores e palavras fortes ("tangível", "R$500.000"); "R$500.000 / de reais" empilhado (não reproduzido: Finch é sempre uma linha).
- Entrada palavra por palavra saindo do desfoque (~0,2 s, 3–4 quadros a 20 fps), sem subir.
Implementação:
- `emphasis.style: "inline"` em cards.js: `composeInline` (contexto + `**cauda**`), `inlineLine` dá destaque a toda linha com 2+ palavras (melhor das 3 últimas, nunca stop word); `goldNumbers` e `gold[]` viram `*palavra*` (papel `serif`, que o template redefine como sans bold dourado).
- layout.js: `wordGapBase: "max"` (espaço entre palavra pequena e grande proporcional à grande) e `accentIsBig` (papel serif conta como destaque → contexto pequeno).
- Desfoque nativo: `native.animation.blur` (sigma px a 1080) → o host adiciona "Desfoque Gaussiano (herdado)" (AE.ADBE Gaussian Blur 2) pelo QE (`qeTrack.getItemAt(j).addVideoEffect(qe.project.getVideoEffectByName(nome))`, nome achado na lista `getVideoEffectList()` por /gauss/ + /herdado|legacy/) e grava 3 quadros-chave em `Blurriness` em **tempo de fonte** (inPoint 3599,97 s + t — em tempo de sequência não funciona), B → 0,3B (40%) → 0. Medido: Blurriness 60 ≈ sigma 16 px a 1080 ⇒ B = 3,75 × sigma. ~165 ms por gráfico (226 gráficos em 37 s). Premiere 2026 em PT: o "Desfoque gaussiano" novo é AE.Impact_Blur_FX com parâmetros diferentes; só o herdado serve.
- Prévia: `animation.in.type: "blur"` com o mesmo sigma; `previewLikePremiere` mantém o desfoque quando `native.animation.blur` > 0 (sem pop/escala).
- e2e: `VMF_TPL=finch-01` (mock com `getVideoTrackAt`, `getVideoEffectList`, `addVideoEffect` criando o componente). Conferido no Premiere na sequência VMF_teste_dourado (th, 1080×1920) com a fala do C2148.

## Template "Manchete" (21/10/2026)

**Referências:** "seja um franqueado GOX", "Se eu entro, é para vencer.", "ela vira só mais um enfeite.", "Sua marca está falando", "Boca fechada, resultado na mão.".

| Item | Valor |
|---|---|
| Composição | centralizada; 16:9 em y = 72%, 9:16 em y = 64% |
| Entrelinha | base a base = 0,95 × corpo da linha que entra, sem deixar encostar |
| Frase-chave (`big`) | Helvetica Neue Bold, branca, 1,45–1,7× o corpo base, tracking −0,035 em |
| Linha de contexto (`small`) | Helvetica Neue Medium, 0,62×, cinza claro `#D2D2D2` |
| Acento (`serif`) | Didot Italic |
| Sombra | força 140, suavidade 70, espessura 4, 3 px para baixo |

## Template 01 — medidas da referência (1080p)

**Tipografia**
- Sans: grotesca bold estilo Helvetica (Neue). No Premiere entra a Helvetica Neue Bold do sistema; na prévia antiga era TeX Gyre Heros Bold, engrossada em 0,018 em.
  - Normal: 80 px. Destaque: 1,4–1,75×. Linhas menores: 0,9×.
- Serifa: Didot Italic no Premiere (Playfair Display Italic na prévia antiga).

**Entrelinha:** linhas coladas, como na referência ("No dia / que você estiver / cansado" quase se tocam). A linha seguinte fica alinhada à direita.

**Posição:** bloco à esquerda em x = 20%, centro vertical (16:9). No 9:16 e no 1:1: x = 9%, y = 60%.

**Efeitos:** a franja cromática e o desfoque da referência não existem no texto nativo. No Premiere entra branco com sombra escura justa: força 160, suavidade 50, espessura 6, 2 px para baixo.

## Decisões de arquitetura

- **CEP + ExtendScript, não UXP.** Em out/2026 a UXP do Premiere tem transcrição (`Transcript`), mas não cria trilha de legendas nem muda o texto de um gráfico por script, e não roda programas locais. O motor (`js/core`) é independente.
- **0.2: texto nativo em vez de clipe renderizado.** O editor precisa editar no Premiere, desfazer e não esperar render. Perde-se a franja e o desfoque; ganha-se edição, Ctrl+Z e ~0,2 s por gráfico.
- **Templates = pasta com `template.json` + fontes + bloco `native`** (fontes por nome PostScript). Entram sem reconstruir o plugin; a pasta compartilhada pode ser do Drive da equipe. Desde a 0.3.2 um template pode embutir a própria fonte para o Premiere (`native.fontFiles`, licença OFL): o instalador e o painel a colocam nas fontes do usuário.
- **Áudio:** o próprio Premiere exporta o áudio das trilhas marcadas (`exportAsMediaDirect` + preset WAV), com cortes, velocidades e aninhadas como na timeline. A mixagem própria com ffmpeg é reserva.

## Histórico do teste no Premiere real

- **21/10, 0.1:** a transcrição saiu 3 s adiantada e sem a A2. Corrigido com o áudio exportado pelo Premiere e com todas as trilhas audíveis marcadas por padrão (detalhes na versão anterior desta página).
- **21/10, 0.2:**
  - Gráficos nativos com design na sequência de teste "VMF_teste_sem_legenda" (projeto "th").
  - Trilha de legendas nativa criada; "Desfazer aplicação" testado (8 passos).
  - Entrelinha e alinhamento por linha corrigidos e conferidos contra a prévia.
  - Transcrição na GPU testada.
  - Sombra recalibrada depois do feedback "falta sombra". Força, suavidade e espessura viraram ajustes no passo Estilo, e a prévia desenha a mesma sombra.

## Como instalar e atualizar o painel

- Primeira vez: `Instalar VMF Legendas.app` (Mac) ou `Instalar VMF Legendas (Windows).exe` / `.bat` (Windows) do pacote `VMF_Legendas_vX.zip` (gerado por `tools/package.sh`). Reserva: `instalar_mac.command` / `instalar_windows.ps1`. Desde a 0.3.2 os instaladores também colocam as fontes dos modelos (Poppins) nas fontes do usuário.
- Versões seguintes: no painel, Configurações > "Atualizar pelo .zip…" com o pacote novo (a versão atual vai para `~/Library/Application Support/VMF Legendas/backup/`). A atualização pelo .zip não instala fontes: o Estilo avisa e oferece o botão quando faltar.
- Em desenvolvimento, o painel do Mac do VMF tem a ponte `dev.json` (`~/Downloads/VMF Legendas/dev/`), que o instalador e a atualização preservam.
- Ambiente de desenvolvimento (contêiner): repositório em `/home/claude/vmf-legendas` (recuperável do zip do pacote: `com.vmf.legendas` = `extension/`, `ferramentas-dev/` = `tools/` + `installer/`); e2e com `npm i electron@33` em `/home/claude/e2e`, `faster-whisper` + `Systran/faster-whisper-small` em `/home/claude/vendor/whisper-small` (settings.json `model`), `nsis` e `xvfb` do apt; `tools/e2e/run_all.sh` roda os cenários.

## Pendências

- Demonstrar a 0.3.1 à 0.3.5 no projeto de teste (quando o Mac voltar à ponte): calibrar a camada de forma da Caixa, o ângulo da Abertura linear, o Desfoque direcional (0° e 90°, escala do comprimento), o ponto de ancoragem da Escala do texto (zoom de espera do Relevo), a Poppins instalada e, no Fino, a entrelinha com a Didot real (≈ 90 px sans → serifa) e a subida lenta (Posição com quadros-chave); quadros antes/depois; depois o OK do VMF para o editor instalar.
- O VMF confirmar os nomes dos modelos "Relevo", "Acende" e "Fino" (provisórios) e as cores padrão (laranja; coral).
- O VMF escolher o que entra do estudo do Pinterest (`claude/vmf-legendas-referencias-pinterest-2026-11.md`).
- Fases 2–5 da missão de novembro (`claude/vmf-legendas-missao-melhorias.md`).
- A trilha de legendas nativa entra com o estilo padrão do Premiere. O script não estiliza; um estilo de trilha salvo pelo editor resolve.
- Windows não testado (o `.exe` compila; o `.ps1` novo instala fontes por registro HKCU).
- Destaques automáticos são heurísticos. Dá para ligar uma opção de IA (Claude) para escolher destaques, se a equipe quiser.
