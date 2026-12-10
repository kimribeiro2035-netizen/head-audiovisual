# Luna · gatos subindo na mesa (26/11/2026)

Pedido do Luiz: animar o logo e os agentes como um gato de verdade subindo numa mesa para ajudar no trabalho. O logo é a cabeça do gato com as patinhas apoiadas na borda.

## Como foi feito
- **Modelo:** Seedance 2.5 no Magnific, 4 s, quadrado, sem som. Teste da Luna em 1080p e depois os 9 em 4K.
- **Quadros:**
  - Quadro inicial: o fundo do próprio ícone, vazio. Foi montado ajustando o degradê do fundo a partir da borda do ícone.
  - Quadro final: o ícone como está hoje.
  - A borda de baixo do ícone faz o papel da mesa.
- **Por que no fundo do ícone e não no branco:** o vídeo já sai pronto para o quadrado arredondado. O branco pediria recorte, e o recorte comeria as partes brancas dos gatos.
- **Movimento:** as orelhas aparecem na borda, uma pata agarra a borda, depois a outra, o gato sobe com um pulinho e assenta na pose do ícone.
- **Prompt base:** ícone 3D, câmera travada, fundo igual ao do quadro inicial, nada além do gato. Uma linha por gato descreve cor, olhos e acessórios.

## Luna grande do fim (mesmo dia, 21h50)
- **Geração:** Seedance 2.5 em 1080p, com fundo azul de recorte (#0047FF).
  - Quadro inicial: só o azul.
  - Quadro final: a Luna espiando (`c-luna_espia.webp`), cortada na linha da mesa (91,5%).
- **Recorte:** o azul foi tirado por cor e o reflexo azul das bordas do pelo foi limpo (`espia_sprite.py`).
- **No site:** a Luna sobe quando a seção aparece. No último quadro, as patas de cima da beirada voltam a passar da linha.

## Arquivos
- **Mestres em 4K:** biblioteca pessoal do Magnific. Ids, de 0 a 8 (Luna, Pipa, Theo, Lola, Bento, Fred, Mia, Tom, Zeca):
  - 0 Luna: LwtkjbKswO
  - 1 Pipa: xS85rqWjfW
  - 2 Theo: ov3pBDf829
  - 3 Lola: LwtkjK1swO
  - 4 Bento: 9ZbJ4JQNYZ
  - 5 Fred: KLdF5Hwkqp
  - 6 Mia: s7m1LrKl8e
  - 7 Tom: vQz8htSa47
  - 8 Zeca: s7m1Lxkl8e
- **Luna grande (1080p, fundo azul):** jUI1OGWLD0.
- **No site:** folhas de quadros (sprites), não vídeo. O iPhone em modo de pouca bateria bloqueia vídeo automático e os gatos não apareciam.
  - Ícones: `assets/cats/sobe-N.webp`, 38 quadros de 160 px a 10 qps, de 60 a 80 KB.
  - Logo: `logo-0.webp`, 68 px, 30 KB.
  - Luna grande: `assets/marca/luna-sobe.webp`, 38 quadros de 420 px com transparência, 380 KB, carregada só perto do fim da página.
  - A animação é CSS (`steps`); o arquivo é baixado e decodificado antes de começar.
  - Script das folhas: `gato-mesa/sprite.py`.

## No site (luna-site-d7km.onrender.com)
- **Fileira do topo (Pipa, Bento, Luna, Mia, Tom):** cada ícone entra quando a Luna chama o time e o gato dele sobe na mesa.
  - Também sobe quando a fileira aparece na tela, se a abertura foi interrompida.
  - Um toque no ícone faz o gato subir de novo.
- **Logo da barra:** a Luna sobe dentro do ícone ao abrir a página. Só no tema claro; para o escuro falta gerar uma versão com o fundo do ícone escuro.
- **Fim da página:** a Luna grande sobe na beirada da mesa.
- **Quem tem "reduzir movimento" ligado:** vê os ícones parados.

## Créditos usados
- Teste da Luna em 1080p: 3.160.
- 9 gatos em 4K: 63.360.
- Luna grande em 1080p: 3.160.
