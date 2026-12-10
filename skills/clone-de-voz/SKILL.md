---
name: "clone-de-voz"
description: "Clonar uma voz real (Magnific/ElevenLabs, Seed-VC) e diagnosticar por que o clone não soa como a pessoa: base limpa, modelo certo por pessoa e medição contra o real."
---

# Clone de voz

Usar junto com `direcao-de-voz-e-narracao`. Aquela skill cuida do texto e da pontuação. Esta cuida da **voz**: base, modelo e fidelidade ao real.

## Antes de tudo

1. **Ler o doc da pessoa no projeto** (`claude/gox-voz-<nome>-clone.md`). Ali estão o modelo aprovado, as tags, a pronúncia e o que já foi reprovado. Nunca levar o padrão de uma pessoa para outra: o "v4 bem calmo" do Cauã foi reprovado no Thiago.
2. **Autorização:** confirmar que o uso da voz está autorizado, de preferência por escrito. No caso de celebridade, ver também o contrato (o do Cauã com o Aceleraí deixou voz sintética fora da fase 1).
3. **O jeito de falar vem do material real**, e não de guia gerado por transcrição. Ler as transcrições e os roteiros reais da pessoa antes de reescrever qualquer copy.

## 1. Base do clone (instant clone, até 3 min)

- Nunca usar um trecho corrido de entrevista: ele vem com gaguejada e frase recomeçada.
- Transcrever palavra por palavra (faster-whisper com `word_timestamps=True` e `initial_prompt` cheio de hesitações, para ele não limpar a fala). Depois, guardar só os trechos sem:
  - palavra ou par de palavras repetido;
  - vício (é, hum, tipo, entendeu, sacou);
  - reticências;
  - palavra com prob < 0,5;
  - pausa interna > 0,35 s;
  - velocidade fora de 2,2–4,6 palavras/s.
- Cortar nas fronteiras naturais (≥ 0,12 s de silêncio antes e depois), normalizar cada trecho a −18 LUFS e juntar com 0,35 s de silêncio.
- Tirar temas pessoais e sensíveis (filhos, doença, religião, sexualidade).
- O clone copia o **jeito** da base. Base reflexiva gera um clone sem energia, e nenhum ajuste de modelo inventa energia que não está na base.

## 2. Modelo e direção (Magnific `audio_tts`)

- Chamar `audio_tts_direction` com o modelo antes de escrever o texto.
- **Turbo 2.5:** acerta o timbre e a altura, mas sai com pouca entonação. Baixar a estabilidade não resolve.
- **v3:** não aumentou a entonação e trocou palavras ("Quer" virou "Que é").
- **v4:** é o modelo que interpreta. Mas sobe a voz cerca de 2–3 semitons e a deixa mais brilhante.
  - Usar tags curtas, uma por bloco.
  - Tags de euforia (`[excited]`, `[enthusiastic]`, `[energetic]`) sobem ainda mais o tom.
  - **Sempre começar cada bloco com `[native Brazilian Portuguese accent]`**, encadeada com a tag de tom (ex.: `[native Brazilian Portuguese accent] [direct, confident voice]`). Sem ela, o v4 pode sair com sotaque inglês (Thiago, 09/11). A tag não é lida em voz alta.
  - O v4 às vezes acrescenta artigos ("Quer **a** oportunidade", "Comenta **a** Gô"). Conferir na transcrição.
- **Padrão aprovado por pessoa** (detalhes no doc de cada uma):
  - **Thiago:** v4, estabilidade 0,5, sotaque BR e tags diretas em cada bloco, **sem pós-processamento**.
  - **Cauã:** v4 "bem calmo", estabilidade 0,6, com só duas tags.
  - Quando a métrica e o ouvido do Eduardo discordam, vale o ouvido: o v4 BR puro venceu o Seed-VC, que estava mais perto do real nos números.
- Pronúncia GOX: escrever **"Goéks"**. "GO" de CTA: escrever "Gô".

## 3. Medir contra o real (sempre, em número)

Para cada take e para a gravação real da pessoa:
- **f0 mediana** e **faixa p5–p95 em semitons** (librosa pyin).
  - Altura acima do real = "o tom dele, mas não a voz dele".
  - Faixa abaixo do real = "sem entonação".
- **Centroide espectral** e **LTAS em 1/3 de oitava**, com o erro médio em dB contra o real. Brilho acima do real = voz mais fina que a dele.
- **Transcrição** comparada palavra por palavra com a copy.
- **Pausas internas** > 0,3 s e **pico/RMS**, para pegar arquivo mudo.
- Montar um **COMPARA**: 12 s do real, 0,8 s de silêncio, o take como saiu, 0,8 s de silêncio, o take tratado.

## 4. Corrigir o timbre

- **Nunca baixar o tom depois de gerar** (rubberband/pitch-shift, mesmo com formantes preservados). Os números ficam certos, mas soa **robótico** (reprovado em 09/11).
- **Conversão de voz com o [Seed-VC](https://github.com/Plachtaa/seed-vc)** (testado em 09/11, **não escolhido** para o Thiago): pega o take do v4, que tem a interpretação, e troca o timbre pelo de uma referência real de 25 a 30 s. Ele herda o sotaque e as palavras da fonte, então não corrige sotaque. Fica como recurso para troca de voz a partir de uma gravação humana.
  - Instalação: `git clone` + venv com torch CPU (`--index-url https://download.pytorch.org/whl/cpu`), numpy, scipy, librosa, soundfile, munch, einops, descript-audio-codec, hydra-core, pyyaml, `transformers<4.50`, huggingface-hub, accelerate, pydub e python-dotenv.
  - Em `inference.py`, trocar o `torchaudio.save` por `soundfile.write` (ele pede o torchcodec).
  - Rodar `python inference.py --source take.wav --target ref.wav --output out --diffusion-steps 25 --inference-cfg-rate 0.7 --fp16 False`.
  - Em CPU com 2 núcleos, leva cerca de 19 min para 30 s de áudio. Rodar em background.
  - A saída sai em 22 kHz. Passar por highpass em 60 Hz e loudnorm em −16 LUFS.
- **Troca de voz com interpretação humana:** alguém grava a copy e o `audio_voice_change` do Magnific (ou o Seed-VC) passa a gravação para a voz clonada.
- **Fidelidade máxima:** o Professional Voice Clone da ElevenLabs, que treina um modelo dedicado com muito mais áudio, leva 3–6 h e pede conta paga e verificação. O Magnific só faz o instant clone.

## 5. Registrar

Atualizar o doc da pessoa no projeto com cada take: modelo, ajustes, medidas, créditos e a frase exata do Eduardo/VMF sobre ele. O que foi reprovado entra como reprovado, com o motivo, para ninguém repetir.