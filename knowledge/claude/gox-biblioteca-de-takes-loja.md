# GOX Matriz · Biblioteca de takes da loja (12–15/10/2026)

Página: https://claude.ai/artifact/TZYiuZkJUxJUfBQujR8BkP (artifact "Biblioteca de Takes GOX", versão 5, de 15/10). A página traz só os 18 takes verticais. Cada take tem os botões **Aprovar** e **Recusar**, com o motivo da recusa. A decisão fica salva no banco da página, na coleção `revisao` (um documento por take: `status` aprovado|recusado, `nota`, `em`, `por`). Lê-se com ArtifactData `list` da coleção `revisao`.
Origem: pedido do Eduardo de 12/10, 14:00. "Textos" no áudio = **takes**.

## Regras (decididas com o Eduardo)
- **15/10, 12h01.** "As setas de direcionamento que tem no projeto 3D não é pra ter no projeto final." Saíram, nas cópias de render:
  - as setas pintadas no piso do terreno (`arrow()`) e o caminho com setas do showroom (`route()`);
  - as setas de LED das paredes (térreo, sala do contêiner, recepção);
  - as setas do OUT!.
  - As luminárias em V do forro viraram linhas retas de LED, então a luz continua. A página publicada do projeto não foi alterada.
- **15/10, 12h03.** "A forma como os móveis surgem tá meio bugado. Use os modelos de montagem imobiliário."
  - A montagem passou a seguir o modelo do terreno (Rising From The Earth). Cada móvel sobe de um alçapão de aço que abre no piso, embaixo do próprio lugar, na ordem em que a câmera chega e dos maiores para os menores.
  - O móvel passa 14 cm do lugar e fica suspenso. Quando o último sobe, todos caem juntos num impacto só (com um tremor curto da câmera) e assentam.
  - Nada cresce nem estica.
  - Código: seção 7 de `pv/rooms/rooms.js` (`__roomsT`, `__roomsDrop`) e o tremor em `render.py`.
- **15/10, 12h25.** "Quero poder aprovar ou recusar o take gerado na biblioteca de takes GOX": feito na página (capacidades `db` e `user`).
- **13/10, 02h16.**
  - Takes **nativos na vertical** (9:16), **10 mm**, só **planos abertos** (sem detalhes de 35 mm).
  - Sala do CIO em L como **projeção inteira** (vista de cima, sem cobertura).
  - Logo GOX certa na **TV** e na **reunião**.
  - **Fachada inteira**.
- **10 mm na vertical** = 99° no lado maior. Câmera nivelada. Nos externos, o horizonte desce por deslocamento de lente (`setViewOffset`).
- **Respiro:** quando a voz fala de algo que não é o imóvel, entram externos abertos com a **Taycan preta fosca**.
- **Material real interno** = os **43 renders do FigJam**.

## Os 18 takes verticais (540 × 960)
| Take | O que é |
|---|---|
| V01 torre | lado da torre, fachada e Taycan de trás (ponto Foto 4) |
| V02 fachada | fachada comprida, da ponta do showroom (ponto 0) |
| V03 térreo | montagem do térreo com o 911 preto |
| V04 recepção | recepção |
| V05 2º piso | circulação do 2º piso |
| V06 drone | loja de cima, a 6,5–8,5 m |
| V07 carro e lounge | câmera baixa, 911 preto e lounge |
| V08 sala em L | projeção da sala do CIO inteira, sem cobertura |
| V09 administrativo | montagem |
| V10 reunião | montagem, TV com a logo |
| V11 reunião (projeção) | vista de cima |
| V12 comercial | montagem |
| V13 showroom | showroom lateral com o GT3 RS |
| V14 marketing | montagem |
| V15 vão | o 2º piso visto do vão |
| V16 fachada e torre | fachada inteira |
| V17 sobe | pedestal de 1,8 a 3,8 m na fachada |
| V18 noite | fachada inteira à noite |

- **Logo:** a TV da reunião e a do lounge do térreo (tela do projeto em x 4,09) usam a assinatura oficial (`brand/assinatura.png`).
- **Limitação na V08:** os móveis do projeto na sala do CIO vêm fundidos com a parede GOX e a mesa, então parte deles já aparece no primeiro quadro. Só os sofás e as peças soltas fazem a montagem.

## Montagem no vídeo do Thiago (13/10, 04h)
- Arquivo `thiago_takes_verticais_9x16.mp4`, feito pelo script `thv/vedit.py`.
- Takes V01–V18, na ordem e nos tempos da fala. O áudio original fica inteiro.
- **Pendente:** refazer depois desta revisão (sem setas e com a montagem nova).

## Técnico
- **Taycan:** "Porsche Taycan" de Mikhail Hamanovich, Sketchfab, licença CC BY 4.0 (crédito obrigatório).
- **Carros da loja:** 911 preto (l1), SF90 (l2), Range Rover Sport (s1), Model 3 (s2), 911 GT3 RS branco (s3), M4 (s4).
- **Piso real do 2º pavimento:** y 3,00. O corte por triângulo pega peças a partir de 3,012.
- **Externos:** o alambrado de vidro verde fica perto da fachada, então a fachada inteira só sai em diagonal ou de cima.
- **Renderização:** 8 fps em 540 × 960, interpolados para 24 fps. Usa `render.py` com as variáveis VW e VH e `run_v.sh`. Os clipes saem de `biblio/vclips.sh`, e a página é gerada por `biblio/vbuild.py`.

## Próximo
- Eduardo aprovar ou recusar cada take na página e ler a coleção `revisao`.
- Refazer o vídeo do Thiago com os takes aprovados.
- Geração com IA só depois da aprovação, seguindo o fluxo obrigatório. Higgsfield só com permissão e com os créditos informados.
