# 🟢 Voz padrão da Luna · Lívia · decidida pelo Kim · 07/12/2026 16h55

| Campo | Valor |
|---|---|
| 🎙️ Voz | **Lívia Moreira** · feminina jovem, leve, amigável (PT-BR) |
| 🔧 Motor | Magnific `audio_tts` · `voiceId 611` · modelo `eleven_v4` |
| 🗣️ Direção | começar o texto com `[warm, confident voice]` · `[pause 1s]` entre frases (vira ponto de corte) |
| 💰 Custo | ~36 créditos Magnific por fala de 15 s |
| 🎚️ Mix | voz −16 LUFS · trilha Som Luna v1 abaixa ~7 dB quando fala (sidechain) · master −14 LUFS |
| ▶️ Amostra | https://d2ol7oe51mr4n9.cloudfront.net/user_3HY9z60DjE6BNjrcJzgmu9w4MWF/84c14470-b1c4-4b36-9f6d-6dd99d15708e.mp3 |

## 🔄 Fluxo
```
texto da peça ──► Magnific TTS (Lívia) ──► corta nas pausas ──► encaixa nas deixas da peça
                                                         └──► mixa com Som Luna v1 (ducking) ──► MP4
```
Deixas da peça L (15 s): 2,45 · 3,90 · 5,60 · 9,70 · 11,20 · 13,10 s.

## ⚠️ Limites
- 🟡 Voz de catálogo: não é exclusiva da Luna. Clone próprio fica para outra fase.
- 🟡 eleven_v4 não muda velocidade: o ritmo vem da pontuação.
- 🔴 A rede do container não baixa áudio do Magnific (pikaso.cdnpk.net). Caminho que funciona: sandbox Higgsfield baixa, corta e sobe.
- 🔴 CTA: nunca "especialista". A fala fecha em "Link na bio".
