---
name: "motor-retencao"
description: "Fazer reel de motion de retenção no estilo vidro + trio tipográfico + lima (cometa, slam, cursor, anel, cortes com zoom e som) a partir de um plano JSON, ou replicar outro vídeo nesse motor."
---

# Motor de Retenção

Um plano JSON vira um reel 1080×1920 a 30 fps. O motor desenha:
- holofote de estúdio;
- cartão de vidro em forma de celular que vira um botão com selo;
- trio tipográfico: linha fina, palavra em script lima com complemento, palavra grande cromada com ponto lima;
- cometa que escreve, cruzes lima, quadradinhos de carregamento, cursor que clica, anel desenhado à mão, arcos, bolhas e objetos caindo;
- câmera com zoom e desfoque nos cortes, borrão de movimento real e som sintetizado no tempo de cada evento.

O doc `claude/motor-retencao.md` do projeto tem o histórico, as medidas da referência e os limites. O `claude/motor-retencao/LEIA-ME.md` tem o formato completo do plano. Leia os dois antes de começar.

## 1. Montar o motor (uma vez por sessão)
1. Ler do projeto (`project_read`) e gravar numa pasta `motor-retencao/`: `motor.js`, `motor.html`, `gravar.py`, `som.py`, `recorte.py`, `preparar.sh`, `comparar.py`, `tiras.py`, `LEIA-ME.md` e `planos/*.json` (tudo em `claude/motor-retencao/`).
2. `bash motor-retencao/preparar.sh`: instala Playwright, Chromium e MediaPipe, baixa Inter Tight, Imperial Script e o modelo de recorte da pessoa e copia o `sfx/` (claude-motion, MIT).

## 2. Fazer um reel novo nesse estilo
1. Partir de `planos/molde-4-batidas.json` (4 batidas: afirmação → virada → pergunta → chamada). **Não mexa no molde para trocar texto:** escreva um `textos.json` com as chaves `b1_linha`, `b1_script`, `b1_comp`, `b1_grande`, `b2_linha`, `b2_grande`, `b3_linha`, `b3_grande`, `b3_fim`, `b4_linha` e `b4_grande` (modelos em `planos/textos-pt.json` e `planos/textos-en.json`) e grave com `--textos textos.json`. O molde tem layout relativo: cruzes, cometa, bolhas, anel, arcos e as linhas pequenas ficam presos à palavra a que pertencem, na mesma distância medida no original.
2. O vídeo do usuário entra em `fundo[].arquivo` (caminho relativo ao plano). O melhor é uma pessoa em estúdio escuro com espaço acima da cabeça. O motor põe o holofote por cima.
   - O `gravar.py` recorta a pessoa sozinho (`recorte.py`), e **o cartão de vidro fica atrás dela, como na referência**. Ordem das camadas: fundo → cartão → textos `atras_da_pessoa` → pessoa → luz → textos e enfeites. Confira nos quadros que a cabeça e os ombros passam na frente do vidro.
3. **Não reduza tamanhos à mão:** a palavra grande mantém o tamanho do original e só encolhe sozinha se passar de `largura_max` (0,84 da tela). Elemento novo que acompanha uma palavra: use `ancora: {id, borda: esq|dir|centro, dx, dy}` com `dx` e `dy` em tamanhos da fonte da palavra-alvo, nunca uma posição fixa na tela. Meça a relação no original com `window.caixas()`.
4. Mais ou menos batidas: cada troca de fundo é um corte (os elementos só vivem na cena em que começam). Troca dentro da mesma cena: 2º `trio` com `glitch` na linha, `move` no script e `pop` na grande, como no molde.
5. Prévia rápida: `python3 gravar.py planos/molde-4-batidas.json quadros --textos textos.json --quadros 1.6,3.6,5.2,7.0`. Depois o filme: `python3 gravar.py planos/molde-4-batidas.json saida.mp4 --textos textos.json` (~1 min 20 s para 7,4 s).
6. Conferir a composição: pôr os quadros lado a lado com os mesmos tempos do inglês (`--textos planos/textos-en.json`), **incluindo o último quadro de cada cena** (5,8 s e 7,3 s), não só as transições. A distância de cada enfeite até a sua palavra tem de ser a mesma.
   - A palavra pode encostar ou ficar um pouco coberta, mas tem de continuar legível. O motor mede a tinta real (letras que sobem: b d f h k l t; que descem: g j p q y ç) e afasta sozinho a palavra menor quando mais de 2% dela fica coberta. O `gravar.py` imprime cada ajuste (`legibilidade: … afastado N px`): leia essas linhas e olhe o quadro de cada uma.
   - Para uma sobreposição de propósito: `pode_cobrir: true` no texto. Texto atrás da pessoa (`atras_da_pessoa`) não é medido: confira no olho que dá para ler. Medir o som com `ffmpeg -i saida.mp4 -af ebur128 -f null -`: alvo perto de −14,5 LUFS.
7. Entregar com SendUserFile.

## 3. Replicar outro vídeo de referência neste motor
Siga o método da biblioteca de motion (`reverse-any-video`, `motion-doctrine`, `review-loop`):
1. Medir com quadros seguidos em cada entrada, saída e corte (não só um quadro por segundo): tempo, direção, borrão, brilho.
2. Medir posições numa grade de 10% (`drawgrid`) e o tamanho do texto pela tinta. Amostrar as cores nos pixels.
3. Escrever o plano, renderizar quadros nos mesmos tempos e comparar: `python3 comparar.py ref.mov pasta_quadros folha.jpg t1,t2,…`.
4. Gravar o filme e comparar as transições quadro a quadro: `python3 tiras.py ref.mov replica.mp4 tiras.jpg q0:q1,…`. Corrigir o que as tiras mostram e repetir até não sobrar diferença visível.
5. Comparar o envelope de som (RMS a cada 0,1 s) da referência com o nosso. Ajustar ganhos e quais eventos têm impacto.
6. Se a referência pedir algo que o motor não tem, estender o `motor.js` (um `desenhaX` novo + o `case` em `sobreposicoes`) e o `som.py`. Depois atualizar os arquivos e o doc no projeto.

## Limites
- O recorte é do MediaPipe a 540×960: cabelo muito solto ou fundo da mesma cor da roupa podem dar borda imperfeita. Olhe o recorte em tamanho real antes de entregar.
- As fontes são substitutas (Inter Tight no lugar da Helvetica Neue, Imperial Script no lugar do script original). Se o usuário tiver as originais, ponha em `assets/fonts` e troque `marca.sans` e `marca.script` no plano.