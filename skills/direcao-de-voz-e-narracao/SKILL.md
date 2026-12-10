---
name: direcao-de-voz-e-narracao
description: "Escrever e gerar fala, narração e entonação para vídeo de IA e TTS de clone. Usar ao redigir diálogo para prompt de vídeo, ao gerar voz, ou quando uma fala saiu com pausa, ritmo ou entonação errada."
---

# Direção de voz e narração

## Trigger

Escrever diálogo dentro de prompt de vídeo, gerar narração ou fala em TTS de clone, ou diagnosticar uma fala que saiu com pausa, velocidade ou entonação errada.

## Onde a fala entra

**A fala vai dentro do prompt do modelo de vídeo**, com geração de áudio ligada: o modelo atua e o lipsync sai certo. Depois passar por troca de voz com o clone. Dublar arquivo de TTS por cima de boca já gerada nunca sincroniza.

**Quem atua é o modelo de vídeo, não o TTS.** Medição de RMS, crest factor e centro espectral mostrou grito, sussurro e fala normal saindo idênticos do clone. O volume e a emoção vêm da direção escrita em volta da fala, no prompt.

## Pontuação é controle de motor, não texto

Tudo abaixo foi medido, não suposto:

- **Caixa alta vira sigla.** O motor insere pausa antes de palavra em maiúscula. A mesma frase caiu de **5,08 s para 3,58 s** só trocando para caixa normal. Nunca escrever fala em caixa alta.
- **Exclamação depois de palavra curta insere pausa.** `"Para! Para o carro!"` tinha **1,26 s** de silêncio interno. Trocando por vírgula: **0,09 s**, e a frase inteira caiu de 4,0 s para 2,88 s.
- **Conjunção isolada no começo insere silêncio.** `"E comprei ele..."` colocou **1,4 s** de nada antes da frase. Mesma família de erro da caixa alta.
- **Ponto final é respiro curto; vírgula é quase nada; reticências são longas.** Para encurtar uma fala, mexer na pontuação antes de mexer nos parâmetros.

## Parâmetros

- **`loudness_rate` não é volume — é dial de interpretação.** Ele sobe a f0, acelera a entrega e cria contorno terminal descendente. Usar para "mais animado" e "mais conclusivo", nunca para "mais alto".
- **Receita de narração contando história:** `speech_rate −15`, `loudness_rate 25`, frases curtas terminando em ponto final. Dá cadência de quem está lembrando de algo.
- **`speech_rate` positivo soa acelerado** e `pitch_rate` destrói a semelhança com o clone. Parâmetros só aceitam inteiro.
- **Sempre medir o arquivo gerado.** O motor já devolveu um arquivo **mudo** em `loudness_rate +20` (pico 0,0028, RMS 0) sem nenhum erro.

## Regras de narração

- **Narração entra só onde não tem fala.** É o que transforma montagem em história.
- **Nunca descrever o que a imagem já mostrou nem o som que acabou de tocar.** "Aí eu ouvi um vidro quebrando" logo depois do vidro quebrando mata o plano. A narração dá a informação que a imagem não tem: o que ele estava pensando, o que ele ainda não sabia.
- **Nunca narrar o resultado antes de mostrá-lo.** Se a narração entrega a virada, o plano vira ilustração.
- Frase de narração que soa fraca quase sempre está descrevendo. Trocar por uma afirmação seca em primeira pessoa costuma resolver.

## Como medir uma fala gerada

Quando o ambiente de execução não alcança a CDN do gerador, decodificar o áudio **no navegador do usuário** e devolver os números. O que medir, nesta ordem:

1. **Duração total** — bate com a janela do plano?
2. **Pausas internas** acima de 0,3 s, com o instante de cada uma — é aqui que aparecem os erros de pontuação.
3. **f0 mediana e faixa tonal** — entonação plana significa leitura, não atuação.
4. **Cadência terminal** — f0 caindo no fim é conclusão; subindo é pergunta ou frase pendurada.
5. **Pico e RMS** — para pegar arquivo mudo ou clipado.

Comparar sempre duas versões da mesma frase em número, nunca em adjetivo.