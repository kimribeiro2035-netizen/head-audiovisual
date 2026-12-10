# 🔵 Central da Luna · proposta para a empresa da Luna · v3 só no celular (06/12/2026)

```
Agente pede (com material) → Central ordena → Kim toca → resposta volta ao agente → vira regra
```

| O quê | Onde | Estado |
|---|---|---|
| 📄 Página-tutorial (19 telas, 5 no celular, 40 referências, prioridade em fases, slides, mapa neural, notificações, consumo, dados, API, testes, riscos, fases) | https://claude.ai/artifact/SAAuPWuib9488Z1egCQPwD · fonte em `pagina/index.html` | 🟢 v3 só no celular |
| 🖼️ 19 telas (Magnific, 1024 px; 16 a 19 = celular) | `mockups/` | 🟢 |
| 🧪 Prova de conceito do back (Node 22, zero dependências) | `poc/server.mjs` | 🟢 36/36 testes (T23: Recusar pede motivo) |
| 🌐 Protótipo do front (Sua vez + Aprovar em slides) | `poc/front/index.html` | 🟢 6/6 no navegador |
| 📋 Briefing do Kim (7 perguntas) | `central-luna_formulario-briefing_v1_2026-12-05.md` · Central: `pedidos/p-proposta-central-luna-briefing` | 🟢 respondido 06/12 · aplicado |
| 🔎 Referências (ChatGPT): 40 em 8 grupos | `referencias/` (PDF + links) · seção Referências da página | 🟢 37 links abrem · 🟡 3 para trocar (Filestage, Mobbin, 1 repetido) |

## Rodar
```
cd poc
node --test test/api.test.mjs test/prioridade.test.mjs
NODE_PATH=$(npm root -g) node --test test/e2e.test.mjs
node server.mjs   # http://localhost:8787/?t=<token do dono>  (crie semente.json com projetos, pessoas, agentes)
```

## ⚠️ Não testado (depende da Luna ou de aparelho)
- 🟡 App GPUI mostrar tela web · 🟡 ferramenta nativa pedir_ao_dono · 🟡 vídeo no Safari do iPhone · 🔴 push no iPhone · 🟡 Postgres (testado só em SQLite)
