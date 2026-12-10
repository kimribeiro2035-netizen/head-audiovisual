# Motor Córtex (criativo)

Filme de produto / lançamento SaaS em blocos de motion, no estilo da referência "Córtex" (03/12/2026, 44 s em 16:9): baralho de cartões 3D com objetos saindo, explosão de raios coloridos com peças 3D em diamante, texto cinético com caixa de seleção de editor, degradês vivos, objeto 3D com chuva de moedas, "Zero" com toros 3D, leque de cards de produto, interruptor que liga e cartela final. Tudo é função do tempo, com borrão de movimento real (acumulação de subquadros) e som por evento.

## Arquivos
| Arquivo | O que faz |
|---|---|
| `gravar.py` | Lê o plano, desenha cada quadro no Chrome sem janela (`motor.html`), manda ao ffmpeg e junta o som |
| `motor.js` | Os blocos (three.js em `lib/`, MIT) |
| `som.py` + `sfx/` | Efeito no tempo de cada bloco + cama em acordes, −14 LUFS (sfx do claude-motion, MIT); aceita trilha própria |
| `assets/emoji/` | Objetos 3D Fluent Emoji (Microsoft, MIT): cofrinho, moeda, engrenagem, cadeado, fone, gema, estrela, flor, pasta… |
| `planos/teste-vmf.json` | Teste completo (28 s) com a estrutura da referência em marca VMF |
| `preparar.sh` | Dependências, Chromium, fontes e mais emojis |

## Comandos
```
bash preparar.sh
python3 gravar.py planos/meu.json quadros --quadros 2,6,10      # imagens rápidas
python3 gravar.py planos/meu.json saida.mp4 --previa             # sem borrão, meia resolução (rápido)
python3 gravar.py planos/meu.json saida.mp4                      # final (~1 s por quadro com borrão de 4 subquadros)
python3 gravar.py planos/meu.json saida.mp4 --textos textos.json # troca {chave} do plano
```

## Plano
```json
{
  "formato": "16:9",            // ou "9:16"
  "duracao": 28, "fps": 30,
  "borrao": {"amostras": 4, "obturador": 0.5},
  "cenas": [{"de": 0, "ate": 5.4, "fundo": {"tipo": "branco"}, "camera": [{"t": 0, "zoom": 0.96}, {"t": 5.4, "zoom": 1.06, "e": "lin"}]}],
  "elementos": [ ... ],
  "som": {"cama": 0.05, "tom": "D", "musica": null, "sem": []}
}
```
**Fundos:** `branco` (vinheta suave), `preto`, `cor`, `degrade` (`cores`, `base`, `vel`, `claro`: manchas que andam), `azul`.
**Câmera por cena:** `zoom`, `x`, `y`, `rot`, easing `e` (`lin`, `out`, `in`, `io`, `back`, `expo`).

**Comum a todo elemento:** `tipo`, `de`, `ate`, `x`, `y` (onde aparece, 0 a 1), `z` (perspectiva), `rotX/Y/Z`, `escala`, `camada`, `flutua`, `fase`, `gira` (graus/s),
`entrada` {`tipo`: `pop` | `voa` (`de` [dx,dy], `dz`, `rotX/Y/Z`) | `blur` | `sobe` | `gira` | `corte`, `t`, `dur`},
`saida` {`tipo`: `some` | `voa` (`para`) | `blur` | `encolhe` | `corte`, `t`, `dur`}.

| tipo | campos próprios |
|---|---|
| `baralho` | `itens` [{`titulo`, `cor` [c1,c2], `icones` [emoji], `objeto` emoji ou `objetoImagem`}], `w`, `h`, `passoY`, `passo` (s entre cartões), `sobe` (px/s), `explode` (s) |
| `raios` | `cores`, `n`, `tam`, `dur`, `giro` |
| `peca` | `texto`, `cores` [c1,c2], `tam`, `profundidade`, `adesivo` (emoji), `inclinaTexto`, `corTexto`, `tamTexto` |
| `texto` | `texto` ou `linhas`, `tam`, `peso`, `cor` ou `gradiente` [..], `espaco`, `alinhar`; entrada extra `letras` (`passo`) e `digitar`; `esticar` {`indice`, `vezes`, `t`, `dur`} ("maaaais"); `caixa` {`t`, `cima`, `baixo`, `cor`, `corRotulo`} |
| `objeto` | `emoji` (nome do arquivo em assets/emoji sem `_3d.png`) ou `imagem`, `tam`, `matiz` (graus), `sombra` |
| `chuva` | `emoji`/`imagem`, `n`, `tam`, `espalha` |
| `toro` | `raio`, `tubo`, `cor`, `achata`, `inclina`, `giroY` |
| `leque` | `itens` [{`titulo`, `texto` (\n), `emoji`/`imagem`, `matiz`, `pastel` [c1,c2], `botao`}], `w`, `h`, `passo` |
| `toggle` | `tam`, `liga` (s), `cor` |
| `botao` | `texto`, `tam`, `cores`, `raio` |
| `cursor` | `pontos` [{`t`, `x`, `y`}], `cliques` [s], `tam` |

## Regras do estilo (medidas na referência)
- Cortes secos a cada 2–5 s; cada bloco tem um herói. Fundos alternam branco / degradê vivo / preto.
- Peças em diamante com degradê (azul #6FD3FF→#2F6BFF, laranja #FFB35C→#FF5A1F), rótulo branco pesado levemente inclinado, adesivo no canto.
- Texto: Inter Tight (no lugar da SF Pro), peso médio para frases, pesado para palavra-herói; caixa de seleção azul #3D5BFF com alças e rótulos.
- Entradas rápidas (0,35–0,6 s) com overshoot leve; nada cresce do zero (pop parte de 55%).
- Números e preços só com o valor real do cliente. Nada inventado.

## Limites
- Objetos 3D vêm dos emojis 3D (256 px): para herói grande, use render próprio em PNG (`imagem`).
- Janela de UI escura ("Mais tempo livre") e partículas do início em preto ainda não são blocos.
- ~1 s por quadro com borrão: 28 s levam ~14 min. Use `--previa` para revisar.
