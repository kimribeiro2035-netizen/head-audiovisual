# ⏸️ Gerador de criativo 15 s da Luna · onde parei · 07/12 16h18

> Pausado por ordem do Kim ("pausa tudo e só deixa rodando a prioridade").

| | Status |
|---|---|
| 🟢 Gerador montado | `ferramenta_gerador-criativo-15s_motor-luna-v1_2026-12-07/` (+ .zip). 6 modelos, câmera viva, 9:16 + 4:5, som Luna v1, capa clara e escura |
| 🟢 Teste 9:16 com som | `entregas/.../luna-criativo-15s_virada_faco-tudo-sozinho_9x16_1080p_com-som-luna-v1_v1_2026-12-07.mp4` |
| 🟡 Teste 4:5 + capas | render cortado na pausa (quadros de teste do 4:5 já conferidos) |
| ○ Página visual + Central | não feito; Kim ainda não foi chamado |

## ▶️ Próximo passo
1. `python3 gerar_criativo.py planos/exemplo_virada_faco-tudo.json` (precisa de Playwright + Chrome; ~12 min os 2 formatos).
2. Conferir o vídeo (ouvir o som), montar a página visual, registrar na Central, chamar o Kim.
3. 🔵 Voz (conversa "Decidir o motor de voz da Luna"): quando o Kim escolher a voz, entra como faixa extra (−16 LUFS, trilha −7 dB na fala).

## 🔵 Voz escolhida (16h55)
Kim escolheu a **Lívia** (Magnific audio_tts, voiceId 611, eleven_v4). Ficha: `/mnt/project-files/luna-motor-voz/VOZ-PADRAO-LUNA_livia_decisao-do-kim_2026-12-07.md`.
⚠️ O container não baixa áudio do Magnific: usar o sandbox Higgsfield para baixar e cortar. Ao retomar: pôr a faixa de voz no gerador (−16 LUFS, trilha −7 dB na fala).

## 🔵 Regra nova do Kim (18h35): copy de narração
Toda peça do gerador precisa de uma copy só para a narração, apresentando o que passa no motion. Guia: `knowledge/claude/00-regra-copy-de-narracao.md`. Copies das peças L, 1, 2, 3: `/mnt/project-files/luna-motor-voz/copies-de-narracao_motor-luna-v1_pecas-L-1-2-3_2026-12-07.md`. Vozes aprovadas: Lívia (padrão), Catarina, Tiago, Vinícius. Ao retomar: campo `narracao` no plano + nos 6 modelos.

## 🔵 Mix de voz pronto (19h25)
Peça L v3 com voz Lívia + Som Luna v1 (ducking, −14 LUFS): `luna-feed-2026-12-07/luna-feed_post2-motion_voce-pede-a-luna-divide_15s_9x16_1080p_v3-com-voz-livia-e-som-luna-v1_2026-12-07.mp4`. Script do mix: `/mnt/project-files/luna-motor-voz/mix-voz-no-motion_final.sh`. Ao retomar: o gerador chama esse mix no fim.

## 🔴 Decisão do Kim (08/12, 02h22): o motion de 15 s NÃO é padrão
- O motion "Você pede. A Luna divide." (v3, com ou sem voz Lívia) é só uma **prévia de fundo + lettering**. Não é motor, não é modelo de criativo, não é padrão de áudio. **Não aprovar, não copiar.**
- ⚠️ Este gerador foi construído em cima da peça L. Ele **não pode** virar o modelo de criativos do jeito que está.
- ✅ Daqui pra frente, todo motion começa pelo **roteiro + narração do início ao fim (com pausas)**, e só depois vem o motion.
- 👥 Passa por **diretor, roteirista, diretor de cena e motion designer** que conheçam todos os motores (aprovados e não aprovados): tipografia, lettering, composição, luz, fundo/iluminação, composição de cena, câmera.
- ⏸️ Gerador segue parado. Ao retomar: refazer a ordem (roteiro e narração primeiro, cena depois) antes de qualquer render.
