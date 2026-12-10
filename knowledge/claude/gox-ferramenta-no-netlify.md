# GoX · a ferramenta rodando fora do Claude (Netlify) — 02/10/2026

Pacote: `Desktop/GoX-Biblioteca/GoX-Biblioteca-servidor.zip`
Artifact (continua funcionando igual): https://claude.ai/artifact/BPFFa6oiDuD22UM1UDazs3

## O problema
Dentro do artifact o Claude injeta quatro capabilities — `sample` (o agente), `db` (banco
compartilhado), `assets` (upload) e `user` (identidade). Num servidor comum nada disso existe:
`IN_CLAUDE` fica false, os botões do agente somem e a escrita cai no localStorage de cada
navegador. A ferramenta vira só consulta.

## A solução
`gox-server.js` reimplementa `window.claude` com a mesma superfície, falando com Netlify
Functions. **O `index.html` é o mesmo arquivo nos dois lados** — nenhuma linha do app foi
duplicada ou bifurcada.

| Function | Substitui | Caminho |
|---|---|---|
| `login.mjs` | — | `/api/login` · senha → cookie assinado, 30 dias |
| `db.mjs` | `db` | `/api/db/*` · Netlify Blobs: plano, itens, overrides, intel |
| `agent.mjs` | `sample` | `/api/agent` · chama a API da Anthropic |
| `blob.mjs` | `assets` | `/api/blob` e `/_blob/*` |

Dois papéis: `GOX_SENHA` escreve (gera, adiciona, aprova), `GOX_SENHA_LEITURA` só vê.
Gerar conteúdo exige o papel de escrita — não é só proteger o banco, é não deixar quem tem
o endereço gastar a cota de API.

## A decisão que mudou o app
**O Netlify corta qualquer function em 60 s e não dá para aumentar** (limite documentado,
não configurável). O ciclo de 4 semanas numa chamada só não cabe. Então a geração passou a
ser **semana a semana**: a semana 1 devolve tema + fases de todas as semanas, e cada semana
seguinte recebe o tema, as fases e tudo que já foi escrito para não repetir ângulo nem
abordagem. Quatro chamadas curtas no lugar de uma longa.

Isso vale também dentro do artifact — é o mesmo código. Ganhos de quebra: a tela mostra
"Semana 2 de 4" em vez de uma espera cega, e o prompt de cada semana fica mais focado.

## Descoberta de modelo
`agent.mjs` não tem id de modelo fixo: pergunta à API quais modelos a chave tem
(`GET /v1/models`) e usa o mais novo de cada família, com cache de 6 h. `GOX_MODELO` e
`GOX_MODELO_COMPLEXO` sobrescrevem se quiser travar. Assim não quebra quando sai modelo novo.

## Testado
`server/_teste/servidor.mjs` imita as Functions em memória e devolve respostas falsas do
agente. Dez verificações passando: login, senha errada recusada, papel de escrita, 6
referências do Kit 1, gravação no banco, classificação de referência nova, botão do agente,
4 chamadas (1 por semana), proposta montada, zero erro de JS. Papel de leitura conferido à
parte: entra, vê tudo, não mostra Adicionar nem Gerar planejamento.

## Para subir
Ver `LEIA-ME.md` dentro do zip. Resumo: arrastar a pasta para o Netlify, configurar
`ANTHROPIC_API_KEY`, `GOX_SENHA`, `GOX_SEGREDO` (e `GOX_SENHA_LEITURA` se quiser), e
republicar — Functions só enxergam variáveis a partir do deploy seguinte.
