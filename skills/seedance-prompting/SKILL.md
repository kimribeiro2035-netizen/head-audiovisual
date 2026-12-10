---
name: "seedance-prompting"
description: "Escrever prompt de vídeo para Seedance 2.5/2.0, montar o pacote de referências de um plano ou diagnosticar por que a geração saiu diferente do pedido."
---

# Prompt e referência no Seedance

## Trigger

Escrever prompt de vídeo para Seedance 2.5 ou 2.0, montar a lista de referências de um plano, ou diagnosticar por que uma geração saiu diferente do pedido.

## O modelo não tem relógio

Ele gera o clipe como uma trajetória contínua, não como uma lista de instruções em ordem. Consequências:

- Marcadores de tempo (`0-1s`, `1-2s`) valem como **ordem e peso**, nunca como horário.
- **Tamanho da descrição é o relógio.** O trecho com mais texto ocupa mais tempo de tela. Para encurtar um beat, corte palavras e escreva "this happens quickly".
- **Uma ação por bloco.** Duas ações no mesmo bloco são misturadas, não sequenciadas.
- **Para durar, descreva estado, não evento.** "A câmera para" acontece e passa. "A câmera está travada e só os carros se movem" se sustenta.
- **Para um movimento terminar, descreva o destino, não a parada.** O modelo não sabe frear, sabe chegar.

## Movimento de câmera

- Movimento monótono (recuo, aproximação) **corre até o fim do clipe** por padrão. Quase não existe material de treino de movimento que para no meio.
- Nenhuma redação de texto trava isso de forma confiável. A solução é `end_image`: âncora espacial, que o modelo respeita, em vez de instrução temporal, que ele ignora.
- Plano B: gerar o movimento e a imóvel como dois clipes e juntar na edição.
- Distinguir tremor de velocidade (desejado numa perseguição) de wobble de câmera na mão (indesejado). Escrever "constant high-frequency vibration from speed and road surface, not a smooth drone move; no whip pans, no handheld wobble".

## Referências

- A ordem é **posicional**: `@Image1` cenário, `@Image2` corpo, `@Image3` rosto, `@Image4` objeto.
- **Grade dentro de uma imagem duplica o assunto.** Folha de três vistas vira três carros ou três pessoas. Sempre recortar em arquivos individuais. Várias imagens separadas do mesmo assunto funcionam bem.
- **`video_references` carrega as pessoas do vídeo**, não só a câmera. Nunca use um vídeo com gente quando a identidade do personagem precisa se manter. Se precisar do movimento, apague as pessoas antes, ou use a ferramenta `motion_control`.
- **A placa pesa mais que o texto.** Se a imagem de referência tem um detalhe indesejado, ele aparece mesmo proibido por escrito. Corrija a placa, não o texto.
- Uma placa boa pode carregar cenário, objeto e enquadramento ao mesmo tempo, e usar a mesma placa nos planos da mesma cena resolve continuidade sozinha.

## Pacote de referências (regra do Eduardo, 11/11/2026)

O vídeo se monta com **todas as referências que compõem a cena**, não com um quadro inicial. O Seedance 2.5 aceita até 30 imagens.

- **Foto de realismo não é base.** As fotos geradas antes (Seedream, Nano Banana) servem para o Eduardo aprovar o tom de realismo. No vídeo, elas entram como referência de cenário e luz, ao lado das outras, e não como `keyframes.start`.
- **No Magnific, quadro inicial e referências se excluem** (`keyframes.start` é proibido junto com `references[]`). Para usar o pacote, deixe o quadro inicial de fora.
- **Uma referência por elemento, cada uma com papel escrito no prompt:**
  - `@Image1` cenário (foto aprovada ou render 3D do lugar);
  - `@Image2` o carro em fundo branco (foto de estúdio da frota): só modelo, cor, rodas;
  - `@Image3` a placa ou a logo;
  - `@Image4` o conteúdo de tela (print real do painel): "isto é o que aparece no monitor, legível";
  - outras: pessoa de costas, objeto, segundo ângulo do mesmo lugar.
- **Nunca colar print em tela nem placa por cima da foto para servir de referência.** O print vai como referência própria e o prompt diz onde ele aparece.
- **Não borrar o conteúdo da tela** a menos que o Eduardo peça.

### Prompt explicativo (ordem)
1. **Tom:** "frame de comercial filmado com câmera de cinema", com câmera, lente e abertura nomeadas (ARRI Alexa 35, Cooke 24–50 mm, f/2–2.8). Nada de hiper-realismo (tudo nítido, superfície perfeita, luz chapada) e nada de escurecer para parecer cinema.
2. **Cenário:** lugar, hora, luz com direção e cor, materiais nomeados.
3. **Elementos:** cada referência com o seu papel; modelo exato do carro; o que aparece na tela.
4. **O que acontece:** uma ação por bloco, com o destino da câmera e o último quadro nomeado.
5. **Proibições:** sem cara de CGI, sem superfícies plásticas, sem letra trocada, sem texto extra, "No music" se for o caso.

### Por tipo de plano
- **Com carro:** cenário + carro em fundo branco + prompt.
- **Ação sem carro:** cenário + prompt do que acontece.
- **Tela (painel, site):** cenário + print da tela + prompt, explicando que o print é o conteúdo do monitor.

## Redação

- **Proibir funciona melhor que descrever.** "Sem capô aberto" resolve o que "capô fechado" não resolve.
- **O que não for proibido aparece.** Toda linha de macro ou de cenário limpo precisa de lista do que não pode estar em quadro.
- Luz se descreve como sombra e como fonte. Se você pede o reflexo de uma sirene mas proíbe a viatura em quadro, diga de onde vem a luz e em que ritmo, senão ele não inventa a luz.
- Estrutura por plano: take único declarado na primeira linha, programação segundo a segundo, bloco de câmera, bloco de luz, bloco de áudio terminando em "No music", último frame nomeado, e a lista de proibições.

## Fala e voz

- **A fala vai no prompt** com `generate_audio` ligado: o modelo atua e o lipsync sai certo. Depois use **Change Voice** com o clone. Dublar arquivo de TTS por cima de boca gerada nunca sincroniza.
- **Nunca escreva fala em caixa alta.** Motor de voz trata palavra em maiúscula como sigla e insere pausa antes dela. Medido: a mesma frase caiu de 5,08s para 3,58s só trocando para caixa normal. O volume vem da direção escrita em volta.
- TTS de clone **não grita e não sussurra** sozinho. Medição de RMS, crest factor e centro espectral mostrou grito, sussurro e fala normal idênticos. Quem atua é o modelo de vídeo.
- No Seed Audio, emoção sai do volume: `loudness_rate +40` para grito ou empolgação, `loudness_rate -35` com `speech_rate -10` para sussurro. `speech_rate` positivo soa acelerado e `pitch_rate` destrói a semelhança com o clone. Parâmetros só aceitam inteiro.

## Custo

- Rascunhar em 720p com o modelo fast para validar enquadramento e movimento; só subir para 1080p o plano já aprovado.
- Gerar com folga e cortar curto na edição. Sobra material para escolher e as transições ficam mais secas.
- Começar pelo plano mais importante da sequência. Se ele não sair, o resto não importa.

## Verificação

Ao receber uma geração, extrair frames com `ffmpeg` e montar uma folha de contato antes de opinar. Conferir, nesta ordem:

1. O movimento de câmera terminou onde devia, ou passou do ponto?
2. Algum elemento proibido apareceu?
3. A identidade do personagem se manteve? Roupa e estado conferem com a referência certa?
4. A orientação e a escala do corpo estão certas, e a oclusão é crível?
5. A ordem dos beats foi respeitada, ou ele misturou duas ações?

Medir em número em vez de adjetivo sempre que der: largura do assunto em porcentagem do quadro, duração de cada beat, nível do áudio.