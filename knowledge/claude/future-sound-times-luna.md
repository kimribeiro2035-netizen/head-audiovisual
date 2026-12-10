# Future Sound · times no app Luna (montado em 03/12/2026)

Pedido do Kim (CEO, 03/12, 01h02): implementar o projeto inteiro no Luna e gerar a missão para continuar, com dev, pagamento, deixar no ar, publicidade, conteúdo, gestão, as 3 fases e o lançamento com 30 dias grátis. Às 01:26 ele pediu também o **Consultor VMF** no time.

- **Missão:** `claude/future-sound-missao-time-completo.md`. No Mac: `~/Downloads/Future Sound Projetos/00-MISSAO.md`.
- **Formulário:** `claude/future-sound-formulario.md`.

## Correção de 03/12, 01h46: um projeto só
- **O erro:** os 4 workspaces abaixo foram abertos sem conferir que o Luna já tinha um projeto do Future Sound.
- **A regra do Kim:** um negócio é um projeto só no Luna.
- **A consolidação:** o chat "Squad conteúdos" está juntando tudo num projeto único do Future Sound, com ícone **preto e redondo**, porque o Future Sound é ferramenta do Videomaker do Futuro. As cores e o formato dos ícones estão em `claude/luna-app-icones-workspaces.md`.
- **Enquanto a consolidação durar,** este chat não mexe nos workspaces do Luna. A tabela abaixo mostra como os times foram montados; os nomes dos agentes, os cargos e as pastas continuam valendo dentro do projeto único.
- **As skills `gestor-luna` e `future-sound-braco-direito`** ganharam a regra: antes de abrir projeto, perguntar se ele já existe e qual é a cor do ícone.

## Como foi montado
- **Kits:** escritos na nuvem, testados e descompactados em `~/Downloads/Future Sound Projetos/`, sem sobrescrever o que existia.
- **Workspaces:** os 4 foram **importados** no Luna (menu do workspace > Importar workspace…) a partir de .zip gerados por código (`luna/gera_ws.py` e `configs.py` no GitHub). Cada um já veio com o logo do Future Sound, os agentes, os cargos, o modelo e o esforço de cada agente, as skills ligadas, os canais, as notas e as tarefas.
- **Arranque:** o pedido foi mandado aos 4 líderes às 01:32 e 01:33. Eles começaram na hora.
- **Sala de aprovação:** ligada pelo FS Gestor. O log diz "Sala de aprovação em http://127.0.0.1:8791/sala/".

## Workspaces e times (como foram importados, antes da consolidação)
| Workspace | Pasta | Agentes (o líder primeiro) | Canais |
| --- | --- | --- | --- |
| FS Diretoria | raiz `Future Sound Projetos` | FS Braço Direito, FS Consultor VMF, FS Financeiro e Métricas, FS Suporte e Comunidade | #geral, #painel-do-ceo, #financeiro, #suporte |
| FS App | `1 App` (repositório git) | FS Tech Lead, FS Dev Front, FS Dev Back, FS QA, FS Consultor VMF | #geral, #correcoes, #dev, #releases |
| FS Conteúdo | `4 Instagram e conteúdo` | FS Gestor, FS Estrategista, FS Copy, FS Arte, FS Motion, FS Referências, FS Revisão, FS Agendamento, FS Consultor VMF | #geral, #calendario, #copy, #arte-design, #motion-reels, #agendamento, #relatorios |
| FS Publicidade | `5 Publicidade` | FS Gestor de Publicidade, FS Estrategista de criativos, FS Copy de criativos, FS Motion de criativos, FS Produção, FS Consultor VMF | #geral, #criativos |

- **Modelos:** os líderes, os estrategistas, os devs, os Motion e o Consultor ficam em Opus 5.5 com esforço Alto. Copy e Arte ficam em Opus 5.5 Médio. Revisão, QA, Financeiro, Suporte, Referências, Agendamento e Produção ficam em Sonnet 5.5.
- **Cargos:** cada agente tem o cargo do time e o cargo da função. Os textos estão em `02-CARGOS-DIRETORIA.md`, `1 App/02-cargos-e-rotinas-dev.md`, `4 Instagram e conteúdo/02-cargos-e-rotinas.md` e `5 Publicidade/01-CARGOS.md`.
- **Consultor VMF:**
  - O que é: um especialista audiovisual com a mente do Videomaker do Futuro, que conhece o fluxo de edição do briefing à entrega.
  - Onde está: foi importado um em cada workspace, para qualquer frente consultar. No projeto único basta um.
  - O que mantém: `consultoria/dores-do-workflow.md`, `ideias-de-produto.md` e `respostas/`.

## Decisões do Kim (03/12)
- **CEO e aprovador:** o Kim. O fechamento do time é do braço direito.
- **Oferta:**
  - plano único;
  - 30 dias grátis com cartão, com cobrança no dia 31;
  - os 300 primeiros pagam R$ 16,99 por mês para sempre; depois, R$ 34,99.
  - Não existe "reservar o valor por 30 dias".
- **Verba:** sem verba de anúncio agora. A publicidade produz para o orgânico.
- **Organização:** ~~um workspace por frente~~ substituído às 01h46 por **um projeto só no Luna**, com as frentes dentro dele.
- **Skills:** toda skill criada ou alterada sobe para o repositório privado `skills-videomaker-do-futuro` no GitHub (ver `claude/skills-no-github.md`).

## Filas
- **Dev (`1 App/correcoes.json`):**
  - L-01 a L-12 são o lançamento: Render, Mercado Pago, plano único com lote, atualização pela internet, instalador, e-mails, cancelar no app, site novo, termos, licenças, onboarding e métricas.
  - Depois vêm C-003, C-009 a C-014.
  - O `scripts/testar_contas.py` passou com 28/28 (Mercado Pago de mentira).
- **Conteúdo (`Agendamento/fila.json`):**
  - aprovador Kim e a oferta nova;
  - o post 6 voltou para "em produção", porque o slide 5 tinha a oferta antiga;
  - os posts 2, 3 e 5 estão na Sala.
- **Publicidade:** `criativos/quadro.md` com P-01 a P-09.

## Braço direito
- **No Luna:** o agente FS Braço Direito.
- **No Claude:** a skill `future-sound-braco-direito`, proposta em 03/12 e atualizada às 01h50 com a regra do projeto único e das cores.

## Pendente
1. **Consolidação no projeto único:** é feita pelo chat "Squad conteúdos". Depois dela, conferir onde ficou cada agente e atualizar esta nota.
2. **Workspace vazio "Future Sound Projetos":** criado no chat da Luna na mesma pasta raiz. O destino dele fica com a consolidação. Apagar só com o OK do Kim.
3. **Rotinas:** quem cria são os líderes. Conferir se foram criadas.
4. **Lista do Kim:** está na missão, seção 8.
5. **`~/Downloads/_fs_transferencia/`:** arquivos de transferência e as pastas `luna-import` e `lixo-nome-errado-4I`. O Kim pode apagar.
