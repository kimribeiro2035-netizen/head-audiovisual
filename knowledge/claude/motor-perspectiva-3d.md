# Motor Perspectiva 3D (03/12/2026, 23h–01h)

Pedido do Luiz (23h25): "Estilo de vídeo com composição de letras em perspectiva 3D", com uma referência de 40 s (9:16, reel de terceiro). Escolhas dele: **motor + skill**, testar com **vídeo de banco** agora.

## O que a referência tem (medido)
- Cortes em 4,4 · 8,7 · 9,63 · 10,7 · 13,73 · 18,6 · 24,07 · 26,6 s.
- Efeitos: palavra em arco 3D em volta da pessoa (branco, com o complemento em vermelho); palavras empilhadas em perspectiva com profundidade ("Antes / de / te"); frase deitada num plano com digitação (Open Sans pesada) e frase fina (estilo Helvetica condensada); cartões de vidro com borda clara grossa presos ao ambiente; directs escuros descendo sobre o prédio; imagem colada na fachada; legenda amarela palavra por palavra.
- Cores: vermelho #D60705, legenda #ECA211 (Figtree 800, ~60 px, a 73,5% da altura).

## Como o motor funciona
- `rastreio.py`: pontos do fundo (fora da máscara da pessoa) por fluxo óptico Lucas-Kanade com checagem ida e volta; homografia RANSAC entre quadros, encadeada (quadro 0 → quadro t), suavizada em janela de 5. Regiões próprias para painel.
- `motor3d.js`: cena three.js com câmera fixa (FOV 40). A homografia entra no vertex shader de cada objeto (perspectiva correta). Camadas: fundo → objetos `atras` → pessoa (vídeo × máscara) → objetos da frente → legenda.
- `x`,`y` = onde o elemento aparece na tela; `z` muda só a perspectiva (o grupo é escalado por (D−z)/D).
- `paralaxe` mistura identidade e homografia (0 preso na tela, 1 preso no fundo).
- **Composição legível automática** (`analisar`): para cada elemento, no fim da entrada, no meio e no último quadro, mede quanto está dentro da tela, quanto a pessoa cobre (se atrás) e quanto cobre do rosto (se na frente). Atrás e coberto acima de 30% → vem para a frente sozinho. O relatório sai no terminal.
- Som: pop por palavra empilhada, sopro no arco e nos cartões, teclado na digitação, blip de vidro nas notificações, sopro no corte; voz das cenas; total −14 LUFS (só efeitos: −16).
- Velocidade: ~0,27 s por quadro em 1080×1920 (SwiftShader), recorte ~30 s e rastreio ~5 s por trecho de 5 s na primeira vez.

## Onde está
- Skill `motor-perspectiva-3d` com o motor dentro (`motor/`), entregue como `motor-perspectiva-3d.skill` no chat "head audiovisual".
- No Mac: `Luna Projetos/_motores-finais/motor-perspectiva-3d.zip` e a skill copiada em `1 Conteúdo Instagram/skills/`, `2 Publicidade/motion/skills/`, `6 Videomaker do Futuro/pacote-dominio-vmf/02-vmf-edicao-e-pos/skills/` e `03-vmf-motion-e-3d/skills/`.
- Código também em `claude/motor-perspectiva-3d/` (rastreio, som, LEIA-ME).
- Teste: `planos/teste-banco.json` com Mixkit 34487 (mulher andando com gimbal), 2 cenas de 4,8 s.

## Lições
- Com a pessoa em close, quase tudo que fica "atrás" some: compor no espaço livre (céu, laterais) e deixar a análise trazer para a frente o que passar de 30%.
- A câmera anda e leva os elementos: o primeiro teste jogou a frase e o cartão para fora da tela. Daí o `tela %` e a `paralaxe`.
- Arco só fica dramático com `z` positivo (perto da lente), raio grande e `giro` negativo; o centro da palavra é a origem (x,y).

## Limites e próximos passos
- Sem borrão de movimento; cartão só com imagem (sem vídeo dentro).
- Rastreio 2.5D: fundo muito próximo com paralaxe forte pede `paralaxe` < 1.
- Rodar com o bruto real do Luiz e ajustar grade, tamanhos e o relatório de rosto (hoje conta cabelo como rosto).
- Skills ainda a ligar nos agentes no app Luna (a tela do Mac estava bloqueada).
