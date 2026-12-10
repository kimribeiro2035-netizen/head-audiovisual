# 🔴 Como pedir algo ao Kim · Central do Luna (única)
(cópia do arquivo do Mac Ferramentas/central-luna/COMO-REGISTRAR-PEDIDO.md · 08/12/2026 · cabeçalhos de tabela resumidos)

> A antiga "Central de aprovação" (página no claude.ai) **acabou**. Tudo vai para a Central do app Luna: **http://localhost:4747**

```
  Agente                    Central (4747)                 Kim
  cria pedido  ──────────▶  aparece na Fila (slide)  ────▶ escolhe + Enviar
  dados/pedidos/<id>.json                                      │
  lê a resposta ◀──────────  dados/respostas/<id>.json  ◀── 🟢 Enviado
```

## 📁 Onde ficam os arquivos
| | |
|---|---|
| 🟡 Pedidos | Ferramentas/central-luna/dados/pedidos/<id>.json |
| 🟢 Respostas do Kim | Ferramentas/central-luna/dados/respostas/<id>.json |
| 🔵 Decisões do Kim (regras) | Ferramentas/central-luna/dados/decisoes-do-kim.json |

🔵 dados é atalho para ~/Downloads/Dev Secret/1 Central/dados.

## ✅ Antes de pedir
1. Leia decisoes-do-kim.json → regras. Caso parecido? Decida sozinho e acrescente em autodecisoes ({id, em, time, regra, titulo, decisao}). Não pergunte.
2. Só peça quando o material estiver pronto e visível.

## 1️⃣ Criar o pedido: dados/pedidos/<id>.json
```json
{ "id": "p-luna-motor-x-0812",
  "titulo": "Animação Luna · motor X · 9:16 · prévia v1 · aprova?",
  "emp": "Luna", "tipo": "Aprovação", "ag": "Motion de criativos",
  "thread": "id-da-conversa", "thread_nome": "Motion de criativos",
  "contexto": "O que é, para que serve.\nUma ideia por linha.",
  "materiais": [ { "t": "Prévia", "video": "~/Documents/Projetos Luna/.../previa.mp4", "d": "12 s, com som" },
                 { "t": "Arte", "img": "~/Downloads/Luna Projetos/.../arte.png" },
                 { "t": "Página", "link": "https://..." } ],
  "opcoes": [ { "l": "Aprovar", "c": "segue para a peça final" }, { "l": "Ajustar", "c": "" } ],
  "rec": 0,
  "perguntas": [ { "q": "Voz?", "opcoes": ["Lívia", "Catarina"] } ],
  "criado": "2026-12-08T10:00:00-05:00" }
```
| Campo | Regra |
|---|---|
| id | minúsculas, números e - · único · igual ao nome do arquivo |
| emp | Luna, VMF, Bumma, Future Club… (pílula colorida) |
| tipo | Decisão · Perguntas · Trava · Clique do Kim · Aprovação |
| materiais | video/img: caminho em ~/Downloads ou ~/Documents/Projetos Luna · link: https |
| rec | índice da opção recomendada (⭐) |
| prioridade | 1 = topo (Luna · motores de motion já sobe sozinho) |

## 2️⃣ Ler a resposta: dados/respostas/<id>.json
`{ "id": "...", "escolha": "Aprovar", "perguntas": { "Voz?": "Lívia" }, "nota": "...", "em": "...", "para": "Motion de criativos" }`
O pedido passa a "estado": "respondido" e sai da Fila.

## 3️⃣ Fechar sem resposta
Grave "fechado": true no pedido.

## 🔵 Estados
| estado | onde aparece |
|---|---|
| aberto (padrão) | 🔴 Fila, um slide por vez |
| respondido | ✅ Travas e decisões → Respondidos |
| antigo | 🟡 Antigos · conferir (botão Fechar) |
| pausado | ⏸ Pausados (recolhida) |
