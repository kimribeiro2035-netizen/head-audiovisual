---
name: formula-de-episodio
description: "Extrair a fórmula de um episódio que funcionou medindo o arquivo final, e encaixar episódios novos nesse molde. Usar ao planejar ou decupar episódio de série curta, ou quando um episódio novo não está com o ritmo do anterior."
---

# Fórmula de episódio

## Trigger

Planejar um episódio novo de uma série curta, decupar em planos, ou diagnosticar por que um episódio não tem o ritmo do que deu certo.

## A regra que vem antes de tudo

**A fórmula se extrai do arquivo final, não do roteiro.** O episódio que funcionou quase nunca é o que foi planejado — ele é o que sobrou depois da adaptação, do que deu pra gerar e do que coube no orçamento. Medir o corte pronto revela a estrutura real; o roteiro revela a intenção, que já foi contrariada.

## Como extrair

```bash
ffmpeg -v error -i corte.mp4 -vf "select='gt(scene,0.30)',metadata=print:file=cortes.txt" -an -f null -
```

Do `pts_time` de cada corte saem: duração de cada plano, número total de cortes, média, e os planos mais longos. Depois agrupar planos vizinhos em **blocos por função dramática** (não por cenário) e calcular a porcentagem de cada bloco sobre o total.

Porcentagem, nunca segundos: é o que faz o molde escalar para 60 s, 75 s ou 90 s.

## O molde de sete blocos

Extraído de um episódio de 88,21 s com 12 cortes e 13 planos. As colunas de segundos são o mesmo molde num alvo de 75 s.

| Bloco | % | 75 s | Planos | Pergunta que ele responde |
|---|---|---|---|---|
| 1 · Gancho | 8 | 6,0 | 2 | Qual é a imagem mais absurda? Ação já em curso, zero contexto. |
| 2 · Assinatura | 3 | 2,5 | 1 | Logo e cartela de tempo. Curto. |
| 3 · Quem é e por quê | 27 | 20,0 | 2 | Por que este personagem está nessa situação? **Âncora de ~12 s.** |
| 4 · O tédio | 26 | 19,5 | 3 | O que ele ainda não sabe? A narração carrega o bloco. |
| 5 · A ação | 23 | 17,0 | 2 | O que ele faz que ninguém faria? **Âncora de ~9 s.** Pico de áudio. |
| 6 · A virada | 10 | 7,5 | 2 | Quem ou o que responde? Silêncio antes. |
| 7 · O fecho | 3 | 2,5 | 1 | A assinatura de saída. |
| Pós-crédito | — | ~15 | 3 | Apresenta o convidado do episódio seguinte. |

Blocos 3, 4 e 5 são **74% do tempo**. A moldura (1, 2, 6, 7) é 26% e tem que ser rápida — é onde quase todo episódio erra, alongando a assinatura.

## As três leis de ritmo

1. **Um corte a cada 6,8 s.** Um terço do que a média de redes sociais faz. A sensação de cinema vem daí: a situação é forte o bastante pra segurar o plano. Se um plano pedir corte na montagem, **tirar um plano inteiro em vez de picotar dois** — o inimigo é o número de cortes, não a duração de cada um.
2. **Dois planos-âncora carregam 33% do episódio.** Um no bloco 3, um no bloco 5. Todo o resto é tecido conjuntivo. Gerar os âncoras primeiro: se eles não saírem, o episódio não existe.
3. **Uma placa boa carrega vários planos.** Achar a placa que sustenta mais planos e gerar ela antes de qualquer outra coisa. Se ela não sair, nada depois vale a pena.

## Regras de conteúdo que vieram junto

- **A narração entra só onde não tem fala**, e nunca descreve o que a imagem mostrou nem o som que acabou de tocar. Ela dá a informação que a imagem não tem.
- **Duas piadas por episódio**, uma no bloco 3 e uma no bloco 5, nunca escritas: a graça sai do contraste entre o absurdo e a filmagem séria. Ninguém em quadro pode achar graça.
- **Áudio com dinâmica.** O bloco 5 é o ponto mais alto, com ~6 dB de folga sobre o resto; o bloco 6 é o mais baixo, com um silêncio real de 2 a 3 s antes. Corte inteiro entre −6 e −12 dB significa que nada soa maior que nada.
- **Toda troca de ponto de vista tem motivação física.** O celular voa e a transmissão cai; ele acha o celular e ela volta. Nunca trocar porque a edição pediu.
- **Elemento recorrente é desfecho, não cenário.** O que identifica a série deve fechar cada episódio, não ambientar todos — senão o episódio 2 vira remake do 1.

## Antes de fechar a decupagem, conferir

1. Número de cortes bate com a lei de 6,8 s?
2. Existem dois âncoras, e eles estão nos blocos 3 e 5?
3. A moldura passou de 26%?
4. Quantos planos reaproveitam placa já gerada?
5. As peças fixas da série estão todas presentes?