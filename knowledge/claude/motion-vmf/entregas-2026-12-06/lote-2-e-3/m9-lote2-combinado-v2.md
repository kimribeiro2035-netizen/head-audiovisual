# m9-lote2-combinado-v2 · Lote 2 (Motion), tabela v4

Arquivo: `m9-lote2-combinado-v2.mp4` · 540x960 · 30 q/s · 18 s (540 quadros) · sem som · 0,78 MB · folha `m9-lote2-combinado-v2.jpg` (3 quadros por peça).

**O que mudou da v1 para a v2 (pedido da Revisão, 06/12 02h08):** 1) o prompt das três peças ganhou o rótulo "Pedido para a Luna", como no lote 3; 2) o fecho do nº 3 ganhou a pílula de vidro "Link na bio", como no lote 3; 3) saíram as marcas de canto das peças 4:5 (a escurecida em degradê fora da faixa ficou). Sem o selo "Pedido enviado ao time". Texto, tempos, motores e câmera iguais aos da v1. A v1 fica na pasta.

Padrão do CIO: sem intro em pixel; toda peça abre com o prompt no vidro (A14 v2) sobre o fundo holofote; texto centralizado, uma informação por cena; motores só L16, A14 v2, L14 v2 e T2. Corte seco entre as peças. Assinatura "luna" no rodapé. Original não visto.

| Nº | Início | Fim | Formato | Dor | Estilo de copy | Motores | Texto, por cena |
|---|---|---|---|---|---|---|---|
| 1 | 0:00 | 0:06 | Reel 9:16 | ficar preso entre contratar e fazer tudo sozinho | eliminação, com um terceiro caminho | A14 v2 (0:00 a 0:02,0) → T2 (0:02,0 a 0:06) | prompt "Preciso de ajuda, mas não dá pra contratar agora." · "Contratar?" (0:02,0 a 0:03,1) · "Fazer tudo sozinho?" (0:03,1 a 0:04,3) · "Ou ter um *time*." (0:04,3 a 0:06) |
| 2 | 0:06 | 0:12 | Post 4:5, centralizado sobre o holofote no 9:16 (faixa do meio, 540x676) | o dono faz tudo e o negócio não cresce | virada, do antes para o depois | A14 v2 (0:06 a 0:07,8) → T2 (0:07,8 a 0:12) | prompt "Hoje sou eu que faço tudo." · "Quem faz tudo não *cresce*." (0:07,8 a 0:10,2) · "Um time inteiro. Pronto *hoje*." (0:10,2 a 0:12) |
| 3 | 0:12 | 0:18 | Carrossel 4:5, capa em motion, centralizado sobre o holofote no 9:16 (faixa do meio, 540x676) | não saber como funciona nem por onde começar | método em 3 passos + CTA | A14 v2 (0:12 a 0:13,7) → L16 câmera A com cards de vidro (0:13,7 a 0:16,4) → L14 v2 (0:16,4 a 0:18) | prompt "Por onde eu começo?" · blocos "Você pede." / "A Luna organiza." / "O time *entrega*." (o 3 acende em lima perto de 0:15,3) · "Fale com um *especialista*." + pílula de vidro "Link na bio" (único CTA do lote) |

## Conferido
- `ffprobe`: h264, 540x960, 30 q/s, 540 quadros, 18,000 s, só faixa de vídeo, 776 KB.
- Cortes entre as peças exatamente nos quadros 180 e 360 (0:06 e 0:12).
- Texto de tela palavra por palavra da tabela v4, mais o rótulo "Pedido para a Luna" e a pílula "Link na bio" (os dois registrados na v4 pelo lote 3); uma palavra em serifa por cena (*time*, *cresce*, *hoje*, *entrega*, *especialista*); lima só nela. "Contratar?" e "sozinho?" em caixa musgo, texto branco.
- Texto entre 10,7% e 85,1% da largura e entre 29% e 66% da altura (nada nos 10% da direita).
- Vidro (caixa do prompt, cards do nº 3, pílula do fecho) sempre sobre a luz do holofote; botão de enviar sólido dentro do vidro; sem glitch; paleta Luna.
- `mpdecimate`: tira 6 quadros de 540, isolados (no máximo 2 seguidos, 0,07 s, em 0:13,7, na troca prompt → blocos). Nenhum trecho congelado; a luz do holofote e o grão correm o tempo todo.
- Tiras densas das trocas de cena vistas quadro a quadro: prompt sobe para a luz e some, o T2 entra palavra por palavra, os blocos somem em fusão e o fecho entra.

## Notas do Kim sobre o lote 1 (06/12), conferidas
- **C7, a câmera nunca para:** medido no navegador, quadro a quadro, nas 3 peças (`fonte-motor/medir-c7.mjs` e `medir-c7b.mjs`). Nenhum dos 540 quadros tem a câmera igual à do quadro anterior (medido de novo na v2).
  - Prompt (A14 v2): aproximação de 1,18 para 1,00 com deriva lateral.
  - T2 (nº 1 e nº 2): zoom lento contínuo, cerca de 0,7% por segundo (escala 1,000 → 1,028 e 1,001 → 1,029). É discreto: a borda do quadro anda 0,13 px por quadro.
  - Blocos (nº 3, L16): a câmera 3D avança sem parar (profundidade -390 → -170); um ponto fixo da cena anda de 0,2 a 0,5 px por quadro.
  - Fecho (nº 3, L14 v2): zoom contínuo, 1,03 → 1,08.
- Nenhum "3 segundos" e nenhuma frase de tempo no texto. Nenhum "24h por dia". Nenhum logo de outra marca, só a assinatura "luna". O lote não usa L17.

## Decisões da Revisão (06/12 02h08) e ressalvas
1. **Tempos internos, aceitos pela Revisão:** nº 1 corta em 2,0 / 3,1 / 4,3 s e nº 3 em 1,7 / 4,4 s (a tabela dá 1,8 e 4,2). O prompt longo do nº 1 e os três blocos do nº 3 precisam do tempo. O nº 2 segue a tabela à risca.
2. **C7 passa** com o zoom de cerca de 0,7% por segundo no T2; não foi preciso aumentar.
3. **L14 v2 ("colagem"):** não há definição escrita; mesma leitura do lote 3 (palavras assentam uma a uma com leve giro, "especialista." entra inteira em serifa lima, pílula de vidro abaixo).
4. **nº 3:** o L16 roda 1,4x mais rápido que na prova aprovada para caber em 2,7 s; o vidro dos cards é fumê, sem desfoque real do fundo; o texto do card 3 chega a ~89% da largura.
5. **Lote 1 do CIO não visto em arquivo:** holofote e A14 v2 seguem as três referências e o código da Arte.
6. Sem som. Original não visto. Nada publicado, agendado nem enviado para fora. Nenhum crédito pago.

Histórico: `m9-lote2-combinado-v1` (sem rótulo, sem pílula, com marcas de canto), `m9-01-prova-v1`, `m9-02-prova-v1`, `m9-03-prova-v1` e `-v2` ficam na pasta (motores L4 e L6, que saíram na v4, e o L16 sem abertura). Código: `fonte-motor/motor.js` (cena `p`, `?c=p&m=1|2|3`), `gravar-lote.mjs`, `enc-lote.sh`, `folha-lote.py`.
