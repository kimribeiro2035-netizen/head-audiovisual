# Remake / Resposta do Brasil — medidas do vídeo original

Arquivo medido: `Vídeo do diamantblazi.mp4` — 720×1280, H.264, 30 fps, 10,87 s, AAC 44,1 kHz.
Método: movimento e luminância a 15 fps (diferença absoluta média entre quadros, luma 8 bits); áudio em RMS de 0,1 s.

## Estrutura — 4 planos

| Plano | In → Out | Dur. | Conteúdo | Movimento | Luminância |
|---|---|---|---|---|---|
| P1 | 00,00 → 01,93 | 1,93 s | Plano médio de rua. Rapaz de camisa amarela contido por dois. Diamant na coluna ao fundo. Placa RUE DES CAPUCINES. | 7–13 | 135→139 |
| P2 | 01,93 → 02,97 | 1,04 s | **Retrato quase fixo.** Diamant na coluna, braços cruzados. | **0,8–2,7** | 138–139 |
| P3 | 02,97 → 04,37 | 1,40 s | Plano aberto no meio da rua, ângulo oposto, câmera agitada. | 13–19 | 127→123 |
| P4 | 04,37 → 10,87 | **6,50 s** | Plano-sequência da revelação. | 5–25 | 139→114 |

## Beats do P4

- 04,37–04,80 aproximação acelerando (16→22)
- 04,80–05,20 arco subindo pela esquerda; rosto sai por cima do quadro; movimento estabiliza em 24
- **05,20–05,43 wipe de corpo** — braço = 40–42 % do quadro, fora de foco, sem rosto, pico de blur. **Emenda invisível.**
- 05,43–05,93 saída do braço; luminância 131→119 (massa preta entrando)
- 05,93–07,07 deriva lateral revelando mais gente (12–18)
- 07,07–10,87 **sustentação parada** (5–14, média ~10). O original NÃO escala no final.

## Música

- 00,00–04,50 colchão decaindo −9,5 → −43 dB
- **04,50–05,35 silêncio −58 dB** (0,85 s), começa 0,13 s depois do corte para o P4
- 05,40–06,25 retorno filtrado −22 dB
- **06,30 drop −13 dB, 110 BPM**; pancadas em 6,35 / 6,90 / 7,45 / 8,00 / 8,55 / 9,05 / 9,60 / 10,10 / 10,65

**Sincronia crítica:** o wipe acontece dentro do silêncio; a fileira fica legível em 5,60 s; o drop chega 0,70 s DEPOIS. A música confirma a revelação, não a anuncia.

## Decisões do projeto

- Duração final proposta: **~16 s**. Até 7,07 s espelha o original; daí em diante guindaste até o Cristo, impacto em 15,55 s.
- Locação dos planos 1–3: Centro do Rio (Cinelândia / Praça Tiradentes / Lapa) — pedra clara que rima com Vendôme e geografia real do Cristo.
- Pipeline: Genjutsu `hf_mult_replace_object` sobre o vídeo original até 05,20 s (troca só os dois personagens em primeiro plano); geração nova com `seedance_2_5` a partir do quadro do wipe.
- Curva de peso visual **inverte**: o original escurece 25 pontos; a versão brasileira clareia. Assumir a inversão.
- Jogadores (Pelé, Neymar, Ronaldinho, Ronaldo): **não gerados**. Presença por mural em escala, camisas, taças e as cinco estrelas, passando rente à lente nas pancadas de 7,45 a 10,65. Adriano: filmar de verdade.
- Rótulo de conteúdo gerado por IA presente do primeiro ao último quadro.

Documento completo: artifact "Decupagem da Resposta".
