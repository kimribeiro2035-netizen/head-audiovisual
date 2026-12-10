# Escritório VMF: fila central de demandas (21/10/2026, revisto em 30/10)

Pedido do Eduardo (21/10, 00:05): centralizar todas as demandas da Videomaker do Futuro num escritório virtual com os profissionais do fluxo, em 3D, para parar de abrir chat por chat. Rodada de 00:52: cada um na sua sala com o seu quadro; quem entrega vai para a sala de reunião apresentar com o gerente; aprovado, volta para a sala com o aviso de finalizada. Rodada de 00:59: entram o videomaker, o editor de VFX e o designer de som, e ficam separados o designer e o motion designer. Rodada de 10:35: "não consigo ver a execução, só aprovar"; clicar no quadro e se projetar nele, interação dentro do game. Rodada de 15:44 a 15:48: ferramentas de IA da equipe, gerente com estudo de fim de semana e responsável pela gamificação.

- Página: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD (privada do Eduardo até ele compartilhar). Logo da VMF no topo e na copa.
- Abas (trilho à esquerda; no celular, barra embaixo): Escritório (3D), Agora, Quadro, Equipe, Demandar, Acervo e Fluxo.
- Capacidades: `db`, `sample`, `assets` (vídeos e imagens da entrega, até 20 MB, MP4/WebM/JPG/PNG).

## Planta (3D)
Quatro alas por etapa do fluxo, com dois corredores ligados por um hall:
- **Criação:** estrategista, roteirista, copywriter, pesquisa e acervo.
- **Direção e captação:** diretor de cena, videomaker, prompter de vídeo IA, 3D e cenários.
- **Pós-produção:** editor de vídeo, editor de VFX, designer de som, direção de voz.
- **Design e ferramentas:** motion designer, designer, dev de ferramentas e lounge.
- **Coluna da gerência:** copa (com a logo), sala do gerente (quadro geral), sala de reunião (tela "Para apresentar") e acervo (contagem do portfólio).

Cada sala tem um quadro com as demandas abertas e as finalizadas daquele profissional. A luz em cima de cada um indica o estado:
- vermelha = execução;
- azul = entregou e está na reunião;
- âmbar = esperando o Eduardo;
- cinza = fila;
- selo verde = finalizou nos últimos 7 dias.

**Entrar no quadro:** clicar no quadro de uma sala faz a câmera voar até ele e abre o quadro interativo. A lista da sala fica à esquerda e a entrega da demanda à direita. O quadro do gerente mostra todas as salas. A tela da sala de reunião abre a **reunião de entrega**: uma entrega por vez, com aprovar ou pedir ajuste. Esc sai do quadro.

**Reunião de entrega** (atualizada em 21/10, 16:20): Entrega → Assista → O que foi feito → Sua decisão.
- **O que foi feito:** a lista à esquerda e, à direita, o **vídeo final completo** quando existe (mídia com `final: true`, botão "★ Vídeo final" na entrega, ou nome de arquivo com "final"/"master"). Sem vídeo final: prévia de 8 s em loop sem som, ou o começo do texto, ou "Anexar agora".
- **Sua decisão:** a demanda feita inteira à esquerda (título, resumo, vídeo, o que foi feito, **copy completa**, arquivos e links) e, à direita, o alerta, a caixa **Correções** sempre aberta, Aprovar e Enviar correções. O Eduardo escreve as correções olhando a entrega.

## Papéis, skills e ferramentas
| Sala | Skill(s) | Ferramenta |
|---|---|---|
| `gerente` | escritorio-vmf, gerente-de-producao | o próprio escritório, Future Sound |
| `videomaker` | videomaker-takes | Estúdio de Takes, Magnific Space, Future Sound |
| `prompter` | seedance-prompting, magnific-space-takes | Magnific Space (Seedance), Magnific imagem |
| `vfx` | vfx-vmf | Higgsfield Genjutsu, Future Sound |
| `voz` | direcao-de-voz-e-narracao | Higgsfield narração |
| `som` | design-de-som (a fazer) | trilha modelo VMF, Future Sound |
| `motion` | motion-gox | motor 3D VMF, Future Sound |
| `designer` | gox-identidade-visual, design-por-nicho | Magnific imagem |
| `dev` | layout-de-ferramentas | MCP Higgsfield e Magnific, API Magnific |
| `editor` | video-editor (Sunday Cut), editor-de-video-vmf, auditar-corte-e-geracao | Editor VMF no Mac: Premiere + Sunday Cut + ponte premiere-pro-mcp, VMF Legendas, Future Sound ([[editor-vmf]]) |
| `3d` | linguagem-de-camera-seedance | kit de cena, Altera Garage |

As demais salas (`estrategista`, `roteirista`, `copywriter`, `pesquisa`, `diretor`) usam as skills de copy, roteiro e direção.

**Future Sound** (liberado em 21/10, 16:17, para gerente, videomaker, editor, VFX, som e motion): app local de áudio e vídeo no Mac do Eduardo, em `Downloads › Future Sound (app) › Abrir Future Sound` (http://127.0.0.1:8765). Usos por sala:
- gerente: ouvir e conferir trilhas e versões nas revisões, playlists de referência por projeto;
- videomaker: baixar referências de takes e drone;
- editor: referências prontas para o Premiere, tirar voz, exportar vídeo com o áudio novo;
- VFX: vídeo de referência em boa qualidade para o Genjutsu, áudio original separado para recolocar;
- som: voz, instrumental e stems, tom e BPM, trilhas de referência, biblioteca;
- motion: trilha instrumental e BPM para sincronizar, referências de motion.

Regras: Máxima para o que vai ao ar (~20 min para 4 min de música, ocupa o Mac, avisar antes), Rápida só para teste; o que é baixado é referência e o que vai ao ar precisa de licença. Doc: [[vmf-ferramentas-remover-voz-e-baixar-video]]. O briefing de cada uma dessas salas já traz o uso e as regras.

Ferramentas de IA: ver [[vmf-ferramentas-ia-higgsfield-e-magnific]]. O Higgsfield fica com Genjutsu e narração. O Magnific fica com imagem e takes no Space (referências, prompt e Seedance).

**Gerente de produção:**
- **Conecta o fluxo e conhece todas as funções**, para demandar, gerenciar e revisar.
- **Revisa cada entrega** pelas regras da sala antes da reunião. A aprovação final continua sendo do Eduardo.
- **Cuida da gamificação e da experiência visual do escritório.** Propõe melhorias úteis e implementa só o que o Eduardo aprovar.
- **Estudo de fim de semana:** tarefa agendada "Estudo semanal do gerente VMF", todo sábado às 8h34 (horário de São Paulo), na nuvem, com aviso no celular.
  - Lê a semana no banco e nos docs, aprende o critério de aprovação de cada função e pesquisa práticas.
  - Escreve `claude/escritorio-estudo-semanal-AAAA-MM-DD.md` com até 5 propostas, sendo no máximo 2 de gamificação.
  - Cria a demanda "Estudo semanal" na sala de reunião para o Eduardo aprovar.
  - Na rodada seguinte, implementa só o que foi aprovado.

## Rodada de 30/10 (pedido das 03:58: "vamos melhorar esse projeto")
**Diagnóstico:** entre 21 e 29/10 só 1 demanda entrou no escritório, enquanto o trabalho real (institucional 16:9, Scale v2, Jaecoo 7, Editor VMF, motor de trilha, Motionteca) correu em outros chats. O estudo do gerente de 24/10 falhou por limite de uso. As instruções do projeto vmf estão vazias.

**Layout novo (referência Domus, enviada às 04:02):** planta 3D como maquete branca em tela cheia, com cartões de vidro escuro flutuando por cima:
- saudação + atalhos (Planta inteira, Sala de reunião, Mesa do gerente);
- **Na sala de reunião** (quantas entregas prontas, quem vai apresentar, botão Começar a reunião);
- **Aprovadas de primeira** (medidor: concluídas sem nenhum ajuste ÷ concluídas) + gravando / com você / na fila;
- **Movimento no escritório** (registros de histórico por dia, 14 dias);
- **Paradas há 7+ dias** (as mais antigas, com link; filtro "Paradas há 7+ dias" no Quadro). Cada cartão do quadro mostra "parada há N dias".
- painel da direita com a sala escolhida e, na planta inteira, as **ferramentas da equipe** (Motionteca, Estúdio de Takes, Loja 3D, Altera Garage, Biblioteca de Takes, Roteiro do institucional).
Abaixo de 1180 px os cartões descem para baixo da planta.

**Reunião:** na decisão, o botão "+ marcar o tempo do vídeo" escreve [m:ss] na correção; nos ajustes, o [m:ss] vira botão que leva o vídeo àquele ponto.

**Sala do editor = Editor VMF real** (Sunday Cut + Premiere): mostra o plano de treino de 3 meses com o nível de cada uma das 7 etapas (documento `meta/editor`, gravado pelo "Estudo semanal do Editor VMF" aos domingos). O briefing do editor pede `_edit/RELATORIO.md` no fim de cada demanda; o estudo de domingo lê esse relatório e atualiza a demanda do editor no quadro.

**Quadro posto em dia (30/10):** VMF-044 virou o filme Scale v2 no Remotion (aguarda créditos); novas VMF-045 (institucional 16:9), 046 (narração v8), 047 (Reels Jaecoo 7), 048 (Editor VMF, 1ª demanda), 049 (motor de trilha v3), 050 (Future Sound no Premiere, pausado), 051 (espaço da Motionteca). VMF-043 (Magnific) foi para a reunião. 4 itens novos no acervo.

**Rotina nova:** "Quadro diário do Escritório VMF", todo dia às 23h47 (São Paulo), na nuvem: lê os docs do projeto das últimas 26 h e atualiza ou cria as demandas, sem concluir nada; manda resumo no celular.

**Linha de produção (30/10, 04:28: "não tá gamificado, muito simples e mal organizado"; ele escolheu a linha):**
- A planta virou uma linha na ordem do fluxo, da esquerda para a direita: 01 Entrada (gerente e copa) → 02 Criação → 03 Direção e captação → 04 Pós-produção → 05 Motion e design → 06 Reunião (e acervo). Salas dos dois lados de um corredor com uma **esteira** no meio.
- **Cada demanda aberta é uma claquete na esteira**, parada na frente da sala de quem está com ela, na cor do status (vermelho gravando, âmbar esperando você, cinza fila). Mudou de dono, ela anda pela esteira. Ficou pronta, vai para a mesa da reunião (azul). Aprovada, vira verde com faíscas e fica 7 dias na pilha de entregues. Clicar numa claquete abre a demanda.
- Cada estação tem uma placa com número, nome, quantas demandas estão na esteira, quantas gravando e uma barra de lotação (2 por sala; âmbar acima de 70%, vermelho cheia).
- Topo: saudação, atalhos e 4 números (mesa da reunião, aprovadas de primeira, paradas, movimento). Embaixo: a faixa das estações com a contagem; clicar leva a câmera até a estação. O painel lateral só abre quando você escolhe uma sala ou "Como funciona e ferramentas".
- Câmera em diagonal no computador; no celular, olhando ao longo da linha.

**Linha legível (30/10, 15:19: "não ficou bom, não dá pra ler direito"):** a vista principal do Escritório passou a ser a **Linha de produção em HTML** (texto nítido em qualquer tela); a planta 3D virou opção no botão "Planta 3D".
- 6 estações em colunas, na ordem do fluxo, ligadas por uma esteira animada: número, nome, quantas na estação / fazendo / com você, barra de lotação (fluindo, quase cheia, engasgada), a equipe da estação com luz de status (clicar abre o Quadro daquela sala) e as claquetes das demandas.
- Claquete: id, status em palavra (Fazendo, Com você, Na fila, Pronta, Aprovada), título, quem está com ela e "N d parada". Ponto verde = mexeu hoje. Quando a demanda muda de estação, a claquete desliza até a nova coluna.
- Reunião no fim: botão "Começar a reunião" com a contagem, as prontas e a pilha de aprovadas da semana. No celular as estações ficam uma embaixo da outra.

**Pesquisa de 30/10 (o que vale adotar depois):** hook `Stop` do Claude Code no Editor VMF para não encerrar sem registrar a demanda; aprovação por versão e comentários em timecode (padrão Frame.io/FreeFrame, feito sem servidor); limite de trabalho em andamento por sala.

## Dados (capacidade `db`)
- Coleção `demandas`, com id `VMF-NNN`. Campos: titulo, cliente, responsavel, etapa, status, prioridade, proximo, doc, chat, atualizado, notas, passos, creditos, **entrega**, **ajustes**, **historico**.
- **`entrega`** (o que o Eduardo vê para aprovar):
  - `resumo`: o que foi entregue, em 1 ou 2 frases;
  - `feito`: lista do que foi feito;
  - `midias`: `[{tipo:"video"|"imagem", asset:"<id>", titulo, final}]` para arquivo subido no escritório (toca na página), ou `{url}` para link de fora (abre em outra aba). **`final: true` no vídeo final pronto**: é ele que aparece em "O que foi feito" e na decisão;
  - `texto` e `textoTitulo`: quando a entrega é texto (copy, roteiro);
  - `arquivos`: `[{nome, onde}]`, onde estão os arquivos (chat, pasta do Mac, Drive);
  - `links`: `[{t, u}]`, páginas e ferramentas;
  - `alerta`: o que o Eduardo precisa decidir antes de aprovar.
- `ajustes`: `[{data, texto}]`, o que o Eduardo pediu ao reprovar. `historico`: `[{data, acao, texto}]`.
- Status:
  - `execucao`;
  - `entregue` = pronta para apresentar: o profissional vai para a reunião;
  - `aguardando`;
  - `fila`;
  - `concluida`.
- Etapas: briefing, roteiro, storyboard, animatico, aprovacao, mapas, producao, entrega. Seguem a [[00-regra-obrigatoria-video-ia]].
- Coleção `portfolio`: titulo, tipo (referencia, metodo, ferramenta, entrega), cliente, url, desc, ordem.
- Coleção `meta`: `editor` = {etapas:[{nome, nivel, evidencia}], atualizado, doc}.

## Regra para todo chat do projeto vmf
1. Demanda nova entra no escritório com o próximo id VMF livre.
2. **Terminou: preencher `entrega` inteira (com o texto completo quando for copy ou roteiro)** e mudar para `entregue`, pelo ArtifactData, com `update` e o `if_version` lido antes. Os campos são resumo, feito, arquivos, links e midias, e o alerta se houver.
   - **Vídeo de até 20 MB em MP4:** subir como asset do escritório (Artifact publish com `asset: true` e `url` do escritório) e pôr o id em `midias`, para o Eduardo assistir dentro da reunião.
   - **Vídeo maior:** exportar uma prévia em 720p.
3. O gerente revisa e o Eduardo aprova na sala de reunião (vira `concluida`) ou pede ajuste (volta para `execucao`, com o texto em `ajustes`). Ao retomar, ler o último item de `ajustes`.
4. Ao mudar de etapa, atualize a demanda e o doc do projeto. Entrega aprovada vai para o `portfolio`.

## Estado em 21/10, 15:55
- VMF-009 (motions white) e VMF-020 (chave do Magnific) concluídas.
- Na reunião: VMF-013 (seis criativos claros) e VMF-015 (textos de 30 mil), ambas com alerta de números do site.
- VMF-043 (dev): instalar o MCP do Magnific. Aguarda o Eduardo adicionar o conector personalizado.
- Skills salvas: motion-gox, videomaker-takes e vfx-vmf.
- Skills propostas ainda não salvas: escritorio-vmf, gerente-de-producao e magnific-space-takes. Melhoria proposta: vfx-vmf.
- A fazer: design-de-som.
- 44 itens no portfólio.
