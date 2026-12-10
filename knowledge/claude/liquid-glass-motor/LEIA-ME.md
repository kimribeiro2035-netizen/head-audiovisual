# VMF · motor Liquid Glass

Um plano em JSON vira um filme com vidro de verdade: refração, franjas de cor, frost, corpo 3D por raytracing, legendas e som.
O vidro vem do plugin Agentic Liquid Glass 1.5.0 (pasta `lib/`, sem alterações). O motor cuida do resto: tempo, camadas, câmera, marca, gravação e som.

## Rodar

```
python3 gravar.py planos/vmf-demo.json --quadros 1,3.6,6.2   # imagens paradas, para conferir antes
python3 gravar.py planos/vmf-demo.json --folha               # filme completo com som + folha de contato
python3 gravar.py planos/vmf-demo.json --previa              # prévia ao vivo no navegador (espaço toca e pausa, setas andam um quadro)
```

O filme sai em `filmes/<nome>-<largura>x<altura>.mp4`.

Precisa de Python 3.9+, `pip install playwright numpy`, Google Chrome (ou `playwright install chromium`) e ffmpeg.

A pasta `lib/` leva três arquivos do plugin Agentic Liquid Glass 1.5.0, que tem licença própria e não fica no repositório. Para copiar: `bash preparar.sh /caminho/da/pasta/agentic-liquid-glass` (sem caminho, procura em `~/.claude/skills/agentic-liquid-glass`).

| Opção | Para quê |
|---|---|
| `--formato 1920x1080` | Outro formato com o mesmo plano. Sem ela, grava todos os de `formatos`. |
| `--de 3 --ate 5` | Só um trecho. |
| `--qualidade alta`, `media`, `rapida` | `alta` é o padrão com placa de vídeo; `media`, sem placa; `rapida` serve para conferir tempo e posição. |
| `--processos 2` | Navegadores em paralelo. Com placa de vídeo, 1 basta. |
| `--borrao 6` | Borrão de movimento com 6 subquadros (multiplica o tempo por 6). |
| `--ss 1.5` | Desenha maior e reduz no fim (bordas mais limpas com zoom de câmera). |
| `--sem-som` | Só a imagem. |

Tempo medido na nuvem, sem placa de vídeo, em 1080×1920 e qualidade `media`: de 1 a 4 s por quadro. Num Mac com placa, é perto de tempo real.

## Como o quadro é montado

1. **fundo**: o que o vidro refrata.
2. **atras**: letras, linhas, cartões e imagens atrás do vidro. Também são refratados.
3. **vidros**: vidro 2D, em passos. O passo 1 refrata o passo 0 já pronto (lente sobre barra, botão sobre cartão).
4. **porcima**: texto, ícones, números e barras presos a cada vidro.
5. **corpo3d**: corpo de vidro 3D sobre o quadro inteiro.
6. **camera**: zoom, deslocamento, giro e tremor.
7. **frente**: legendas e assinatura. Não são refratadas.
8. **acabamento**: vinheta, grão e borrão.

Cada quadro depende só do tempo. Por isso a prévia e a gravação dão a mesma imagem, e o som cai no quadro certo.

## O plano

Medidas: `x` e `y` são fração da largura e da altura (0 a 1). Tamanhos (`l`, `a`, `r`, `tamanho`, `dx`, `dy`) são fração do lado menor.

```json
{
  "nome": "meu-filme", "duracao": 10, "fps": 30, "formatos": [[1080, 1920]], "marca": "vmf", "laco": true,
  "fundo": { "tipo": "faixas" },
  "atras": [], "vidros": [], "corpo3d": {}, "frente": [], "camera": {}, "acabamento": {}, "som": {}
}
```

### Movimento: `chaves`
Qualquer número de um elemento pode ser animado:

```json
"chaves": { "formas.0.x": [[0, -0.4, "peso"], [1.5, 0.5]], "params.thickness": [[2, 2, "suave"], [3, 30]] }
```

Cada chave é `[tempo, valor, curva]`. A curva vale para o trecho que começa naquela chave.

| Curva | Uso |
|---|---|
| `suave` (padrão) | Movimentos e pausas. |
| `peso` | Chegadas: rápido no começo, pouso longo e macio. |
| `sai` | Sai rápido, pousa suave. |
| `entra` | Acelera: bom para saídas. |
| `volta` | Passa um pouco e volta. Só para estalos pequenos. |
| `linear`, `degrau` | Constante; troca seca. |

**Laço:** com `"laco": true`, o último quadro emenda no primeiro. Tudo o que muda perto da emenda (opacidade, zoom) deve usar `suave` dos dois lados, senão aparece um piscar de um quadro. `faixas`, `orbes` e `linhas` já fecham sozinhos.

`"preset"` também aceita chaves: `[[0, "Signature"], [2, "Signature", "suave"], [2.6, "Frost Card"]]` mistura os dois presets aos poucos.

### `fundo`
| `tipo` | Campos |
|---|---|
| `faixas` (padrão) | Faixas de luz na diagonal nas cores da marca: `cores`, `base`, `angulo`, `quantidade`, `tempo`, `forca`. Fecha em laço na duração do filme. |
| `orbes` | Manchas de cor em laço: `cores`, `base`, `quantidade`, `forca`. |
| `nativo` | Fundos do plugin: `nome` = `wellen`, `wellen-glut`, `seide`, `bokeh`, `bokeh-glut`, `neon`, `verlauf`, `duene`, `bluete`, `himmel`; `tempo`. |
| `imagem`, `video` | `arquivo` (caminho a partir do plano), `zoom`, `x`, `y` (animáveis); no vídeo, `inicio`, `ritmo`, `laco`. |
| `cor` | `cor`. Vidro sobre cor lisa só mostra a borda: ponha itens em `atras`. |

Todos aceitam `escurecer` (0 a 1).

### `atras` e `frente`: itens
`texto` (`texto`, `x`, `y`, `tamanho`, `fonte` = `titulo` ou `texto`, `peso`, `cor`, `alinhar`, `espaco`, `opacidade`, `escala`, `rot`), `numero` (`valor`, `formato` = `inteiro`, `porcento`, `tempo`, `moeda`, `decimal`), `icone` (`nome`), `barra` (`l`, `a`, `valor`), `ponto`, `imagem` (`arquivo`, `l`). Só em `atras`: `linhas`, `grade`, `cartao`, `anel`.

`cor` aceita `"marca"` (degradê da marca) e `"acento"`. `de` e `ate` limitam o tempo em que o item aparece.

Ícones: `play`, `pausa`, `proximo`, `anterior`, `mais`, `x`, `seta`, `certo`, `casa`, `busca`, `coracao`, `usuario`, `sino`, `estrela`, `raio`, `lua`, `sol`, `musica`, `camera`, `ajustes`.

Só em `frente`:
- `legenda`: `texto`, `de`, `ate`, `y`, `tamanho`, `destaque` (palavras no degradê da marca). As palavras sobem uma a uma. `entrada: "corte"` aparece de uma vez.
- `assinatura`: `de`, `ate`, `y`. Usa o texto da marca.

### `vidros`
```json
{ "id": "barra", "passo": 0, "preset": "Signature", "params": { "thickness": 4 },
  "formas": [{ "forma": "pilula", "x": 0.5, "y": 0.87, "l": 0.8, "a": 0.125 }],
  "entra": { "em": 3.5, "dur": 0.8, "tipo": "sobe" }, "sai": { "em": 8.4, "tipo": "desce" },
  "porcima": [{ "tipo": "icone", "nome": "casa", "dx": -0.27 }] }
```

- `forma`: `pilula`, `circulo` ou `cartao` (com `r`). Para transformar uma forma em outra, use `cartao` e anime `l`, `a` e `r`.
- Até 8 formas por vidro. Formas do mesmo vidro se fundem com `params.merge`.
- `preset`: Signature, Clear UI, Frosted, Frost Card, Prism, Droplet, Neon Pill, ou um preset seu. `params` muda só o que for diferente (os 30 valores do plugin).
- `texto`: letras de vidro: `{ "texto": "VIDRO", "x": 0.5, "y": 0.4, "tamanho": 0.3 }`. Precisa de fundo claro e movimentado.
- `entra` e `sai`: `tipo` = `escala`, `some`, `sobe`, `desce`, `esquerda`, `direita`; `em`, `dur`, `dist`.
- `ancora`: prende uma forma a outro vidro: `{ "ancora": "barra", "dx": -0.27 }`. Anime `formas.0.dx` para a lente andar pela barra.
- `passo`: vidros de passo maior refratam os de passo menor, com o conteúdo deles.
- `porcima`: itens presos à forma (`forma`: índice; `dx`, `dy`).

### `corpo3d`
```json
{ "forma": "sphere", "raio": 0.15, "de": 5.3, "ate": 8.7,
  "chaves": { "x": [[5.3, 0.68]], "y": [[5.3, -0.12, "peso"], [6.3, 0.445]], "rot": [[6.5, [18, 0, 8]], [7.7, [18, -150, 8]]] } }
```

`forma`: `sphere`, `disc`, `pill`, `drop`, `lens`. Campos: `raio`, `x`, `y`, `rot`, `ondulacao`, `ior`, `dispersao`, `reflexo`, `comprimento`, `espessura`, `domo`, `exposicao`, `distancia_fundo`; `opcoes` passa qualquer opção do VPGlass3D (luzes, ambiente).

Um corpo por filme. Com corpo 3D, o passo 3D roda em todos os quadros para a cor não mudar quando ele entra.

Para o corpo sair polido:
- **Passe por cima de conteúdo nítido** (texto, número, faixas). O corpo mostra o que está no quadro: sobre uma área só de frost, o miolo fica um borrão cinza.
- **`distancia_fundo`** é a distância do fundo, em raios do corpo. De 2 a 3 (padrão 2,4) dá a bola de cristal: imagem invertida e nítida. De 1,1 a 1,6 fica perto do foco da esfera e vira um preenchimento liso. Acima de 3,5 a imagem encolhe e sobra um disco com borda dura.
- A luz padrão são duas caixas de luz de borda firme, que dão o brilho nítido do vidro. Para trocar, passe `lights` e `env` em `opcoes`.
- O quadro inteiro sai com 1 amostra por pixel (fundo nítido) e só o corpo ganha antisserrilhado e 16 amostras de cor. Com 8 amostras a franja de arco-íris sai granulada.
- `ondulacao` acima de 0,05 deforma a esfera. Para esfera lisa, deixe em 0.

### `camera`, `acabamento`, `som`
- `camera.chaves`: `zoom`, `x`, `y`, `giro`, `tremor`.
- `acabamento`: `vinheta`, `grao`, `borrao` (subquadros), `obturador`.
- `som`: `cama` (acorde de fundo bem baixo), `auto` (sopro ou estalo em cada entrada de vidro e de legenda), `efeitos` (`em`, `tipo`, `volume`, `tom`, `dur`), `trilha` (`arquivo`, `volume_db`).
  Tipos: `sopro`, `pop`, `tique`, `vidro`, `impacto`, `brilho`, `sobe`. O volume final sobe até −14 LUFS com pico em −1,5 dBTP.

## Marca
`marcas/vmf.json` usa o mesmo formato do presenter-reel: `acento`, `degrade_titulo`, `fonte_titulo`, `fonte_texto`, `assinatura`, mais `fundo` (`base` e `cores`). Outra marca: crie `marcas/<nome>.json`, ponha as fontes em `fontes/` e use `"marca": "<nome>"` no plano.

## Reproduzir uma referência
1. Medir o vídeo: cortes, duração de cada batida e quadros nos momentos de mudança.
2. Escrever a tabela de tempos e passar para as chaves do plano.
3. `--quadros` nos mesmos instantes da referência e comparar lado a lado.
4. Gravar e conferir a folha de contato e a emenda do laço.

## Limites
- O vidro refrata o que está no quadro (fundo, `atras`, passos anteriores). Para vidro sobre um vídeo, o vídeo é o `fundo`.
- Formas são retângulos arredondados (pílula, círculo, cartão).
- Em formato deitado, `x` continua sendo fração da largura: confira e ajuste as chaves de `x` se precisar.
- Fundo `video`: o tempo é buscado quadro a quadro; use MP4 H.264 com muitos quadros-chave.
- Os arquivos de `lib/` são do plugin (licença para projetos próprios e de clientes). Não repasse a pasta como produto.
- Fontes: Archivo e Plus Jakarta Sans (licença OFL, textos em `fontes/`).
