---
name: "lipsync-realista"
description: "Fazer uma pessoa real (clone) falar em vídeo com IA sem cara de IA: lip-sync resolvido no prompt de criação do Seedance 2.5 (imagem + áudio + fala com tempo), voz do clone pelo trocador de voz no tempo do take, checklist anti-IA e medição de sincronia. Usar com o MCP do Magnific."
---

# Lip-sync realista (pessoa real falando, voz clonada)

Use quando o pedido for "fulano falando a copy em vídeo", "take do Thiago falando", "acertar a boca", "tirar a cara de IA da fala". O objetivo é um take que passe por gravado: boca, dentes, ritmo e câmera de gente de verdade.

## Princípio (decisão do VMF, 09/11)
O lip-sync se resolve **na criação**, no prompt do Seedance 2.5: personagem + cenário + áudio do clone + fala com marcação de tempo. **Nunca** passar lip-sync (LatentSync, Veed Sync, Lipsync 2.0) por cima de um vídeo já gerado: a boca fica borrada e o vídeo fica "totalmente IA" (testado e reprovado: "ficou grotesco").
O Seedance refaz a voz com timbre próprio; na edição, o áudio que vai é o do clone, por cima do vídeo puro do Seedance. Por isso a boca precisa nascer no tempo do áudio do clone: trechos curtos, áudio amarrado à fala, tempo de cada frase no prompt, e escolher a melhor de 2 variações pela medição.

**Pipeline fixo (v4, aprovado como caminho em 09/11):** áudio do clone → palavras com tempo (Whisper) → prompt com tempo e gesto por frase → 2 variações no Seedance 2.5, take inteiro, câmera fixa → escolher pela medição → **voz do Thiago no tempo da boca:** o áudio do próprio take passa pelo trocador de voz (`audio_voice_change`, voz do clone, `source: mine`, similaridade 0,9, estabilidade 0,5, ~52 créditos por 12 s) e substitui o áudio do take. O trocador mantém o tempo e a interpretação e troca só o timbre, então a boca bate (medido: 0,43 e 0 ms, contra 0,26 e +333 ms com o mp3 do clone por cima).
- Nunca esticar ou deslocar a voz do clone para caber no vídeo ("tem que gerar do zero").
- Conferir a dicção do áudio trocado: palavras que o Seedance engole continuam engolidas (ex.: "inquilino" → "quilino").

## 1. Insumos (nunca gerar imagem da pessoa)
- **Personagem:** a prancha de personagem (character sheet) + 1 foto real de frente, como `references[].type = character`. Não gerar retrato da pessoa em Nano Banana/Flux para usar de quadro: o rosto afina e rejuvenesce (reprovado várias vezes).
- **Cenário:** a placa oficial do cenário como `references[].type = image` (GOX: `motion3d/engine/plates/studio.jpg`, estúdio azul de dois fachos). Não gerar fundo novo.
- **Voz:** o mp3/wav pronto do clone, cortado por trecho.

## 2. Preparar o áudio
- Cortar em trechos de **5 a 8 s**, sempre numa pausa real (`silencedetect` com -38 dB e 0,12 s). Trechos longos derivam.
- WAV mono, 48 kHz, pico entre -6 e -3 dBFS, voz seca, sem música.
- Deixar 0,3 s de silêncio no fim para a boca fechar.
- Números por extenso no texto do prompt.

## 3. Take base no Seedance 2.5 (`bytedance-seedance-pro-2.5`)
- Teste em **720p**; final em 1080p só depois do OK. Duração = trecho + 1 s.
- **Câmera travada**: tripé, sem zoom, sem push-in, sem órbita. Movimento de câmera junto com a fala mostra que é IA.
- **Plano médio-fechado** (do peito para cima, rosto grande no quadro): rosto pequeno = boca genérica.
- **Prompt curto**: quem é, onde está, enquadramento, a fala entre aspas, tom uma vez só. Sem marcar gesto palavra por palavra (gesto demais compete com a sincronia e exagera a boca).
- Gestos: "poucos gestos naturais de mão na altura do peito, piscar natural, leves movimentos de cabeça".
- Boca: "articulação natural e contida, mandíbula relaxada, fala em volume de conversa, sem exagerar as vogais".
- Expressão: neutra-simpática; sem sorriso aberto falando, sem sobrancelha levantada o tempo todo.
- Fechar com: "photorealistic, shot on cinema camera, no text, no music, no other people".

### Molde de prompt
```
Locked-off tripod shot, no camera movement, no zoom. Vertical 9:16, medium close-up from the chest up, eye level, 50mm.
[Nome], the man in the character references (keep his exact face and build, same wardrobe), stands in the studio of the image reference, background softly out of focus.
He speaks calmly to the camera in Brazilian Portuguese, conversational volume, natural restrained articulation, relaxed jaw, following the rhythm and pauses of the audio reference: "[fala]"
Few natural hand gestures at chest height, natural blinking, small head movements, neutral friendly expression.
Soft key light on the face, subtle rim light. Photorealistic, real skin texture. No text, no music, no other people.
```

## 4. Prompt de criação com tempo (o lip-sync é aqui)
- Tirar o tempo de cada palavra do áudio do trecho (Whisper `word_timestamps`) e escrever a fala no prompt em blocos com tempo: `0.0–2.3s: "..."`, `2.3–3.1s: pausa curta, boca fechada`, etc.
- Amarrar o áudio: "the audio reference is his own voice: he says exactly these words, at exactly this timing".
- Rosto grande no quadro (peito para cima), câmera travada, nada na frente da boca, sem sorriso aberto falando, mãos baixas durante as frases.
- No fim do trecho: boca fechada e expressão parada por 0,5 s (ponto de corte).
- Gerar 2 variações do mesmo prompt e ficar com a que medir melhor contra o áudio do clone.
- **Não usar** `video_speak` (LatentSync, Veed Sync, Lipsync 2.0, OmniHuman) em cima do take. Só com pedido expresso do VMF.

## 5. Medir antes de mostrar
Rodar o medidor de sincronia (MediaPipe Face Landmarker: abertura da boca × envelope da voz, procurando o atraso):
- correlação boca × voz e atraso em ms;
- abertura média falando × em silêncio (boca precisa fechar nas pausas);
- pico de abertura (exagero).
Referência: take de 12 s com a voz do clone por cima deu 0,14 e +208 ms (reprovado); trecho de 4,8 s puro do Seedance com a voz do clone deu 0,25 e +42 ms. Meta: acima de 0,35, atraso até 80 ms, boca fechando nas pausas. Só mandar ao cliente o que melhorar contra o take base, e comparar sempre com um trecho real da pessoa falando no mesmo enquadramento.
Conferir também, quadro a quadro: dentes (sem borrão, sem dente a mais), lábio nas consoantes b/p/m (fecha), queixo e gola sem deformar, piscar.

## 6. Checklist anti-IA (reprova se qualquer item falhar)
- [ ] Câmera parada (sem zoom/push-in).
- [ ] Boca não exagera vogais nem faz "bico".
- [ ] Boca fecha nas pausas e nas consoantes b/p/m.
- [ ] Dentes nítidos e estáveis.
- [ ] Rosto igual à prancha (bochecha, mandíbula, pescoço, idade).
- [ ] Pele com textura, sem brilho plástico; grão leve no acabamento.
- [ ] Gestos poucos e no ritmo da fala.
- [ ] Voz é a do clone (o áudio do Seedance é descartado).
- [ ] Nenhum lip-sync aplicado por cima do take.
- [ ] Selo de IA da plataforma na publicação.

## 7. Custos e regras de crédito
Sempre `simulate_cost` antes e pedir OK. Seedance 2.5: ≈440 créditos/s em 720p e ≈790/s em 1080p. Testar um trecho, aprovar, só então escalar.

## 8. Repositórios abertos (referência, não rodam aqui)
- **LatentSync 1.6** (github.com/bytedance/LatentSync, Apache-2.0): o padrão aberto de lip-sync vídeo→vídeo; pede GPU NVIDIA de ~18 GB (não roda no Mac M nem no container). No Magnific já existe como `latentsync`.
- **MuseTalk** (github.com/TMElyralab/MuseTalk, código MIT): rápido, 256 px, bom para prévia.
- **KeySync**, **InfiniteTalk**: alternativas pesadas; testar antes.
- **Wav2Lip**: modelo público não comercial e boca de 96 px. Não usar em entrega.

## Regras específicas do clone do Thiago (GOX)
- Identidade só das fotos reais de 09/11 e da prancha v9 (`CLONE THIAGO/fase2_rosto/`).
- Cauã não entra em vídeo com IA nem lip-sync (contrato).
- Nunca colocar número/promessa fora das copies validadas.
- Takes e versões vão para `~/Movies/Edicao/CLONE THIAGO/fase4_video/`, com o nome do criativo e do trecho (`C1_A_gancho_...`).