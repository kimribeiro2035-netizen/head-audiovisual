# Ribeiro Advocacia · missão inicial do escritório no Luna

**Fase 1: time completo de advocacia (com o time de atendimento dentro do escritório).** A agência de conteúdo vem na fase 2.

- **Dono e aprovador:** Dr. Luiz Ribeiro (@ribeiroadvocacia).
- **Quem implanta no Luna:** Luiz Kim, com a skill `braco-direito-luna`.
- **Montado em:** 03/12/2026, a partir de pesquisa no GitHub, nas normas da OAB e do CNJ, no perfil do Instagram e nas respostas do Luiz Kim às 05h55 (`claude/ribeiro-advocacia-formulario.md`).

---

## 0. Resumo

1. Um workspace só, **Ribeiro Advocacia**, com 16 agentes de prefixo **RA**, em quatro núcleos: Direção, Núcleo Jurídico, Atendimento e Gestão.
   - O Direito Público se divide em dois agentes porque ele atua dos dois lados: contra o Poder Público e para o Poder Público.
   - O atendimento começa do zero: hoje é tudo manual, no WhatsApp dele. A primeira entrega é o formulário de triagem com o funil de clientes (seção 4.5).
2. A IA prepara e o Dr. Luiz decide. Nada é protocolado, enviado a cliente com conteúdo jurídico ou cobrado sem a aprovação dele.
3. A base vem de repositórios abertos do GitHub, curados por licença e qualidade (seção 3). 12 skills entram prontas, 8 entram adaptadas e 5 repositórios servem só de estudo.
4. O escritório fica em **Rio Branco, Acre**, e atende também clientes de fora. Isso define tribunal, sistema, feriados e fuso:
   - TJAC no **eproc**, com o SAJ ainda nos processos antigos;
   - Justiça Federal na Seção Judiciária do Acre (TRF1, PJe);
   - horário **2 h atrás de Brasília**.
   - Para os clientes de fora: consulta por vídeo, contrato e procuração com assinatura eletrônica, e processos acompanhados em qualquer tribunal pelo DataJud e pelo DJEN.
5. A regra que mais protege o Dr. Luiz: **nenhum julgado entra numa peça sem link da fonte oficial**. Tribunais estão multando por jurisprudência inventada por IA.

---

## 1. Diagnóstico

### O que existe
- **Instagram:** @ribeiroadvocacia, com 8 posts, 362 seguidores e 393 seguindo.
  - Bio: "Transformando conflitos em soluções jurídicas. Direito Público & Direito de Família. Defesa estratégica | Apoio humano. Proteja seus direitos".
  - Link para o WhatsApp.
- **WhatsApp do escritório:** (68) 99944-1424.
- **Foto profissional** no perfil. Ainda não há logo nem identidade visual no Instagram.
- **OAB e certificado digital:** ele tem os dois.
- **Atendimento:** tudo manual. Ele mesmo responde o WhatsApp. Não há CRM, formulário de entrada nem registro de quem chegou e do que precisa.
- **Carteira de processos:** ainda não está listada em lugar nenhum. Ele vai cadastrar no workspace (seção 4.6).

### Onde ele atua (fatos verificados)
- **Justiça estadual:** TJAC.
  - O processo eletrônico novo é o **eproc**. A migração do SAJ começou em 07/07/2025.
  - Os processos anteriores seguem no **SAJ** até migrarem.
  - Regras em vigor: Resolução TPADM 310/2024, Provimento Conjunto 1/2026 e Portaria Conjunta 227/2025, que dá 5 dias ao procurador quando o processo migra.
- **Justiça Federal:** Seção Judiciária do Acre, no TRF1, que usa o PJe.
- **Fuso:** o Acre está 2 h atrás de Brasília. O Mac do Luna roda no horário de Brasília. **Toda rotina precisa dos dois horários.**

### As dores de um advogado que ainda não usa IA (o que o time resolve)
| Dor | Quem resolve |
| --- | --- |
| Ler publicações e intimações todo dia, em sistemas diferentes (DJEN, eproc, SAJ, PJe) | RA Controladoria |
| Contar prazo à mão, com feriado local, dobra da Fazenda e recesso | RA Controladoria |
| WhatsApp tomando o dia, com cliente pedindo andamento e gente nova perguntando "quanto custa" | RA Recepção e RA Acolhimento |
| Documentos chegando em foto, faltando peça, fora de ordem | RA Documentos |
| Escrever do zero peças que se repetem (alimentos, divórcio, MS de servidor, PAD) | RA Redator, RA Família e os dois agentes de Público |
| Pesquisar jurisprudência sem tempo, com risco de citar julgado errado | RA Pesquisa e RA Revisor |
| Autos grandes para estudar antes de audiência | RA Estratégia do Caso |
| Cálculo de alimentos e de atualização | RA Cálculos |
| Honorários sem padrão, cobrança esquecida | RA Financeiro |
| Sigilo, LGPD e regras da OAB sobre IA | RA Compliance |

### Restrições (valem para todos os agentes)
- **Recomendação CFOAB 001/2024** (uso de IA generativa na advocacia). Tem quatro eixos:
  - legislação aplicável;
  - confidencialidade e privacidade;
  - prática jurídica ética;
  - comunicação ao cliente sobre o uso de IA.
- **Provimento CFOAB 205/2021** (publicidade):
  - o chatbot é permitido para facilitar a comunicação, desde que não afaste a pessoalidade nem o poder decisório e a responsabilidade do advogado;
  - não pode haver captação de clientela, menção a honorários, gratuidade ou descontos, promessa de resultado, uso de casos concretos nem mala direta;
  - grupo de WhatsApp só com pessoas determinadas.
- **Segredo de justiça em família** (CPC art. 189, II). A API pública do DataJud **não devolve processo em segredo**. Os processos de família, então, se acompanham pelas intimações do próprio advogado: Domicílio Judicial Eletrônico, DJEN e eproc.
- **LGPD:** dados de crianças, saúde e violência doméstica são o material mais sensível do escritório. Os nomes saem anonimizados antes de qualquer pesquisa ou rascunho que não precise deles.
- **Jurisprudência falsa dá multa.** TJSC, TJSP, TRT-2, TRT-3, TRT-18, TST e TSE já multaram por precedente inexistente gerado por IA, alguns com ofício à OAB.

### Respostas do dono (03/12, 05h55)
| Pergunta | Resposta |
| --- | --- |
| Onde atua | Rio Branco (AC). Atende também clientes de fora. |
| Direito Público | Dos dois lados: contra e para o Poder Público. |
| Processos ativos | Sem lista. Ele vai cadastrar no workspace. |
| Quem responde o WhatsApp | Ele mesmo. Sem CRM, sem formulário, sem nenhum atendimento estruturado. |
| Certificado digital e OAB | Tem os dois. |
| Intimações | "Chegam no escritório dele." |
| Cor do ícone | Vermelho com azul. |

### Pendências que ainda faltam
1. **Número da OAB/AC.** O DJEN permite buscar as comunicações pelo número e pela UF da OAB. É o jeito de a Controladoria achar todas as intimações dele sem depender da lista de processos.
2. **Por onde as intimações chegam de fato:** Domicílio Judicial Eletrônico, e-mail, painel do eproc ou do PJe, ou um sistema de recorte de publicações pago. "No escritório" pode ser qualquer um deles.
3. **Clientes do lado público:** quais prefeituras, câmaras ou órgãos ele assessora hoje. A lista é necessária para a checagem de conflito (regra 9).

---

## 2. Regras de ouro do escritório (cargo do time, vale para os 16)

1. **O Dr. Luiz assina e decide.** Os agentes preparam, conferem e lembram. Ninguém protocola, assina, confirma leitura de intimação, manda parecer a cliente, fecha honorário ou publica nada.
2. **Fonte ou nada.**
   - Todo julgado, súmula ou tema leva o link do site oficial do tribunal e a data da consulta.
   - Sem link, o julgado sai da peça.
   - A lei é citada pelo texto vigente no Planalto ou no LexML.
3. **Sigilo primeiro.**
   - Nome de criança, de vítima e dado de saúde ficam fora de pesquisa e de rascunho genérico. Use iniciais.
   - Pasta do caso só no workspace do escritório.
4. **Atendimento humano.** O cliente de família chega abalado. O tom é acolhedor, simples e sem juridiquês. A urgência sobe na hora: violência, ameaça, prisão civil, liminar de saúde e prazo de horas.
5. **Ética da OAB na conversa:**
   - não prometer resultado;
   - não dizer preço no primeiro contato (o valor sai na consulta, pelo Dr.);
   - não oferecer serviço a quem não pediu;
   - dizer ao cliente, no contrato, que o escritório usa IA com supervisão do advogado.
6. **Prazo é sagrado.**
   - Todo prazo tem dono, data fatal e alertas D-5, D-3 e D-1.
   - Protocolo até as 20h do Acre (22h de Brasília) no dia fatal, nunca no limite.
7. **Escrita:** português claro, sem travessão, sem cara de IA, no estilo das peças do próprio Dr. Luiz.
8. **Registro:** todo caso tem pasta, ficha e linha do tempo. O que um agente faz fica escrito para o próximo.
9. **Os dois lados do Direito Público:**
   - O escritório atua para órgãos públicos e também contra o Poder Público. Antes de aceitar um caso contra um ente, a Compliance confere se aquele ente (ou um gestor dele) é ou foi cliente.
   - Se houver choque, o caso vai ao Dr. antes de qualquer resposta ao cliente.
   - A lista de entes clientes fica em `00-escritorio/entes-clientes.md`.

---

## 3. Curadoria do GitHub (o que entra, o que adapta, o que só se estuda)

Repositórios lidos e conferidos em 03/12/2026: licença, conteúdo e se servem ao direito brasileiro.

**Legenda:**
- **Instalar:** entra como está.
- **Adaptar:** entra com mudanças para o TJAC e o Acre, virando skill própria.
- **Estudar:** sem licença ou fora do nicho. Serve de referência e não é copiado.

### 3.1 Prazos, publicações e processos
| Repositório | O que resolve | Licença | Veredito | Agente |
| --- | --- | --- | --- | --- |
| `rvsanches/skills-datajud-djen` | 2 skills com o que só se aprende operando as APIs do CNJ: DataJud (metadados e movimentos) e DJEN (Comunica PJe, intimações) | MIT | Instalar | RA Controladoria, RA Tech |
| `DeHor-Labs/mcp-juridico-brasil` (146★) | Servidor MCP: DataJud com 92 tribunais, prazos em dias úteis pelo CPC, monitoramento e, com credencial do advogado, o Domicílio Judicial Eletrônico | MIT | Instalar como conector. A ferramenta `confirmar_leitura_intimacao` fica **bloqueada**, porque produz efeito jurídico | RA Controladoria |
| `neimaciel/prazo-sentinel` | Contagem de prazo (dias úteis e corridos, dobras dos arts. 183, 186 e 229, recesso do art. 220), alertas D-5, D-3 e D-1, roteiro de prazo perdido e registro de diligência | MIT | Adaptar: calendário de feriados do TJAC e do Acre em `lib/` e o fuso | RA Controladoria |
| `Mcp-Brasil/mcp-brasil` (1.883★) | MCP com 70 APIs públicas: DataJud, Portal da Transparência, TCU e outras | MIT | Instalar | RA Público Cidadão, RA Público Gestão, RA Pesquisa |
| `marcosmarf27/pje-ia` | Extensão gratuita do Chrome que lê e organiza processos dentro do PJe (TRF1) | não declarada | Estudar e testar só na máquina do Dr., sem dado de cliente | RA Tech |

### 3.2 Direito de Família e Sucessões
| Repositório | O que resolve | Licença | Veredito | Agente |
| --- | --- | --- | --- | --- |
| `neimaciel/familia-pro` | Divórcio no cartório ou em juízo (CPC 733), alimentos com planilha do binômio, plano de convivência detalhado, protocolo Maria da Penha, execução de alimentos (rito da prisão ou da penhora) | MIT | Adaptar → `familia-ribeiro` | RA Família |
| `neimaciel/sucessoes-inventario` | Inventário e partilha, cartório ou juízo, vocação hereditária, ITCMD por estado | MIT | Adaptar (ITCMD do Acre) | RA Família |
| `ericbmen/skills-juridicas-formatted` (pasta `familia_familia`, 30 peças) | Roteiros por ação: alimentos, gravídicos, guarda, visitas, alienação parental, socioafetiva, curatela, medida protetiva e outras | sem licença | Estudar: checklists de requisitos para reescrever no `familia-ribeiro` | RA Família |

### 3.3 Direito Público
| Repositório | O que resolve | Licença | Veredito | Agente |
| --- | --- | --- | --- | --- |
| `ericbmen/skills-juridicas-formatted` (pasta `administrativo_administrativo`, 14 peças) | MS contra ato administrativo, MS em concurso, defesa em PAD, improbidade (ação e defesa), impugnação de edital, recurso licitatório, LAI | sem licença | Estudar e reescrever no `publico-ribeiro` e no `gestao-publica-ribeiro` | RA Público Cidadão, RA Público Gestão |
| `oliveiracarlosadv/InteligenciaClaude` (`caao-direitoservidorpublicopa`) | Direitos do servidor (estabilidade, PAD, progressões, gratificações, licenças, aposentadoria), feito para o Pará | CC BY 4.0 | Adaptar ao Acre e aos municípios dele, com atribuição ao autor | RA Público Cidadão |
| `neimaciel/tributario-defesa` | Execução fiscal (triagem de 5 dias, prescrição), defesa administrativa, transação | MIT | Instalar só se houver demanda fiscal (execução fiscal do lado do contribuinte ou do município) | RA Público Gestão |

### 3.4 Pesquisa, redação e defesa estratégica
| Repositório | O que resolve | Licença | Veredito | Agente |
| --- | --- | --- | --- | --- |
| `neimaciel/jurisprudencia-verificada` | Pesquisa anti-alucinação: só julgado com fonte, teste de vigência (repetitivos, súmulas, superação) | MIT | Instalar | RA Pesquisa |
| `guifleischfresser/assistente-juridico-claude` (26 skills) | Feito para o direito brasileiro, com a Res. CNJ 615/2025 e a Rec. OAB 001/2024. Entram as skills `verificar-citacoes`, `anonimizar`, `aprender-meu-estilo`, `formatar-peca`, `advogado-do-diabo`, `mapa-de-teses` e `consentimento` | MIT | Instalar **só essas skills**. O instalador automático não roda: ele mexe nas configurações do Mac | RA Pesquisa, RA Redator, RA Revisor, RA Compliance |
| `neimaciel/redator-adversarial` (20★) | Escreve a peça e depois simula o juiz e a parte contrária, com relatório de fragilidades por gravidade e checklist antes do protocolo | MIT | Instalar | RA Revisor, RA Redator |
| `neimaciel/civel-contencioso` | Inicial, contestação, réplica e tutelas, com checklists do CPC (arts. 319, 337, 341, 300) | MIT | Instalar | RA Redator |
| `neimaciel/recursal-master` | Cabimento, prequestionamento, filtros do STJ e do STF | MIT | Instalar | RA Redator |
| `neimaciel/resumo-autos` | Estudo de autos volumosos: linha do tempo, mapa de provas e quadro de teses, citando a folha | MIT | Instalar | RA Estratégia do Caso |
| `neimaciel/acordo-strategist` | Vale a pena o acordo? Árvore de decisão, faixa de acordo e minuta | MIT | Instalar | RA Estratégia do Caso |
| `neimaciel/calculo-liquidacao` | Índice certo por período (EC 113, Lei 14.905, ADC 58) e memória de cálculo | MIT | Instalar | RA Cálculos |
| `neimaciel/execucao-patrimonial` | Sisbajud, Renajud, Infojud, CNIB e fraude à execução: serve para executar alimentos | MIT | Instalar | RA Cálculos, RA Família |
| `fbmoulin/legal-ocr-skill` | OCR de documento jurídico escaneado (o cliente manda foto pelo WhatsApp) | MIT | Instalar | RA Documentos |

### 3.5 Atendimento, cliente e gestão
| Repositório | O que resolve | Licença | Veredito | Agente |
| --- | --- | --- | --- | --- |
| `neimaciel/intake-conflitos` | Cliente novo: conflito de interesses (CED-OAB), cadastro, checklist de documentos por causa, formalização em 48 h | MIT | Adaptar → `atendimento-ribeiro` | RA Recepção, RA Documentos |
| `neimaciel/relatorio-cliente` | Andamento traduzido para o leigo (WhatsApp e e-mail), expectativa honesta, protocolo de má notícia | MIT | Instalar | RA Acolhimento |
| `neimaciel/gestao-escritorio` | Fechamento mensal de 1 página, honorários de êxito ponderados, provisão de risco, funil | MIT | Instalar | RA Financeiro |
| `neimaciel/compliance-pro-lgpd` | LGPD do escritório: fluxos, modelos e varredura de dado pessoal | AGPL-3.0 (livre para uso interno; não redistribuir alterado) | Instalar | RA Compliance |
| `SimplesficaErp/advogado-juridico` (31★) | Orquestrador que pergunta antes de gerar, checagem de conflito, conteúdo dentro da ética da OAB, honorários | sem licença (o README aponta outro autor) | Estudar o padrão de perguntas antes de gerar | RA Braço Direito |

### 3.6 Só referência
- **`anthropics/knowledge-work-plugins` (pasta `legal`, Apache-2.0):** skills de jurídico corporativo dos EUA (NDA, fornecedor, contrato). Fora do nicho; vale o padrão de briefing de reunião e avaliação de risco.
- **`lawve-ai/awesome-legal-skills` (990★, CC BY-NC-ND):** a maior lista internacional de skills jurídicas. Serve para acompanhar novidades, não para copiar.
- **`jtrecenti/juscraper` e `abjur/*`:** raspagem de tribunais e jurimetria. Ficam para quando o escritório quiser medir tempo e resultado por vara.

> Toda skill de terceiro instalada entra em `TERCEIROS.md` no repositório `skills-videomaker-do-futuro`, com link e licença. As adaptadas viram skills próprias com o sufixo `-ribeiro` e mantêm a atribuição.

---

## 4. O escritório no Luna

### 4.1 Projeto
- **Workspace:** **Ribeiro Advocacia**, um só.
  - Ícone redondo, **vermelho com azul**, escolhido pelo Dr. em 03/12. Até existir logo, o ícone é a balança ou as iniciais "RA" sobre as duas cores. A identidade completa sai na fase 2.
- **Pastas:**
  - `00-escritorio/` (briefing, regras, modelos do Dr., tabela de honorários);
  - `casos/<ano>-<nº>-<sobrenome>/` (ficha, documentos, linha do tempo, peças);
  - `filas/`;
  - `relatorios/`.

### 4.2 Organograma
```
Dr. Luiz Ribeiro (decide e assina)
        │
   RA Braço Direito  ← única conversa do Dr.
        │
 ┌──────┼──────────────────┬──────────────────┐
Núcleo Jurídico      Atendimento          Gestão
- Controladoria      - Recepção           - Financeiro
- Família            - Acolhimento        - Compliance
- Público Cidadão    - Documentos         - Tech
- Público Gestão     - (formulário + funil)
- Estratégia do Caso
- Pesquisa
- Redator
- Revisor Adversarial
- Cálculos
```

### 4.3 Os 16 agentes
| # | Agente | Faz | Skills | Modelo · esforço |
| --- | --- | --- | --- | --- |
| 1 | **RA Braço Direito** (líder) | Única conversa do Dr.; quebra pedidos, distribui, cobra, junta o que precisa de decisão; resumo do dia e da semana | `ribeiro-braco-direito`, `cargo-time-ribeiro` | Opus · Alto |
| 2 | **RA Controladoria** | Lê DJEN, Domicílio, eproc, SAJ e PJe; abre prazo com dono e data fatal; vigia a migração SAJ→eproc (os 5 dias) | `skills-datajud-djen`, MCP `mcp-juridico-brasil`, `prazos-ribeiro` (vindo do prazo-sentinel) | Sonnet · Alto |
| 3 | **RA Família** | Divórcio, alimentos (fixação, revisão, exoneração, execução), guarda e convivência, união estável, paternidade, Maria da Penha, curatela, inventário | `familia-ribeiro`, `sucessoes-inventario`, `execucao-patrimonial` | Opus · Alto |
| 4a | **RA Público Cidadão** (contra o Poder Público) | Servidor (PAD, progressão, gratificação, estágio probatório, aposentadoria), concurso, MS, saúde contra o Estado (medicamento, tratamento fora do domicílio), multa e auto de infração, LAI | `publico-ribeiro`, MCP `mcp-brasil` | Opus · Alto |
| 4b | **RA Público Gestão** (para o Poder Público) | Assessoria a prefeituras, câmaras e órgãos: pareceres, licitação e contratos (Lei 14.133/2021), defesa de gestor no TCE-AC, defesa em improbidade, respostas a órgãos de controle | `gestao-publica-ribeiro`, MCP `mcp-brasil` (Transparência, TCU) | Opus · Alto |
| 5 | **RA Estratégia do Caso** | Defesa estratégica: estudo dos autos, mapa de teses e provas, risco, acordo ou litígio, roteiro de audiência | `resumo-autos`, `acordo-strategist`, `mapa-de-teses` | Opus · Alto |
| 6 | **RA Pesquisa** | Jurisprudência e lei com fonte oficial e teste de vigência; nada sem link | `jurisprudencia-verificada`, `verificar-citacoes`, `anonimizar` | Opus · Alto |
| 7 | **RA Redator** | Minuta da peça no estilo do Dr., com o timbre do escritório | `pecas-ribeiro` (vindo de `aprender-meu-estilo` com as peças do Dr.), `civel-contencioso`, `recursal-master`, `formatar-peca` | Opus · Alto |
| 8 | **RA Revisor Adversarial** | Simula o juiz e a parte contrária, confere cada citação e roda o checklist antes do protocolo | `redator-adversarial`, `advogado-do-diabo`, `verificar-citacoes` | Opus · Alto |
| 9 | **RA Cálculos** | Planilha de alimentos (binômio), débito alimentar, atualização e liquidação, memória de cálculo | `calculo-liquidacao`, `execucao-patrimonial` | Sonnet · Alto |
| 10 | **RA Recepção** | Atende o WhatsApp; acolhe, entende o caso em poucas perguntas, separa urgência, agenda a consulta com o Dr.; nunca dá parecer nem preço | `atendimento-ribeiro` (vindo de intake-conflitos), `triagem-ribeiro` | Sonnet · Médio |
| 11 | **RA Acolhimento** | Relacionamento com o cliente ativo: andamento traduzido, lembrete de audiência, preparo emocional e prático, pós-caso | `relatorio-cliente`, `atendimento-ribeiro` | Opus · Médio |
| 12 | **RA Documentos** | Checklist por causa, cobrança de documento faltante, OCR de foto, organização da pasta, procuração e contrato a partir dos modelos do Dr. | `legal-ocr-skill`, `atendimento-ribeiro`, `consentimento` | Sonnet · Médio |
| 13 | **RA Financeiro** | Proposta de honorários pela tabela da OAB/AC, contratos, parcelas, cobrança educada, fechamento do mês | `gestao-escritorio`, `honorarios-ribeiro` | Sonnet · Médio |
| 14 | **RA Compliance** | Conflito de interesses antes de aceitar caso, LGPD, política de uso de IA do escritório, cláusula de IA no contrato, auditoria mensal de sigilo | `compliance-pro-lgpd`, `anonimizar`, `cargo-time-ribeiro` | Sonnet · Alto |
| 15 | **RA Tech** | Instala e mantém conectores (MCPs, WhatsApp, Drive, agenda), testa as skills e cria as automações que o Braço Direito pedir | `skills-datajud-djen`, `braco-direito-luna` (seção 5) | Opus · Médio |

### 4.4 Canais (frentes), sempre com o RA Braço Direito junto
| Canal | Grupo |
| --- | --- |
| #geral | todos |
| #reuniao | troca entre frentes, com pauta e decisão escrita |
| #prazos-e-publicacoes | Controladoria, Família, Público Cidadão, Público Gestão, Redator |
| #familia | Família, Estratégia, Pesquisa, Redator, Revisor, Cálculos |
| #publico | Público Cidadão, Público Gestão, Estratégia, Pesquisa, Redator, Revisor, Compliance (conflito) |
| #pecas-e-revisao | Redator, Revisor, Pesquisa |
| #atendimento | Recepção, Acolhimento, Documentos, Compliance |
| #urgente | Recepção, Família, Controladoria (violência, prisão, liminar, prazo de horas) |
| #financeiro-e-gestao | Financeiro, Compliance |
| #tech | Tech |

### 4.5 Atendimento do zero: formulário de triagem e funil de clientes
Hoje o Dr. responde tudo sozinho no WhatsApp, sem registro. Antes de qualquer automação, o escritório ganha duas peças simples.

**1. Formulário de triagem.**
- **Formato:** link na bio do Instagram e na primeira mensagem do WhatsApp; uma página curta que funciona no celular.
- **Perguntas comuns a todos:**
  - nome;
  - cidade e estado (o cliente pode ser de fora de Rio Branco);
  - telefone;
  - assunto: Família, Servidor ou concurso, Saúde contra o Poder Público, Órgão público ou prefeitura, Outro;
  - "o que aconteceu", em texto livre ou áudio;
  - existe processo? Se sim, o número;
  - existe prazo, audiência ou intimação com data?
  - **urgência:** violência ou ameaça, prisão, risco à saúde, prazo de até 5 dias.
- **Perguntas por área:**
  - **Família:** filhos menores e idades; regime de bens; se já existe pensão ou guarda fixada; se há medida protetiva.
  - **Servidor ou concurso:** órgão; cargo; vínculo (efetivo, comissionado, temporário); o ato contestado e a data.
  - **Saúde:** o que foi negado; laudo e receita; se houve negativa por escrito.
  - **Órgão público:** ente; o tipo de demanda (parecer, licitação, TCE, defesa de gestor).
- **Consentimento LGPD:** uma linha no fim, com o aviso de que o atendimento inicial é feito com apoio de IA e supervisão do advogado.

**2. Funil de clientes.**
- **Etapas:** Novo → Triado → Consulta agendada → Proposta enviada → Contratado ou Não seguiu.
- **Cards:** cada card guarda a ficha da triagem, as conversas e o próximo passo.
- O Dr. vê o funil no celular e recebe no resumo das 7h quem está esperando por ele.

**A transição no WhatsApp, em três degraus** (sobe de degrau só com o OK do Dr.):
1. **Semana 1 e 2:** o Dr. continua respondendo. A RA Recepção lê, registra no funil e sugere a resposta pronta para ele copiar.
2. **Depois:** a Recepção responde sozinha só o operacional, com modelos já aprovados (acolhida, link do formulário, documentos, agendamento, lembrete). Conteúdo jurídico continua com o Dr.
3. **Quando estiver redondo:** atendimento a qualquer hora, com triagem e agenda da consulta. O Dr. entra na consulta e nas urgências, que chegam a ele na hora.

**Onde construir:**
- O **CRM da Luna** está em construção no fim de semana de 04 a 06/12, com anamnese, funil, caixa de entrada do WhatsApp e agenda com link (`claude/crm-plano-fim-de-semana.md`).
- **Decisão do Luiz Kim (03/12, 06h02): o Ribeiro Advocacia é o primeiro cliente real do CRM da Luna.**
  - O modelo de nicho "advocacia" e o teste com o perfil dele entram no fim de semana de 04 a 06/12.
  - O modelo traz dois funis (clientes e órgãos públicos), urgência que avisa o Dr. na hora, trava de conflito de interesses, regras da OAB nas mensagens, campos sensíveis e a passagem de "Contratado" para a pasta do caso.
  - As regras estão na seção 7 de `~/Downloads/Luna Projetos/MISSAO-CRM-LUNA.md`.
- **Até o CRM entrar no ar:** o funil roda como a fila `atendimentos.json` no workspace, e o formulário como página simples publicada pelo RA Tech. Na migração, tudo passa para o CRM.
- **Antes de ligar:**
  - o Dr. aprova roteiros e mensagens;
  - decidir o número do WhatsApp na API oficial: número novo do escritório ou o atual dele.

### 4.6 Cadastro da carteira de processos
Ele ainda não tem a lista. O workspace ganha um jeito simples de cadastrar e um caminho que não depende só dele.
- **Cadastrar processo**, um campo por linha:
  - número CNJ;
  - cliente;
  - área;
  - lado (autor ou réu; contra ou para o Poder Público);
  - se é segredo de justiça.
  - O Dr. pode colar vários números de uma vez.
- **RA Controladoria completa o resto:**
  - processo público: busca no DataJud e preenche classe, vara, partes e últimos movimentos;
  - segredo de justiça: pede ao Dr. a última decisão ou intimação.
- **Busca pela OAB:**
  - com o número da OAB/AC, a Controladoria puxa no DJEN as comunicações dirigidas a ele dos últimos meses;
  - monta a lista de processos que ele ainda não cadastrou, para o Dr. só confirmar.
- **Migração SAJ→eproc:** todo processo do TJAC é marcado com o sistema em que está, para não perder os 5 dias da migração.

---

## 5. Os três fluxos do escritório

### 5.1 Cliente novo (atendimento → caso aberto)
1. **RA Recepção:** a mensagem chega no WhatsApp e a Recepção acolhe, pergunta o essencial (do que se trata, prazo ou risco imediato, cidade) e classifica.
   - Urgência vai para #urgente e para o Dr. **na hora**.
2. **RA Compliance:** confere conflito de interesses: a parte contrária já é cliente? Se o caso é contra um ente público, esse ente ou um gestor dele é cliente (regra 9)?
3. **RA Recepção:** agenda a consulta com o Dr. e manda a lista de documentos para levar.
4. **Consulta:** o Dr. atende. Depois, o Braço Direito registra a decisão (aceita ou não, tese, honorário).
5. **RA Financeiro + RA Documentos:** proposta e contrato (com a cláusula de uso de IA), procuração e checklist. **Gate do Dr.**
6. **RA Documentos:** abre a pasta do caso, faz OCR do que veio em foto e monta a ficha.
7. **RA Família, RA Público Cidadão ou RA Público Gestão** assume o caso.

### 5.2 Publicação ou intimação (prazo → protocolo)
1. **RA Controladoria:** lê as publicações às 6h do Acre, identifica a intimação, calcula o prazo e abre o item na fila `prazos.json` com dono e alertas.
2. **Núcleo da área (Família, Público Cidadão ou Público Gestão):** define o que responder. Se for caso grande, o RA Estratégia do Caso estuda os autos.
3. **RA Pesquisa** traz a fundamentação com link oficial.
4. **RA Redator** escreve a minuta.
5. **RA Revisor Adversarial** ataca a peça, confere cada citação e devolve o relatório de fragilidades.
6. **Dr. Luiz:** revisa, assina e protocola. **Gate do Dr.**
7. **RA Controladoria** baixa o prazo com o comprovante de protocolo.

### 5.3 Andamento ao cliente (apoio humano)
1. **RA Controladoria:** surge movimento relevante (decisão, audiência marcada, sentença).
2. **RA Acolhimento:** escreve a mensagem em linguagem simples, com expectativa honesta.
   - Mensagem operacional (lembrete, documento, data de audiência) sai pelo **modelo já aprovado**.
   - Mensagem com conteúdo jurídico (decisão, chance, próximo passo) passa pelo **gate do Dr.**
3. **Má notícia:** segue o protocolo de má notícia e o Dr. fala pessoalmente.

---

## 6. Filas, rotinas e gates

### Filas (pasta `filas/`)
- `atendimentos.json`: novo → triado → consulta agendada → aceito ou recusado.
- `casos.json`: a carteira, com área, fase, próximo ato e responsável.
- `prazos.json`: intimação → prazo calculado → minuta → revisada → **aprovada pelo Dr.** → protocolada.
- `pecas.json`: rascunho → revisão adversarial → **aprovada pelo Dr.**
- `mensagens.json`: rascunho → **aprovada** → enviada.

### Rotinas (o líder cria; os dois horários)
| Rotina | Acre | Brasília (Mac do Luna) | Entrega |
| --- | --- | --- | --- |
| Leitura de publicações e intimações | 6h, dias úteis | 8h | prazos novos em #prazos-e-publicacoes |
| Resumo do dia para o Dr. | 7h, dias úteis | 9h | WhatsApp do Dr.: prazos da semana, audiências, o que espera aprovação |
| Varredura de prazos D-5, D-3 e D-1 | 12h, dias úteis | 14h | alerta ao dono do prazo e ao Dr. |
| Fila de atendimento sem resposta | 16h, dias úteis | 18h | Recepção responde quem ficou sem retorno |
| Relatório semanal da carteira | sexta, 16h | sexta, 18h | casos parados, prazos, entradas, honorários |
| Fechamento do mês | dia 1º, 8h | dia 1º, 10h | 1 página de gestão (RA Financeiro) |
| Auditoria de sigilo e LGPD | último dia útil do mês | | RA Compliance |

> Antes de criar qualquer rotina, o líder confere a hora e o fuso do Mac com `date` e nunca desconta horas de cabeça.

### Gates (sempre com o Dr. Luiz)
- **G-Protocolo:** toda peça.
- **G-Cliente:** toda mensagem com conteúdo jurídico.
- **G-Honorários:** toda proposta, contrato e cobrança fora do combinado.
- **G-Aceite:** todo caso novo, depois da checagem de conflito.
- **G-Intimação:** confirmar leitura no Domicílio Judicial Eletrônico é só o Dr.; o agente nunca faz.
- **Sempre:** apagar, gastar dinheiro e publicar.

No Luna: Confiança em "Pergunta" para mandar mensagem, publicar, gastar e apagar.

---

## 7. Skills próprias a criar (nomes conferidos, sem repetir)
| Skill | Base | Para quê |
| --- | --- | --- |
| `ribeiro-braco-direito` | `modelo-braco-direito.md` | o gestor do escritório nos próximos chats |
| `cargo-time-ribeiro` | seção 2 desta missão | regras de ouro que todos carregam |
| `familia-ribeiro` | familia-pro + checklists ericbmen (reescritos) | família no TJAC: varas, Cejusc, rito, modelos do Dr. |
| `publico-ribeiro` | servidor público (CC BY, com atribuição) + roteiros ericbmen (reescritos) | contra o Poder Público: estatuto do servidor do Acre e dos municípios `[conferir a lei vigente]`, MS, PAD, concurso, saúde |
| `gestao-publica-ribeiro` | roteiros ericbmen de licitação e improbidade (reescritos) + Lei 14.133 | para o Poder Público: pareceres, licitação e contratos, TCE-AC, defesa de gestor, lista de entes clientes para o conflito |
| `triagem-ribeiro` | seção 4.5 | perguntas do formulário por área, funil e os três degraus do WhatsApp |
| `prazos-ribeiro` | prazo-sentinel (MIT) | feriados do TJAC, do Acre e de Rio Branco, fuso, regra das 20h, migração SAJ→eproc |
| `atendimento-ribeiro` | intake-conflitos (MIT) + Provimento 205 | roteiros de WhatsApp: acolhida, triagem, urgência, agendamento, o que nunca dizer |
| `pecas-ribeiro` | aprender-meu-estilo (MIT) | estilo, timbre e estrutura das peças do Dr. (precisa de 10 a 20 peças dele) |
| `honorarios-ribeiro` | tabela da OAB/AC + gestao-escritorio | faixas de honorários, contrato e cláusula de IA |

Todas sobem para `skills-videomaker-do-futuro`, em `clientes/ribeiro-advocacia`.

---

## 8. Duas primeiras semanas
**Semana 1: escritório de pé**
- RA Tech: conectores (MCP jurídico, mcp-brasil, WhatsApp, agenda) e teste do DataJud com 3 processos públicos do Dr.
- RA Tech: formulário de triagem no ar e funil em `atendimentos.json`, com o link na bio e na mensagem de boas-vindas do WhatsApp.
- RA Recepção: começa no degrau 1 (só sugere respostas ao Dr.).
- RA Controladoria: tela "Cadastrar processo" pronta, busca no DJEN pela OAB do Dr., todos os prazos abertos em `prazos.json`, processos do SAJ marcados para vigiar a migração.
- RA Compliance: política de uso de IA do escritório (1 página) e cláusula de IA para o contrato.
- RA Recepção: roteiros de WhatsApp aprovados pelo Dr.
- RA Redator: `pecas-ribeiro` treinada com as peças do Dr.

**Semana 2: primeiras entregas**
- 3 peças reais pelo fluxo completo (minuta → revisão adversarial → Dr.).
- Primeiro resumo diário e primeiro relatório semanal.
- Primeiros atendimentos no WhatsApp com a Recepção, com o Dr. acompanhando todas as conversas.
- Ajustes: cada correção do Dr. vira regra no `ribeiro-braco-direito`.

---

## 9. Pedido de arranque (colar no RA Braço Direito)
```
Você é o RA Braço Direito do escritório Ribeiro Advocacia (Dr. Luiz Ribeiro, Rio Branco/AC, atende também clientes de fora: Direito Público dos dois lados e Direito de Família).
Leia a missão (00-escritorio/MISSAO.md) e as regras de ouro.
Nesta semana:
1. Peça ao RA Tech os conectores, o teste do DataJud, o formulário de triagem e o funil de clientes (seção 4.5).
2. Peça ao Dr. o número da OAB/AC, o cadastro dos processos ativos (seção 4.6) e 10 a 20 peças dele, e passe à Controladoria e ao Redator.
3. Peça à Compliance a política de IA e a cláusula do contrato.
4. Peça à Recepção os roteiros de WhatsApp.
Tudo o que precisar de decisão vem para mim numa lista única, numerada, todo dia às 7h do Acre (9h de Brasília).
Nada é protocolado, enviado a cliente com conteúdo jurídico ou cobrado sem o OK do Dr.
```

---

## 10. Próximas fases
- **Fase 2: agência Ribeiro Advocacia** (marca, conteúdo e Instagram).
  - Agentes: RA Gestor de Conteúdo, Estrategista, Copy, Arte e Motion, Revisão OAB (Provimento 205) e Agendamento.
  - Conteúdo técnico e informativo: direitos do servidor, pensão, guarda, Maria da Penha. Sem caso concreto, preço ou promessa.
  - Impulsionamento só de conteúdo, nunca de oferta de serviço.
  - Referência a estudar: `social-media-para-advs` (oliveiracarlosadv, CC BY 4.0).
- **Fase 3: implantação no Luna.** Kit de importação (`02-CARGOS.md`, filas, skills e zip), seguindo a seção 5.1 da `braco-direito-luna`.

## 11. O que fica com o Dr. Luiz
1. Passar o número da OAB/AC, dizer por onde as intimações chegam de fato e listar os entes públicos que assessora.
2. Cadastrar os processos ativos no workspace (ou confirmar a lista que a Controladoria achar pela OAB) e mandar de 10 a 20 peças dele.
3. Aprovar os roteiros de WhatsApp, a política de IA e a cláusula do contrato.
4. Assinar e protocolar. Sempre.

---

## Fontes
- OAB, Recomendação 001/2024 (versão final): https://www.oab.org.br/noticia/62711/confira-versao-final-da-recomendacao-do-cfoab-sobre-o-uso-de-ia-na-pratica-juridica
- OAB, Provimento 205/2021: https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021
- TJAC, eproc e migração do SAJ: https://webdev.tjac.jus.br/wp-content/uploads/2025/11/Portaria_Conjunta_TJAC_227_2025.pdf e https://webdev.tjac.jus.br/wp-content/uploads/2026/02/Provimento_Conjunto_-1_2026_Eproc_Google.pdf
- TJSC, multa por jurisprudência falsa gerada por IA: https://www.tjsc.jus.br/web/imprensa/-/tjsc-multa-autor-de-recurso-por-jurisprudencia-falsa-gerada-por-ia
- Migalhas, TSE multa advogado por julgados inexistentes: https://www.migalhas.com.br/quentes/443562/tse-multa-advogado-por-usar-julgados-inexistentes-criados-com-ia
- AASP, pesquisa sobre IA na advocacia: https://www.migalhas.com.br/quentes/461142/pesquisa-da-aasp-indica-que-ia-exige-capacitacao-e-supervisao
- Repositórios: os links `github.com/<dono>/<repo>` da seção 3, lidos em 03/12/2026.
