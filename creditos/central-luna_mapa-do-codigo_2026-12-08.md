# 🔵 Mapa da Central do Luna (porta 4747) · só leitura · 08/12/2026

**Resumo:** 🟢 A Central **não gasta crédito de IA**: não chama Anthropic, `claude` CLI nem modelo, e não acorda conversa nem agente. Quem gasta é quem **escreve** nos arquivos dela (agentes do Dev Secret no Luna e conversas do Claude).

## 1) Árvore de arquivos
`~/Downloads/Dev Secret/1 Central/` · 53 MB · 308 arquivos (sem .git)
```
1 Central/
├─ fila.json 13 KB ........ quadro de tarefas DS-xx do Dev Secret (NÃO é a fila de aprovação)
├─ CONTRATO-V1.md 14 KB · PLANO-V1.md 4 KB · plano-v1.html 12 KB · plano-v1.png 1,3 MB
├─ app/ 508 KB (41 arquivos)
│  ├─ servidor/ 164 KB
│  │  ├─ central.mjs 27,7 KB (552 linhas) ◀ ENTRADA
│  │  ├─ motor/ indice.mjs 9,1 KB · decisoes.mjs 7,4 KB · midia.mjs 11,5 KB · util.mjs 4,9 KB · pedidos.mjs 4,8 KB (103 linhas)
│  │  ├─ testes/ 9 arquivos ~62 KB (node --test)
│  │  └─ LEIA-ME.md · PENDENCIAS-DO-FRONT.md
│  ├─ web/ 312 KB: index.html · css/ (central 30,5 KB, vidro 10 KB) · js/ 15 arquivos (fila, biblioteca, modal, app, pedidos, travas…) · vendor/alg (Liquid Glass)
│  └─ mac/ 32 KB: Central.swift 17 KB · PainelTravas.swift 6,4 KB · montar.sh
├─ dados/ 412 KB (70 arquivos)
│  ├─ pecas.json 64 KB · demandas.json 24 KB · fontes.json 29 KB · _arquivo.json 13 KB
│  ├─ decisoes-do-kim.json 9,5 KB
│  ├─ pedidos/ 63 arquivos 252 KB · respostas/ 1 arquivo · historico/ 1 arquivo
├─ design/ 8,6 MB · qa/ 5,2 MB · releases/ 3,1 MB · build/ 1,3 MB  (mídia e protótipos)
└─ .git
```
Fora da pasta:
- `~/Downloads/Central de Aprovação/decisoes.json` (6,5 KB) + `historico/` → decisões sobre peças
- `~/Library/Caches/CentralVMF/` → pôsteres e tiras (ffmpeg)
- `~/Library/Logs/central-luna.log` · `~/Library/Logs/Central/motor.log`

`~/Documents/Projetos Luna/Ferramentas/central-luna/`
```
├─ COMO-REGISTRAR-PEDIDO.md 3,4 KB
├─ dados → symlink para ~/Downloads/Dev Secret/1 Central/dados
└─ prints/ 3 PNG 2,0 MB
```
Backup: `Ferramentas/central-luna_backup-antes-de-unir_2026-12-07` (53 MB).

## 2) O que cada parte faz
Servidor: `node "1 Central/app/servidor/central.mjs"` · só 127.0.0.1:4747 · Node 26, sem dependências. Quem liga normalmente: app de Mac `Central.swift:112` (`ligarMotor`, `Process()`). Hoje ligado à mão (nohup).

| Rota | Linha | O que faz |
|---|---|---|
| GET /api/saude | 375 | estado do motor |
| GET /api/pecas | 382 | peças, do índice |
| GET /api/demandas | 393 | demandas |
| GET /api/fila | 398 | fila de peças (pôster das 6 primeiras) |
| GET /api/eventos | 413 | SSE, keep-alive 25 s |
| GET /poster/, /tira/, /midia/ | 422-445 | ffmpeg + envio de arquivo |
| POST /api/decisoes, /desfazer | 447-456 | grava decisoes.json |
| POST /api/reindexar | 457 | relê o disco |
| POST /api/revelar | 462 | `open -R` no Finder |
| GET /api/pedidos · /api/decisoes-kim | 472-473 | lê pedidos, respostas, decisoes-do-kim.json |
| POST /api/pedidos/responder · /fechar | 474-486 | grava resposta / fechado:true |
| POST /api/decisoes-kim/desfazer | 487 | desfeito:true numa autodecisão |
| GET /pedido-midia?c= | 493 | material local (só ~/Downloads ou ~/Documents/Projetos Luna) |

| Arquivo | Motor lê? | Quem escreve |
|---|---|---|
| dados/pecas.json, demandas.json, fontes.json, _arquivo.json | sim, 1x ao ligar ou POST /api/reindexar | agentes do Dev Secret no Luna (agente que junta relatórios, 02-CARGOS.md:15) e conversas do Claude (commits 06-07/12) |
| fila.json (raiz) | **não** | DS Chefe (quadro de tarefas) |
| ~/Downloads/Central de Aprovação/decisoes.json (+ historico/) | sim | o motor (decisoes.mjs:113-116) quando o Kim aprova peça |
| dados/pedidos/<id>.json | sim, a cada GET /api/pedidos | agentes e conversas; motor grava estado:respondido / fechado:true |
| dados/respostas/<id>.json | sim | o motor (pedidos.mjs responder). Existe 1: ADS Radar |
| dados/decisoes-do-kim.json | sim | agentes (regras, autodecisões); motor grava desfeito |
| ~/Downloads/**/* vídeos | sim, glob do fontes.json | times de produção |

## 3) Pontos de IA e o que acorda alguém
🟢 Nenhuma chamada de IA no código (busca por anthropic, claude, model, spawn, watch em app/). Sem fs.watch, sem cron interno.

| Onde | O que é | Frequência |
|---|---|---|
| servidor/central.mjs:417 | setInterval keep-alive SSE | 25 s, com a página aberta |
| servidor/motor/midia.mjs:21 | ffmpeg/ffprobe (CPU, não crédito) | após indexar e quando a tela pede |
| servidor/central.mjs:468 | `open -R` | só no clique Revelar |
| web/js/app.js:149 | fetch /api/saude | 10 s, aba visível |
| web/js/app.js:107 | religar motor | 5 s, só com motor desligado |
| web/js/app.js (visibilitychange) | recarrega tudo | aba volta após 60 s fora |
| mac/Central.swift:149, 212-243 | asyncAfter (esperar motor, QA) | só ao abrir o app |
| mac/PainelTravas.swift:9 | WebView da Central antiga | **não é mais chamado** (código ficou) |

Sistema: `crontab -l` → vazio. `launchctl` → só `com.luna.adsradar` (ADS Radar) e o app Luna. Sem LaunchAgent da Central.

🔴 O que acorda agentes fica **fora** deste código: rotinas/agentes do Luna (Dev Secret: DS Chefe, infiltrados, juntador de relatórios) e conversas do Claude que leem/escrevem `dados/` e fazem commit. A rotina "Juntar pedidos e travas no app Central" não está neste repositório nem no launchd/cron → é rotina agendada do Claude ou do Luna.

🔴 **Lacuna:** ninguém leva hoje `dados/respostas/<id>.json` de volta às conversas. Já existe 1 resposta (ADS Radar) parada lá. É aqui que entra o "pulso" de pergunta e resposta.

## 4) Dados copiados em mais de um lugar
| Cópias | Quem sincroniza |
|---|---|
| Ferramentas/central-luna/dados → symlink 1 Central/dados | ninguém precisa (mesmo arquivo) |
| Dev Secret/inteligencia/<projeto>/demandas.json (1 por infiltrado) → 1 Central/dados/demandas.json | agente do Dev Secret que junta relatórios (02-CARGOS.md:15; skills/infiltrado-dev-secret/SKILL.md:18) |
| decisoes.json + historico/decisoes-AAAA-MM-DD.json | o motor, na mesma gravação |
| dados/historico/demandas-2026-12-04-v0.json | cópia fixa |
| Central antiga (artifact 3xuxRyvDrrZ9M91zS6xeGb) → pedidos/ e decisoes-do-kim.json, 1x em 07/12 | **ninguém**. Quem ainda grava na antiga fica fora da 4747 |
| fila.json (tarefas DS) × /api/fila (peças) | **não são cópia**, só mesmo nome |
| Backup 07/12 | cópia fixa |
| ~/Library/Caches/CentralVMF | cache refeito pelo motor |

## 5) Código
Ver na mesma pasta:
- `central-luna_COMO-REGISTRAR-PEDIDO_2026-12-08.md`
- `central-luna_servidor-trechos_2026-12-08.md` (central.mjs e pedidos.mjs: config, arquivos, timers, rotas; os dois juntos passam de 600 linhas, então só os trechos)

🟡 `isoLocal()` grava no fuso -03:00, não no do Kim (-05:00).
