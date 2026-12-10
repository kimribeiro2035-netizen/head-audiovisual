# Future Sound: intenções das trilhas (playlist GOX) · 30/10/2026

Pedido do VMF: varrer a playlist GOX do Future Sound e marcar em cada trilha para que intenção ela serve (motivacional, apresentação…) e em qual frente da GO-X ela cabe (Assinaturas, Invest, perfil do Thiago), para melhorar a escolha e a criação de trilha.

## No app (Future Sound 1.5.0)
- Cada faixa mostra etiquetas de **Intenção** e **Uso na GO-X** embaixo do nome. Clicar numa etiqueta filtra a biblioteca; a coluna da esquerda lista as etiquetas com a contagem.
- Passar o mouse numa etiqueta mostra a nota: impacto (onde a música explode), final, voz e energia.
- Editar: Mais (⋯) › Intenções da trilha.
- Dados em `Downloads/Future Sound/.biblioteca/intencoes.json` (com a taxonomia). Endpoint novo: `POST /api/faixa/<id>/intencoes`. Backup do código 1.4.2: `servidor.py.bak-1.4.2`, `web/index.html.bak-1.4.2`.
- Precisa reabrir o Future Sound para o servidor carregar a versão 1.5.0.

## Taxonomia
- **Intenção:** Motivacional · Emocional/história · Épico/impacto · Autoridade/negócios · Apresentação/explicativo · Positivo/leve · Luxo/lifestyle · Suspense/revelação · Urbano/energia.
- **Uso na GO-X:** Perfil Thiago · GO-X Assinaturas · GO-X Invest · Institucional GO-X.

## Marcação inicial (a confirmar no ouvido)
| Faixa | Intenção | Uso | Energia | Voz | Nota |
|---|---|---|---|---|---|
| Imperius | Épico, Autoridade, Suspense | Thiago, Invest, Institucional | 5 | sem letra (coro) | firme do começo ao fim; para seco no fim |
| Numina | Motivacional, Emocional, Épico | Thiago, Institucional, Invest | 4 | sem voz | cresce devagar; cadência longa (cinematográfico aprovado) |
| Chasing Cars | Emocional, Motivacional | Thiago | 4 | Instrumental pronto | piano → explosão ~2:16; parada seca 3:30 |
| What A Wonderful World | Suspense, Emocional | Thiago, Institucional | 3 | Instrumental pronto | sombria; drop 1:40; final desacelera ~13 s |
| We Can Runaway | Épico, Motivacional | Thiago, Assinaturas, Invest | 5 | Instrumental pronto | trailer rápido; impactos 0:28, 0:53, 2:09 |
| Somewhere Only We Know (LeveR) | Emocional, Positivo | Assinaturas, Thiago | 3 | Instrumental pronto | nostálgica leve; drop 0:58; cauda longa |
| Sweet Disposition | Positivo, Apresentação, Luxo | Assinaturas, Institucional | 3 | separar | a mais constante (< 2 dB): fundo de explicativo |
| Bittersweet Symphony | Épico, Autoridade, Luxo | Invest, Assinaturas | 4 | separar | épico sombrio; clímax ~1:45 |
| MIDDLE OF THE NIGHT | Luxo, Suspense, Urbano | Assinaturas | 4 | Instrumental pronto | pop noturno; a confirmar |
| ALMOND | Urbano, Luxo | Assinaturas, Thiago | 4 | Instrumental pronto | batida urbana; a confirmar |

Método: medição do motor (andamento, energia por segundo, clímax, saltos de energia, final, voz) + leitura do estilo. A tentativa com um modelo de áudio-texto (CLAP) não funcionou nesta versão da biblioteca; ficou de fora.

Relacionado: [[future-sound-motor-trilha-v2-teste]], [[editor-vmf]].
