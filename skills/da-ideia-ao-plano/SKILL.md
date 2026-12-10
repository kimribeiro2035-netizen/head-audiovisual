---
name: da-ideia-ao-plano
description: "Converter uma ideia de cena em uma lista de planos e depois em prompts de vídeo, decidindo o que é corte e o que é take único."
---

# Da ideia ao plano

## Trigger

A ideia chegou em prosa — "um carro grande sai da frente e revela o carro do desafio" — e ainda não existe decupagem. Ou existe um roteiro e é preciso transformá-lo em prompts.

## Primeiro: o que o público precisa ver

Antes de escrever qualquer plano, responda em uma frase: **qual é a informação nova deste plano?** Um plano carrega uma informação. Se ele carrega duas, são dois planos, e o modelo vai misturar as duas se você insistir.

Depois responda: **de onde essa informação se lê melhor?** A resposta define distância, altura e direção da câmera, e não o contrário. Escolher o movimento antes de escolher a informação é o erro que gera plano bonito e ilegível.

## Segundo: corte ou take único

Cada geração é **um take contínuo**. O modelo não corta bem e, quando corta, corta onde não devia. Então:

- toda mudança de ponto de vista é **um novo prompt**
- "corte seco" é decisão de edição, não instrução de prompt
- se a ideia tem duas câmeras, ela tem dois arquivos

Declare o take único na primeira linha de todo prompt: `Single continuous take, strictly no cuts.`

## Terceiro: o relógio é o tamanho do texto

Marcadores de tempo (`0-1s`, `1-2s`) valem como **ordem e peso**, não como horário. O beat com mais palavras ocupa mais tela. Para encurtar um momento, corte palavras e escreva "this happens quickly". Para alongar, descreva mais detalhe dentro dele.

Uma ação por beat. Duas ações no mesmo bloco saem simultâneas e embaralhadas.

Para algo durar, descreva **estado**, não evento: "a câmera para" acontece e passa; "a câmera está travada e só os carros se movem" se sustenta.

## Quarto: a estrutura fixa do prompt

Nesta ordem, sempre:

1. take único + duração total + declaração das fases de câmera
2. programação segundo a segundo, um beat por linha
3. bloco **Camera** — fases, o que ela nunca faz
4. bloco **Light** — fonte, direção, ritmo, sombra
5. bloco **Audio** — terminando em `No music` quando não houver trilha
6. **Last frame** nomeado por extenso
7. lista final de proibições de interface: sem texto em tela, HUD, legenda, logo, marca d'água

## Quinto: a lista de referências

A ordem é posicional: cenário, corpo, rosto, objeto. Monte a lista **antes** de escrever o texto — a placa pesa mais que o parágrafo, e escrever contra a referência é trabalho perdido. Se a imagem tem um detalhe indesejado, corrija a imagem.

Grade de várias vistas dentro de um arquivo duplica o assunto. Recorte em arquivos individuais.

## Sexto: a ordem de produção

Comece pelo plano mais difícil da sequência, não pelo primeiro. Se ele não sair, o resto não importa e você não gastou crédito no resto.

Rascunhe em 720p com o modelo rápido para validar enquadramento e movimento. Só suba para 1080p o plano já aprovado.

Gere com folga de segundos e corte curto na edição.

## Sétimo: a passada final

Antes de mandar gerar, releia procurando:

- alguma referência a "o plano anterior" — o modelo não tem memória, descreva por extenso
- algum movimento de câmera sem destino — ou vira `end_image`, ou vira estado
- algum beat de mais de três linhas sem subdivisão
- alguma fala em caixa alta — motor de voz insere pausa antes de palavra maiúscula
- alguma cena limpa sem lista de proibições — o que não é proibido aparece
- alguma luz sem fonte nomeada