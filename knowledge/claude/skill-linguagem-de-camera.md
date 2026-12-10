# linguagem-de-camera-seedance — conteúdo pronto pra colar

O salvamento pela conversa falhou. Este documento guarda o texto completo.
**Como usar:** abra a skill `linguagem-de-camera-seedance` no editor de habilidades, apague o corpo dela e cole tudo que está abaixo da linha.

---

```
---
name: linguagem-de-camera-seedance
description: Traduzir movimento, lente e enquadramento de cinema para o vocabulário que o Seedance realmente obedece, incluindo câmera de jogo e perseguição. Usar ao escrever o bloco de câmera de um plano, ao pedir um movimento específico, ou ao diagnosticar por que a câmera saiu no lugar errado.
---

# Linguagem de câmera no Seedance

## Trigger

Escrever o bloco de câmera de um plano, pedir um movimento específico, definir enquadramento e lente, ou descobrir por que a câmera terminou num lugar diferente do pedido.

## A regra de ouro

O modelo entende **posição** melhor que **movimento**, e movimento melhor que **quando o movimento acaba**. Escreva nessa ordem.

Posição se escreve com três números e nenhum adjetivo: **distância** ("três metros atrás do sedã"), **altura** ("na altura do teto"), **direção** ("na linha de centro do carro"). Faltando um, o modelo escolhe o clichê do dataset.

**Porcentagem de largura do quadro é a unidade mais confiável que existe.** "Wide" é opinião; "o carro ocupa um quarto da largura do quadro" é instrução, e depois vira métrica de conferência. Num movimento, dê as duas pontas: três quartos no início, um quarto no fim.

## As três formas de fazer um movimento parar

Movimento monótono corre até o último frame por padrão, e **nenhuma redação de texto segura isso**. Três saídas, em ordem de confiabilidade:

1. **`end_image`.** Âncora espacial. A única solução de verdade quando existe o frame final.
2. **Corpo físico.** O modelo ignora instrução de tempo mas respeita impedimento físico. Em vez de "a câmera para", escreva que ela **pousa num suporte parafusado** — no capô da viatura que segue atrás, num tripé, no meio-fio. Câmera aparafusada num veículo que mantém distância não tem como continuar recuando. Reforce com medida ("um quarto da largura aos 5s e um quarto aos 9s") e dê à parte parada **mais texto que ao movimento**.
3. **Fazer o movimento acabar junto com o clipe.** Se o recuo começa no primeiro frame e termina no último, não existe parada a forçar. O quadro imóvel vira responsabilidade do plano seguinte.

Há um caso em que o recuo infinito não importa: quando **o assunto começa a se afastar** no fim do plano. O carro diminuindo domina o quadro e ninguém percebe se a câmera continuou andando.

## Movimento: o que ele obedece e o que ele estraga

Obedece: **push in / pull back** no eixo da lente, **tracking** lateral, **câmera travada** escrita como estado.

Obedece mal: **orbital**, **grua com tilt combinados**, **whip pan**, **rack focus**.

Ignora: **onde o movimento termina**, se estiver só no texto.

Um plano tem no máximo **três fases**, declaradas antes de qualquer descrição. Duas é mais seguro, uma é o mais seguro. Um movimento que combina entrar, descer e virar para cima é fundido num só — são dois planos.

## Tremor: nomeie a fonte, não o efeito

"Handheld" produz **balanço de operador**, lento e macio — o oposto de trepidação de carro a 100 km/h. E só "no shake" numa perseguição produz flutuar de drone, que mata a cena.

- velocidade: `a camera bolted inside a speeding car, NOT a camera held by an operator; constant high-frequency vibration from engine and road surface, with harder jolts over seams`
- objeto solto: `the camera is loose inside the boot and is thrown around with it`
- câmera na mão de verdade: `loose handheld with operator breathing and small reframes`
- travada: `rigidly locked off on sticks`

E proíba a mistura: "no operator breathing, no floating, no smooth stabilised look, never a steady frame".

**Tremor precisa de peso.** Menção no fim do bloco de câmera não acontece. Ponha na primeira linha, dê parágrafo próprio como estado, e repita na luz e no áudio: a faixa de luz saltando a cada buraco, os objetos soltos chacoalhando, o ronco ressoando na chapa.

## Câmera de jogo

O olhar de GTA é **posição mantida**, não movimento: terceira pessoa, atrás e um pouco acima do veículo, distância constante, lente larga, horizonte alto, foco profundo.

**Sempre diga de quem a câmera está atrás.** "Third-person camera behind a police car" e "behind the grey sedan, the police car behind the camera" são a mesma frase para um humano e planos opostos para o modelo.

Uma viatura visível na pista do lado vale mais que uma viatura proibida em quadro: sem ela não é perseguição, é um carro correndo sozinho. Proíba a coisa certa — que a câmera vire ponto de vista da viatura — e não a presença dela.

## Lente e enquadramento

Tamanho de plano em relação ao corpo ou ao objeto, nunca em milímetros. Em macro e em plano limpo, lista de proibições é obrigatória.

**Luz é câmera:** fonte, direção, ritmo e sombra. Luz que não pousa em nada nomeado não é gerada — um clarão de tiro "lá longe" não aparece; um clarão que bate no rosto dele, na lataria e no asfalto molhado aparece.

## Verificação

Extrair frames, montar folha de contato, conferir por número:

1. **Diferença média entre quadros** — congelou? Perseguição dá 6 a 9; 0,5 é uma foto.
2. **Largura do assunto em % do quadro** ao longo do tempo — a câmera parou onde devia?
3. Ela está atrás do veículo certo?
4. Apareceu algo proibido, ou algo no chão?
5. A vibração é de velocidade ou virou flutuação?
```
