---
name: auditar-corte-e-geracao
description: "Medir um clipe gerado ou um corte montado antes de opinar sobre ele: extrair frames, detectar cortes, medir movimento, luminância e níveis de áudio. Usar ao receber uma geração de vídeo ou revisar um episódio montado."
---

# Auditar corte e geração

## Trigger

Receber um clipe gerado, ou revisar um episódio montado. Vale também quando há discordância sobre se alguma coisa "aconteceu" no vídeo.

## A regra

**Nunca opinar antes de medir.** Adjetivo não resolve discussão sobre geração de vídeo; número resolve. Toda vez que uma opinião foi trocada por uma medida, o defeito real apareceu — e várias vezes ele não era o que parecia.

## O kit

```bash
# folha de contato
ffmpeg -v error -i v.mp4 -vf "fps=1,scale=384:-1,tile=6x8" -frames:v 1 sheet.png -y

# detecção de corte (ritmo do episódio)
ffmpeg -v error -i v.mp4 -vf "select='gt(scene,0.30)',metadata=print:file=cortes.txt" -an -f null -

# frames soltos para inspeção
ffmpeg -v error -ss 12.4 -i v.mp4 -frames:v 1 -q:v 2 f.jpg -y

# perfil de nível por segundo
ffmpeg -v error -i v.mp4 -vn -ac 1 -ar 16000 a.wav -y
```

Depois, em Python: **diferença média entre quadros vizinhos** (movimento), **luminância média por quadro** (flash, corte de luz), **largura do assunto em % do quadro** (movimento de câmera), **RMS por janela de 0,1 s** convertido em dB (dinâmica e buracos).

## Diagnósticos com referência real

| Sintoma | Medida | Valor observado |
|---|---|---|
| Câmera lenta virou congelamento | diferença média entre quadros | **0,6** por ~3 s, contra 6–9 numa perseguição de verdade |
| Plano "parado" que devia ter ação | diferença média entre quadros | **0,48** |
| Flash / tiro que não aconteceu | luminância por quadro | curva **plana**, sem pico |
| Movimento de câmera passou do ponto | largura do assunto em % do quadro | não estabiliza no valor alvo |
| Buraco de áudio | dB por segundo | **−33 dB** contra média de −8 dB |
| Corte achatado | faixa de dB do episódio | tudo entre −6 e −12 dB, inclusive cartela preta |
| Corte picotado demais | cortes ÷ duração | um a cada 4,3 s contra o alvo de 6,8 s |

## Ao receber uma geração, nesta ordem

1. O movimento de câmera terminou onde devia, ou passou do ponto?
2. Apareceu algum elemento proibido?
3. A identidade do personagem se manteve? Roupa e estado conferem com a referência certa?
4. A orientação e a escala do corpo estão certas, e a oclusão é crível?
5. A ordem dos beats foi respeitada, ou duas ações foram misturadas?

## Ao revisar um episódio montado

1. **Elemento de terceiro em quadro** — logo, tipografia, interface, trilha. Varrer a folha de contato inteira, não só os planos suspeitos.
2. **Rótulo obrigatório presente** — se o projeto exige aviso em tela, confirmar que ele aparece em algum frame.
3. **Buracos e picos de áudio** — todo trecho fora da faixa esperada, com o instante.
4. **Ritmo** — número de cortes contra o alvo da série.
5. **Proporção dos blocos** — comparar com o molde; a abertura é onde o tempo costuma vazar.
6. **Continuidade de objeto** — objeto declarado como estado (uma escada amarrada, um vidro quebrado) precisa aparecer em todos os planos onde deveria. Sumiço é o erro que o público sente sem saber nomear.