# Motor Perspectiva 3D

Letras e objetos presos no cenário: palavra enrolada em arco 3D, palavras empilhadas com profundidade, frase deitada num plano com digitação, cartões de vidro, notificações (directs) e imagem colada numa parede. Tudo anda com a câmera real (rastreio por homografia), a pessoa passa na frente do que está "atrás" e a legenda amarela vai palavra por palavra. Feito a partir da referência de 03/12/2026 (40 s, 9:16).

## Arquivos
| Arquivo | O que faz |
|---|---|
| `gravar.py` | Junta tudo: quadros de cada cena, recorte, rastreio, análise de composição, desenho no Chrome, som e MP4 |
| `motor3d.js` + `motor3d.html` | A cena three.js (`lib/`, MIT) com a homografia aplicada no vertex shader |
| `rastreio.py` | Pontos do fundo (fora da pessoa) seguidos por fluxo óptico; homografia encadeada por quadro; regiões próprias para painel |
| `recorte.py` | Máscara da pessoa (MediaPipe) quadro a quadro |
| `som.py` + `sfx/` | Som por elemento (sfx do claude-motion, MIT) + a voz das cenas, total em −14 LUFS |
| `planos/teste-banco.json` | Exemplo completo com vídeo de banco (Mixkit 34487) |
| `preparar.sh` | Dependências, Chromium, fontes (Inter Tight, Open Sans, Figtree) e modelo de recorte |

## Comandos
```
bash preparar.sh
python3 gravar.py planos/meu.json quadros --quadros 1.2,3.4,6.0     # prévia em imagens + relatório de composição
python3 gravar.py planos/meu.json saida.mp4                          # filme (~0,3 s por quadro + recorte/rastreio na 1ª vez)
python3 gravar.py planos/meu.json saida.mp4 --transcricao palavras.json   # legenda a partir do transcrever.py (presenter-reel)
```

## Plano
```json
{
  "duracao": 9.6, "fps": 30,
  "cenas": [{"de": 0, "ate": 4.8, "arquivo": "bruto.mp4", "inicio": 12.0, "recorte": [0.2,0,0.8,1],
             "grade": {"sat": 0.82, "contraste": 1.06, "brilho": 0.98, "tom": [0.96,1,0.98]}, "pessoa": true, "rastreio": true}],
  "elementos": [ ... ],
  "legenda": {"cor": "#ECA211", "fonte": "Figtree", "peso": 800, "tam": 60, "y": 0.735, "palavras": [{"p": "Olha só", "de": 0.2, "ate": 0.7}]},
  "legibilidade": {"cobertura_max": 0.3},
  "som": {"efeitos": 1.0, "voz": null, "sem": []}
}
```
Comum a todo elemento: `tipo`, `de`, `ate`, `x`, `y` (onde aparece na tela, 0 a 1), `z` (profundidade: muda a perspectiva, não o tamanho), `rotX`, `rotY`, `rotZ` (graus), `atras` (a pessoa passa na frente), `paralaxe` (0 = preso na tela, 1 = preso no fundo; padrão 1), `rastreio` (`"fixo"` ou `[x0,y0,x1,y1]` para seguir só aquela região), `entrada` {`tipo`, `t`, `dur`}, `saida` {`dur`}, `pode_cobrir`.

| tipo | campos próprios |
|---|---|
| `arco` | `texto` ou `linhas` [{`texto`, `cor`, `tam`}], `raio`, `giro` (graus: onde a palavra encosta no cilindro; negativo = começa longe à esquerda e cresce para a direita), `tam`, `cor`, `giroEntrada`, `gira` (graus/s) |
| `empilhado` | `linhas` [{`texto`, `cor`, `tam`, `dx`}], `alinhar`, `extrusao`; entrada `pop` ou `sobe`, `passo` |
| `plano` | `texto` (com `\n`), `fonte`, `peso`, `tam`, `espaco`, `alinhar`; entrada `digitar` (`dur` ou `cps`) ou `aparece` |
| `cartao` | `imagem`, `w`, `h` (fração da largura), `raio`, `borda`, `espessura`, `flutua`, `fase`; entrada `voa` (`de` [dx,dy], `dz`, `rotY`…) ou `pop` |
| `notificacao` | `nome`, `texto`, `hora`, `w`, `corAvatar`; entrada desce de cima |
| `painel` | `imagem`, `cantos` [[x,y]×4] no 1º quadro da cena (sentido horário a partir de cima-esquerda); rastreia a região sozinho |

Cores medidas na referência: vermelho `#D60705`, branco, legenda `#ECA211` (Figtree 800, ~60 px, a 73,5% da altura). Fontes: arco e empilhado em Inter Tight 800; frase deitada em Open Sans 800; frase fina em Inter Tight 500.

## Composição legível (automática)
Antes de gravar, o motor mede cada elemento no fim da entrada, no meio e no último quadro:
- **tela:** quanto dele está dentro do quadro (a câmera anda e leva o elemento junto);
- **pessoa:** quanto a pessoa cobre, se ele está atrás. Acima de `cobertura_max` (30%) ele vem para a frente sozinho;
- **rosto:** quanto ele cobre o rosto, se está na frente.
O relatório sai no terminal com `!!` no que precisa de ajuste. Palavra pode ficar um pouco atrás, mas tem de ser lida.

## Limites
- Rastreio 2.5D (homografia): ótimo para câmera girando e andando com fundo distante. Em fundo muito próximo com paralaxe forte, use `paralaxe` < 1 ou `rastreio: "fixo"`.
- Sem borrão de movimento por enquanto.
- O vídeo de teste é de banco; o ajuste fino de grade de cor vem com o bruto real.
