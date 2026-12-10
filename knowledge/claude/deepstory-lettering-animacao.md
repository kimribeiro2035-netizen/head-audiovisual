# DeepStory: animação de entrada do lettering e regra de blocos curtos (13/11/2026)

Complementa [[deepstory-tipografia-e-buscador-de-broll]]. As medidas foram tiradas quadro a quadro dos reels de referência (29,97 fps). Os quadros de estudo estão em `deep/anim/`.

## Entradas medidas
**Fala no estúdio**
- Cada palavra entra no momento em que é dita.
- Ela sobe cerca de 24 px até o lugar, aparece e sai do desfoque em ~7 quadros, desacelerando no fim (ease-out).

**Título de impacto** (condensada vermelha ou serifada dourada)
1. A linha pequena de cima entra palavra por palavra, com ~3 quadros entre uma e outra.
2. Um quadro depois, entra a palavra grande. Ela sobe ~30 px e passa de desfocada a nítida em ~5 quadros.
3. A linha pequena de baixo começa ~4 quadros depois da palavra grande, também palavra por palavra.

**Narrativa** (serifa caixa alta creme)
- Não se mexe. Só aparece aos poucos, de forma linear, em ~8 a 10 quadros.
- Começa um pouco depois do início do plano.

**Saída:** nenhuma animação. O texto sai junto com o corte do plano.

**Gancho:** aproximação digital lenta no plano de estúdio, ~3,5%/s.

**Texto atrás da pessoa:** em alguns reels o título passa por trás da mão ou do corpo (ex.: "NÚMERO 1"). Ainda não foi feito; precisaria recortar a pessoa quadro a quadro.

## Regras do Eduardo
- **Pouca palavra na tela.** No máximo 2 a 4 palavras por vez, sempre em uma linha. O bloco seguinte substitui o anterior no tempo da fala. Exemplo: "coloca Deus na frente" → "de tudo que você fizer". Duas linhas cheias deixam a tela poluída. Vale para estúdio e para narrativa.
- **Título com linhas pequenas:** a linha de cima fica à mesma distância visual da palavra grande que a linha de baixo, medindo de tinta a tinta. Hoje a distância é 0,12 × a altura da palavra grande.
- **Letras compostas junto com a cena (13/11, 22:30).** No B-roll, não basta uma linha narrativa no centro. Cada plano ganha uma composição:
  - linha pequena + palavra grande (vermelha ou dourada) + linha pequena;
  - a palavra grande é a parte mais importante da frase;
  - a posição sai da imagem: na área vazia ou escura, sem cobrir o sujeito.
  - Exemplos do vídeo 02:
    - **PARADO:** dentro do círculo de luz, em cima da cabeça dele, com as linhas pequenas escuras e centralizadas.
    - **DESCENDO:** no alto da escada; ele desce por baixo do texto.
    - **ERRADO:** no meio da estrada.
    - **subiu:** no céu, em dourado, acima da montanha.
  - Erro que gerou a regra: legenda da escada embaixo, quando o certo era em cima.
- **Corte na abertura:** o gancho é um plano só, sem cortar para o plano fechado no meio da fala, porque isso quebrou o fluxo.

## Código
`deep/anim/anim_letras.py`, classe `Ctx`:
- `title()` para os títulos de impacto. Opções novas:
  - `small_color` para linha escura em fundo claro;
  - `shadow`;
  - `small_center` para linhas centralizadas, como dentro de um círculo;
  - `top_spoken`, em que cada palavra de cima entra quando é dita.
- `studio_blocks()` para a fala no estúdio.
- `narr_blocks()` para a narrativa, agora com `cx`, `cy` e `color`.
- `render(base, saída)` para gerar o vídeo.

Os tempos vêm das palavras de cada take (Whisper) e da linha do tempo da montagem (`timeline.json`).

**Vídeos:**
- Primeiro vídeo feito com isso: `podcast_thiago_video02_v2_1080.mp4` ("Subida cansa").
- Com as composições e a trilha (Numina): `podcast_thiago_video02_v4_trilha_1080.mp4`. Está no Mac em `CLONE THIAGO/podcast/`.
