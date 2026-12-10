# O PORTA-MALAS — série até o GTA 6 (Jon Vlogs)

**Tratamento do Ep.1 (para aprovação):** https://claude.ai/code/artifact/2255b610-bd52-4c44-a8b4-6f1448fefa59
Republicar no mesmo path atualiza a mesma URL. Status: aguardando aprovação antes de escrever os prompts Seedance.

Produtor: Eduardo. Autorização de imagem do Jon Vlogs: **confirmada**. Demais convidados: pendente (Coringa urgente — Ep.2).

## DECISÕES DE TOM (erros já cometidos — não repetir)
- **Nada de piada escrita.** Versão com piadas montadas (pegadinha da produção, chat zoando, doações, garrafa de "EMERGÊNCIA") foi **rejeitada** — "piadinha boba". A graça sai do contraste entre o absurdo e a filmagem séria.
- **A meta NÃO é dinheiro** (eles são milionários). É **500 mil pessoas ao vivo**. E ela é o **motor da burrice**: bate no meio da perseguição e é por isso que ele abre a tampa pra filmar a polícia.
- **O chat reage, não faz piada.** Minúsculo, sem pontuação, com erro, atrasado.

## REGRA DA ABERTURA
**Os cinco primeiros segundos são sempre uma AÇÃO EM CURSO** — o vídeo nunca começa como vídeo. Não é "abre na perseguição"; se a corrente mudar de forma, vale com outra imagem (carro capotado, bagageiro na água, tampa arrombada por fora).

**A corrente:** o último plano de cada episódio é o roubo do carro do convidado seguinte; o primeiro plano do episódio seguinte é a perseguição que nasceu dele. O fim de um é a abertura do outro — e o último frame vira referência de geração da próxima abertura (economiza uma geração por semana).

## AS TRÊS TELAS
- **Tela A · visão da live** — celular na mão, luz da tela no rosto, chat + contador por cima. Planos 2 (só no fim), 5, 6, 7, 10.
- **Tela B · câmera** — cinema, tela totalmente limpa.
- **Tela C · câmera de jogo** — terceira pessoa atrás e acima, carro inteiro no quadro, bagageiro aberto com o Jon dentro. É *a* imagem da série. **Máximo três por episódio** (planos 1, 12, 13). **Nunca HUD** (minimapa/estrelas/vida): é marca de terceiro e é texto pequeno que o modelo não desenha. O reconhecimento vem do ângulo.

**Toda troca tem motivação física:** celular voa no arranque (live cai) → ele acha o celular no 10 (live volta) → ele empurra a tampa no 11 e a câmera recua pra terceira pessoa → o tiro no 14 perde o celular de vez e a interface não volta mais.

## O CHAT É CAMADA DE MOTION — NUNCA GERADO
Modelo de vídeo borra letra miúda. Geração entrega o **plano limpo**; chat, contador, LIVE vão em camada vetorial na edição. Template montado **uma vez**, reusado nos doze episódios.
Consequências pros prompts: nos planos de live, **rosto fora do centro e topo livre**; **nunca a tela do celular virada pra câmera** (só o brilho); **nunca letreiro em primeiro plano**.
Velocidade do chat conta o tempo: rápido demais no 5, 3 mensagens em 5s no 6, acelerando no 7, borrão no 10.

## O DISPOSITIVO DA SÉRIE
**"Se for roubo… eu tô ao vivo, hein."** — sussurrada no plano 7 quando quebram o vidro, e repetida idêntica no plano 18 com a **voz do Coringa**, em outro carro, câmera fixa no bagageiro, ninguém aparecendo. Todo episódio termina assim: não precisa de doze finais, precisa de doze vozes.

## Ep.1 — "24 horas no porta-malas" · 18 planos · 90s
**Ato 1 (0–30s):** 01 [C] abertura, câmera de jogo, bagageiro aberto, Jon filmando a viatura · [cartela 12 HORAS ANTES] · 02 [B→A] garagem, anuncia 500 mil ao vivo · 03 [B] o setup · 04 [B] tampa fecha, slow-mo 1 · 05 [A] hora 1, 104.800 · 06 [A] hora 7, 118.300, enquadramento idêntico ao 05.
**Ato 2 (30–50s):** 07 [A] o vidro + **a frase** · 08 [B] arranque, celular voa · 09 [B] Vice City, plano caro · 10 [A] acha o celular, **503.100 — a meta bate** e ele decide abrir a tampa.
**Ato 3 (50–70s):** 11 [B→C] ele força a tampa por dentro, câmera recua pra terceira pessoa · 12 [C] **o plano da série** (mesmo momento do plano 1) · 13 [C] o policial sai pela janela e atira · 14 [B] **slow-mo 2**: o tiro estoura o vidro traseiro, ele se joga pra dentro — "CÊ É LOUCO?! NÃO COMPENSA!"
**Ato 4 (70–90s):** 15 [B] quem está dirigindo — só mãos no volante, pé, retrovisor, trança de costas, **sem rosto** · 16 [B] a tampa abre, **primeira e única vez que vemos o rosto dela**, ele sem palavras: "…caraca." · 17 [B] o diálogo: "Cê roubou esse carro?" / "Roubei." / "…então era cê dirigindo esse tempo todo?" / "Aham." — ela bate a tampa · 18 [B] **outro carro, a frase em outra voz**.

Duas câmeras lentas por episódio, só: plano 4 e plano 14.
Sem sangue e sem ferido no tiro — só susto e vidro estourando, pra não restringir idade nas plataformas.
Se precisar cortar pra 75s: tirar o plano 3 (o 15 sustenta a última fala).

## Ficha técnica
Higgsfield · **Seedance 2.5** · 5s · 9:16 · 1080p. Método do guia @justdodani (PDF no projeto): schedule segundo a segundo, "single continuous take, strictly no cuts" na linha 1, um movimento de câmera por segundo, luz descrita como sombra, linha de áudio terminando em "No music", last frame nomeado.

**Ordem de referência: @Image1 = cenário (9:16, primeira anexada, define o formato) · @Image2 = Jon · @Image3 = carro.** Encadear passando o último frame adiante. Instrução em inglês, fala em português entre aspas.

Planos 1 e 12 são o mesmo momento — gerar na mesma sessão com as mesmas referências.
**A voz do Coringa não pode ser gerada** — gravar limpa, mesmo volume e reverb do plano 7.
Trilha só na edição; silêncio total nos planos 3, 7, 16, 17 e 18.

## Contexto factual (pesquisado 31/08/2026)
- **27/08/2026** — *GTA VI: An Extended Look* na Netflix. Lucia Caminos rouba um carro e acha um streamer (personagem **Camilo**) no porta-malas fazendo o **"Trunk Challenge"** ao vivo. Overlay de chat e opção "View Livestream" no jogo.
- Público apontou semelhança com **N3on** (Kick), que reagiu e recriou a cena.
- **30/07/2026** — Jon Vlogs (Luan Kovarik, 26, ~18M seguidores) postou bastidores do **Goodbye Kansas Studios** (motion capture): "GTA 6 vai ter nóis lá". Sem confirmação da Rockstar.
- **Lançamento: 19/11/2026.**

## Calendário
11 semanas, 12 episódios (1/semana, terça) + 2 posts derivados (teaser quinta, bastidor sábado). Ep.1: 01–07/09. Ep.2 (Coringa): 08–14/09. Final 18/11: reveal do estúdio de motion capture.

## Regras não negociáveis
1. **Rótulo de ficção em todo post:** "Ficção feita com IA · não é gameplay oficial".
2. **Nada da Rockstar:** sem logo, tipografia do jogo, HUD ou áudio do trailer. Reproduzimos a **situação** (livre), nunca o plano exato, o rosto dos personagens do jogo ou a fala do trailer. Nossos ladrões têm visual próprio; o homem do plano 18 nunca tem rosto.
3. **Autorização assinada antes de gerar**, não antes de postar.
