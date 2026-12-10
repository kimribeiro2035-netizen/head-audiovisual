# Luna · mapa de funcionalidades do app (engenharia reversa, 01/12/2026)

Pedido do Luiz (01/12, 15h54): estratégia reversa do app Luna para criar uma skill de gerenciamento, gerar tutorial e abordagens para marketing digital, dev e empresa.

- Doc completo (mapa, tutorial, abordagens, limites): https://claude.ai/artifact/2CYmDBxLBaR1eVMXQAx7qn
- Skill: `gestor-luna` (salva pelo Luiz).
- Fonte: exploração do app no Mac (bundle `app.luna.gpui`) + lunaagentes.com.

## Estrutura
Coluna de workspaces (LUNA VMF, INST, 2P, 3M, 4P, 1A, 2M, 3S, 4I, LV, +, Marketplace, Ajustes) → barra do workspace (nome + status, Ao vivo, Canais, Conversas, Componentes) → área principal.
- **Modos de visualização:** clicar no ícone da gata no topo da coluna (ou na setinha ao lado do nome do workspace) abre Canvas · Chat · Escritório, mais Rotinas, Memória e Marketplace.
- **Canal = grupo de agentes + você.** Sem agente no workspace, o "Novo canal" diz "Crie um agente para formar o canal". Ao criar: nome + marcar quais agentes entram (todos vêm marcados). O primeiro com cargo de liderança aparece como "Líder".

## Menus da barra
- Luna: Boas-vindas, Ajustes…, Uso de tokens…
- Arquivo: Novo workspace, Entrar no workspace de um amigo…, Gatinhos…
- Editar: Duplicar layout, Buscar · Visualizar: Esconder ou mostrar os workspaces, Mostrar tudo, Tamanho real.

## Menu do workspace (setinha ao lado do nome, 03/12)
Convidar pessoas, Renomear…, Ícone >, Cor do ícone >, Escolher logo…, Remover logo, Criar canal…, Cargos…, Novo agente, Alterar pasta…, Guardar no cofre, **Exportar workspace…**, Copiar de outro workspace >, Novo workspace…, Explorar o Marketplace, **Importar workspace…**, Entrar no workspace de um amigo…, Excluir workspace…

## Exportar e importar workspace (descoberto em 03/12/2026)
- **Exportar:** grava um .zip com:
  - `workspace.json`: id, name, rootPath, chatMode, logoPath, iconColor e symbol;
  - os cargos (`roles`: id, name, color, instructions);
  - as skills do workspace (`skills`);
  - os `nodes`: agent, channel, note, todo, file, image;
  - as `edges` (channelMember liga o canal ao agente);
  - `manifest.json` (as contas do Mac);
  - `files/` com o logo, as skills (`files/skills/<id>/<skill>/`), os anexos e as sessões das conversas.
- **Nó agent:**
  - `name` e `roles` (ids dos cargos);
  - `model` {id: claude-opus-5-5 ou claude-sonnet-5-5, provider: anthropic}, `effort` (high ou medium);
  - `skills` (nomes) e `accountID`.
  - O primeiro agente da lista vira o líder.
- **Importar:**
  - menu do workspace > Importar workspace… > escolher o .zip > Importar;
  - cria um workspace novo, com o logo, os agentes, os cargos, as skills ligadas, os canais, as notas e as tarefas;
  - a pasta inteira de cada skill é copiada.
- **Uso:** dá para montar um time inteiro por código, sem criar agente por agente. Em 03/12 os 4 workspaces do Future Sound (21 agentes) entraram assim em menos de 2 minutos.
  - Gerador: `future-sound/5-times-no-luna/luna/gera_ws.py` e `configs.py` (GitHub `videomaker-do-futuro`).
  - Ver `claude/future-sound-times-luna.md`.
- **Cuidados:**
  - use ids novos;
  - copie o `manifest.json` e o `accountID` de um export do mesmo Mac;
  - no device_bash, extraia com `unzip`, porque o zipfile do Python estraga o acento no nome da pasta.

## Agente (⋯)
- **Menu:**
  - Renomear (edita o nome no card; Return confirma) e Detalhes;
  - Conexões, Skills (Nova skill / Pasta ou .zip / Endereço / MCP) e Mudanças (diff, commit, checkpoints; exige git);
  - Continuar em outro agente, Borrar conteúdo, Modo gatinhos, Duplicar layout e Excluir;
  - a lista de **Cargos** (clicar marca/desmarca o cargo no agente) + Gerenciar cargos….
- **No modo Chat:** clique direito no nome do agente em Conversas abre o mesmo menu.
- **Skills:** a janela de Skills do agente lista a biblioteca do workspace com um interruptor por skill.
- **Criar pelo Dock:** Dock > agente cria o agente na hora, com nome aleatório e Opus 5.5 · Médio.
- **Detalhes:** status, modelo, conta, pasta, cargos, Personalizar (trocar o gato), Ver no canvas, Conectados.
- **Cargo:** nome, cor e instruções que entram em cada agente com aquele cargo como nota fixada.
  - Um agente pode ter vários cargos.
  - "Novo cargo" dentro de Gerenciar cargos NÃO atribui sozinho: depois marcar no menu do agente.
- **Campo de mensagem:** + (Anexar arquivos, Ler respostas em voz alta), seletor de modelo e esforço, microfone. Respostas sugeridas aparecem como botões acima do campo.

## Canvas
Ferramentas: selecionar, mão, texto, post-it, retângulo, círculo, seta, desfazer/refazer. Dock: agente, nota, tarefas, quadro, navegador, anexo, ⋯ Mais, recentralizar. ⋯ Mais: Painel, Canal, App conectado >, Emulador, Trilha >, Computador, Projeto, Pasta, Buscar (⌘F), Arquivos, Rotinas, Memória, Luna, Worktree, Gatinhos, Marketplace. Botão redondo no canto: Uso dos Agentes (cota semanal por conta).

## Painéis
- Rotinas: nome, frequência (todo dia, toda hora, dias úteis, toda semana + dia, todo mês, a cada, uma vez), hora, agente, pedido, etapas encadeadas, Publicar em (só no histórico ou um canal); depois de salva mostra próxima execução, webhook opcional e etapas. Aba Calendário.
- Memória: escopo, busca, sessões. Arquivos: Tudo, Imagens, Documentos, Código.
- Worktree: "Nova tarefa isolada" (o que fazer, agente, branch, base; Só criar / Criar e começar).
- Gatinhos: 6, 8, 12 ou 16 gatos. Marketplace: workspaces prontos.
- **Luna (⋯ Mais > Luna) cria a agente Luna** e ela manda a primeira mensagem. Painel Hoje: Precisa de você, Fiz, De olho, Confiança por ação (Olha/Pergunta/Avisa/Sozinho), Ensinar ("Me olha fazer"), acordadas por dia, silêncio à noite, WhatsApp, ligado, voltar a agente comum.

## Ajustes
Perfil, Visual (tema, céu, widget pílula/dock/menus), Chat (fonte, respostas sugeridas, sons), Contas (Claude, ChatGPT/Codex, SuperGrok, Z.ai, Kimi, Drael, OpenRouter, Venice, Grok, compatível com OpenAI; troca automática a 95%), Conectores (~41 apps; Metricool não está no catálogo, entra por MCP com endereço), Mais (não abriu na captura).

## Operar por computer use
- GPUI sem acessibilidade: só coordenadas. Em tela cheia noutro Space os cliques em segundo plano não chegam; o caminho confiável é controle da tela com a janela num desktop normal.
- Popovers e submenus abrem numa janela separada que pode sair em branco na captura e prender o foco; fechar com Escape ou clicando no fundo.
- **Texto longo:** o editor de skill e as instruções de cargo não aceitam quebra de linha digitada; usar área de transferência (clipboardWrite) e cmd+v. No campo de mensagem, colar e clicar na seta rosa para enviar.
- **Foco em formulário:** depois de digitar o nome, clicar no campo de baixo, esperar 1 s e clicar de novo; confirmar o foco antes de digitar (senão o texto cai no campo do nome).

## Efeito colateral da exploração
Ficou um card "Luna" no workspace LUNA VMF (criado ao clicar em ⋯ Mais > Luna); o Luiz já está conversando com ela.

## Montagem do INST (01/12, 16h48–17h11)
Ver `claude/luna-inst-kit/01-time-e-canais.md` e a seção abaixo.
- Agentes: Luna Gestora (líder), Copy, Arte, Motion, Revisão, Agendamento. Todos com o cargo "Time Instagram Luna" (briefing completo) + o cargo da função.
- Skills do workspace: marca-luna, copy-luna, agendamento-luna.
- Canais: #geral (todos), #calendario (Gestora, Agendamento), #copy (Gestora, Copy, Revisão), #arte-design (Gestora, Arte, Revisão), #motion-reels (Gestora, Motion, Revisão), #agendamento e #relatorios (Gestora, Agendamento).
- Rotinas: "Checagem da fila do Instagram" todo dia 09:00 (Agendamento → #agendamento); "Relatório semanal do Instagram" segunda 08:00 (Agendamento → #relatorios). Hora do Mac (UTC-5).
- A Gestora organizou a pasta (~/Downloads/Luna Projetos/1 Conteúdo Instagram): marca/ com apresentação de marca, design-system, 01-logo, 02-agentes, 03-personagens, 04-fundos (zips em marca/zips/); copy.json na raiz; 00-LEIA-ME.md. Fila oficial: Agendamento/fila.json (existe uma segunda em Instagram Luna/fila.json, com mais campos; juntar as duas).
- Proposta da Gestora aguardando o Luiz: post 1 → qua 02/12 12h, 2 → qui 03/12 12h, 3 → qui 19h, 4 → sex 04/12 12h, 5 fica sex 19h.
