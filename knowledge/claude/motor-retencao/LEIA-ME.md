# Motor de Retenção (estilo "vidro + trio tipográfico + lima")

Um plano em JSON vira um reel 1080×1920 com o estilo do vídeo de referência (27/11/2026). O motor faz:
- holofote de estúdio;
- cartão de vidro (formato de celular) que vira um botão com selo;
- trio tipográfico: linha fina, palavra em script lima com complemento, palavra grande cromada com ponto lima;
- cometa que escreve o texto;
- cruzes lima, quadradinhos de carregamento, cursor que clica, anel desenhado à mão, arcos girando, bolhas e objetos caindo;
- câmera com zoom e desfoque nos cortes, borrão de movimento real, contador no topo e som sintetizado no tempo de cada evento.

## Arquivos
| Arquivo | O que faz |
|---|---|
| `motor.html` + `motor.js` | `renderAt(t)` desenha o quadro inteiro a partir do tempo (canvas). |
| `gravar.py` | Chrome sem janela (Playwright) → ffmpeg; extrai o vídeo de fundo em JPG; põe o som. `--quadros 1.6,3.6` tira imagens paradas; `--de/--ate`; `--previa` (540×960, sem borrão). |
| `som.py` | Lê o mesmo plano e sintetiza os efeitos (sfx do claude-motion, MIT). −14,5 LUFS. |
| `comparar.py` | Folha REF × RÉPLICA em tempos escolhidos. |
| `tiras.py` | Tiras quadro a quadro REF × RÉPLICA (`q0:q1`), para medir transições. |
| `preparar.sh` | Instala Playwright/Chromium e MediaPipe, baixa Inter Tight, Imperial Script e o modelo de recorte, copia o `sfx/`. |
| `recorte.py` | Máscara da pessoa em cada quadro (o `gravar.py` chama sozinho): o cartão de vidro e os textos com `atras_da_pessoa` ficam atrás dela. |
| `planos/replica-ref.json` | Réplica 1:1 da referência (price → value → show → pay). |
| `planos/molde-4-batidas.json` | **O template**: textos como `{b1_linha}`… e layout relativo (cada enfeite preso à sua palavra). |
| `planos/textos-en.json`, `planos/textos-pt.json` | Os textos de cada versão. Use com `--textos`. |

## Como usar
```bash
bash preparar.sh
python3 gravar.py planos/molde-4-batidas.json saida.mp4 --textos planos/textos-pt.json
python3 gravar.py planos/molde-4-batidas.json quadros --textos planos/textos-pt.json --quadros 1.6,3.6,5.2,7.0
```
O fundo de vídeo é `fundo[].arquivo`, caminho relativo ao plano. O ideal é uma pessoa em estúdio escuro com espaço acima da cabeça: o motor desenha o holofote, a luminária e a poça de luz por cima.

## O plano
Tudo em fração da tela (x, y de 0 a 1) e tamanhos em px num quadro 1080×1920. `t` em segundos.

- `duracao`, `fps` (30), `borrao` {amostras 5, obturador 0,5}, `vinheta`, `topo` {nome, contador}.
- `fundo`: lista de cenas `{de, ate, tipo: video|grade_pontos|cor, arquivo, inicio, grade{cinza,contraste,brilho}}`. **Cada troca de fundo é um corte**: os elementos só aparecem na cena em que começaram.
- `holofote`: `{de, ate, chao_y, chaves:[{t,k}]}` (k = intensidade).
- `foco`: desfoque só do vídeo `[{t, blur}]`. `camera`: `[{t, zoom, blur, x, y, ax, ay, e}]` (ax/ay = ponto do zoom; e = curva: out, in, io, lin, expo, back).
- `elementos`:
  - `trio` {x, y (linha de base da 1ª linha), linha, script, comp, grande, gradiente cromo|branco_lima|lima_branco, ponto, tam{linha,script,grande}, dy{script,grande}, entradas{linha,script,comp,grande}, saidas{…}, props{parte:{…}}}. Gera os ids `trioN_l`, `trioN_s`, `trioN_c`, `trioN_g`.
  - `texto` {texto, fonte linha|script|grande, tam, x, y, alinhar, cor, gradiente, brilho, ponto, deriva, acende{t,dur,raio,forca}, entrada, saida}.
  - Entradas: `cometa` {caminho:[[x,y]…], dur, atraso, curva_tempo} (o texto aparece atrás da cabeça do cometa), `escrever`, `slam` {dist}, `zoom` {s0, blur}, `blur`, `glitch` {dx, dy}, `pop`, `move` {dx, dy, s0}, `sobe`.
  - Saídas: `smear` (rastro lima para a direita) {dist, dy}, `blur` {blur, fade:false}, `glitch`, `encolhe`, `zoom`, `corte`.
  - `celular` {x,y,w,h,r, entrada{t,dur,s0}, morph{t,dur,x,y,w,h,r}, selo{t,dx,dy,tam,ponto}, corte}.
  - `cruz` {forma +|x, x, y, tam, de, ate, vem_de[dx,dy], periodo, fase, ancora{id, dx, dy}}: com `ancora`, ela fica presa à ponta da palavra.
  - `carregando` {x,y,n,tam,gap,passo,onda}, `cursor` {pontos[{t,x,y}], cliques[]}, `anel` {x,y,rx,ry,s0,desenho,cresce,larg,giro,lados,ruido,cor}, `arcos` {x,y,r,ang,a0,vel,larg}, `bolhas` {itens[{x,y,r,t}]}, `queda` {itens[{x0,y0,x1,y1,t,dur,tam,giro}]}, `cometa` {de,dur,caminho}.
- `som` {tom, lufs, cama, sem:[tipos], extra:[{tipo,t,ganho}]}.
- `textos` {chave: texto}: cada `{chave}` em qualquer texto do plano é trocado antes de gravar (`--textos arquivo.json` sobrepõe).

## Camadas (de trás para a frente)
fundo (vídeo) → cartão de vidro → textos com `atras_da_pessoa: true` → **pessoa recortada** → holofote e vinheta → textos e enfeites → câmera → topo.
- `pessoa_na_frente: false` no plano desliga o recorte. `na_frente: true` no `celular` põe o cartão na frente da pessoa.

## Composição legível (automática)
- Ao abrir o plano, o motor mede a **tinta real** de cada palavra (com as letras que sobem e descem, sem sombra nem brilho).
- Se duas palavras que aparecem juntas se cobrem em mais de 2% da tinta, a menor se afasta (para cima se está em cima) até ficar legível. A linha inteira dela vai junto, e os enfeites presos nela acompanham.
- O `gravar.py` mostra cada ajuste: `legibilidade: 'Vamos fazer' x 'render': 9.9% da tinta coberta -> afastado -27 px`.
- Encostar de leve continua valendo (é o caso do script no original). Para liberar de propósito: `pode_cobrir: true` no texto, ou `legibilidade: {cobertura_max: 0.05}` no plano.

## Layout relativo (para o template valer em qualquer idioma)
- `ancora` {id, borda: esq|dir|centro|u, dx, dy, escala_largura}: `dx` e `dy` em tamanhos da fonte da palavra-alvo, e `dy` a partir da linha de base. Vale para cruz, texto, bolhas (cada item com dx/dy), anel e arcos.
  - Com `escala_largura` (a largura de referência em px), o anel e os arcos crescem junto com a palavra.
- Ids: os trios geram `trioN_l`, `trioN_s`, `trioN_c` e `trioN_g` (N conta só os trios). Um texto solto usa `id`.
- `caminho_rel` na entrada `cometa`: pontos [u, v], com u = fração da largura da linha e v em tamanhos da fonte.
- `largura_max` (fração da tela): a palavra mantém o tamanho e só encolhe se não couber.
- Para medir as caixas de um plano: `window.caixas()` no motor (o gravar.py roda o motor; use Playwright como em `gravar.py`).

## Medidas da referência (para manter o estilo)
- Lima `#F8F945`. Cromo: branco → cinza com faixa escura a 56%. Fundo preto com holofote.
- Linha: Inter Tight 400, 68 px, espaço −0,045 em. Script: Imperial Script 104–124 px, lima, um pouco engrossada. Grande: Inter Tight 700, 215–262 px, espaço −0,06 em, ponto lima.
- Trio centrado em x 0,49. Linha de base: 0,251 → script +0,036 → grande +0,12 (no estado 2: +0,048 / +0,142).
- Cartão: 0,58 × 0,495 da tela, centro (0,5; 0,36), raio 130, pílula 0,128 L × 34 px. Vira um botão de 0,26 × 0,146 em (0,5; 0,157) em 0,13 s.
- Batidas: abertura 0–0,2 s (zoom 1,32→1 com desfoque) · cometa 0,15–0,6 · slam 0,83 · script 0,9–1,17 · cursor 1,45–3,55 com clique em 2,93 · troca 2,96–3,3 · anel até 3,95 · smear 4,04–4,4 · corte 4,6 para o "show" (zoom 1,62 ancorado à direita) · corte 5,96 para o "pay" (zoom 1,6→1).
