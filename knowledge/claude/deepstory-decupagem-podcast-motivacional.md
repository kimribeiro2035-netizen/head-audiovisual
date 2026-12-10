# DeepStory (@deepstorycast): decupagem para o podcast motivacional do Thiago (12/11/2026)

Página de aprovação: "DeepStory decupado" (artifact https://claude.ai/artifact/CWUBpBf1ZyskNSRBqcdaQu). Ângulos A01–A16 e B-rolls B01–B30 com botão Aprovar/Reprovar e "Copiar lista aprovada". Quadros em resolução cheia no zip `deepstory_quadros_referencia.zip` (mesma numeração).

## Catálogo completo de ângulos do estúdio (12/11, 16h30)
- Página "Ângulos do estúdio DeepStory" (https://claude.ai/artifact/CeNLtFXsr2Fh2JGj6THpWL): 342 quadros de gente falando no estúdio, com a legenda original, códigos E001–E342, agrupados por reel/convidado, do mais novo ao mais antigo. Filtro por formato, seleção por clique, "Copiar selecionados".
- Origem: 77 reels de jan a nov/2026 (amostra intercalada pela linha do tempo; o perfil tem ~378 reels). 99 em 16:9 (fase atual, a partir de ~nov/2026), 202 verticais e 41 quadrados (fases antigas: cortes verticais do mesmo estúdio, com variações de cenário: estante de livros na tela, letreiro em neon, planos gerais com grua).
- Zips em resolução cheia: `deepstory_angulos_16x9.zip` (22 MB) e `deepstory_angulos_verticais_e_quadrados.zip` (53 MB), arquivos nomeados `E###_<reel>_s##.jpg`.
- Método: planos separados por corte; classificador CLIP (ViT-B-32) treinado com 132 planos marcados à mão (acurácia de validação 99%) + filtro de microfone de podcast; quadros quase iguais no mesmo reel juntados (o "×N" na página); 17 falsos positivos (evento XP Expert, cartaz, foto de equipe) tirados à mão.
- Download do Instagram sem login fica limitado a ~2 reels/min; o resto do perfil pode ser completado depois.
- Próximo passo: Eduardo seleciona os códigos → para cada um, tirar a pessoa e a legenda mantendo cenário, microfone, mesa e luz (placa limpa do cenário) → colocar o Thiago.

## Medido em 13 reels (3 fixados, mais vistos e recentes)
- Formato 16:9 horizontal 1916×1080, 29,97 fps, postado como reel deitado. Exceção: 1 vertical P&B, plano único, karaokê (584 mil views).
- 16–46 s (mediana ~25 s). Fala começa no quadro 0 em todos. Card final fixo de 5,1 s (assinatura manuscrita, "ASSISTA AO EPISÓDIO COMPLETO · LINK NA BIO", YouTube e Spotify, estúdio desfocado atrás; trilha continua).
- Estrutura: gancho no estúdio com palavra grande (1,2–3,3 s) → B-roll ilustrando cada trecho → volta ao estúdio na frase final → card.
- Tempo: 56% B-roll, 44% estúdio. B-roll mediana 1,47 s (0,27–4,0). Corte seco, mediana 0,02 s antes do início de uma palavra.
- Fala 2,1–4,5 palavras/s. Trilha alta: nas pausas, só ~4–5 dB abaixo da voz (4 de 6 medidos).
- Cor: mediana de luminância 21–28/255, pretos em 0, altas no máximo ~180–188, altas quentes (R−B ≈ +17), saturação moderada.
- Câmera do estúdio travada; no gancho, aproximação digital ~2–8%/s e reenquadre para abrir espaço ao texto. Lentes estimadas 50–85 mm (close/médio), 24–35 mm (geral alto).
- Set: mesa de madeira escura envernizada, SM7B preto em braço articulado com bandeira da marca, copo grosso com gelo em porta-copo de cortiça, preto infinito, gobo de persiana, metal canelado, tela LED com paisagem (lago, floresta), produto da marca na mesa (DEEP CARDS).

## Tipografia (fontes próximas, gratuitas)
1. Legenda narrativa: serifa caixa alta, tracking ~0,2 em, creme com sombra, ~2,5% da altura, centro exato da tela, um trecho por plano (Cormorant Garamond Medium).
2. Palavra de impacto: grotesca condensada pesada ~15% da altura, vermelho #FD0301 ou dourado #E8C34A, resto da frase pequeno em sans fina embaixo (Anton + Archivo Light). Só no gancho e em viradas.
3. Palavra editorial: serifa display bold minúscula dourada #D1B547 (Playfair Display ExtraBold).
4. Fala no estúdio: sans fina minúscula com palavra em negrito, palavra por palavra com fade, ao lado do rosto.
- Patrocínio: logo no canto inferior esquerdo + tarja "deepinsights#008" + citação em serifa no primeiro plano.

## Regra do B-roll
Cada trecho de fala vira uma imagem literal da palavra mais concreta ("trabalho" → escrivaninha com abajur; "casamento" → casal girando; "decisões" → xadrez; "na sua vida" → dado). Gente de costas/silhueta, câmera lenta, foco raso, contraluz de entardecer ou abajur.
- ~40% do B-roll deles é cena de filme (Rocky, Creed, Interstellar, O Lobo de Wall Street, Ford vs Ferrari, Whiplash, À Procura da Felicidade, A Rede Social). Não usar no perfil do Thiago: gerar takes originais com a mesma sensação.

## Fluxo combinado
Eduardo seleciona os ângulos → placa limpa do cenário (sem pessoa, sem legenda, sem logo) → Thiago colocado no cenário → aprovação da imagem → Seedance com áudio para lip-sync → B-roll original por frase → edição 16:9 com os 4 sistemas de legenda e card de 5 s.

## Pendências
- Seleção dos ângulos no catálogo.
- ~300 reels do perfil ainda não baixados (limite do Instagram sem login).
- Definir marca/nome do podcast do Thiago para bandeira do microfone e card final.

Relacionado: [[gox-clone-thiago-missao]], [[gox-fotos-ia-realismo-cinematografico]], [[editor-vmf-escola]].
