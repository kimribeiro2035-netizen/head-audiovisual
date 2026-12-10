---
name: "bang-motion"
description: "Motion gráfico no navegador que se move como vídeo e não como slide: aberturas, promos, bumpers, tipografia cinética e explainers, com cardápio de 19 conceitos e 10 direções de estilo. Usar para gerar ideias e evitar cara de PPT."
---

# Bang Motion (instalado do GitHub)

Fonte: https://github.com/bangtutorial/bang-motion · MIT · autor Bang Tutorial (https://youtube.com/bangtutorial). O texto original está em indonésio: leia e aplique em português.

## Carregar a skill completa (sempre, antes de usar)
```bash
SKILL=~/.cache/motion-skills/bang-motion
[ -d "$SKILL" ] || git clone -q --depth 1 https://github.com/bangtutorial/bang-motion.git "$SKILL"
```
Leia `$SKILL/SKILL.md` inteiro e siga-o. Referências em `$SKILL/references/`: `opener-konsep.md` (os 19 conceitos de abertura), `techniques.md` (técnicas), `anti-ppt.md` (o teste anti-slide), `explainer.md` (6 estilos de explainer), `architecture.md`.

## Resumo (se o clone falhar)
- Lei 1: é vídeo, não slide. Sujeito persistente, transições variadas, fundo e câmera sempre vivos, texto legível no celular.
- Lei 2: determinístico ou morre (render quadro a quadro).
- Lei 3: o estilo nasce do tema, não do modelo inicial nem da referência. Escrever o brief de estilo antes do código, cada cor com origem.
- Lei 4: o texto vive, o fundo obedece.
- Para gerar ideias: escolher a estrutura no cardápio de conceitos (take contínuo, só tipografia, antes/depois, número vivo e outros) para cada peça não sair igual.

## Prioridade na GOX / VMF
As regras do Eduardo e as decisões aprovadas (`direcao-de-motion`, `motion-gox`, `gox-identidade-visual`) vencem esta skill quando conflitarem. A paleta e a fonte são sempre as da GOX, nunca as direções de estilo da Bang.