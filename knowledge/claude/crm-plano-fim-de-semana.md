# CRM Luna · plano de execução do fim de semana (sexta 04/12, 18h, a domingo 06/12)

Decisão do Luiz (03/12, 03h31): o CRM é o projeto robusto e roda nos fins de semana.
- **Regra dos créditos:** a cota renova no sábado. Sexta, do fim da tarde até a meia-noite, gasta o que sobrou da semana. Sábado e domingo são dias de CRM. De segunda a sexta, os créditos principais vão para Luna (Agência Luna e Publicidade), Videomaker do Futuro, Liquid Glass e Future Sound.
- **Missão completa:** `~/Downloads/Luna Projetos/MISSAO-CRM-LUNA.md` (módulos, layouts, nichos, stack, regras; time na seção 6.1).
- **Chat CEO no Claude:** um chat no projeto "head audiovisual" com a skill `crm-braco-direito`, que acompanha, cobra e leva ao Luiz o que precisa de decisão.
- **Primeiro cliente real (decisão do Luiz, 03/12, 06h02): Ribeiro Advocacia.** O modelo de nicho "advocacia" e o teste com o perfil dele entram neste fim de semana. Regras na seção 7 da `MISSAO-CRM-LUNA.md`. Os dados reais só entram com a liberação do Luiz.

## Time no Luna (reforçado em 03/12, 06h30, pedido do Luiz)
Workspace CRM (ícone roxo, pasta LUNA VMF). 9 agentes, todos com o cargo "Time CRM Luna" + o cargo da função:
| Agente | Função |
|---|---|
| Maia - Líder do projeto | arquitetura do produto e gestão do fim de semana |
| Iris - Pesquisa e Arquitetura | modelo de dados e motor de montagem por nicho |
| Theo - Design e Front-end | front-end |
| Bruno - Back-end e Automação | back-end, dados e permissões |
| Clara - Copy e QA | copy, mensagens e roteiros |
| **Lia - UI e layouts** (nova) | os 4 layouts e o sistema visual, celular primeiro |
| **Otto - Automação e WhatsApp** (novo) | Cloud API da Meta em sandbox, opt-in, janela de 24 h, Google Agenda |
| **Vera - QA** (nova) | testes de cada etapa, celular, permissões, regras do nicho |
| **Helena - Consultora de Advocacia** (nova) | mediadora do nicho advocacia e do Ribeiro Advocacia: valida funil, campos, mensagens, automações, permissões e telas com OAB, sigilo e LGPD; ponte com o escritório. Skill `consultor-advocacia-crm` ligada |

- **Canais:** #geral (os 9), #dev (Maia, Theo, Bruno, Clara, Lia, Otto, Vera), **#nicho-advocacia** (Maia, Iris, Clara, Helena, Lia, Otto, Vera).
- **Arquivos:** `~/Downloads/Luna Projetos/crm-skills/consultor-advocacia-crm/SKILL.md` e `crm-skills/CARGOS-REFORCO-CRM.md`.
- **Falta (Maia faz no arranque):** ligar as skills de Lia (ui-ux-pro-max, layout-de-ferramentas, emil-design-eng), Otto (webapp-testing) e Vera (webapp-testing, fix-layout-shift); criar os outros canais da missão.

## Antes de sexta 18h (preparação)
| Quem | O quê |
|---|---|
| Luiz | Escolher se o CRM roda só local no fim de semana (recomendado) ou já cria a conta no Supabase. WhatsApp e Google Agenda ficam em modo de teste até ele liberar. |
| Maia | Canais por frente: #produto-e-arquitetura, #front-e-layouts, #back-e-dados, #whatsapp-e-automacao, #copy-e-mensagens, #qa, #reuniao. Componentes: MISSAO, este plano, quadro, navegador. |
| Maia | Skills ligadas: dev (layout-de-ferramentas, frontend-design, ui-ux-pro-max, web-design-guidelines, vercel-react-best-practices, supabase-postgres-best-practices, webapp-testing), doutrina-vmf (Maia e Clara), copy (Clara). |
| Helena | Antes da etapa 1: as regras do nicho advocacia para Iris, Lia e Clara. |

## Sexta 04/12
| Hora | Etapa | Entrega para o Luiz abrir |
|---|---|---|
| 18h a 19h | **Arranque** | Maia lê missão e plano, distribui, cria os canais e a fila. Iris fecha o modelo de dados. |
| 19h a 23h30 | **Etapa 1 · Anamnese e base** | Formulário da anamnese funcionando (local), `perfil-do-negocio.json` de exemplo (clínica, mentoria e escritório de advocacia com o perfil do Ribeiro), modelo de dados no Postgres local, os **4 layouts em tela estática** (Lia) com prévia. |
| 23h30 | Gate | Luiz escolhe o layout (ou deixa para sábado 9h). |

## Sábado 05/12
| Hora | Etapa | Entrega |
|---|---|---|
| 9h a 13h | **Etapa 2 · Coração** | Contatos, funil kanban com arrastar e soltar, tarefas e painel, com dados de demonstração, no layout escolhido. |
| 14h a 19h | **Etapa 3 · Atendimento e WhatsApp** | Caixa de entrada única e automações em sandbox (Otto), sem envio real. Helena aprova os fluxos do nicho advocacia. |
| 20h a 23h | **Etapa 4 · Agenda, aplicação e closer** | Agenda com link público (local), aplicação com pontuação, área do closer com roteiro e objeções (no nicho advocacia: consulta, prioridade da triagem e dúvidas frequentes). |
| 23h | Gate | Luiz testa as etapas 2 a 4 (Vera testa antes). |

## Domingo 06/12
| Hora | Etapa | Entrega |
|---|---|---|
| 9h a 13h | **Etapa 5 · Criativos e relatórios** | Biblioteca de criativos com UTM e leads por criativo, relatórios por etapa, origem, criativo e closer, exportar planilha. |
| 14h a 19h | **Etapa 6 · Template** | Motor de montagem por nicho, os 12 modelos, teste completo com clínica, mentoria de alto ticket e Ribeiro Advocacia (funis de clientes e de órgãos públicos, urgência, conflito de interesses, regras da OAB, campos sensíveis), com o checklist da Helena. |
| 20h a 22h | **Fechamento** | QA final (Vera), guia curto de uso, vídeo ou prints, lista do que falta para produção. |
| 22h | Gate | Luiz aprova a versão 1 do template. |

## Regras do fim de semana
- Cada etapa termina com: o que foi feito, o que foi testado, onde abrir e o que falta decidir (no #geral e no chat CEO).
- Nada vai para cliente real, nada de WhatsApp real, nenhuma chave no código.
- Se uma etapa atrasar, a seguinte começa mesmo assim com o que existe, e o que sobrou vai para o próximo fim de semana. Dia de semana é dos outros projetos.
- Agente sobrecarregado pede reforço à Maia no #reuniao; Maia leva ao Luiz se precisar de agente novo.
- Licenças: Twenty e Cal.com (AGPL) só como referência.

## Depois do fim de semana: implantação no Ribeiro Advocacia
1. **Aprovação:** o Luiz aprova a versão 1; o Dr. Luiz aprova os roteiros e as mensagens (Helena prepara a lista).
2. **Número do WhatsApp:** número novo do escritório ou o atual do Dr. na API oficial. Conferir as regras da Meta antes.
3. **Infra:** Supabase e deploy, com os dados reais separados dos de demonstração.
4. **Duas semanas no degrau 1:** o CRM registra e sugere as respostas, e o Dr. envia.
5. **Contratado vira caso:** o card abre a pasta do caso no workspace Ribeiro Advocacia.
