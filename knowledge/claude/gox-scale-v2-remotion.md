# GO-X Scale v2: motion no Remotion e cenas de IA (26/10, noite)

## Contexto
- **Por que a v2:** a prévia v1 (motor 3D + letreiros com fade) foi reprovada: "tá horrível o motion". A v2 troca a base.
- **Skill:** `gox-filme-institucional` (atualizada em 26/10) e o plugin Remotion instalado.

## Rascunho completo entregue
- **Arquivo:** `gox-scale-v2-rascunho.mp4`, 2:14, 24 fps, enviado no chat.
- **Projeto:** `w/v2/gox-scale` (Remotion 4.0.539).
  - Cenas em `src/scenes/` (`Abertura`, `Caua`, `Thiago`, `Mercado`, `QuemAssina`, `Placas`, `Final`); `src/Filme.tsx` monta a sequência.
  - Componentes em `src/type.tsx`: `Kin` (palavras sobem de dentro de uma máscara, em cascata), `Count` (número que corre), `Eyebrow` (traço cobre + caixa-alta) e `Sub`.
  - `src/fx.tsx`: `Plate` (empurrão de câmera), `Shade`, `Sweep` (feixe de luz), `Grain`, `Legal` e `Logo`.
- **Render:** `npx remotion render Filme out/x.mp4 --concurrency=2`. O navegador está apontado em `remotion.config.ts` para o Chromium do Playwright, porque o download do Remotion é bloqueado.
- **Ordem (quadros a 24 fps):**
  - Abertura 108
  - Cauã 192
  - Thiago 264
  - Mercado 144
  - Quem assina (100 pontos que formam as 5 colunas juntas) 168
  - Loja 120
  - Demanda (frota) 144
  - Gargalo 144
  - Como funciona (5 etapas) 216
  - Onde fica cada real 168
  - Holograma (6 frações + investidor 1) 192
  - Divisão 9.272 → 5.256 + 4.016 120
  - Ciclo 144
  - Projeção 168
  - Globo 168
  - Valor 132
  - Lastro 168
  - Planos (3 cartões, um por vez) 216
  - CTA 132
  - Fim 108

## Cenas de IA (quadros-chave gerados no Nano Banana Pro 4K, 750 créditos)
- **Arquivos:** `public/bmw.jpg`, `frota.jpg`, `holo.jpg`, `bmw_tras.jpg` e `loja.jpg`.
  - Referências: estúdio navy e renders da BMW do motor 3D.
  - A loja é a versão fotográfica do modelo 3D do kit.
- **No rascunho:** entram como imagem com movimento de câmera.
- **Próximo passo:** virar vídeo no Seedance 2.0 a partir desses quadros (~35 s).
  - Orçamento: 1080p = 24.500 créditos; 4K = 49.000. Aguarda o OK.
  - Troca no código: em `src/scenes/Placas.tsx`, o mapa `PL` passa de `P('nome')` (imagem) para `V('nome')` (vídeo).

## Pendências
- Narração (Ines, ElevenLabs v4, ~4 créditos) e ajuste fino do tempo de cada cena à voz.
- Take de fechamento do Cauã: hoje é o fim do take de abertura.
