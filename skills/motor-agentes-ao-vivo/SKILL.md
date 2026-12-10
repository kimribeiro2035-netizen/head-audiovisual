---
name: motor-agentes-ao-vivo
description: Motor Agentes ao Vivo do VMF. Cursores de agentes com nome montam um site real do zero no navegador, e sai o vídeo da montagem em 16:9 e 9:16. Usar para promo de site, landing ou ferramenta, demonstração de que um time de IA construiu a página, e posts ou criativos de lançamento.
---

# Motor Agentes ao Vivo

Um site real (endereço ou pasta) vira um filme de agentes de IA construindo a página na frente de quem assiste. Cada agente é um cursor com nome e função:
- desenha a moldura com a medida ("Moldura 640 × 320");
- digita o texto, traz a imagem e aplica a cor;
- faz a revisão no fim, com um ✓.

A câmera acompanha a obra e, no fim, sobe até o topo do site pronto. Uma pílula embaixo conta os agentes e as camadas ("6 agentes · 212 / 212 camadas · pronto").

- **De quem é:** é motor nosso, feito no Future Club em 03/12/2026, sem arquivo da Vision Pictures.
- **Licença:** uso livre em projetos próprios e de clientes, inclusive pagos. O vídeo gravado é nosso. Não se revende nem se redistribui o motor como pack.
- **Original no Mac:** `~/Downloads/Future Club Projetos/3 Site e venda/gratis/agentes-ao-vivo/`. Lá também estão os exemplos `agentes-ao-vivo-16x9.mp4` e `-9x16.mp4`, com 45 s, 30 qps e sem som.

## Arquivos (pasta `motor/` desta skill)
| Arquivo | O que faz |
| --- | --- |
| `agentes.js` | os agentes; roda em qualquer página com `<script src="agentes.js" data-accent="#COR">` no fim do body |
| `capturar.mjs` | congela o site (endereço, pasta ou .html) num `index.html` sem os scripts dele, já com os agentes |
| `gravar.mjs` | grava quadro a quadro em MP4 (`--vertical`, `--conferir`, `--rapido`, `--fps`) |
| `PROMPT.md` | o pedido pronto para o Claude Code fazer tudo sozinho |

**Precisa de:** Node 18 ou mais, Playwright com Chromium e ffmpeg (ou `ffmpeg-static`).

## Quando usar
- **Bom para:**
  - lançamento de site, landing ou ferramenta;
  - prova de que "o time de IA montou isso", como na Luna, no Future Club e nos clientes das agências de nicho;
  - abertura de case;
  - post "olha o que o time fez".
- **Não serve para:**
  - app que só aparece depois de login;
  - página que se monta toda por JavaScript depois de carregar (o `capturar` tira os scripts: confira os quadros);
  - peça que precisa de narrativa ou copy na tela. Nesse caso, use este motor como uma cena e monte o resto com `motor-retencao`, Motion SaaS ou o Agentic Motion Designer.

## Como rodar
Trabalhe numa cópia da pasta `motor/`, uma por peça (ex.: `motion/pecas/OS-M-011/`). Nunca edite `agentes.js`, `capturar.mjs` nem `gravar.mjs` dentro da peça. Melhoria no motor é OS à parte, aprovada pelo CEO.

1. **Preparar** (uma vez por pasta): `npm init -y && npm i playwright ffmpeg-static && npx playwright install chromium`. Se a variável `PLAYWRIGHT_PATH` já existir, pule.
2. **Capturar o 16:9:** `node capturar.mjs <endereço ou pasta> --accent "#COR_DA_MARCA"`. Projeto que precisa de servidor: suba o servidor e passe o `localhost`. Não edite o `index.html` à mão.
3. **Conferir:** `node gravar.mjs --conferir`. Tem que sair com `"erros": 0`. Olhe os 6 quadros em `out/conferir/`: nada cortado, nada fora do lugar, as imagens carregadas.
4. **Gravar o 16:9:** `node gravar.mjs`. Sai em `out/agentes-16x9.mp4`.
5. **Fazer o 9:16:** numa pasta separada, rode `node capturar.mjs <mesmo alvo> --accent "#COR" --largura 1080`, depois `--conferir` e `node gravar.mjs --vertical`. Sai em `out/agentes-9x16.mp4`.
6. **Pressa:** se a gravação passar de 20 minutos, use `--rapido` (24 qps, codificação mais rápida).
7. **Ver ao vivo:** abra o `index.html` no navegador. F é tela cheia, R recomeça e Espaço pausa.

**Duração:** é automática. Passando de 48 s, o motor comprime para 45 s. Para fixar, ponha `data-duracao="30"` na tag do script do `index.html` capturado; é a única edição permitida nele. Em reels, prefira de 20 a 30 s.

## Na marca Luna
- Acento: `--accent "#C8E06A"`.
- Os nomes dos agentes vêm fixos no motor: Ana, Rui, Bia, Leo, Mia e Teo. Trocar pelos gatos da Luna (Luna, Pipa, Bento, Mia, Tom) pede uma opção `data-nomes` no `agentes.js`. Isso é melhoria do motor: proponha ao CEO antes, nunca mude na peça.
- O vídeo sai **sem som**. Antes de entregar:
  - ponha o som por evento, com a pilha de som de `filme-produto-saas` ou o `som.py` do Motion SaaS: clique no cursor, tecla no texto, pop na imagem e impacto no "pronto";
  - master em -14 LUFS.
- **Fechamento:** o motor termina no topo do site pronto. Feche com a cartela de CTA da marca ("Fale com um especialista") montada à parte.

## QA antes de devolver
- `--conferir` com 0 erros, e os 6 quadros olhados.
- Duração, qps e resolução medidos com `ffprobe`: 1920×1080 e 1080×1920.
- Nenhum texto do site cortado no 9:16.
- Sem quadro preto no início e no fim.
- Som em -14 LUFS, se a peça leva som.
- Pílula final em "pronto".
- Nada do site do cliente vai ao ar sem a autorização dele.
