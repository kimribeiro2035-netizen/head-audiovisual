# 🧠 Memória do app Luna (app.luna.gpui) · mapa · 08/12/2026 · só leitura

📄 Relatório completo (72 KB, com conteúdo inteiro das 21 memórias da AGÊNCIA LUNA e das 4 globais, todas as rotinas ativas e cargos): **no Mac** `~/Documents/Projetos Luna/Ferramentas/estudos/luna-memoria_mapa_2026-12-08.md`. Aqui vai o resumo.

Como foi lido: cópia dos bancos com `sqlite3 .backup` em /tmp, leitura da cópia. Credenciais (auth.json, auth-token*, relay-key) não abertas. Nada criptografado.

## 🔴 Destaques para créditos
| # | Achado |
|---|---|
| 1 | **2 rotinas a cada 60 min em Opus 5.5 Alto**, ambas na **Luna Gestora**: "Conferir aprovações da sala" e "Central → fila (08 a 11/12)" (roda `python3 Agendamento/central_para_fila.py d55`). 48 turnos/dia na sessão mais longa do app. |
| 2 | Sessão da Luna Gestora: **38 MB**, 3.145 mensagens, 30 compactações, sempre a mesma. Cada turno relê resumo + histórico. **É a releitura que pesa.** |
| 3 | **Memória é barata**: por turno entram só títulos + trechos de ~200 caracteres; busca por embedding local; nenhuma página fixa. |
| 4 | Agentes em **Opus** na Agência: Gestora (Alto), Copy (Médio), Arte (Médio), Dev (Alto), Estrategista (Alto), time DS (Alto). Outros workspaces já quase só Sonnet 5.5 nas rotinas. |
| 5 | AGÊNCIA LUNA tem **2 cópias do time Dev Secret**: 11 agentes e 9 canais cada, vazios, sem cargo. |
| 6 | Canal **#motion-reels guarda 500 mensagens** no estado do app. |
| 7 | `state.sqlite3` 176 MB por guardar **50 cópias** do JSON de 3,3 MB (disco, não crédito). |

## 1) Onde fica · `~/Library/Application Support/LunaV2/` (864 MB)
| Caminho | Tamanho | Conteúdo |
|---|---|---|
| state.sqlite3 (+ wal 6,3 MB) | 176 MB | `app_state` 1 linha (JSON 3,3 MB: workspaces, canvas, agentes, canais com mensagens, rotinas, execuções; revisão 6717) · `state_history` 50 linhas |
| memory/db/memory.sqlite | 1,4 MB | servidor **ai-memory 3.3.0** em 127.0.0.1:49374 |
| memory/wiki/ | 2,3 MB · 576 arquivos | páginas .md com git, vigiadas pelo servidor |
| memory/models/ | 87 MB | embedding local all-MiniLM-L6-v2 |
| accounts/…/sessions/ | 286 MB · 120 .jsonl | histórico inteiro das sessões dos agentes |
| accounts/…/session-images/ | 96 MB | prints das sessões |
| skills/ 81 MB · channel-images/ 63 MB · files/ 50 MB · usage-ledger.json 100 KB | | |

memory.sqlite com dados: pages 77 · page_embeddings 77 · entities 167 · entity_page_links 247 · profile_candidates 50 · projects 13 · workspaces 2 · audit_log 78 · auto_improve_scheduler_state 13 · maintenance_scheduler_state 2. Vazias: sessions, observations, token_calls, auto_improve_runs, handoffs, workstreams, users.

## 2) Memória · 77 páginas
Só 2 escopos: **Global** (workspace default, projeto _global) e **1 por workspace**. Sem memória por canal ou por agente.

| Escopo | Páginas |
|---|---|
| AGÊNCIA LUNA | 21 |
| CRM | 13 |
| FutureCut | 10 |
| Future Sound | 6 |
| Global | 4 |
| Future Refs | 4 |
| VMF | 4 |
| Dev Secret | 3 |
| Future Club | 2 |
| Produção/gravação | 1 |
| 2 workspaces apagados | 1 cada |

**Global**: Rotina falha se o agente ficar ocupado > 10 min (159 acessos) · canvas_manage pode dar timeout e mesmo assim criar a rotina (123) · Mac do Luiz voltou para UTC-5 em 07/12, conferir `date` (48) · Referência em vídeo: ver TODOS os quadros (414).

**AGÊNCIA LUNA (21)**: CTA "Clique no link da bio" (07/12) · 6 modelos de combinação M1 a M6 · Sala de aprovação só para estáticos e carrosséis · Xadrez da grade · Central 4747: como a Fila conta · Motion Designer (Vision Pictures): estilos só 16:9 · 3D em CSS: blur recortado · Card de navegador: microfone e palco com scale · Instagram web: input troca a foto de perfil · Liquid Glass: data-ajuste no aplicar.py · Motion Designer: gotchas de build, encode e som · Motor Agentes ao Vivo: 3 armadilhas · Prévia animada no chat · Vídeo não toca: servidor sem Range e yuvj420p · Post claro usa as texturas da marca · O Luiz só aprova com o material à vista · Drive pelo navegador do canvas · Artes de lote com o kit da fase 1 · O Kim aprova na Central 4747 e um script passa a decisão para fila.json (07/12) · Liquid Glass com vidro/aplicar.py · Cenas da marca para reels.

**CRM (13)**: alertas de anúncio só para dono e jurídico · link geral da agenda: aceite pendente · CRM por nicho como template · temas e casca do app · `pnpm start` vira next-server · exportação LGPD coluna a coluna · id do tipo de agenda · next dev do QA não sobe (lock) · PGlite ignora RLS · banco do teste do QA em /tmp · sandbox comoSistema e gotchas do Next 16 · porta 3000 de worktree limpo · feriados do Acre e do TJAC.

**Future Club (2)**: servidor de contas do Future Sound que o Future Club reaproveita · pasta ~/Downloads/Future Club Projetos.

**Dev Secret (3)**: Central v1 arquitetura · checar vidro ALG e foto do app de Mac no QA · Liquid Glass põe position: relative.

## 3) Rotinas · 235 · 🟢 40 ativas · ⏸ 195 pausadas (166 eram de uma vez e já rodaram)
**AGÊNCIA LUNA**
- Checagem da fila · diária 09:00 · Agendamento · Sonnet Médio
- Publicar post 12h, 15h, 18h · diárias 10:00, 13:00, 16:00 · Agendamento · Sonnet
- Relatório semanal · segunda 08:00 · Agendamento · Sonnet
- 🔴 Conferir aprovações da sala · **60 min** · Gestora · **Opus Alto**
- 🔴 Central → fila (08 a 11/12) · **60 min** · Gestora · **Opus Alto**
- Planejamento do mês seguinte · dia 20 · Gestora → Copy → Arte → Revisão → Gestora · Opus e Sonnet
- Lote 4 de dezembro · uma vez 08/12 07:00 · Copy → Arte (Opus Médio) → Revisão (Sonnet)

**CRM**: Arranque do fim de semana · sexta 18:00 · Maia · Sonnet
**Future Sound** (Sonnet): Fechamento do dia (úteis 18:30) · Métricas (segunda) · Estudo da semana (sexta) · Fila do suporte (úteis 10:00)
**FutureCut** (Sonnet): Fechamento do dia (úteis 20:30) · Estudo da semana (sexta) · Triagem do dev (úteis 09:30) · Fila de QA (diária 17:00) · + 4 "Rodada 00h" de 05/12 ainda ativas sem próxima execução
**VMF** (Sonnet): 3 radares semanais · Propostas de sexta · Estudo do mês · Descobertas de sexta (7 passos) · Extração GPT VMF (08 a 11/12) · ADS Radar 09/12 · **Central de notificações** diárias 08:04, 13:07, 18:12 + dom, sex, sáb · dev principal
**Dev Secret**: Resumo da semana · sexta 17:00 · DS Chefe · Sonnet

Pausadas por workspace: FutureCut 53 · Future Sound 49 · AGÊNCIA LUNA 30 · Future Refs 23 · Dev Secret 23 · VMF 10 · Future Club 3 · CRM 2 · Publicidade 2.

## 4) AGÊNCIA LUNA · 33 agentes · 28 canais · 12 cargos · 28 skills
Pasta: `~/Downloads/Luna Projetos/1 Conteúdo Instagram`.
Cargos (caracteres): Time Instagram Luna 3.758 · Gestora 1.522 · Copy 977 · Arte 3.983 · Motion 423 · Revisão 791 · Agendamento 449 · Dev 3.008 · Curadoria 1.528 · Estrategista 2.186 · Consultor SaaS 1.760 · Falar com o Kim 992.
Cada agente soma 5 a 9 mil caracteres de instrução (cargo + Time Instagram Luna + Falar com o Kim).

| Agente | Modelo | Skills |
|---|---|---|
| Gestora | Opus Alto | marca-luna, copy-luna, agendamento-luna, doutrina-vmf |
| Copy | Opus Médio | 13 de copy |
| Arte | Opus Médio | marca-luna, liquid-glass, agentic-liquid-glass |
| Motion | Fable 5.2 Alto | nenhuma |
| Revisão | Sonnet Alto | |
| Agendamento | Sonnet Médio | |
| Dev | Opus Alto | 10 de front e back |
| Referências | Sonnet | |
| Estrategista | Opus Alto | doutrina-vmf |
| Consultor SaaS | Sonnet | consultor-saas-luna |

Outros: 2 cópias de 11 agentes DS sem cargo (DS Chefe em Fable, maioria Opus Alto) · MKS Conselheiro (Opus Alto).
Canais com mensagens: #motion-reels 500 · #agendamento 85 · #arte-design 54 · #dev 20 · #biblioteca 10 · #copy 8 · #geral 5. Canais DS vazios.

## 5) Como a memória entra no contexto
1. A cada turno o app busca no ai-memory (escopo do workspace + Global).
2. Insere mensagem escondida `luna-memory`: `<luna_memory> Memories that may help… - [INST · gotcha] Título (ref) …trecho…</luna_memory>`.
3. O agente pode puxar a página inteira (`memory_read`, `memory_search`) e gravar (`memory_save`, `memory_propose`, `memory_feedback`).
Na sessão de 38 MB da Gestora: 650 chamadas de bash e 304 de canvas_browser, contra 13 memory_save, 4 memory_search, 2 memory_read.
Não existe memória por canal (o histórico por canal fica no state.sqlite3) nem página fixa em todo turno.

🔴 **Conclusão:** o contexto pesado vem da **sessão longa e única de cada agente**, não da memória.
