# GOX · Institucional 16:9 · sistema de motion (v3, 28/10/2026)

Pedido do Eduardo (27/10, 21:51): criar a categoria que a GOX ainda não tem (estilo tipográfico, intros, transições e ilustrações criativas contínuas por bloco) usando os **favoritos da Motionteca** (https://claude.ai/artifact/DUA34TSmvf7ExCN5r13HbJ, banco `favs/main`) junto com os **6 criativos finais** (logo, cenário, cor, render dos carros). Desenvolver primeiro o bloco 1 e usar o mesmo sistema nos outros.

## Processo (28/10)
- **Prévia direto**, sem storyboard, a menos que o Eduardo peça storyboard. Prévia em baixa (960×540) → aprovação.
- **Qualidade oficial só no fim**: render final somente depois que todos os blocos estiverem aprovados e ligados pelas transições.
- **Sem SFX nas prévias** (13:48): os efeitos sonoros entram no final. Coleta pronta em `institucional-16x9/sfx/` (162 WAVs do Mixkit, `LEIA-ME-sfx.md`). Efeitos sintetizados em código não servem.
- Skills de motion instaladas (28/10): motionmaxxing, motion-design-lottiefiles, bang-motion. Regras do Eduardo vencem quando conflitarem.
- Geração de IA (Magnific/Higgsfield): só com custo informado e "sim" do Eduardo.

## Regra principal de texto (19:25, "os letreiros tão aparecendo igual legenda e isso tá errado")
- **Nunca transcrever a narração.** Nada de linha pequena no topo acompanhando cada palavra da fala.
- Por frase, escolher 1 a 2 **palavras-chave** e fazer delas uma composição tipográfica: grande, com peso, cor e animação próprios (letra a letra por máscara, com leve giro e desfoque na entrada), centralizada na área livre da cena.
- Palavras podem ficar atrás da pessoa (profundidade) e trocar no lugar (ex.: "mercado automotivo" → "compra e venda"; "2017" → "2025" como odômetro; "ACESSO" → *desejo* em serifada itálica → "INVESTIMENTO" dourado).
- A logo GOX entra como peça da composição (ex.: "2025" dourado + logo embaixo).

## Favoritos usados e o que cada um dá
| Favorito | O que vira regra |
|---|---|
| cgclick · ponto que vira barra de busca | Intro: logo GOX → líquido → bolinha que quica → barra de busca. |
| twoclipping, nezbuilds, AnnaCher, verbove · "uma forma, nunca corta" | Forma única: a barra cresce até virar a tela branca do resultado. |
| yankis0x · pipeline seek(t) | Todo quadro é função pura do tempo; render quadro a quadro (Playwright) + ffmpeg. |
| onewaysidewalks · tipografia gigante | Palavra-chave gigante ("Liberdade.", "DIRIGIR", "INVESTIMENTO", nomes). |
| Envato Kinetic Typography Kit | Letra a letra por máscara. |
| ArchiveExplorer · wireframe → final | A loja real nasce em linhas azuis e ganha o material real. |
| daniel_haida · filme premium fintech | Contenção: uma ideia por vez, paleta curta. |

## Regras do sistema
- **Tipografia é motion, não legenda:** letras animadas individualmente, cada bloco com fluxo tipográfico próprio. Máximo de duas linhas.
- **Minimalismo:** menos elementos, mais motion de letras.
- **Cenário/cor:** estúdio claro branco-azulado; texto #13263F, destaque #2F6FB3, dourado #A3864A só em valor/investimento; Outfit (+ Instrument Serif itálica como detalhe).
- **Marca:** logo oficial (`img/logo_dark.webp` no claro), nunca digitada. Logo vazada (X): só no fundo, branca, sem colorir.
- **Câmera:** contínua e cinematográfica; seguir texto com movimento suave (filtro gaussiano largo), nunca anda-e-para.
- **Uma coisa de cada vez;** nada troca de modelo "do nada".
- **Bloco 1:** abre com a logo GOX que derrete em líquido, vira bolinha que quica no centro e vira a barra de busca (1,3 s antes da voz); câmera 3D aproxima e acompanha a digitação, afasta para o clique; "Liberdade."; íris no estúdio; loja só em "construiu o seu modelo"; final só com letras (DIRIGIR + INVESTIMENTO viram líquido e formam a logo); transição rápida (~0,5 s) mergulhando no X da logo.
- **Transição só entre blocos**, na pausa de 1,0 s da narração (sem J-cut).
- **Reprovados:** cartão de gráfico, linha neon, holograma, moeda de dois lados, reflexo no piso, tela dividida, vista explodida, cards de interface, palavras pintadas na pista, loja logo depois do "Liberdade.", letreiro de legenda.
- **Carros:** 911 preto (placa GO-X) protagonista. Crédito CC BY 4.0 (Taycan: Mikhail Hamanovich; Range Rover Sport 2018: diw3d; BMW Série 3 2023: solid3DDD).

## Bloco 2 (apresentação)
- Narração v8 de 25,76 a 50,82 s + pausa até 51,84.
- Duas versões em teste: **fotos** (fotos oficiais recortadas no estúdio claro, 2.5D) e **takes** (Seedance 2.5 1080p no projeto Magnific "GOX Institucional 16x9 · Storyboard", ~12.800 créditos, 28/10).
- v1 reprovada (19:25) por parecer legenda; v2 só com palavras-chave.

## Prévias
`Downloads/GoX-criativos-finais/institucional-16x9/motion/` (bloco 1 até v10; bloco 2 v1/v2). Código no scratchpad da sessão (`bloco1.html`, `b2w/b2.html`, `b2w/b2v.html`).
