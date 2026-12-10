# Clone do Thiago · Fase 4 (vídeo falando) · método fechado, C1 em produção

> 09/11/2026. Takes do Thiago falando a copy dos criativos reescritos da allu (`claude/gox-criativos-reescrita-allu.md`). Skill: **lipsync-realista**.

## Atualização 12/11 · cenário da garagem (aprovado pelo VMF)
O cenário das falas do Thiago passou a ser a **garagem do podcast**: mesa preta, Cayenne preta fosca atrás com a lanterna acesa, microfone Shure no braço, celular na mesa, janelas claras. O microfone fica no quadro.

**Referências certas (5), nesta ordem:**
1. **Character sheet com a roupa do cenário** · `thiago_prancha_v11_roupa_azul.jpg` (Magnific `u5zIZqNQLD`): as 12 fotos reais da prancha v9, só com a jaqueta e a calça recoloridas para o azul-marinho arroxeado da blusa do cenário (recorte da roupa inteira e troca por luminância; rosto, cabelo e corrente intactos). Sem isso o Seedance veste a jaqueta verde da prancha antiga.
2. **Foto real 18 com a mesma roupa** · `thiago_real_18_roupa_azul_v2.jpg` (`xSeFVgDjfW`).
3. **Cenário oficial = quadro do take aprovado SEM o Thiago** · `YMj3st5WeC` (1080×1920): tirado do take C aprovado, Thiago removido (Nano Banana edit "remove the man… same framing, same camera position and distance"), mesma câmera, mesmo microfone, mesma mesa. É o jeito certo de repetir o enquadramento em outros trechos ("era só tirar o Thiago do quadro do take C e subir como cenário"). Set vazio gerado do print (`MBUGFKfDCm`) chegou perto mas a câmera ficou mais próxima; corte apertado (`mEipMLdhJQ`) reprovado.
4. **Fala cortada só no rosto** · `thiago_real_C2185_ref_rosto_sem_mic.mp4` (`Sy854xtUb8`).
5. **Áudio do clone do trecho** (início `bxcm9gp5Y2`, CTA `lJBqwpGgv9`).

**Prompt:** "THE IMAGE REFERENCE IS THE EXACT FRAME OF THIS SHOT, WITH THE SET EMPTY" + onde ele senta e a altura da cabeça; roupa "from the character references"; fala corrida "only short breaths at the commas"; "never repeat any word"; texto inteiro numa linha, sem pausas marcadas; clipe de **11 s** (fala ~10,7 s).
**Gestos (pedido do VMF: "não pode ficar travado"):** bloco PERFORMANCE — apresentador relaxado e envolvido; mãos vivas o tempo todo, saem da mesa e se movem soltas na altura do peito, ombros e cabeça acompanham, nada robótico nem em loop; um gesto por frase (apresentar o valor, abrir as mãos, apontar para baixo no "saiba mais", mão aberta convidando). Medida de movimento das mãos subiu de ~1,9 para 3,3.

**Conferência antes de mostrar (script `verify.py`):** transcrição com dois modelos (small e medium, palavra a palavra) para pegar palavra repetida; pausas; cortes; enquadramento medido contra o take aprovado (topo e altura do rosto em % do quadro); movimento das mãos.

**Erros desta rodada (não repetir):**
- Print com o Thiago dentro como referência de cenário → enquadramento do print e sem qualidade.
- Linha do tempo com "short pause, lips close" + clipe de 12 s → pausas de 0,9 s.
- Cenário quase quadrado → Seedance abre o quadro.
- Seedance às vezes repete palavra ("trinta mil reais", "hoje"): sempre transcrever.

**Aprovados (Mac `C1_videos_PREMIERE_ProRes/Thiago/`):** `C1_inicio_GARAGEM_1080_MASTER_voz_thiago.mov` (take C, `LwXq2rKswO`) e `C1_CTA_GARAGEM_1080_MASTER_voz_thiago.mov` (`aFZorKyfSh`). Originais e vozes em `_original_GARAGEM/`; reprovados em `_original_GARAGEM/_descartados/`.

## Método aprovado pelo VMF ("a gente achou a forma, é dessa forma", 21h25 de 09/11)
1. **Seedance 2.5 do zero, 1080p** (máximo do modelo; não tem 4K), 9:16, take inteiro por trecho da copy.
2. Referências: prancha (character) · foto real (character) · cenário (image) · vídeo real do Thiago falando, recortado só no rosto, sem som (video) · áudio do clone do trecho (audio).
3. Prompt: câmera travada em tripé; do vídeo de referência copiar só o jeito de falar; diz cada frase uma vez só, sem repetir palavra.
4. Conferir antes de mostrar (ver acima).
5. **Voz do Thiago no tempo da boca:** áudio do próprio take → trocador de voz (ElevenLabs speech-to-speech, "Thiago GOX v2" id 195012, similaridade 0,9, estabilidade 0,5; ~50 créditos). Nada na imagem muda.
6. Usar o **.mov original** do Magnific (HEVC 10 bits 4:4:4). O Premiere não abre esse perfil: converter para **ProRes 4444** (prores_ks profile 4, yuv444p10le).

### O que não fazer (testado e reprovado em 09/11)
- Gerar imagem do rosto do Thiago (Nano Banana Pro afina e rejuvenesce o rosto).
- Lip-sync por cima de vídeo pronto (LatentSync: boca borrada).
- Esticar/deslocar a voz do clone para caber no vídeo.
- Zoom / push-in.

## Custo
09/11: ~80.600 créditos (testes + C1 no estúdio azul). 12/11 garagem: ~93.000 (8 takes de 1080p a ~11.340–11.880, sendo 2 aprovados, + ~1.200 em imagens de cenário e prancha + trocas de voz).
