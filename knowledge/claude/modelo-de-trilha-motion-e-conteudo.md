# Modelo de trilha para motion e conteúdo (v1, 21/10/2026)

Aprovado pelo Eduardo em 21/10, 00:48: "a trilha sonora tá perfeita… já salva essa trilha sonora como um primeiro modelo de trilha para motion e conteúdo". Primeiro uso: os 6 criativos claros da GoX (v1 Porsche, v2 BMW, v3 Range Rover; 30 e 70 mil). Para usar de novo, peça ao Eduardo o arquivo `audio_music_10.mp3`, que ele mandou no chat em 21/10 às 00:10 (187 s, 44,1 kHz).

## A música (mapa medido)
- Andamento: ~116 BPM no drop 1 e ~119 BPM no drop 2. Compasso de 2,02 s no drop 2. Tom em torno de Fá. O ciclo de acordes tem **4 compassos**: só corte pulando múltiplos de 4 compassos.

| Tempo (s) | Trecho |
|---|---|
| 0 a 2,5 | silêncio |
| 2,5 a 14,6 | intro ambiente |
| 14,6 | entra uma camada |
| 30,9 a 59,5 | construção |
| **59,52** | **drop 1** (cheio, até 93,0) |
| 93,0 a 108,5 | respiro que sobe até o drop 2 |
| **108,50** | **drop 2** (cheio) |
| 141,79 a 142,79 | **parada de 1 s** |
| **151,38** | **fim do drop**, com a cauda até 156,4 |
| 156,4 a 186 | outro |

## Como montar para cada vídeo
1. **Começo:**
   - Padrão: o respiro (93 a 108,5) sobe por baixo da abertura até o drop 2.
   - Se o início ficar fraco, abrir no **drop 1**, com a batida forte junto de um impacto visual (na v3, o pouso da frota em 1,3 s). Seguem 5 compassos cheios e depois 2 compassos da subida do respiro até o drop 2.
   - Na v3 isso foi pedido em 21/10, 00:47: "o primeiro bloco começou praticamente sem estímulo sonoro… tem que acontecer na trilha".
2. **Drop 2 num momento-chave do texto:**

   | Versão | Momento | Tempo |
   |---|---|---|
   | v1 | "é a GoX" | 19,24 s |
   | v2 | o calendário fecha os 30 dias | 13,95 s |
   | v3 | "burocracia, gestão do ativo" | 15,68 s |

3. **Um corte só**, no tempo forte, pulando 8 ou 12 compassos dentro do drop 2. A harmonia e o pulso continuam iguais (conferir os intervalos de batida e a semelhança de croma, acima de 0,9, em volta do corte).
4. **Fim do drop (151,38) no cartão final**, antes ou junto da logo animada. A cauda da própria música fecha o vídeo.
5. **A parada da música** cai perto de uma fala importante: v2 logo antes de "são 236 pessoas na fila", v3 logo antes de "todos os meses". Ela ganha um preenchimento: um som que sobe até a volta, whoosh e impacto grave na volta. Sem isso, a parada parece um buraco.

## Mixagem (regras aprovadas)
- **A voz manda:** compressão leve de 2,2:1, presença, fala em -18 dBFS RMS e saída a -14 LUFS, com limitador a -1,2 dBFS (soltura de 0,15 s).
- **A trilha nunca reage a picos.** Ela abaixa só onde tem fala: -6,5 dB, com rampa de cerca de 0,4 s. Junta respiros de até 0,9 s, abre 0,25 s antes e segura 0,45 s depois. Os níveis são definidos por percentil: com fala, o P90 fica 13 dB abaixo da voz na faixa de 250 Hz a 5 kHz; fora da fala, até 5 dB abaixo. A trava lenta (0,15/0,7 s) quase nunca atua.
  - Ducking reativo (teto rápido sobre a soma de trilha e efeitos) foi reprovado em 21/10, 00:31: "volume abaixado da música abruptamente, do nada".
- **Efeitos com ganho próprio:** descem 4 dB na fala e só os picos são segurados rápido. Efeito tocando não puxa a música.
- **Logo animada:** som próprio 7 dB abaixo do original, para não competir com a última fala.
- **Conferência:** voz contra fundo a cada 0,4 s (pior caso de 8 a 9 dB e mediana de 17 a 21 dB). O pico de sonoridade do fundo (0,4 s) fica pelo menos 6 LU abaixo da voz.

## Efeitos (feitos aqui, sem Higgsfield)
- **Toque curto de interface a cada troca de texto** (como as palavras entrando no vídeo de direção `LOGO_GOX_CLEAN.mp4`).
- **Whoosh de câmera onde a câmera anda:**
  - fluxo óptico dos quadros (`camflow.py`) nos picos de velocidade;
  - o tamanho segue a duração do movimento;
  - sobe no avanço, desce no recuo e faz arco na panorâmica;
  - o estéreo atravessa no sentido da câmera.
- **Elementos:** moeda, sino, tick, scan, queda, pouso, motor, brilho, servo, carimbo e escrita.

## Arquivos (somem com a sessão)
`trilha.py <V>` (montagem por versão, com `abre` para começar no drop 1), `mix7.py` (variável `MUSICA` = trilha montada), `mk6.py`, `camflow.py`, `exfinal.sh` (chat até 28,4 MiB, arquivo para postar em 1080×1920 a 14 Mbps e master HEVC 10 bits no tamanho do render).

## Não usar
- Gerar trilha e efeitos no Higgsfield para economizar edição. Ele devolveu a voz reprocessada junto, e separar deixou duas vozes. Custa caro: 136 créditos só na v3.
- Trilha sintetizada em código: reprovada em 21/10, 00:08 ("a trilha sonora ficou ruim").
