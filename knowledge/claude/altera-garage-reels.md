# Altera Garage · Reels de referência (ligação com os decks)

Feito em 06/10/2026, a pedido do Eduardo: "conecta essas coletas no menu game car".

## O que é

Um módulo à parte, `reels/reels.js`, que põe no menu do Altera Garage o botão **Reels**. O botão abre um painel à direita com as coletas de reels do Instagram:

- **Purosangue**: 94 reels de Ferrari Purosangue (coleta de 05/10/2026).
- **Transformação**: 82 reels de transformação de carro: robô, montagem, simbionte, morph, 3D e IA (coleta de 06/10/2026).

Cada linha tem quatro ações: **Assistir** (player do Instagram dentro do painel, quando a página não está no claude.ai), **Montar a prévia**, **Aprovar** e **Excluir** (com Restaurar).

## Onde está

- No Mac: `~/Downloads/altera-garage/reels/reels.js` e `reels/LEIA-ME.txt`.
- Ligação: uma linha no fim de `altera-garage.html`, antes de `</body>`:

```html
<script src="reels/reels.js"></script>
```

## Aviso para a sessão que monta o Altera Garage

O `altera-garage.html` é gerado por outra sessão. **Ao gerar o arquivo de novo, mantenha a linha acima.** Se ela sumir, o botão Reels some junto, sem erro.

Isso já aconteceu uma vez: em 07/10/2026, à 01h20 (horário de Brasília), o arquivo foi gerado de novo na versão 0.9.2 e a linha sumiu. Foi reposta em seguida. O ideal é a linha entrar no script de montagem do garage.

Para publicar no artifact, envie também `reels/reels.js` como arquivo do artifact; no claude.ai o módulo troca o player por um link "Assistir ↗", porque a página do artifact não deixa embutir o Instagram.

O módulo não mexe no código do garage. Usa só a API pública `window.AlteraGarage` (`list`, `select`, `moves`, `styles`, `play`, `playStyle`, `setSwap`, `enterCar`) e estes pontos do DOM: `#stage` (onde o botão entra) e as classes `nohud`, `rec` e `tour` de `#app` (o botão some com elas). Testado contra as versões 0.9.1 e 0.9.2.

## Como a prévia é escolhida

Classe do reel → o que o garage toca, com a duração do reel (entre 4 e 20 s) e o ritmo dos cortes (60 a 180 bpm):

| Classe do reel | No garage |
|---|---|
| Loja e showroom | combinação `beat` |
| Revelação | combinação `revelacao` |
| Estúdio, Produção em IA e 3D | combinação `catalogo` |
| Filme de marca | combinação `marca` |
| Locação externa | combinação `giro` |
| Rolling e som, Curta de ação | combinação `acao` |
| POV | `enterCar('driver')` |
| Take único | movimento `orbita360` |
| Processo e efeito | movimento `macrofarol` |
| Carro vira robô | movimento `car_portas` |
| Montagem, Tutorial | movimento `hero` |
| Simbionte | movimento `reveal` |
| Troca e morph | `setSwap` com dois carros + `troca_orbita` |
| Descrição com "cai do céu" | movimento `car_queda` |

É uma aproximação de câmera, não uma cópia do vídeo.

## Aprovar e excluir

O estado fica no `localStorage` do navegador, nas mesmas chaves dos decks em HTML e da Biblioteca de Referências: `deck-purosangue-v1` e `deck-transformacao-v1`, no formato `{vistos:{}, esc:[códigos aprovados], exc:{códigos excluídos}}`. Abrindo tudo do computador, o que é aprovado num lugar aparece no outro. O artifact no claude.ai tem memória separada.

`window.AlteraReels.decks()` devolve as aprovadas e excluídas de cada deck.

## Como regenerar

Os arquivos estão em `biblioteca-de-referencias-fonte.zip`, no cofre PRIVATE (`05-CONHECIMENTO/IA Vídeo/biblioteca-de-referencias-por-nicho/`): `garage/build.js` lê `site/data.js` e `site/data_transf.js` (os mesmos dados dos decks) e injeta em `garage/reels.src.js`. Teste: `teste/g2.js` (botão, painel, aprovar, excluir, player, 16 prévias, persistência, 1440 e 400 px).

Ver também `claude/biblioteca-de-referencias-por-nicho.md`.
