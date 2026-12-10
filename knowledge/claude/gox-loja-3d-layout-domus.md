# GoX Loja 3D no layout Domus

Prévia de como a ferramenta do terreno (GoX Loja Externa 3D) ficaria com o layout do painel Domus, que o Eduardo mandou em 30/10/2026. Cores do Domus (bege, vidro e verde), sem o design system da GO-X.

- Canvas: https://claude.ai/artifact/XgcNi9Sn32wTRt1VP9pjkt
- Pranchetas: Painel do terreno (1440 × 1000), Seguindo um carro (1440 × 900), Capa no monitor (1080 × 1350) e Celular (390 × 844).
- Cada prancheta tem a cor de destaque como opção: verde #b4e08a (padrão), amarelo #f2c318, azul #9fd0ff ou creme #f1ece6.

## Imagens

Todas saem do próprio projeto, renderizadas no Blender (Cycles, no processador). Só a maquete passou depois pelo Magnific, com o ok do Eduardo (180 créditos).

| Imagem | De onde vem | Tamanho |
|---|---|---|
| Maquete do terreno (herói do painel e do celular) | Cena exportada da página de teste (`window.__gox.glb` com os carros parados), renderizada no Cycles e passada no Magnific | 3232 × 1616, WebP com fundo transparente |
| Seguindo um carro | Mesma cena, com o Macan da biblioteca na pose do trânsito aos 10 s | 2000 × 1250, WebP |
| 9 carros (Purosangue, Taycan, 718 Spyder RS, Macan, Grand Commander, SF90, GT3 RS, R8 GT, 911 Carrera S) | GLB da biblioteca (`frota/saida2/<id>.glb`) com a cor da frota | 1000 × 625, WebP com fundo transparente |

### Carros: foto de estúdio

- **Câmera.** 3/4 de frente, 42° a partir da frente para o lado direito, 12° de altura, lente de 70 mm. O carro ocupa uns 80% da largura do quadro.
- **Luz.** Céu escuro até uns 25° de altura e claro só no alto, para o teto e as laterais refletirem escuro e a luz desenhar só a linha do ombro e o capô. Caixa de luz de 7,5 × 3,6 m a 6,5 m de altura, faixa de 11 × 1,3 m do lado da câmera, faixa de 1,2 × 5 m na frente e contra-luz alta atrás.
- **Cor.** Transformada de cor *Khronos PBR Neutral*. Com a AgX, o amarelo do 911 saía creme. A pintura usa a cor da frota (`cor` no `.json` do carro) com verniz.
- **Vidro.** Lâmina fina: reflexo pelo Fresnel e o resto passa reto, escurecido. Material com alfa de cor zero no glTF continua invisível: o importador do Blender ignora esse alfa quando há textura.
- **GT3 RS.** O para-brisa tem duas camadas de vidro no mesmo lugar (`glass_4` e `glass_5`); no Cycles elas brigam e saem manchas brancas. A `glass_5` fica escondida (`--sem glass_5`).
- **Sombra em duas passadas.** O chão que só recebe sombra deixa um véu no quadro inteiro, que corta na borda da imagem. Por isso: uma passada só com o carro e outra só com a sombra, em meia resolução (o carro some da câmera mas continua fazendo sombra). A montagem esmaece a sombra longe do carro e zera nas bordas.
- **Taycan.** As normais do arquivo têm um vinco na porta. Foram refeitas com quina em 32°.

### Maquete do terreno

- Mesma câmera do herói da página: posição (151,95; 114,34; −125,65), alvo (2; 0; −8,5), campo de visão vertical de 19°. Por isso os pinos do painel continuam no lugar.
- Recorte na caixa x de −22 a 24 e z de −55 a 39 (coordenadas da página). A cidade sai: casas, telhados, árvores e postes da rua, o campo e os taludes. Ruas e calçadas ficam.
- Base de 1,4 m na cor #ece5dc, com o topo em −0,075 m, logo abaixo da rua de fora (que fica em −0,05).
- Sol na direção da página (0,58; 0,50; 0,64), força 4,5, com 1,6° de abertura para a sombra ficar macia.
- Luz de teto dentro da loja e dos dois showrooms. A loja usa o piso de tábuas e o carpete do 2º pavimento; os showrooms usam o piso de cada prédio.
- Renderizado em 3000 × 1875 e recortado no mesmo retângulo do herói antigo, escalado.
- **Vidro da vitrine.** O nó Fresnel do Blender inverte o índice quando o raio bate na face de trás e dá reflexão total acima de 42°. A vitrine vista de cima virava espelho escuro, e o Eduardo apontou: "os vidros escuros não são assim". O vidro agora usa reflexo de Schlick com |N·I| (igual dos dois lados), passa 92% da luz e a loja fica acesa por dentro (luz de teto com força 1,8× a do primeiro render). A vitrine do térreo mostra o 911 e o piso de madeira; a faixa de janelas do 2º pavimento fica acesa.
- **Passagem no Magnific (30/10).** Maquete sobre o bege do layout, reduzida para 1617 px, no upscale criativo de 2x: `FilmAndPhotography`, criatividade 2, semelhança 4, HDR 1, fractalidade −1, motor *sharpy*, prompt de fotografia aérea com a lista do que tem na cena e "keep the GOX lettering exactly", sem as palavras do vocabulário de computação gráfica. Depois, a cor do Magnific entra só onde a maquete é sólida; fora dela volta o pixel original com transparência, e a sombra continua macia sobre qualquer fundo. O letreiro GOX e o X da torre ficaram certos.

### Seguindo um carro

- Pose tirada da página no instante 10 s: o Macan (`cli`) e a câmera 7,6 m atrás e 2,5 m acima, olhando 7 m à frente, com campo de visão de 50°.
- Os carros parados a até 60 m da câmera trocam o modelo leve pelo detalhado da biblioteca. Entre versões do mesmo carro (Range Rover Sport 2016 ou 2018), vence a do tamanho certo.
- O carro seguido anda com a lanterna acesa: peças vermelhas na traseira entre 0,6 e 1,05 m de altura viram luz (força 18). A luz de freio de cima e os refletores do para-choque ficam apagados. Pedido do Eduardo em 30/10: "o farol traseiro nem tá ligado".

## Armadilhas

- No Playwright, `wait_for_function` com uma expressão que dá uma função **chama a função** em vez de testar se ela existe. Usar `typeof (...) === 'function'`.
- `pgrep -f` com o nome do script também acha o próprio comando que está rodando. Para pausar um render, filtrar pelo nome do processo (`python`).
- O herói em tamanho grande foi morto por falta de memória enquanto outro render rodava junto. Render grande, sempre sozinho.
- O Eduardo mexe no canvas pelo editor (tamanho das pranchetas, posição dos cartões). Antes de publicar, ler os arquivos publicados e aplicar a troca em cima deles, nunca em cópia antiga.

## Na ferramenta de verdade (31/10)

O Eduardo aprovou a prévia ("PODE FAZER") e o layout passou para a página GoX Loja Externa 3D: https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg. A versão 19 trocou a interface; a 20 trouxe as fotos de estúdio de todos os carros.

- **Só a interface mudou.** O modelo 3D, os carros, o trânsito, as vistas e o modo Fotos funcionam como antes. As classes e os ids são os mesmos, então o código da página não precisou mudar, só a folha de estilo e quatro trechos.
- **Camada `edit_v21.py`**, rodada depois da 20: troca a folha inteira de `parts/head.html` pela de `parts_v21/domus.css`. A fonte Michroma continua carregada porque o letreiro 3D da loja é desenhado com ela.
- **O que entrou de novo:** selo verde com o X da GOX e "Loja 3D" na marca, título "Vista e camadas", a foto do carro na faixa da vista Carros e o painel de seguir carro no desenho do canvas. Em cima ficam os trajetos, a câmera e "Sair · Esc"; embaixo, o cartão do trajeto, o velocímetro redondo (arco cheio em 60 km/h) e o cartão escuro com a foto, o nome e o crédito do modelo.
- **Fotos dos carros:** `fotos/<id>.webp`, publicadas junto da página, na mesma receita da foto de estúdio acima (1000 × 625, uns 55 KB cada, 1,9 MB as 34). São os 31 modelos da biblioteca mais 3 variações de cor, porque o carro seguido aparece na cor em que anda na cena: o 911 azul da pista, o 911 laranja da entrega e o Roadster vermelho da recarga. Sem a foto, o espaço dela some e o resto do cartão fica igual.
- **Teste antes de publicar:** a regressão completa (computador, celular, sem o arquivo do carro e aberta do disco) passou sem erros, e cada trajeto do seguir carro mostrou a foto certa.
- **Cores:** verde #b4e08a de destaque, vidro morno (marrom translúcido com desfoque), pílula branca para o que está ligado, fonte Outfit.
