---
name: linguagem-de-camera-seedance
description: "Traduzir movimento, lente e enquadramento de cinema para o vocabulário que o Seedance realmente obedece, incluindo câmera de jogo e perseguição."
---

# Linguagem de câmera no Seedance

## Trigger

Escrever o bloco de câmera de um plano, pedir um movimento específico (recuo, aproximação, orbital, grua), definir enquadramento e lente, ou descobrir por que a câmera terminou num lugar diferente do pedido.

## A regra de ouro

O modelo entende **posição** muito melhor do que entende **movimento**, e entende **movimento** muito melhor do que entende **quando o movimento acaba**. Escreva na ordem: onde a câmera está, o que ela vê, e só então se ela se move.

Posição se escreve com três números e nada de adjetivo:

- **distância** — "três metros atrás do sedã", não "perto"
- **altura** — "na altura do teto do carro", "na altura do joelho", "na altura dos olhos de um homem em pé"
- **direção** — "atrás e ligeiramente à direita do eixo do carro"

Se faltar um dos três, o modelo escolhe, e ele escolhe o clichê do dataset: altura de peito, atrás do assunto, levemente em movimento.

## Movimento: o que ele obedece e o que ele ignora

Obedece bem:

- **push in / pull back** ao longo do eixo da lente
- **tracking** lateral acompanhando um assunto que se move
- **câmera travada** — desde que escrita como estado ("the camera is locked in place; only the cars move"), nunca como evento ("the camera stops")

Obedece mal:

- **orbital / arco** — vira um giro que não fecha
- **grua e tilt combinados** — vira uma coisa só, geralmente o tilt
- **whip pan** — vira borrão sem destino
- **rack focus** — quase nunca acontece; se o foco importa, resolva com distância e abertura descritas, ou com dois planos

Ignora sempre:

- **onde o movimento termina**, se estiver só no texto. Movimento monótono corre até o último frame do clipe. Não existe redação que segure isso. A solução é `end_image`, que é âncora espacial e não instrução temporal.

## O bloco de câmera, na forma que funciona

Um plano tem no máximo **três fases**, e você declara isso antes de descrever qualquer uma delas:

```
Camera: three phases and no others. Locked macro until 4s. One retreat
between 4s and 6s. Locked wide from 6s to 8s. The retreat lasts two seconds
and no longer.
```

Depois, o que a câmera **não** faz. Proibir funciona melhor que descrever: "no whip pans, no handheld wobble, no floating, no slow creep at any point".

Duas fases é mais seguro que três. Uma fase é o mais seguro de todos — se um plano exige dois movimentos diferentes, quase sempre são dois planos.

## Tremor: separar velocidade de câmera na mão

São coisas diferentes e o modelo confunde. Sempre nomeie a fonte:

- velocidade: `constant high-frequency vibration from speed and road surface, not a smooth drone move`
- câmera na mão: `loose handheld with operator breathing and small reframes`
- travada de verdade: `rigidly locked off on sticks`

Escrever só "no shake" numa perseguição a 100 km/h produz um movimento de drone flutuando, que mata a cena.

## Câmera de jogo

O olhar de GTA não é um movimento, é uma **posição mantida**: terceira pessoa, atrás e um pouco acima do veículo, distância constante, lente larga, horizonte alto, nada de foco raso. Isso se escreve como estado e se ancora com placa.

Escreva sempre de quem a câmera está atrás. "Third-person camera behind a police car" e "third-person camera behind the grey sedan, the police car behind the camera" são a mesma frase para um leitor humano e planos opostos para o modelo. Nomeie o veículo e, se houver outro atrás, diga explicitamente que ele fica atrás da câmera e fora de quadro.

Uma placa que já tenha cenário, carro e enquadramento resolve a câmera de jogo melhor do que qualquer parágrafo, e usar a mesma placa nos planos da mesma sequência dá continuidade de graça.

Nunca use gameplay como `video_references` quando a identidade do personagem importa: referência de vídeo carrega as pessoas que estão nela.

## Lente e enquadramento

Diga o tamanho do plano em relação ao corpo ou ao objeto, não em milímetros — milímetro ele quase ignora, tamanho de plano ele acerta:

- `extreme macro, lens almost touching the metal, the frame 100% filled with`
- `medium shot, the man framed from the waist up`
- `wide, the car occupying about a third of the frame width`

Porcentagem de quadro é a unidade mais confiável que existe. "Wide" é opinião; "o carro ocupa um terço da largura do quadro" é instrução.

Em macro e em plano limpo, a lista de proibições é obrigatória: tudo que não for proibido entra em quadro. Num macro de lataria, proíba lanterna, placa, para-choque, silhueta do carro, rua, céu, horizonte.

## Luz é câmera

Luz se descreve como **fonte, direção, ritmo e sombra**, nunca como cor solta. Se você pede o reflexo de uma sirene mas proíbe a viatura em quadro, o modelo não inventa a luz: diga de onde ela vem, sobre o que ela bate e em que ritmo ("hard red and blue pulses from a police car behind the camera, washing over the boot lid about twice per second, present in every frame").

## Verificação

Depois de gerar, antes de opinar: extrair frames com `ffmpeg`, montar folha de contato e conferir nesta ordem:

1. A câmera parou onde devia ou passou do ponto?
2. Ela está atrás do veículo certo?
3. Apareceu algo proibido?
4. A vibração é de velocidade ou virou flutuação?
5. As fases foram três, ou ele fundiu duas?

Medir em número: largura do assunto em porcentagem do quadro, duração de cada fase em segundos, altura da câmera em relação ao teto do carro.