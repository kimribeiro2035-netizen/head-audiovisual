# Dev Secret e Central de aprovação (04/12/2026, 21h a 23h)

## Pedido do Luiz
Ele quer uma apresentação dentro da biblioteca de tudo que saiu da produção, filtrada por demanda, projeto e agente, com o status de aprovação. Às 22h32 ele disse que o mais urgente é a biblioteca para aprovar e gerenciar as demandas no Luna.

Também pediu um projeto só de dev, o **Dev Secret**, com time completo e um infiltrado em cada projeto. O primeiro projeto do time é a **Central do Videomaker do Futuro**, o "CRM do Videomaker do Futuro": fila de aprovação, demandas, bibliotecas de produção, referências e anúncios, leads e dinheiro por empresa. Precisa ser visual porque o Luiz é autista, e o Head audiovisual atualiza o Luiz por ela.

## Central de aprovação v0 (no ar)
- **Página:** https://claude.ai/artifact/3xuxRyvDrrZ9M91zS6xeGb (slug `1800d1dd-2831-4044-94f5-d2ab9269aa84`).
- **Abas:**
  - Demandas: 26, em colunas Com você, Pronto para aprovar, Fazendo, Na fila e Resolvido, com filtro por projeto e os botões Resolvido e Responder.
  - Peças: 108, com filtro por status, projeto, agente e formato, agrupadas por demanda, projeto ou agente; prévia de 360p, Aprovar, Ajuste com nota e aprovar as seguras do grupo.
- **Onde as decisões ficam:** no banco da página. A coleção `aprovacoes/<id da peça>` guarda `{estado: aprovado|ajuste, nota, em}` e a `demandas/<id>` guarda `{estado: feito, nota, em}`. Só o dono escreve. Ler com db_list ou db_query.
- **Arquivos:**
  - `dados.json`: as peças, com `arq` (caminho em `~/Downloads`), projeto, workspace, agente, modelo, demanda, peça, status e prev;
  - `demandas.json`;
  - `prev/mNNN.mp4` e `poster/mNNN.jpg`.
- **No Mac:** os mesmos dados estão em `~/Downloads/Biblioteca de Motions/hoje-2026-12-04/` e em `~/Downloads/Dev Secret/1 Central/dados/` (pecas.json e demandas.json). O levantamento usa `hoje-raw.json` e os scripts `/tmp/inv.py`, `build.py` e `prev.py` da VM (refazer se precisar).
- **Ponte com os agentes:** tentei pôr nas passagens agendadas a leitura das decisões e o envio a cada agente dono. O classificador negou o envio automático de mensagens. Por ora, o Claude passa as decisões quando o Luiz pede, ou o Luiz autoriza explicitamente as passagens a mandar.

## Dev Secret (workspace importado às 23h)
- **Pasta:** `~/Downloads/Dev Secret/`, com 00-MISSAO.md, 02-CARGOS.md, gera_ds.py, marca/ (ícone vinil), skills/ (missao-dev-secret e infiltrado-dev-secret), inteligencia/<projeto>/, 1 Central/dados/ e 2 Pesquisa/radar/.
- **Ícone:** opção 4 de 4, o boneco de vinil (homem negro nerd, óculos, tranças, rosto triangular). As 4 opções custaram 540 créditos no Magnific; a simulação tinha dado 160, porque o modo automático escolheu um modelo mais caro. O original de 2048 px está em `marca/`.
- **Time (11):** DS Chefe (líder, no Fable 5.2 até sábado 12h), DS Central de Inteligência, DS Arquiteto de Produto, DS Dev Front, DS Dev Back, DS Engenharia Reversa, DS Radar GitHub (Sonnet), DS Estrategista de Funil, DS Dados e Leads, DS QA (Sonnet), DS Infiltrado (modelo para copiar).
- **Canais:** geral, painel-do-ceo, reuniao, inteligencia, produto-e-design, dev, pesquisa-e-radar, funil-e-leads, releases.
- **Arranque:** enviado ao DS Chefe às 23h00 com a ordem: plano da Central v1, app no Mac v1 (fila e demandas gravando em `~/Downloads/Central de Aprovação/decisoes.json`), demandas de todos os projetos, radar e engenharia reversa.

## Decisões do Luiz
| Tema | Decisão |
| --- | --- |
| Nome | Dev Secret |
| Onde roda | App no Mac + web |
| Escopo da biblioteca | Artes e posts, copies e roteiros, entregas de dev, tudo dos agentes |
| Centro do jogo | Fila de aprovação |
| Biblioteca de anúncios | Repositório `rastreamentodeanuncios`, funcional para a biblioteca (o `grupoth/bibliotecadeanuncio` não abre) |
| Automação do Instagram | LOOPLY, o repositório dele |
| Orçamento | Até R$ 150 por mês. Fase 1 em R$ 0 (Supabase Free, Cloudflare R2 grátis, Netlify ou Render). Fase 2 em ~R$ 147 (Supabase Pro a US$ 25 e R2 acima de 10 GB). |
| Infiltrados | Observar, relatar e pedir informação; coletar, organizar e filtrar |

## Barreiras
- A DM para seguidor novo não existe na API pública da Meta: é beta de parceiro, instável até no ManyChat, e o próprio README do LOOPLY diz isso. A saída é um post fixado pedindo para comentar.
- O comentário→DM exige app da Meta aprovado e empresa verificada.
- Os leads precisam seguir a LGPD.
- A API da Biblioteca de Anúncios não traz anúncio comercial que rodou só no Brasil.
- O webhook precisa ficar sempre ligado, e o serviço grátis dorme.

## Pendente
- **Infiltrados nos 11 workspaces.** O "Copiar de outro workspace" não copiou o agente. Dá para fazer agente novo com o cargo "Infiltrado Dev Secret" em cada um.
- **Os outros agentes do Dev Secret seguem no Opus 5.5.** Só o DS Chefe passou para o Fable.
- **Indicador do Luna:** mostrava "17% livre na semana" na conta Anthropic às 23h, então o Fable pode acabar antes do meio-dia.
- **Motion da Agência Luna:** ficou parado das 20h15 às 23h; recebeu um empurrão às 23h01 e voltou à fila.
