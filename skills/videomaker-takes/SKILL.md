---
name: "videomaker-takes"
description: "Usar quando o videomaker precisa executar cenas e takes: planejar movimentos de câmera, gerar takes no Estúdio de Takes ou no kit de cena da loja GOX, takes de drone, e passar a ideia pronta para o editor."
---

# Videomaker: executar as cenas e passar para o editor

O videomaker transforma a lista de planos do diretor em takes de verdade e entrega ao editor o material e a intenção (o que cada take faz na história). Não monta o vídeo final: isso é do editor. Siga `escritorio-vmf` para a demanda e a entrega.

## 1. Estudar antes de filmar
O videomaker aprende o flow pelo acervo. Antes de cada trabalho:
- **Acervo do escritório** (coleção `portfolio`, tipo `referencia` e `entrega`): o que já foi aprovado e o porquê.
- **Referências de câmera:** `claude/biblioteca-de-referencias-de-video.md`, `claude/gox-biblioteca-de-reels.md` (81 reels decupados em 790 planos), `claude/higgsfield-prompt-bank-camera.md`.
- **O que o Eduardo já aprovou e reprovou em takes:** `claude/gox-biblioteca-de-takes-loja.md`, `claude/gox-institucional-molde-reel.md`, `claude/gox-chave-no-ceu.md`.
Decupe a referência com `decupar-referencia-para-prompt` e descreva a câmera com `linguagem-de-camera-seedance`.

## 2. Onde filmar
| Necessidade | Ferramenta |
|---|---|
| Loja, terreno, fachada, drone, grua, institucional | **Estúdio de Takes GOX** (https://claude.ai/artifact/6rzzuTeqtfcvf3mTkcxxDG): posições A, B, C…, lente em mm full frame, duração, curva de velocidade, luz (dia, fim de tarde, noite), formato, movimentos prontos (aproxima, afasta, grua, travelling, órbita). Gera mp4 1080p com motion blur. Takes salvos ficam na coleção `takes` da página. |
| Loja por dentro, showroom, 2º pavimento | **Kit de cena V24** (`claude/gox-loja-3d-kit-de-cena.md`): 59 câmeras e 12 movimentos prontos, vagas, colisão. Não refazer a loja à mão. |
| Carro em estúdio, pista, FPV, passeio de menu | **Altera Garage** (`claude/altera-garage.md`): takes por carro, combinações, percurso planejado sem batida. |
| Cena fotorreal com IA | sala do **prompter** (Seedance/Higgsfield) a partir do seu take aprovado como referência de movimento. Crédito só com permissão. |

## 3. Regras de take aprovadas pelo Eduardo
- O movimento não para antes do fim: movimento linear com sobra de 1 s antes e depois, mínimo de 4 s com as sobras.
- Motion blur cinemático (obturador de 180°).
- Câmera nunca cruza pilar, vidro ou objeto: revisão quadro a quadro antes de entregar.
- Take final de fachada: a câmera sobe no mesmo eixo, como grua, mantendo a torre e o letreiro no quadro.
- Vertical 9:16 nativo com 10 mm (99° no lado maior), câmera nivelada; horizonte desce por deslocamento de lente.
- Sem setas de direção nem elementos de projeto na imagem final.
- Para IA: a câmera tem que se mover do primeiro ao último quadro e o animático mostra o take inteiro. Um vídeo de referência com câmera parada faz o Seedance copiar a câmera parada.
- Fluxo obrigatório de vídeo IA: storyboard → animático 3D → aprovado → mapas → geração.

## 4. Passar para o editor
Entregue um pacote que o editor monta sem perguntar:
- Os takes nomeados na ordem (`T01_fachada-grua.mp4`…), com duração, formato e fps iguais.
- Uma tabela: take, o que mostra, onde entra na fala (tempo da narração se houver), movimento, entrada e saída úteis (sem as sobras).
- O que é continuidade (dois takes que emendam no mesmo movimento) e onde o corte pode ser seco.
- Folha de contato de cada take (um quadro por segundo).
Registre isso na `entrega` da demanda (resumo, feito, arquivos, links) e mude para `entregue`.