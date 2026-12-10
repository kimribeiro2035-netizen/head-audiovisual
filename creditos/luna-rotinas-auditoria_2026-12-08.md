# 💸 Auditoria das automações do app Luna · 7 dias · 08/12/2026 · só leitura

📄 Arquivo completo (16 KB, tabela das 40 rotinas com modelo, próxima execução UTC-5, sessão, execuções, tokens, US$): **no Mac** `~/Documents/Projetos Luna/Ferramentas/estudos/luna-rotinas-auditoria_2026-12-08.md`.
Método: soma de `usage.cost` das respostas entre início e fim de cada passo (cópias do estado, usage-ledger.json e sessões). Nenhuma credencial aberta.

## 🔴 Resumo
| # | Achado |
|---|---|
| 1 | **Rotinas não são o grande gasto.** 40 rotinas ativas = **US$ 68,91** em 7 dias, de **US$ 1.080** no app. O resto são conversas por pedido: AGÊNCIA LUNA US$ 358, CRM US$ 209. |
| 2 | Mais cara: **"Conferir aprovações da sala"** (Gestora, Opus Alto, 60 min): **108 execuções, US$ 27,27** (~US$ 3,90/dia, 40% das rotinas). 13 falharam, 5 perdidas. Sessão longa da Gestora: 41,6 MB. |
| 3 | **Todas as rotinas rodam na sessão longa** do agente. Nenhuma abre conversa nova. |
| 4 | **12 rotinas fora do plano** (abaixo). |
| 5 | **Fuso:** rotinas seguem o relógio do Mac. Em 07/12 o Mac passou de -03 para -05 e a Central de notificações rodou 2x no mesmo horário-alvo. |
| 6 | **Outros gatilhos:** Parceiro "Luna" do FutureCut ligado; quadro do CRM com 8 agentes que pegam tarefa sozinhos. Sem webhook, sem cron. |

## 1) Rotinas que mais gastaram (7 dias)
| Rotina | Agente · modelo | Frequência | Próxima (UTC-5) | Execuções | US$ |
|---|---|---|---|---|---|
| 🔴 Conferir aprovações da sala (Agência) | Gestora · Opus Alto | 60 min | 07/12 21:05 | 108 | 27,27 |
| Sexta · Propostas e lista para o Luiz (VMF) | Treinador + Diretor · Sonnet | sex 15:00 | 11/12 13:00 | 1 | 6,16 |
| Fechamento do dia (FutureCut) | Cut Braço Direito · Sonnet | úteis 20:30 | 08/12 20:30 | 4 | 4,54 |
| Fila de QA (FutureCut) | Cut Tech Lead · Sonnet | diária 17:00 | 08/12 17:00 | 6 | 3,64 |
| Publicar post das 18h (Agência) | Agendamento · Sonnet | diária 16:00 | 08/12 16:00 | 7 | 2,58 |
| Triagem do dev (FutureCut) | Cut Tech Lead · Sonnet | úteis 09:30 | 08/12 09:30 | 4 | 2,33 |
| Radar de repositórios (VMF) | VMF Radar · Sonnet Alto | seg 09:00 | 14/12 | 2 | 1,97 |
| 🔴 Rodada 00h CUT-04 e CUT-05 (FutureCut) | Cut Dev · Sonnet | uma vez | — | 1+1 (falharam) | 3,70 |
| Estudo da semana (Future Sound) | FS Braço Direito · Sonnet | sex 17:00 | 11/12 | 1 | 1,74 |
| Descobertas dos especialistas (VMF, 7 passos) | 7 agentes · Sonnet | sex 10:00 | 11/12 08:00 | 1 | 1,72 |
| Checagem da fila do Instagram (Agência) | Agendamento · Sonnet | diária 09:00 | 08/12 09:00 | 7 (3 falharam) | 1,55 |
| Publicar posts das 15h e 12h (Agência) | Agendamento · Sonnet | diárias | 08/12 | 7 + 7 (3 e 4 falharam) | 1,84 |
| 🔴 Central → fila (Agência) | Gestora · Opus Alto | 60 min | 07/12 21:05 | 1 (nova) | 0,34 |

Outras 26 rotinas: < US$ 1 cada; 11 não rodaram nos 7 dias.

## 2) 🔴 Fora do plano
| Workspace | Rotina | Motivo |
|---|---|---|
| AGÊNCIA LUNA | Conferir aprovações da sala | Opus Alto a cada hora, US$ 27/semana |
| AGÊNCIA LUNA | Central → fila (08 a 11/12) | Opus Alto a cada hora, sessão de 41 MB |
| FutureCut | Rodada 00h: CUT-04, CUT-05, CUT-10, QA CUT-10 (4) | "uma vez" de 05/12 ainda ativas, sem próxima, todas falharam |
| AGÊNCIA LUNA | Produção lote 4 · dezembro | "uma vez" 08/12 07:00, Copy e Arte em Opus |
| VMF | Extração GPT VMF 08, 09, 10, 11/12 (4) | "uma vez" futuras, ainda vão rodar |
| VMF | ADS Radar · 09/12 Briefings reversos | "uma vez" 09/12 12:00 |

Nenhuma rotina ativa do Escritório VMF (pausado); nenhuma repetida.

Outros gatilhos:
- Parceiro "Luna" no FutureCut (Sonnet Médio): ligado, até 8 acordadas/dia, silêncio 22h–7h, vigia e-mail, agenda, WhatsApp. Acordou 1x em 07/12.
- Quadro "CRM Luna": 8 agentes autônomos, até 8 em paralelo. 76 tarefas finalizadas, 1 em "Para fazer".

## 3) Central de notificações (VMF) · "dev principal" · Sonnet Médio · sessão 1,2 MB
| Rotina | Configurada (relógio do Mac) | Execuções reais (UTC-5) | US$ 7 d |
|---|---|---|---|
| Rodada 8h | diária 08:04 | 05/12 06:04 · 06/12 06:04 ❌ · 07/12 06:04 · 07/12 08:04 (perdida) | 1,04 |
| Rodada 13h | diária 13:07 | 05/12 11:07 · 06/12 11:07 ❌ · 07/12 11:07 ❌ · 07/12 13:07 | 0,36 |
| Rodada 18h | diária 18:12 | 05/12 16:12 · 06/12 16:12 ❌ · 07/12 16:12 · 07/12 18:12 | 0,73 |
| Sábado 18h | sáb 18:06 | 05/12 16:06 | 0,30 |
| Domingo 17h | dom 17:03 | 06/12 15:03 ❌ | 0,00 |
| Sexta 18h | sex 18:03 | nenhuma | 0,00 |

Configurado: 3/dia + 3/semana. Real: **14 execuções em 3 dias, 6 falharam ou perdidas**; em 07/12 cada rodada rodou 2x (troca de fuso). Total **US$ 2,43**.

## 4) Totais por workspace · 7 dias (ledger do app)
| Workspace | Gasto | Turnos | Execuções de rotina/dia | Parte das rotinas |
|---|---|---|---|---|
| AGÊNCIA LUNA | **US$ 357,61** | 4.094 | 23,3 | US$ 34,13 |
| CRM | **US$ 209,38** | 3.448 | 0,4 | US$ 1,21 |
| FutureCut | US$ 108,46 | 1.067 | 9,4 | US$ 17,04 |
| VMF | US$ 106,82 | 1.009 | 4,3 | US$ 13,13 |
| Publicidade | US$ 73,43 | 332 | 0,3 | 0 |
| Future Sound | US$ 71,79 | 847 | 3,9 | US$ 3,40 |
| Dev Secret | US$ 66,85 | 765 | 3,0 | 0 |
| Future Refs | US$ 32,75 | 458 | 3,3 | 0 |
| Agente apagado | US$ 25,22 | 367 | 0 | — |
| Future Club / Future Glass / Produção / Bumma | 14,63 / 10,37 / 2,14 / 0,77 | | | |
| **Total** | **US$ 1.080,24** (987 mi tokens) | 12.695 | 48,3 | **US$ 68,91** |

Gasto por dia (US$, UTC): 01/12 15 · 02/12 47 · 03/12 161 · 04/12 211 · **05/12 407** (CRM 146) · 06/12 176 · 07/12 51 · 08/12 (parcial) 12.

🔵 O ledger só conta conversas **dentro do app Luna**. Conversas do Claude fora do app (claude.ai, Claude Code) não entram.
