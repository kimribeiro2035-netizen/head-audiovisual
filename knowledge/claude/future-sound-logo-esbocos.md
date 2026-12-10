---
tags: [future-sound, marca, logo, esbocos, etapa-2, final]
criado: 2026-11-04
atualizado: 2026-11-09
---
# Logo Future Sound · Etapa 2 · Esboços (logo fechada em 05/11)

Canvas: https://claude.ai/artifact/KGQnjWQHeeWtEz7iqXvHtZ. A etapa 1 está em `claude/future-sound-logo-referencias.md`.

## DECISÃO FINAL (05/11, 07h39): logo fechada
- Mensagem do Eduardo: "Vai ser essa com o ícone".
- **Símbolo:** a gota do Eduardo (ele que criou), com o **keyframe** no lugar da bola de cima. O olho em S ficou de fora.
- **Nome:** `futuresound`, minúsculo e colado. É a opção 4 "Grotesco preto" da prancha `Tipografia7.dc.html`:
  - "future" em Plus Jakarta Sans 300 (-0.04em);
  - "sound" em **Archivo 900** (-0.07em).
  - Substitui o Plus Jakarta 800 da decisão de 04/11.
- **Cores:**
  - prata no preto (principal): degradê #FFFFFF → #C7CFD6 → #7D8A95 → #E9EDF0;
  - preto #15191C no cinza #C3C8CC;
  - branco;
  - grafite #2E363D.
  - O limão é do app, **não entra na logo**.
- **Versão pequena** (até 32 px no ícone, até 40 px no símbolo): disco cheio, um anel aberto e keyframe maior, porque a 16 px os anéis finos viravam mancha.
- **Design system:** https://claude.ai/artifact/92pqjbg9Wab2hdnebE6L9H ("Future Sound"). Tem:
  - livro da marca (versões, respiro, mínimos, o que não fazer);
  - cores da logo e do app, tamanhos mínimos;
  - prévias da logo e dos ícones;
  - os 37 arquivos.
- **Pacote entregue no chat:** `future-sound-logo.zip`, com:
  - `Logo/`: assinatura horizontal, empilhada e só o nome, nas 4 cores, em SVG com o texto em curvas;
  - `Simbolo/`: completo e pequeno;
  - `Icone-do-app/`: escuro e prata, completo e pequeno, SVG + PNG 1024, e `AppIcon-escuro.iconset` / `AppIcon-prata.iconset` para o `iconutil -c icns` no chat do Future Sound;
  - `Web-e-Premiere/`:
    - favicon (svg, 16/32/48 e apple-touch 180);
    - ícones do painel do Premiere, 23 px e @2x: normal, passar, tema claro e tema claro passar.
- **Scripts** (sessão desta conversa, `gota_tools/`):
  - `trace.py`: vetoriza;
  - `contorno.py`: nome em curvas;
  - `montar.py`: SVGs;
  - `pequeno.py`: versão pequena;
  - `exportar.js`: PNGs e iconset.
- **Falta:**
  - busca no INPI e na web por "Future Sound" antes de usar a marca em venda (registro é com advogado);
  - aplicar o rebrand no app (ícone, logo e fonte), no chat do Future Sound, com o `future-sound-rebrand.zip` e o doc `claude/future-sound-rebrand-aplicacao.md`;

## Logo animada (09/11, 00h38): "cria a animacao da logo"
- **Ideia:** quando uma gota cai na água, sobe um jato que solta uma gotinha no topo; na logo essa gotinha é o keyframe.
  1. O keyframe cai e toca a água.
  2. O disco e os anéis se abrem e o jato sobe.
  3. O jato solta o keyframe, que para no lugar.
  4. A onda que se espalha revela o "futuresound" enquanto a câmera abre do close até a assinatura.
  5. Um reflexo passa no nome.
- **Formato:** 2,6 s, 1920×1080, 60 fps, prata no preto.
- **Som:** sintetizado em código, sem IA: queda, "plic", bolhinha do keyframe, acorde de Ré com nona. -14,5 LUFS.
- **Conferência** (look.py e lint.mjs da skill motionmaxxing): G0, G2, G3 (fim parado 1,32 s) e G5 PASS. O movimento médio fica abaixo da faixa de filmes humanos, porque é uma vinheta pequena em fundo escuro.
- **Entregue no chat:**
  - `future-sound-logo-animada.mp4`;
  - `future-sound-logo-animada-alfa.mov` (ProRes 4444 com transparência, para pôr sobre vídeo);
  - `future-sound-logo-animada-fonte.zip` (HTML + scripts + NOTE.md).
- **v2 (09/11, 00h47).** O Eduardo disse sobre a v1: "o ícone tem que aparecer primeiro e depois as letras. a velocidade ficou muito rápido. não ficou dinâmico". A v2:
  - dura 4,75 s;
  - mostra o ícone sozinho, grande e no centro: o keyframe cai, o respingo abre e o keyframe volta;
  - tem um respiro curto;
  - a câmera desliza e o ícone vai para a esquerda;
  - "future" sobe letra por letra;
  - "sound" cai pesado letra por letra, com uma onda saindo do ícone e o keyframe balançando na batida;
  - tem som novo, com toques nas letras e batidas no "sound".
  - Arquivos: `future-sound-logo-animada-v2.mp4`, `-v2-alfa.mov` e `-v2-fonte.zip`. Gates G0, G2 e G3 PASS (fim parado 1,38 s).
  - **Lição:** na vinheta da logo, o ícone vem primeiro e sozinho, as letras depois, e o ritmo é de 4 a 5 s, não 2,6 s.
- **v3 (09/11, 00h57), a gota de verdade.** O Eduardo disse sobre a v2: "o efeito do ícone não tá fluido nem dinâmico. Eu quero exatamente um efeito de gota... as ondas vão formar os LEDs [letras]. Algo contínuo, dinâmico e natural."
  - **Refeita em 3D (Three.js):** uma poça de líquido prata com simulação de onda de verdade, filmada a 17°, a mesma inclinação dos anéis da logo.
    1. Um keyframe de cromo cai.
    2. O toque abre a cratera e as ondas, e o jato sobe com o perfil do respingo da logo e solta o keyframe no topo.
    3. A onda segue para a direita e **cada letra sobe do líquido quando a onda chega nela**, soltando a própria onda.
    4. A câmera abre do close até a assinatura num movimento só.
    5. No fim a água acalma, escurece e a logo vetorial aprovada aparece no mesmo lugar.
  - 5,6 s, 60 fps, som sintetizado com uma bolha por letra.
  - Arquivos: `future-sound-logo-gota-v3.mp4` e `-fonte.zip`. Sem versão transparente, porque a poça é a cena.
  - **Resultado:** o Eduardo achou "horrível" (09/11, 09h37). Tinha cara de computação gráfica barata: poça cinza, letras brancas chapadas e um fim que só troca uma imagem pela outra.
- **v4 (09/11), motion 2D limpo**, escolhido pelo Eduardo entre "referência", "gota com IA" e "2D limpo". Junta os pedidos anteriores:
  - **ícone primeiro e grande:**
    1. o keyframe cai e toca;
    2. o respingo, que é a forma exata da logo, aparece girando para fora: os dois braços da espiral se desenrolam a partir do centro, com mola;
    3. o jato sobe elástico e solta o keyframe, que gira e assenta;
  - **depois as letras:** o ícone desliza para a esquerda, uma onda prata corre pela linha de base e **cada letra salta dela como uma gota** ("future" leve, "sound" pesado e com balanço);
  - 4,6 s, 60 fps;
  - som com **uma nota por letra** (Ré pentatônico subindo no future, grave descendo no sound) e acorde quando o "d" pousa.
  - Arquivos: `future-sound-logo-animada-v4.mp4`, `-v4-alfa.mov` (transparente) e `-v4-fonte.zip`.
  - **Lições:**
    - para a marca, a animação é vetorial e limpa;
    - 3D "realista" feito em código não serve;
    - o efeito de gota vem do movimento elástico da própria forma da logo.
- **v5 (09/11, 17h36).** O Eduardo disse sobre a v4: "a animação do ícone tá ok. as letras não, elas poderiam surgir com efeito aquático".
  - **O ícone ficou igual ao da v4 (aprovado).**
  - **Letras:**
    - cada uma nasce como uma gota de líquido saindo da onda na linha de base;
    - ondula como água e se condensa na forma exata da letra;
    - deixa um anel na superfície;
    - no "sound" a gota é maior e balança mais.
  - **Como é feito:** um filtro SVG por letra (turbulência que corre, deslocamento, desfoque com limiar de alfa). Tudo volta a zero no fim, para a letra ficar exata.
  - Som da v4 mais uma bolha por letra. 5,0 s.
  - Arquivos: `future-sound-logo-animada-v5.mp4`, `-v5-alfa.mov` e `-v5-fonte.zip`.
- **v6 (09/11, 19h51).** O Eduardo disse sobre a v5: "Beleza, gostei. Só que o intervalo do ícone para as letras demora um pouco."
  - O ícone desliza logo depois do keyframe (1,2 s), arrancando rápido e pousando devagar.
  - A onda das letras já sai do ícone enquanto ele chega (1,62 s), sem a pausa.
  - 4,45 s.
  - Arquivos: `future-sound-logo-animada-v6.mp4` e `-v6-alfa.mov`. A v6 também está no design system.
- **v7 (09/11, 19h56), a atual.** O Eduardo disse: "a movimentação do ícone para a posição final não ficou suave".
  - **Causa:** a curva do deslize tinha um degrau na emenda entre a arrancada e a freada, e o ícone dava um pulo.
  - **Correção:** curva contínua (cubic-bezier 0.45, 0, 0.12, 1), de 1,15 a 2,2 s. A velocidade sobe e cai sem degrau.
  - A onda das letras começa em 1,78 s, quando o ícone já liberou a área do "future".
  - 4,6 s.
  - Arquivos: `future-sound-logo-animada-v7.mp4` e `-v7-alfa.mov`. Está no design system e no `future-sound-rebrand.zip`.
- **Rebrand para aplicar no app (09/11):** pacote `future-sound-rebrand.zip` com:
  - logo, ícone (`.iconset` e `.icns`), favicon e ícones do Premiere;
  - fontes (Plus Jakarta Sans 300–800 e Archivo 700–900, woff2 e ttf, OFL);
  - `fontes.css`, `marca.css` e LEIA-ME;
  - a animação.
  - Instruções de aplicação em `claude/future-sound-rebrand-aplicacao.md`.
  - **Fonte do app:** sai a SF Pro e entra a Plus Jakarta Sans; a Archivo fica só em títulos grandes.
- **Próximos possíveis:**
  - versão 9:16 com a assinatura empilhada;
  - versão só do símbolo para abrir o app;
  - som da biblioteca de efeitos do Future Sound no lugar do sintetizado.

## Decisão de tipografia (04/11, 20h38), depois ajustada em 05/11
- **Escolhida em 04/11:** "futuresound" no estilo **prata metálico**, a opção 2 da prancha "Tipografia · a partir das suas referências" (`Tipografia4.dc.html`).
  - A mensagem do Eduardo foi: "assim tá legal".
  - **Fonte:** Plus Jakarta Sans 300 + 800, minúsculas e coladas.
  - **Cor:** degradê prata sobre fundo preto.
- **Ajustada em 05/11:** "sound" passou para Archivo 900. Ver a decisão final no topo.
- **Ficou de lado:** Inter Tight 400 + 800 em grafite.
- **Licença:** Plus Jakarta Sans e Archivo têm licença OFL, que permite uso em logo.

## Atualização (04/11, 20h35): a gota do Eduardo
- **Pedido:** o Eduardo mandou uma logo de gota com respingo e anéis e disse que **foi ele que criou**. Pediu para trocar só a bola de cima por um **keyframe**.
- **Feito:**
  - vetorização fiel ao original, com o losango no lugar da bola;
  - a prancha "A gota do Eduardo · com keyframe".
- **Atenção, conflito entre conversas:** duas conversas trabalham no mesmo canvas.
  - Esta conversa gravou `Tipografia5.dc.html` por cima da versão da outra. A anterior está no histórico do canvas.
  - Antes de publicar, sempre reler o `canvas.json` do servidor.

## Decisões anteriores (04/11, 20h30, registradas pela outra conversa)
- **Símbolo 3A, o olho em S:** limão em cima, verde-água embaixo, keyframe num anel.
- Refinos R1 a R4 na prancha "Refino · olho em S".
- Ficou de fora na decisão final.

## Caminho até aqui
1. **Ícone em cunha:** três caminhos.
2. **Timeline:** seis símbolos.
3. **Timeline com música:** seis símbolos.
4. **Exemplo 1:** seis variações.
5. **Exemplos 2, 3 e 4:** nove variações (3A).
6. **Gota do Eduardo com keyframe:** **escolhida**.
7. **Tipografia:** sete rodadas. Escolhida a prancha 7, opção 4.
