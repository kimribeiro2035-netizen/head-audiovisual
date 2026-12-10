# Odonto Rio · vídeo antes e depois (15 s, 9:16)

> Feito em 05/11/2026. Pedido: "vídeo de antes e depois para a clínica Odonto Rio, 15 s, pode usar motion e animação na logo".

## Roteiro (30 fps, 1080×1920)
| Tempo | Cena | Texto |
|---|---|---|
| 0–2,5 s | Rosto antes (perfil), zoom de abertura | 01 — Antes · "Transformação de sorriso" |
| 2,5–4 s | Intraoral antes (afastador), entrada com zoom e desfoque | "Avaliação completa" |
| 4–7,6 s | Vídeo do planejamento no CAD (trecho 0,8–8 s, 2× mais rápido) em cartão com linha de scan | 02 — Planejamento · "Sorriso desenhado no digital" |
| 7,6–9,7 s | Macros depois (2 fotos), flash branco de entrada e brilho passando | 03 — Depois · "O novo sorriso" |
| 9,7–12,3 s | Comparativo lado a lado: as metades entram de lados opostos, linha divisória e selos ANTES/DEPOIS | "Antes & Depois" · "Paciente Odonto Rio" |
| 12,3–15 s | Logo animada: o dente é desenhado pelo contorno e preenche, as letras sobem uma a uma, brilho passa | "Agende sua avaliação" |

## Como foi feito
- A logo foi vetorizada da imagem (contornos com OpenCV): 3 peças do dente + 9 letras, animadas em SVG.
- Animação em HTML renderizada quadro a quadro com Playwright, uma cena por arquivo e junção com `concat`.
- Som: só efeitos feitos aqui (whooshes, ticks de texto, brilho, impacto na logo), sem trilha, porque trilha sintetizada em código já foi reprovada. Final a -16,6 LUFS, pico -1,2 dBFS.
- Tipografia: Inter Display (Light/SemiBold), branco sobre preto, seguindo a logo.

## Pendências
- Conferir com a clínica a autorização da paciente e o nome e CRO do responsável técnico, que a publicidade odontológica pede (CFO).
- Trilha: colocar no próprio Instagram ou no Premiere.
