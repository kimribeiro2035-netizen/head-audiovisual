# Cauã · Prancha de personagem OFICIAL (v3) · 11/11/2026

> **OFICIAL.** O VMF aprovou a v3 em 11/11 como a ficha do Cauã para **todas as composições com IA**.
> **Regra:** só a roupa pode mudar. Rosto, cabelo, barba, corpo e proporções ficam como estão, sem nenhuma outra alteração.
>
> - **Arquivo:** `~/Movies/Edicao/PERSONAGEM CAUA/caua_prancha_v3_branco.jpg` (5200×4342, fundo branco).
> - **No Magnific:** `caua_prancha_oficial_v3.jpg`, id `eIJJ8cJdqL`. Usar como referência de identidade nas gerações.
> - Prompt base de identidade: [[gox-personagem-base-cauan]]. Método herdado do Thiago: [[gox-clone-thiago-fase-2]].

## Dados fixos
- **Altura do Cauã: 1,82 m. Altura do Thiago: 1,97 m** (informadas pelo VMF em 12/11).
- **Em cena com os dois, a diferença aparece pequena, de cerca de 5 cm** (o Thiago só um pouco mais alto). É decisão do VMF de 12/11: com os 15 cm reais, o Cauã parecia baixo demais.
- **Cabeças do mesmo tamanho:** em dupla, a cabeça do Cauã tem de ter praticamente o tamanho da do Thiago.
- **Atenção:** o Nano Banana não muda a altura relativa quando se pede numa edição. Isso vale só para os manequins; nas cenas com rosto, a regra é gerar certo de primeira.

## Rosto em cena: REGRA DO VMF (12/11)
- **PROIBIDO colar ou recortar rosto em imagem gerada.** O VMF chamou isso de "grotesco".
  - A colagem de rosto real de estúdio que antes estava aqui como "método aprovado" foi **revogada**.
- **Gerar do zero e acertar na geração, sem edição depois.** Entradas permitidas:
  - **pose:** ficha do personagem + manequim da pose + prompt;
  - **troca de roupa:** ficha + manequim + referência da roupa + prompt.
- **Modelos:** Nano Banana (Pro, 2.1, 2) e Seedream. O GPT está vetado.
- **Testes de rosto por modelo:** [[gox-dupla-teste-rosto-modelos]]. Nos testes, o Cauã sai entre 0,70 e 0,80 de semelhança; quem cai na dupla é o Thiago.

## Manequins de dupla (12/11)
- **Pasta:** `~/Movies/Edicao/MANEQUIM DUPLA/`. Três poses no uniforme navy: ombro com ombro de braços cruzados, braço no ombro e escalonado.
- **No Magnific:**
  - pose 1, ombro com ombro: `79hsBrFJAL`;
  - pose 2, braço no ombro: `jUdKneWLD0`;
  - pose 3, escalonado: `SyIxdwVUb8`.
- **Lado de cada um:** o Cauã à esquerda e o Thiago à direita.
- **Dupla com rostos colados** (`*_ROSTOS_REAIS` e `dupla_pose*_v3`): **reprovada pelo método**. Não usar.
- **Próximo passo:** quando o rosto do Thiago estiver certo na dupla, validar as 3 poses. Depois vêm 3 roupas × 2 cores × 3 poses = 18 imagens.

## Composição oficial
- **Roupa da ficha:** camiseta navy GOX de manga curta, calça preta e tênis branco. É só a roupa que pode ser trocada nas composições.
- **Linha 1:** os 4 corpos inteiros (frente, 3/4, perfil e costas).
- **Linha 2:**
  - rosto de frente sério (gerado);
  - sorriso em 3/4 (gerado);
  - rosto da foto real de estúdio, recortado e sem alteração.
- **Ficaram fora:**
  - o rosto 3/4 e o rosto de perfil do centro, porque o cabelo saiu raspado;
  - a foto de braços cruzados, porque é de polo;
  - a foto sentado.

## Guarda-roupa pronto (só a roupa, manequim invisível, estúdio branco), 12/11
Todas em `~/Movies/Edicao/PERSONAGEM CAUA/`, com o mesmo enquadramento:

| Peça | Navy | Cinza |
|---|---|---|
| Camiseta manga curta (a da ficha) | `caua_roupa_camiseta_azul.png` (Magnific `DowYXnRpcl`) | `caua_roupa_camiseta_cinza.png` (`ov4Masy829`) |
| Polo manga curta | `caua_roupa_polo_manga_curta_azul.png` (`nVx3dKmYQD`) | `caua_roupa_polo_manga_curta_cinza.png` (`O6alGmTynm`) |
| Polo manga longa | `caua_roupa_polo_ml_B.png` (`ov4Vw3l829`, a recomendada) | `caua_roupa_polo_ml_cinza_B.png` (`s7B5XiUl8e`) |

- O cinza é mescla claro, com a logo "X GOX" branca mantida.

## Regras de identidade (não mudam)
- **Cabelo:** curto, com 2 a 3 cm de volume texturizado em cima e laterais curtas. Nunca raspado ou rente.
- **Corpo:** muito musculoso, com bíceps e antebraços grandes, peito largo e pescoço grosso.
- **Barba:** cheia e densa, como na foto de estúdio, sem ficar comprida.

## Material real disponível
- **Foto de estúdio sentado no cubo:** 3072×5504, camiseta navy GOX, sorrindo de frente.
- **Polo de manga longa, braços cruzados:** recorte de 800×1250.
- **Vídeo `Vídeo_Cauã_-_previa.mp4`:** só de frente, com tela preta de 2,5 s a 12,5 s. Não serve como referência.

## Histórico
- **v1:** camiseta, 11 imagens. As vistas 3/4 e perfil do rosto saíram com o cabelo errado.
- **v2:** polo de manga longa em tudo. Depois o VMF decidiu ficar com a camiseta.
- **v3:** composição final, só camiseta, 7 imagens. **Aprovada como oficial.**

## Pendências
- **Contrato do Aceleraí:**
  - peça publicada passa pela dupla aprovação;
  - voz sintética e vídeo com IA dependem do aditivo assinado.

## Custo
- Ficha: cerca de 5.900 créditos ao todo (v1 + v2). A v3 é só montagem e não gastou crédito.
- Guarda-roupa de 12/11: cerca de 1.500 créditos.
- Manequins de dupla de 12/11: cerca de 4.000 créditos, contando todas as rodadas.
- Dupla com rostos colados (reprovada pelo método): cerca de 3.500 créditos.
- Testes de rosto na dupla, rodadas 3 a 10 (12/11): cerca de 13.500 créditos.
