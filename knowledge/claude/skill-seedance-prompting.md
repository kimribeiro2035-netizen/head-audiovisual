# seedance-prompting — conteúdo pronto pra colar

O salvamento pela conversa falhou duas vezes. Este documento guarda o texto completo.
**Como usar:** abra a skill `seedance-prompting` no editor de habilidades, apague o corpo dela e cole tudo que está abaixo da linha.

---

```
---
name: seedance-prompting
description: Regras de prompt e de referência para gerar vídeo no Seedance 2.5 e 2.0 sem repetir os erros já mapeados. Usar ao escrever prompt de vídeo, montar lista de referências, gerar fala com Seed Audio, ou diagnosticar por que uma geração saiu diferente do pedido.
---

# Prompt e referência no Seedance

## Trigger

Escrever prompt de vídeo para Seedance 2.5 ou 2.0, montar a lista de referências de um plano, gerar fala com Seed Audio, ou diagnosticar por que uma geração saiu diferente do pedido.

## O modelo não tem relógio

Ele gera o clipe como uma trajetória contínua, não como uma lista de instruções em ordem.

- Marcadores de tempo (`0-1s`, `1-2s`) valem como **ordem e peso**, nunca como horário.
- **Tamanho da descrição é o relógio.** O trecho com mais texto ocupa mais tela. Para encurtar um beat, corte palavras e escreva "this happens quickly".
- **Uma ação por bloco.** Duas ações no mesmo bloco saem misturadas.
- **Para durar, descreva estado, não evento.**
- **Para um movimento terminar, descreva o destino, não a parada.**
- **O modelo não tem memória de outros planos.** "Igual ao plano anterior" não significa nada; descreva por extenso.
- O que importa mais vai na **primeira linha**. Regra enterrada no fim de um parágrafo tem peso quase zero — tremor de velocidade escrito assim simplesmente não aconteceu.

## Câmera lenta precisa de coisa girando

O erro mais caro já medido: três segundos de "extreme slow motion" viraram **quase um frame parado** — diferença entre quadros caiu de 6,2 para 0,6. Causa: a descrição da lenta só falava de coisas **suspensas no ar**. Sem nada se movendo descrito, o modelo entrega uma foto.

- Escreva **"slow, never stopped"** e proíba: "no freeze frame, no still image, no held pose".
- **Nomeie o que continua se movendo**, preferindo o que gira ou cai: pás de ventilador virando uma a uma, poeira num facho, cacos girando, cabelo levantando, o mundo passando mais devagar.
- Escreva **"nenhum quadro idêntico ao anterior"**.
- Vibração **diminui na lenta, nunca some** — senão a imagem morre.
- Ventilador, chuva e fumaça são as melhores âncoras: em lenta eles leem como lentidão, nunca como pausa.

## Física pequena não se pede, se declara

Objeto pequeno com física — caindo, pendurado, balançando — é onde o modelo inventa. "O retrovisor solta e fica pendurado pelo fio, nunca cai no chão" resultou no retrovisor **no chão com o cabo esticado no asfalto**, apesar da proibição escrita.

Tire o evento do roteiro e **descreva a situação já formada**: o carro é revelado já quebrado, com a peça pendurada e balançando desde o primeiro frame. Mesma piada, zero física.

Se o evento for indispensável, proíba o resultado errado **e** o local: "nada nunca no chão: nenhuma peça, nenhum cabo, nenhum objeto solto no chão em quadro".

## Geometria: não peça o que a câmera não pode ver

Antes de escrever um acontecimento, cheque onde ele fica em relação à lente. Um vidro traseiro estourando é invisível para uma câmera atrás do carro olhando para trás — e o modelo não mostra nada, sem erro nenhum.

Quando a ação estiver fora de quadro, **mude o que quebra**. Furar a tampa levantada que atravessa o topo do quadro é mais perto, mais visível e mais assustador que estourar um vidro invisível.

## Referências

- Ordem **posicional**: `@Image1` cenário, `@Image2` corpo, `@Image3` rosto, `@Image4` objeto.
- **Grade numa imagem duplica o assunto.** Recortar sempre.
- **A placa pesa mais que o texto**, e isso vale para tudo: luz, hora do dia, cor do carro, estado da rua. Pedir "sol de meio-dia" contra uma placa de fim de tarde perde sempre. Corrija a imagem, não o parágrafo.
- **Luz também vem da placa.** Se a referência não tem reflexo de sirene na lataria, o texto não inventa. Pinte a luz na própria placa.
- **Sempre anexe rosto e corpo do personagem.** Sem elas o modelo inventa outra pessoa, mesmo com descrição por extenso.
- **`video_references` carrega as pessoas do vídeo** e também o veículo, o estado dele e a hora do dia. Proíba por escrito o que vier junto.
- **`video_references` não tem linha do tempo.** Influencia a geração inteira; não dá pra escopar "só do segundo 3 em diante".

## Redação

- **Proibir funciona melhor que descrever.** O que não for proibido aparece.
- Luz se descreve como **fonte, direção, ritmo e sombra**. Luz que não pousa em nada nomeado não é gerada.
- Estrutura: take único na primeira linha, programação segundo a segundo, bloco de câmera, bloco de luz, bloco de áudio terminando em "No music", último frame nomeado, lista de proibições.

## Fala e voz

- **A fala vai no prompt** com `generate_audio` ligado, e depois **Change Voice** com o clone. Dublar TTS por cima de boca gerada nunca sincroniza.
- **Nunca fala em caixa alta.** Palavra maiúscula vira sigla e ganha pausa antes. Medido: 5,08s → 3,58s só trocando para caixa normal.
- **Nunca exclamação depois de palavra curta no meio da frase.** "Para! Para o carro!" saiu com **1,26s de pausa interna**; com vírgula no lugar, a frase caiu de 4,0s para 2,88s e a pausa sumiu.
- **Conjunção isolada também vira pausa.** "E comprei ele..." colocou 1,4s de silêncio antes da frase.

### `loudness_rate` é interpretação, não volume

Medido na mesma frase, só mudando o número:

| | f0 média | Duração | Fim da frase |
|---|---|---|---|
| `+10` | 185 Hz | 4,67s | sobe |
| `+60` | 239 Hz | 5,62s | cai 5,4 semitons |

O parâmetro **sobe a altura tonal, acelera e cria contorno**. Baixo entrega leitura morna com fim que sobe; alto entrega ator.

- **Falta de empolgação e falta de tom de finalização são o mesmo defeito**, e quase nunca são do texto. Mudar as palavras primeiro é perda de tempo: quatro finais diferentes não resolveram; `+40` no texto original resolveu e encurtou a fala de 9,0s para 5,97s.
- Narração animada `+50` a `+60`. Grito `+40`. Deadpan `0`.
- **Sussurro não se pede na geração.** Se a fala vai ser abafada na edição, peça **tensão** com `loudness` alto e abafe depois. Pedir sussurro entrega calma, que é o oposto.
- **Tom de narração retrospectiva vem de `speech_rate −8`**, não do volume. É o que produz queda no fim da frase; em velocidade normal a mesma frase termina plana ou subindo, e narração que sobe soa como pergunta.
- `speech_rate` positivo soa acelerado; `pitch_rate` destrói a semelhança com o clone. Só inteiros.
- **Sotaque não se mede e não se corrige por parâmetro.** Preset inglês fala português com sotaque inglês. Ou acha um preset da língua certa, ou clona alguém.
- **O Seed Audio às vezes devolve arquivo mudo sem dar erro.** Aconteceu em `loudness +20`: 4 segundos com pico 0,0028 e RMS zero. Confira a forma de onda antes de levar pra edição.

## Custo

- Rascunhar em 720p com o modelo rápido; só subir para 1080p o plano aprovado.
- Gerar com folga e cortar curto na edição.
- Começar pelo plano mais difícil da sequência.

## Verificação

Extrair frames com `ffmpeg` e montar folha de contato antes de opinar. Conferir: o movimento terminou onde devia; apareceu algo proibido ou algo no chão; a identidade se manteve; orientação e escala do corpo; ordem dos beats.

**Medir em número, nunca em adjetivo.** As métricas que resolveram discussões:

- **Diferença média entre quadros consecutivos** — detecta congelamento. Perseguição dá 6 a 9; um plano parado demais deu 0,48; uma lenta congelada deu 0,6.
- **Largura do assunto em % do quadro** — prova se a câmera parou ou continuou.
- **Luminância por frame** — o clarão pedido aconteceu?
- **Duração, maior pausa interna, f0 média e cadência final** do áudio — provam pausa, energia e fechamento de frase.
```
