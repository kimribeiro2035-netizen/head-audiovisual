# Luna · Sites no Render: institucional e marca (25/11/2026)

## Apresentação de marca no ar: https://luna-marca.onrender.com
- **Versão enxuta e pública desde 25/11, 22h25** (pedido do Eduardo, para a marca não ser copiada): só o logo, a tipografia do nome e os gatos.
- 22h29: a seção de aplicação (os 8 posts, "A marca em uso") também saiu ("tira isso").
- Seções: hero → símbolo (5 detalhes) → versões clara e escura → o nome ("Luna, com L maiúsculo…") → assinaturas → "A Luna não se deforma" → o time (9 gatos numa linha, com a cor de cada um) → personagens de corpo inteiro → Baixar → fim.
- **Saíram da versão pública:** manifesto, respiro e tamanhos, cores, tipografia do sistema, lettering, fundos e texturas, composição, posts, kit de interface, e os downloads de agentes, personagens, fundos e posts. As imagens que a página não usa foram apagadas do ramo.
- **Baixar (público):** o pacote do logo (.zip, 3,9 MB), os arquivos soltos do logo (ícone claro e escuro em PNG 2048, assinaturas, nome em SVG), o PDF enxuto e, desde 25/11 à noite, o **pacote dos gatos** (`baixar/luna-gatos.zip`, 26,3 MB).
- **Gatos em alta (25/11, pedido "cada gatinho baixável em alta qualidade"):** cada gato tem botão próprio na página.
  - No time: "PNG 2048", ícone do agente com fundo transparente, 2048x2048 (`baixar/gatos/luna-<gato>-icone.png`, fonte `ds-luna/ag2` e `ds-luna/ativo/novo-claro-cut.png`).
  - Nos personagens: "PNG alta", corpo inteiro recortado, fundo transparente, cerca de 1360x1978 (`baixar/gatos/luna-<gato>-corpo.png`).
  - Os originais de corpo inteiro são as gerações 2K do Magnific (1856x2304; ids: Luna 79E4XZRJAL, Zeca ksXL04F16B, Tom fHYFi2tCDY, Mia LwtUpR1swO, Theo 0e7p5t7TfW, Lola SyaOB2vUb8, Pipa jUISWQqLD0, Fred WDUMkNDcXe, Bento VXOdLlWMMU). O fundo foi tirado no Magnific (3 créditos cada). Se precisar de 4K, o próximo passo é o upscale dessas mesmas gerações.
  - Script: `marca-pack/gatos.py`.
- **PDF enxuto:** `Luna-apresentacao-de-marca.pdf`, 9 páginas, 1,1 MB (enviado ao Eduardo para WhatsApp). O PDF completo, de 19 páginas, ficou na sessão como `Luna-apresentacao-de-marca-completa.pdf`.
- **Pacote completo** (`marca-pack/luna-marca-completa.zip`, 42,8 MB) foi enviado ao Eduardo no chat; não fica no site.
- **Scripts:** `marca-pack/sucinta.py` gera a versão do Render a partir de `marca/index.html` (o artifact "Luna, apresentação de marca", https://claude.ai/artifact/2BAuGJC5NGVRzQWBWW7fTd, continua completo e privado). `marca-pack/build.py` monta o pacote de arquivos.
- **Render:** site estático `luna-marca` (srv-dc3pot6q1p3s73bv84l0), sem build, pasta `./`, deploy automático. **Código:** ramo órfão `luna-marca` do `kimribeiro2035-netizen/vmf-funil-sites`.

## Institucional no ar: https://luna-institucional.onrender.com
- Pedido do Eduardo (20h51): o conteúdo do institucional em página de rolagem para celular, estilo Apple, não em apresentação.
- **Render:** site estático `luna-institucional` (srv-dc3p3luq1p3s73bt9shg), workspace "ribeiro's workspace", sem build (`echo ok`), pasta `./`, deploy automático.
- **Código:** ramo órfão **`luna-institucional`** do repositório `kimribeiro2035-netizen/vmf-funil-sites` (mesmo caminho da YFR; autorizado pelo Eduardo em 25/11). Não mexe no `main`.
- **Para atualizar:** trocar os arquivos no ramo, commit e push; o Render publica sozinho.
- **Prévia no Claude:** https://claude.ai/artifact/BCJWRxkccAj8NeYJihfCms
- Fonte de trabalho na sessão: `luna-inst-site/build.py` gera o `index.html`; `style.css` à parte.

## O que tem o institucional
Hero escuro com o degradê da marca e o quadro 1 crescendo ao rolar → números (3:16, 2 câmeras, 15 planos, 165 s de IA) → estrutura com barra dos 11 blocos → o roteiro cena a cena (copy aprovada, quadro desenhado, câmera, o que entra na tela) → câmeras com a planta e carrossel dos 4 enquadramentos (frame da referência em cima, nosso quadro embaixo) → referência com os 6 frames do keynote do Squad e o que ficou / o que mudou → decupagem dos 15 planos → material → pendências → fim com a Luna.
- **Sem custo** (é interno).
- Tipografia: Inter 800 nos títulos e **DM Serif Display itálica** numa palavra só por título. As duas fontes vão embutidas no site.

## Serifa: o que aconteceu em 25/11 (20h58)
- A combinada é a **DM Serif Display itálica** (escolhida pelo Eduardo como "a mais grossa").
- Nos decks de Slides a palavra em serifa aparecia como Google Sans inclinada, porque o formato do Slides não aceita trocar a fonte dentro de uma linha. A correção: nos decks, a palavra em serifa é um bloco próprio ao lado do título (`<div class="hk">`, script `hk.py`), e a fonte vai como asset do próprio deck.
