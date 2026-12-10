---
name: "motionmaxxing"
description: "Direção de motion nível sênior para filmes, promos e peças de tipografia cinética: ideia que só a marca tem, mundo, leis de movimento medidas e gates contra slop. Usar ao planejar, fazer ou criticar motion."
---

# motionmaxxing (instalado do GitHub)

Fonte: https://github.com/Tejashmakwana/motionmaxxing · Apache-2.0 · autor Tejash Makwana. Componentes de terceiros (GSAP, Three.js, opentype.js, Inter) seguem as licenças do NOTICE do repositório.

## Carregar a skill completa (sempre, antes de usar)
O pacote tem referências, runtime e scripts que não cabem aqui. Na primeira vez na sessão:
```bash
SKILL=~/.cache/motion-skills/motionmaxxing
[ -d "$SKILL" ] || git clone -q --depth 1 https://github.com/Tejashmakwana/motionmaxxing.git "$SKILL"
```
Depois leia `$SKILL/SKILL.md` inteiro e siga-o. `SKILL` no texto dele = essa pasta. Leia também `$SKILL/taste/verdicts.md`, `$SKILL/taste/edits.md` e `$SKILL/references/judgment.md` antes da primeira ideia; as outras referências (`idea.md`, `world.md`, `motion.md`, `type.md`, `transitions.md`, `director.md`, `slop.md`, `close.md`, `sound-sync.md`, `layout.md`, `brand.md`) quando o passo pedir.

## Resumo (se o clone falhar)
- Ideia que só esta marca poderia filmar; o espectador vê algo acontecer; cada beat causa o próximo; um herói por quadro; o tempo respira; um mundo só (chão, luz, profundidade).
- Leis: cada beat compra uma crença; mostrar e depois dizer; o último quadro de um beat é o primeiro do próximo; cortar em movimento; entrada desacelera, saída acelera (movimento mediano ~0,33 s, no máximo uma mola visível); quase nada entra por fade; nada cresce do zero; nenhum quadro morto; palavras no ritmo da fala.
- Nunca entregar: rótulos e contadores de canto, layout de slide, cards de UI genéricos, números inventados, slogans vazios, cartão final parado mais de 1,4 s, filme que você não olhou.
- Gates G0–G5 medidos no render (`look.py`, `lint.mjs`); um fail se corrige, não se justifica.

## Prioridade na GOX / VMF
As regras do Eduardo e as decisões já aprovadas (skills `direcao-de-motion`, `motion-gox`, `gox-identidade-visual` e os docs do projeto) vencem esta skill quando conflitarem. Ex.: a barra de busca digitada e o "Liberdade." gigante do hook já foram aprovados, mesmo que a lista "nunca entregar" desaconselhe; a logo fixa no canto dos reels segue a regra da marca.