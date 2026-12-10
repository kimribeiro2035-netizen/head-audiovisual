---
name: "gestor-luna"
description: "Usar quando pedirem para montar, operar ou explicar algo no app Luna, ou para tirar um negócio do zero (SaaS, marketing digital, empreendedorismo, micronicho, dev): formulário por nicho, missão inicial, time completo montado no Luna e a skill braço direito do CEO."
---

# Gestor da Luna

Transforma uma demanda ("quero um relatório toda segunda", "monta um time para o cliente X", "revisão automática de PR") em: 1) a montagem certa no app Luna, 2) um tutorial passo a passo, 3) quando pedido, a execução no Mac por controle do computador.

Mapa completo e verificado do app: doc "Luna · mapa de funcionalidades, tutorial e usos" (https://claude.ai/artifact/2CYmDBxLBaR1eVMXQAx7qn) e `claude/luna-app-mapa-funcionalidades.md` no projeto. Consulte antes de afirmar que algo existe.

## Antes de criar qualquer projeto no Luna (regra do Kim, 03/12/2026)

1. **Pergunte: "esse projeto já existe no Luna?"** e confira a coluna de workspaces (nome, ícone e pasta). Se já existe, monte dentro dele. Nunca abra outro igual.
2. **Um negócio = um projeto só no Luna.** As frentes (dev, conteúdo, publicidade, site, gestão) ficam dentro dele, separadas por canais, cargos e subpastas. Só abra workspace separado se o dono pedir.
3. **Pergunte a cor do ícone** quando não estiver claro. Todos os ícones são **redondos**, com o desenho preenchendo o círculo (sem borda sobrando). Nunca deixe a sigla automática.

| Cor | Para quê | Exemplos |
| --- | --- | --- |
| **Verde** | O que é da Luna, ou em que a Luna está envolvida | LUNA VMF, INSTA LUNA, Publicidade da Luna |
| **Preto** | Ferramentas do Videomaker do Futuro | Future Sound |
| **Roxo** | Frentes que servem à Luna e ao Videomaker do Futuro, e podem ser distribuídas fora da Luna | Produção e gravação, CRM, Liquid Glass |
| **Preto com desfoque roxo** | O projeto Videomaker do Futuro: o professor dos agentes da Luna, ligado aos projetos roxos e pretos | Videomaker do Futuro · Agentes |

Projeto com logo própria usa a logo dentro dessa regra de cor (ex.: a gota do Future Sound sobre o preto).

## 0. Missão zero (chat novo, negócio sem histórico)

Use quando a skill é chamada num chat ou projeto sem nada construído: não há doc, missão nem time do negócio. O objetivo é sair do zero com uma missão que o Luna executa.

1. **Ler antes de perguntar.** Procure no projeto, nos chats passados e nos links que a pessoa mandou (site, repositório, Instagram, PDF). O que já está escrito não vira pergunta.
2. **Formulário por nicho.** Identifique o nicho (SaaS e ferramenta, marketing digital, empreendedorismo e negócio local, micronicho digital: infoproduto, mentoria, agência, creator; dev e software sob medida) e aplique `references/formulario-por-nicho.md`:
   - rodada 1 com perguntas de escolha (AskUserQuestion, até 4 por vez): nicho, estágio, frentes e nível de autonomia;
   - rodada 2 com as perguntas abertas do bloco do nicho, numa mensagem só, numeradas;
   - o que ficar sem resposta entra como `[hipótese]` ou `[pendência]`, nunca inventado.
3. **Missão inicial.** Gere `claude/<negocio>-missao-time-completo.md` com o modelo de `references/modelo-missao.md`: diagnóstico, briefing VMF de 12 pontos, time, workspaces, filas, gates, as duas primeiras semanas e o que fica com o dono.
4. **Oferecer o caminho** (uma pergunta, as duas opções lado a lado):
   - **"O Claude monta tudo no Luna"**: computer use no Mac, gasta mais créditos e tempo; o dono só aprova. Peça o acesso ao app Luna e siga a seção 6.6.
   - **"Eu monto à mão"**: entregue o tutorial da seção 4 com todos os textos prontos (cargos, notas, pedidos de arranque).
5. **Depois de montado, criar o braço direito do CEO.** Gere a skill `<negocio>-braco-direito` com `references/modelo-braco-direito.md` e proponha com `propose_skills`. Ela vira o gestor dessa operação nos próximos chats: junta tudo do Luna, leva ao CEO só o que precisa de decisão, grava cada aprovação e correção como regra e propõe automatizar o que já foi validado.
6. **Videomaker do Futuro.** Para estratégia, briefing e qualquer parte audiovisual (vídeo, motion, filme, recursos de vídeo dentro da ferramenta do nicho), carregue `doutrina-vmf`. Se a ferramenta do nicho puder ter função audiovisual, o Estrategista e o Tech Lead avaliam com o VMF o que entra no produto.
7. **Registrar.** Ao fim, grave no projeto o que foi montado (`claude/<negocio>-times-luna.md`) e o formulário respondido (`claude/<negocio>-formulario.md`).

## 1. Entender a demanda (sempre)

Responda para si, sem perguntar o que dá para deduzir:
- **Frente:** marketing digital, dev ou empresa.
- **Gatilho:** sob pedido, horário (rotina), evento (trilha/webhook) ou proativo (agente Luna).
- **Entrega:** onde o resultado cai (canal, WhatsApp, arquivo, PR, card no quadro).
- **Risco:** a ação publica, manda mensagem, gasta dinheiro, apaga ou mexe na main? Então tem aprovação humana.
- **Contexto:** que notas, conectores e skills os agentes precisam.

Só pergunte se faltar algo que muda a montagem (ex.: qual conta de IA, qual cliente, se pode publicar sozinho). No máximo uma pergunta.

## 2. Escolher a peça certa

| Precisa de | Use | Caminho no app |
| --- | --- | --- |
| Conversa pontual com um especialista | Agente | Dock > agente |
| Vários agentes conversando com pessoas | Canal | + de Canais |
| Algo que se repete num horário | Rotina (com etapas encadeadas) | ⋯ Mais > Rotinas > Nova rotina |
| Fluxo com condição, comando, paralelo ou aprovação | Trilha | ⋯ Mais > Trilha |
| Tarefa de código sem conflito | Worktree | ⋯ Mais > Worktree |
| Página ou tela montada ao vivo | Gatinhos (6, 8, 12, 16) | Arquivo > Gatinhos… |
| Repetir cliques num site sem API | Ensinar ("Me olha fazer") | Painel da Luna > Ensinar |
| Alguém que acorda e cuida do dia | Agente Luna | ⋯ Mais > Luna (cria a agente na hora) |
| Regras fixas para vários agentes | Cargo | ⋯ do agente > Criar cargo… |
| Instrução de um agente | Nota ligada ao card | Arrastar da borda do card até a nota |
| App externo | Conector | Luna > Ajustes > Conectores |
| Habilidade reaproveitável | Skill (SKILL.md, .zip, endereço ou MCP) | ⋯ do agente > Skills |
| Modelo pronto | Marketplace | Ícone da loja na coluna da esquerda |

## 3. Receitas por frente

**Marketing digital:** um workspace por cliente. Briefing numa nota ligada a todos os agentes. Agentes Pesquisa, Roteiro, Legenda e Revisão com cargos. Rotina de relatório às 8h publicada num canal ligado ao WhatsApp do cliente. Vigia de funil com "Me olha fazer". Concorrência semanal com navegador ou Apify. Landing com Gatinhos e deploy Vercel/Netlify. Conectores típicos: Canva, Notion, Webflow, Wix, Gamma, Composio (Drive, Gmail).

**Dev:** pasta do workspace = repositório git. Uma worktree por issue. Trilha de PR: gatilho no PR, revisão, comando de testes (código de saída decide), aprovação humana, merge. Plantão com Sentry/Cloudflare Logs por webhook. QA no Emulador e no Computador. Revisar sempre em ⋯ > Mudanças antes do commit. Conectores: GitHub (chave), GitLab, Linear, Vercel, Netlify, Supabase, Neon, Context7.

**Empresa:** um workspace por setor (Atendimento, Vendas, Financeiro, Gestão). Agente Luna como gerente com Confiança em "Pergunta" para mandar mensagem, publicar, gastar dinheiro e apagar. Resumo às 8h no WhatsApp do dono. Convites por link com permissões por workspace. Conectores: Intercom, Calendly, Stripe, Mercado Pago, Granola, Fireflies, Airtable. Quem não quer configurar vai para o Luna Cloud (implantação pela equipe da Luna).

## 4. Gerar o tutorial da demanda

Entregue como doc (ou na resposta se for curto), sempre nesta ordem:
1. **O que vamos montar** em uma frase, com gatilho e entrega.
2. **Antes de começar:** conta de IA ligada, pasta do workspace, conectores necessários.
3. **Passos numerados** com o caminho exato de cada clique (use a tabela da seção 2). Um passo = uma ação.
4. **Textos prontos:** briefing da nota, instruções de cada cargo, pedido de cada etapa da rotina ou trilha.
5. **Como testar:** rodar uma vez à mão, conferir no Calendário ou no canal.
6. **Cuidados:** cota, aprovações, o que não deixar no "Sozinho".

## 5. Operar o app no Mac (só quando pedirem para fazer)

- Bundle `app.luna.gpui`. Peça acesso ao app "Luna" (computer_resolve_access e computer_request_access).
- O app é GPUI, sem acessibilidade: não há elementos clicáveis por índice, só coordenadas.
- Se estiver em tela cheia noutro Space, os cliques em segundo plano não chegam e a janela não vem para o Space atual. Peça ao usuário para sair da tela cheia ou peça controle da tela cheia, avisando o motivo.
- O primeiro clique numa janela inativa só ativa a janela. Clique de novo e confirme com screenshot.
- Menus da barra funcionam em segundo plano por computer_app_menu: Luna (Ajustes…, Uso de tokens…), Arquivo (Novo workspace, Entrar no workspace de um amigo…, Gatinhos…), Editar (Duplicar layout, Buscar), Visualizar (Esconder ou mostrar os workspaces, Mostrar tudo, Tamanho real).
- Popovers e submenus (Conectar, seletor de modelo, App conectado >, Trilha >, Ajustes > Mais) abrem numa janela separada que sai em branco na captura e prende o foco. Se aparecer uma segunda janela de ~344x468 em computer_app_list_windows, clique no fundo vazio do canvas para fechar.
- Seletor de pasta: cmd+shift+g com o caminho; não aceita teclas em segundo plano.
- **Não clique sem querer criar:** "Luna" no ⋯ Mais cria uma agente e manda mensagem; "Continuar em outro agente" cria sessão; "Criar e começar" na worktree já põe o agente para trabalhar. Nunca envie mensagem a um agente, salve rotina, conecte app ou copie do Marketplace sem o usuário ter pedido aquilo.
- Excluir agente, nota ou workspace é permanente: confirme antes.
- **Cargos:** menu do workspace (setinha) > Cargos…. O campo de instruções só aceita foco em "Editar cargo": crie o cargo primeiro e depois edite. Para ir ao fim do texto, clique no fim e use End.
- **Modelo do agente:** seletor no composer; escolha a conta, o modelo e o esforço (Alto/Médio). Escape fecha.
- **Skills do agente:** ⋯ do agente > Skills > Pasta ou .zip. Skill de outro workspace aparece como "de <workspace>"; ligar importa para o atual.
- **Ícone do workspace:** clique direito > Escolher logo… > arquivo > Abrir > Salvar. A posição do menu muda conforme o ícone: confira com screenshot antes de clicar. Workspace compartilhado de outra conta não deixa trocar a logo.
- **Novo workspace:** Arquivo > Novo workspace > clique na lista, cmd+shift+g, caminho da pasta, Return > Criar workspace > Começar em branco.
- A ordem das conversas na barra lateral muda com o uso: dê zoom antes de clicar.
- Ao terminar, solte o controle (computer_release_full_control, computer_release_lock).

## 5.1 Montar times inteiros por importação (descoberto em 03/12/2026)

Criar agente por agente pelo controle da tela é lento. O menu do workspace tem **Exportar workspace…** e **Importar workspace…**. O arquivo é um .zip simples, que dá para gerar por código:
- **`workspace.json`:**
  - campos: `id`, `name`, `rootPath` (a pasta), `chatMode`, `logoPath`, `roles`, `skills`, `nodes` e `edges`;
  - `roles` são os cargos, com `id`, `name`, `color` e `instructions`; `skills` são os nomes das skills.
- **Nós:**
  - nó `agent`: `name`, `roles` (ids dos cargos), `model` {`id`: `claude-opus-5-5` ou `claude-sonnet-5-5`, `provider`: `anthropic`}, `effort` (`high` ou `medium`), `skills` (nomes) e `accountID`. **O primeiro agente vira o líder.**
  - nó `channel`: `title`, `messages: []` e `seen: {}`. Os membros entram por `edges` com `kind: channelMember` (canal → agente).
  - nós `note` (`markdown`, `title`, `color`) e `todo` (`title`, `items`).
- **`manifest.json`:** copie de um export do mesmo Mac (lista de contas). Tire o `accountID` do mesmo export.
- **`files/`:** `files/workspace-logos/<id>-xxxx.png` (o ícone) e `files/skills/<id>/<skill>/...` (a pasta inteira de cada skill).
- **Gerador pronto:** `future-sound/5-times-no-luna/luna/gera_ws.py` e `configs.py` no GitHub `videomaker-do-futuro`. Ele lê os cargos de arquivos `## Cargo "Nome" (Agente)`.
- **Importar:**
  - menu do workspace > Importar workspace…;
  - cmd+shift+g com o caminho do .zip > Importar;
  - cada importação cria um workspace novo, com ícone, agentes, cargos, skills ligadas e canais. **Use só para projeto que ainda não existe.** Se o projeto já existe, monte dentro dele (crie os agentes lá, ou teste antes o menu "Copiar de outro workspace", ainda não conferido). Em 03/12 os 4 times do Future Sound foram importados como 4 workspaces sem conferir que o projeto já existia, e precisaram ser juntados num só;
  - depois, mande o pedido de arranque ao líder (as rotinas o líder cria).
- **Cuidado no device_bash:** extraia zip com `unzip` (o zipfile do Python sem a flag UTF-8 estraga o acento no nome da pasta) e grave por cima com Python (o `unzip -o` precisa apagar e falha sem permissão).
- **Ainda por conferir:** importar com o mesmo `id` de um workspace que já existe pode duplicar; use ids novos.

## 6. Montar um negócio do zero (agência + dev da ferramenta)

Para quando chega um negócio ou ferramenta (site pronto, ferramenta por terminar, sem time) e o pedido é "monta o time completo igual ao da Luna". O líder monta tudo e o dono só aprova.

### 6.1 Levantar antes de montar (diagnóstico de 1 página)
- **O que existe:** site (link), código da ferramenta (repositório e versão), marca (logo, cores, fontes), conta do Instagram, oferta e preço, pagamento, docs e dossiês.
- **O que falta para vender:** liste o que trava a venda (instalador, login, pagamento, licença, onboarding, bugs). Isso vira a fila do dev.
- **Quem aprova:** o dono do negócio. Gates de estratégia (G2) e de publicação (G5) são sempre dele.
- **Público e nicho:** quem compra, que dor resolve, quem são os 5 concorrentes. Se faltar, o Estrategista pesquisa na primeira semana.
- Grave o diagnóstico como `00-DIAGNOSTICO.md` na pasta do workspace.

### 6.2 Um projeto só (pasta raiz do negócio = workspace)
Antes, confira se o projeto já existe no Luna (regra no topo). As frentes ficam dentro dele, cada uma com subpasta, canais e cargos:

| Frente | Subpasta | Para quê |
| --- | --- | --- |
| Gestão | a raiz | braço direito, painel do CEO, finanças, suporte |
| Dev | `1 App` | dev da ferramenta: a subpasta vira repositório git |
| Conteúdo | `4 Instagram e conteúdo` | agência de conteúdo orgânico |
| Publicidade | `5 Publicidade` | criativos pagos, institucional, motion de anúncio |
| Site e venda | `3 Site e venda` | página, oferta, checkout, funil (opcional se já estiver pronto) |

Ícone (clique direito > Escolher logo…): pela regra de cores do topo, redondo e preenchendo o círculo.

### 6.3 O time completo (nomes com o prefixo do negócio, ex.: "FS Gestor")
**Agência de conteúdo**
| Agente | Faz | Modelo · esforço |
| --- | --- | --- |
| Gestor (líder) | única conversa do dono; quebra a missão, distribui, cobra, faz o resumo do dia | Opus · Alto |
| Estrategista | mercado, concorrentes, público, ângulos, calendário do mês, pilares | Opus · Alto |
| Copy | ganchos, carrosséis, legendas, roteiros de reels | Opus · Médio |
| Arte | capas, carrosséis, texturas, peças na marca | Opus · Médio |
| Motion | reels e animações de UI/produto | Opus · Alto |
| Referências | coleta referências e tendências do nicho | Sonnet · Médio |
| Revisão | checklist de marca, texto e promessas antes do dono ver | Sonnet · Alto |
| Agendamento | fila, xadrez do feed, horários, publica o aprovado | Sonnet · Médio |

**Dev da ferramenta**
| Agente | Faz | Modelo · esforço |
| --- | --- | --- |
| Tech Lead (líder) | triagem, plano, revisão de PR, merge e release | Opus · Alto |
| Dev Front | interface, layout, performance (skills de dev/front) | Opus · Alto |
| Dev Back | servidor, contas, pagamento, licenças, banco | Opus · Alto |
| QA | testes, fumaça, vigia de logs, nada vai sem passar | Sonnet · Alto |

**Publicidade** (quando houver verba): Gestor de publicidade, Estrategista de criativos (estuda os anúncios vencedores do nicho), Copy de criativos, Motion de criativos, Produção. Fase 1 em um público amplo, fase 2 em nichos.

### 6.4 Para cada agente
1. **Cargo do time** (todos): quem é o dono, quem aprova, tom de marca, regras (sem travessão, copy humanizada, sem promessa que não dá para provar, nada publicado sem aprovação).
2. **Cargo da função**: o que entrega, formato, onde salva, para quem passa (contrato de handoff), o que nunca faz.
3. **Skills**: `doutrina-vmf` no líder, Estrategista e Copy; skills de copy (ganchos, headline, social) no Copy; skills de dev (front-end, layout, performance, testes) nos devs; skill de marca do negócio em todos; skill de agendamento no Agendamento.
4. **Modelo e esforço** pela tabela.
5. **Nota de briefing** ligada ao card (resumo do negócio, links, regras).

### 6.5 Canais, filas e rotinas
- **Canais:** conteúdo (#geral, #calendario, #copy, #arte-design, #motion-reels, #agendamento, #relatorios), dev (#geral, #correcoes, #dev, #releases).
- **Filas:** `Agendamento/fila.json` (conteúdo) e `correcoes.json` (dev), com status até "aprovada pelo dono" antes de publicar ou fazer release.
- **Sala de aprovação** (opcional): página local onde o dono aprova ou reprova com motivo.
- **Rotinas:** planejamento do mês (dia 20), checagem da fila (manhã), publicação do aprovado, triagem do dev (dias úteis), resumo do dia e relatório semanal. As rotinas o líder cria.

### 6.6 Ordem de execução
1. Diagnóstico (6.1) e aprovação do dono.
2. Perguntar se o projeto já existe no Luna. Se existe, montar dentro dele; se não, criar um só, com o ícone pela regra de cores, notas de briefing e canvas organizado por fases.
3. Agentes, cargos, skills, modelos e canais.
4. Missão de arranque para cada líder (Gestor e Tech Lead), com a fila inicial já semeada.
5. Primeira semana: Estrategista entrega mercado + calendário; Tech Lead entrega o plano para terminar a ferramenta; o dono aprova.
6. Registrar no projeto o que foi montado (`claude/<negocio>-times-luna.md`).

### 6.7 Missão pronta para outro chat
Quando o negócio tem um chat próprio no Claude com o contexto todo, escreva a missão como doc no projeto (`claude/<negocio>-missao-time-completo.md`) e entregue ao dono uma linha para colar naquele chat: "Leia `claude/<negocio>-missao-time-completo.md` e execute com a skill gestor-luna". O Claude não manda mensagem em outro chat sozinho.

## 7. Entregar

Uma linha sobre o que ficou montado ou o que o tutorial cobre, o link do doc e um próximo passo real (ex.: "ligar o WhatsApp para o resumo das 8h"). Atualize o mapa no projeto quando descobrir função nova.