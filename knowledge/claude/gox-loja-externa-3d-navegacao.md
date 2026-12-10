---
tags: [imobiliario, cliente/gox, projeto-3d, navegacao, retomada]
criado: 2026-11-10
atualizado: 2026-11-10
fonte: claude-project-vmf
---

# GoX Loja Externa 3D — navegação livre

A página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg) ganhou na versão 21, em 10/11/2026, uma navegação livre, para o diretor de fotografia entrar no cenário e procurar os ângulos. Antes, a câmera só girava em volta de um ponto preso na loja e todo o resto era feito pelos botões das vistas.

Volta para [[gox-loja-externa-3d-como-foi-feito]] · layout e fotos dos carros: [[gox-loja-3d-layout-domus]] · modo Fotos: [[gox-loja-externa-3d-fotos]].

## 1. O pedido

Eduardo, 10/11/2026, 15h42 (por voz): "eu preciso de uma navegação nesse mapa mais fluida para o diretor de fotografia poder entrar nesse cenário aqui, poder ver os ângulos, esses cenários que podem ser executados [...] A única movimentação que eu posso ter aqui é com um pivô fixado na loja e eu não consigo movimentar em nada [...] eu quero uma movimentação mais fluida para ter mais liberdade."

## 2. Como se usa

### A vista de sempre ficou solta

| Gesto | O que faz |
|---|---|
| Arrastar | Gira em volta do ponto, como antes |
| Roda do mouse | Aproxima de onde está o mouse, e o ponto de giro vai junto. Perto do ponto, a roda continua andando para a frente em vez de travar |
| Botão direito, Shift + arrastar ou dois dedos | Arrastam o terreno no plano do chão |
| W A S D ou setas | Andam com a câmera e o ponto juntos. Shift corre |
| Q e E | Giram em volta do ponto |
| Dois cliques ou dois toques | A câmera vai até o ponto clicado, que vira o centro do giro |

O ponto de giro não sai de 260 m em volta do terreno. Os botões das vistas continuam iguais e servem de ponto de partida.

### Andar livre

É o botão verde **Andar livre**, o primeiro da barra de vistas. O endereço terminado em `#andar` já abre andando a pé, e `#drone` abre de drone. **Sair · Esc** volta à vista de sempre no lugar em que a câmera estava.

- **A pé.** O olho fica a 1,60 m do chão. O chão é procurado debaixo da câmera, então ela sobe meio-fio e degrau (até 60 cm de uma vez) e acompanha o piso da loja e dos showrooms. Não há colisão: atravessa parede, carro e tronco.
- **Drone.** Voa a qualquer altura até 220 m, atravessa parede e só não fura o chão nem os telhados por cima (fica a 30 cm deles). A velocidade cresce com a altura: 3 m/s perto do chão e até 30 m/s no alto. Ao passar de A pé para Drone, a câmera sobe 2,5 m. Ao passar de Drone para A pé, ela pousa: perto do chão, no piso de baixo; do alto, no térreo daquele ponto.
- **Onde se entra.** Vindo de uma vista do alto (Terreno, Entorno, Implantação), a câmera desce na entrada do pátio, a uns 20 m da loja, de frente para a fachada com o letreiro e a torre. Vindo de uma vista mais baixa, desce a 40% do caminho entre o ponto olhado e a câmera (de 6 a 25 m do ponto), virada para ele, e dá um passo para longe se cair colada numa parede.
- **Lente.** 16, 24, 35, 50 e 85 mm, num sensor full frame (36 × 24 mm), com o lado maior do quadro no lado maior do sensor, a mesma conta do modo Fotos. A troca de lente é suave.
- **Quadro.** Tela, 16:9, 9:16 ou 2,39:1. Com quadro, a lente vale para ele, e o que sobra da tela fica escurecido.
- **Mapa.** A planta do terreno e das ruas em volta (x de −48 a 62 m, z de −85 a 68 m), desenhada uma vez, com o ponto da câmera e o cone do que ela vê. Clicar no mapa leva até lá. Vem ligado no computador e desligado no celular (o botão Mapa liga).
- **No celular e no tablet**, um controle redondo à esquerda anda (quanto mais longe do centro, mais rápido), dois botões à direita sobem e descem e a pinça avança e recua. Arrastar o resto da tela olha em volta.
- Enquanto se anda, somem a marca, a linha do tempo, a barra de vistas, os nomes das áreas e dos ambientes. O painel Vista e camadas continua: dá para ligar a noite, o trânsito, o telhado e o resto andando.

| Tecla ou gesto | A pé | Drone |
|---|---|---|
| Arrastar | Olha em volta | Olha em volta |
| W A S D | Anda (2,2 m/s) | Voa |
| ← → | Vira | Vira |
| ↑ ↓ | Anda para a frente e para trás | Voa para a frente e para trás |
| Q e E (ou Page Down e Page Up) | Abaixam e levantam o olho (de 0,30 a 2,60 m) | Descem e sobem |
| Shift | Corre (3 vezes mais rápido) | Acelera |
| Roda | Anda 1 m para a frente a cada clique da roda | Avança para onde a câmera olha |
| 1 a 5 | Trocam a lente (16 a 85 mm) | O mesmo |
| Dois cliques | Vai até o ponto: pisa nele se é chão, para 1,2 m antes de parede ou carro | Chega a 3 m do ponto, olhando para ele |
| Esc | Sai | Sai |

## 3. Como funciona

Tudo está no bloco **ANDAR LIVRE** do código, logo antes do bloco **LOOP**. O objeto `WALK` é declarado no começo do código, ao lado de `FOTO`, para os eventos de ponteiro já poderem perguntar se o modo está ligado.

- **Órbita.** `controls.zoomToCursor = true`, `controls.screenSpacePanning = false` (arrasto no plano do chão), `minDistance` de 0,8 m e o ponto de giro limitado a 260 m de (2; 0; −8) por `controls.cursor` e `maxTargetRadius`. As teclas da órbita estão em `orbitKeys`, chamada no laço antes de `controls.update()`.
- **Pose.** O andar livre não usa os controles de órbita. A câmera é posta por `yaw` e `pitch` (ordem YXZ): `yaw` maior vira para a esquerda e `pitch` maior olha para cima. O ponto de giro fica sempre 8 m à frente, para a saída continuar de onde se estava. Arrastar mexe no alvo do olhar, e o olhar chega nele em uns 50 ms. Andar tem arranque e parada macios.
- **Chão.** `floorAt(x, z, y)` lança um raio para baixo contra as malhas opacas à vista (a lista `solid`, sem os carros) e guarda a resposta por célula de 25 cm (2 m para o drone no alto). A pé, o raio sai de 60 cm acima do piso atual: é o que deixa subir degrau sem pular para a laje de cima. Um raio custa uns 3,7 ms no navegador de teste; com as células, é um raio por passo, não por quadro.
- **Saída.** O novo ponto de giro é o que está no meio da tela, baixado o bastante para ficar abaixo da câmera, porque a vista de sempre não passa por baixo do ponto (ângulo máximo de 89,5°).
- **Inércia guardada.** Os controles de órbita guardam o que sobrou de um arrasto ou da roda e aplicam no próximo `update()`. Sem zerar isso na entrada (`wkFlushOrbit`), a câmera dava um tranco de meio metro ao sair do andar livre.
- **Mapa.** `wkMapDraw` desenha a cena de cima com câmera ortográfica (sem trânsito, sem o carro da pista, sem névoa), do mesmo jeito que o mapa do modo Fotos. De noite a planta sai escura e é refeita quando a noite muda. O painel de camadas encolhe para não cobrir o mapa.
- **Plano de corte.** A pé, o plano próximo da câmera fica em 10 cm; de drone, cresce com a altura.
- **Quem desliga quem.** Vistas, Carros, Seguir um carro e Fotos fecham o andar livre antes de começar, e o andar livre fecha o seguir carro e o modo Fotos.
- **Teste.** `window.__gox.walk` é o próprio `WALK` (`open`, `close`, `setKind`, `step`). Também entraram `controls` e `camPose()`.

## 4. Como foi montado e testado

A pasta de montagem das versões 17 a 20 (`edit_v17.py` a `edit_v21.py` e `build.py`) não ficou guardada no chat. A versão 21 foi feita em cima da página lida do ar (versão 20), que é o código completo. As partes e os roteiros desta versão ficaram em `gox-loja-externa-3d-v21-navegacao-fonte.zip`, nas saídas do chat:

- `edit_nav.py` aplica as trocas na página da versão 20, conferindo que cada trecho original aparece uma vez só. O código novo vem de `parts/walk.css`, `parts/walk.html` e `parts/walk.js`. A página sai sem o esqueleto (doctype, head, body), que o Artifact põe ao publicar.
- `tools/mk_test.py` monta a página de teste com o three.js local. Com `--sem-blur` tira o desfoque do vidro: no navegador sem placa de vídeo, ele toma quase todo o tempo do quadro (o desenho da cena leva de 8 a 38 ms, e o quadro inteiro chegava a 2,8 s).
- `tools/t_walk.py <largura> <altura> [abc]`: (a) a vista de sempre, (b) o andar livre, (c) as vistas, o seguir carro, o modo Fotos e a vista Carros. Os movimentos são conferidos passo a passo, chamando `WALK.step` a 60 quadros por segundo sem desenhar, porque o navegador de teste desenha um quadro a cada 1 a 3 s.

Passou sem falha em 1280 × 800 (computador) e em 390 × 844 com toque (celular): roda, arrasto do terreno, W A S D e Q E na órbita, dois cliques, olho a 1,60 m, 3,3 m em 1,5 s a pé, 6,3 m em 1 s correndo, lente, quadro 9:16, drone sobe e não fura o chão, clique no mapa, dentro da loja no piso, saída sem tranco e sem erro no console. Os endereços `#andar` e `#drone` também. O painel, o mapa, as camadas, o controle e os botões não se sobrepõem em 1024 × 700, 1024 × 768 com toque e 390 × 844.

**Não conferido:** aparelho com placa de vídeo (a fluidez de verdade, a 60 quadros por segundo) e celular de verdade. O desfoque do vidro sobre a cena andando pode pesar em celular fraco.

## 5. Próximos passos possíveis

- Guardar os ângulos achados (posição, lente e quadro) numa lista com nome, gravada no banco da página para a equipe ver, com botão para voltar a cada um.
- Baixar a imagem do quadro que está na tela.
- Colisão com paredes no modo a pé, se o diretor preferir não atravessar.

## Relacionadas
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-3d-layout-domus]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-loja-externa-3d-carros]]
- [[gox-loja-ficha-do-projeto]]
