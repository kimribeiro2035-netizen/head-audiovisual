# GOX City · o jogo estilo GTA da loja GoX

Página: artifact **GOX City** (dono: o chat do GOX Loja 3D). Versão para rodar fora do Claude: `gox-city.zip` (index.html + pastas `modelos`, `modelos-hd` e `personagem`; abre com dois cliques, precisa de internet na primeira vez para o three.js).

Pedido de 16/11/2026: "o mapa da gox não tá completo, usa essa chat e crie um jogo estilo gta", depois: carros refinados da Garagem do Altera, controle de PlayStation, escolha de modo PC ou Celular, história com missões, faróis e freio que respondem, e a versão em HTML.

## O que é

- **Mapa:** o do chat IMOBILIARIO - VFX (GoX Loja Externa 3D, V21): loja, lote, eletroposto, dois showrooms, anel da pista, avenida, MGC-356 com o viaduto, o laço, a alça, a R. Musas, as casas e 147 carros de trânsito. O código da página dele é a base; o jogo entra por remendos (`src/p0*.py`) e pelas partes `src/g*.js`.
- **Carros:** os 20 do GOX Loja 3D com licença CC BY e CC BY-SA (os NC ficaram de fora e as vagas deles receberam outro carro). Trânsito e vagas na versão leve (`modelos/frota-lo.js`, feita por `tools/gt/frota2.mjs` a partir dos modelos da V25, uns 5 mil triângulos cada). De perto, a versão HD da biblioteca do Altera Garage (`modelos-hd/<id>-l.js` nas vagas e no trânsito perto da câmera; `modelos-hd/<id>.js` no carro que se dirige, no computador). Mais o 911 Carrera S do cliente (3DExport).
- **Refinamento da Garagem do Altera:** o código de rodas (`findWheels`, de `src/rig.js`) e de luzes (`buildLamps`/`setLamps`, de `src/lamps.js`) do Altera Garage v0.9.3 foi copiado para `src/g3b_garage.js`. Rodas achadas em 19 dos 20 carros (o Range Rover Sport 2018 não, o pneu vem numa malha só); giram com o que o carro anda e as da frente esterçam. Ajuste de luz por carro (`lights` do `models/index.json` do Altera) em `GLUZ`.
- **Personagem:** Business_Male_06 do Microsoft Rocketbox (MIT), o mesmo da V25/V26. O assinante é a mesma figura, com a camisa tingida de azul-claro no shader.

## História: "Primeiro dia"

Léo começa como consultor de entregas da loja GoX. Abertura em cinema (4 planos, faixas pretas, pode pular), depois cada capítulo chega por ligação, com as falas embaixo e o nome de quem fala:

| Cap. | Missão | Quem passa | O que faz |
|---|---|---|---|
| 1 | Primeiro assinante | Marcos, gerente (M) | Tirar o 911 laranja do showroom da avenida e levar até a área de entrega, atrás da loja; o assinante vai até o carro |
| 2 | Sem carga | Jorge, eletroposto (J) | Buscar um Tesla sem carga no terreno vizinho e deixar na 3ª baia até a carga completar |
| 3 | Volta de reconhecimento | Bruno, pista (B) | Uma volta no anel, anti-horário, contra o relógio (recorde guardado) |
| 4 | Conheça o bairro | Marcos (M) | Rota com 7 pontos: avenida, MGC-356, alça e volta ao portão |
| 5 | Desafio do anel | Bruno (B) | Três voltas contra o 911 azul do Bruno (ele larga 8 m atrás, aperta quando o Léo abre vantagem); perdendo, dá para tentar de novo |

Final: anoitece, o Marcos liga ("Bem-vindo à GOX") e entra a faixa "Fim do primeiro dia". Depois disso a cidade fica livre, com as missões para jogar de novo e os 12 ícones GOX escondidos. Progresso, pontos, recordes e ícones ficam no navegador (localStorage); "Recomeçar a história" está na pausa.

## Controles

- **Teclado e mouse:** W A S D, Shift corre, Espaço pula ou puxa o freio de mão, E entra e sai, L faróis, Z e X setas (as duas: alerta), H buzina, R desvira, V câmera, M mapa, N dia e noite, Esc pausa.
- **Controle (PlayStation primeiro, qualquer um no padrão standard):** analógico esquerdo anda e esterça, direito gira a câmera, R2 acelera, L2 freia e dá ré, R1 freio de mão, △ entra e sai, ✕ corre, □ pula, ↑ faróis, ← → setas, L3 buzina, R3 olha para trás, Options pausa, ↓ mapa. Os avisos da tela mostram os botões do aparelho usado por último. Vibra nas batidas. Na página dentro do Claude o controle depende do que o quadro do visualizador deixa; no HTML baixado funciona sempre.
- **Celular:** escolhido na abertura (PC ou Celular); controle na tela, arrastar para olhar, botões Entrar, Pular ou Freio, Correr ou Câmera.

## O carro responde

Faróis acesos sozinhos à noite e na mão; luz de freio ao frear; luz de ré; setas que piscam com som e desligam sozinhas depois da curva; alerta; buzina; à noite, no computador, um facho de luz de verdade (SpotLight) à frente. O carro mergulha na freada e agacha na arrancada. Indicadores no painel: setas, farol e freio de mão.

## Código

Pasta de trabalho desta sessão: `/home/claude/gta` (não é o cofre).

- `ext/ext-v21.html`: cópia da página do mapa (só leitura).
- `build.py`: monta `site/index.html` (documento completo) e `site/test.html` (three e three-mesh-bvh locais). Remendos em `src/p01_base.py` (título, importmap com `three-mesh-bvh@0.7.8`, CSS e HTML do jogo), `p02_frota.py` (frota licenciada, HD de perto), `p03_loop.py` (laço, câmera, `still`), `p04_traffic.py` (trânsito que segura, carros HD no trânsito).
- `src/g1_core.js` colisão (malha única com BVH, ~63 mil triângulos), `g2_hero.js` personagem, `g3_car.js` física de fliperama e HD, `g3b_garage.js` código do Altera, `g3c_rig.js` rodas, luzes e trânsito HD, `g4_world.js` trânsito, entrar e sair, marcas, ícones e missões, `g5_hud.js` radar, mapa, som, entrada e pausa, `g7_pad.js` controle, `g8_story.js` falas, ligações, abertura, capítulos, corrida e final, `g6_main.js` câmera, passo do jogo e abertura da página.
- `tools/assets.py` gera os scripts dos arquivos grandes (o HD e o personagem vão como `window.__goxHd[...]` e `window.__goxHero`, para abrir também direto do disco); `tools/pacote.py` monta o zip.
- Testes em `test/` (Playwright com Chromium e SwiftShader): `s4` andar e dirigir, `s6` trânsito e tomar carro, `s12` piloto automático em 9 percursos, `s15` rodas e luzes dos 20 carros, `s17`/`s18`/`s20` abertura, controle simulado, a história inteira e o final, `s19` o pacote aberto por `file://`.

## Limites conhecidos

- Os personagens da história falam por ligação; só o assinante aparece em pessoa (o arquivo de personagem é um só).
- Os carros dentro da loja (o 911 amarelo e a SF90) não saem: a loja não tem portão. O showroom da avenida tem.
- Sem pedestres andando pela cidade, além do assinante.
- A página traz do mapa uma chamada à capacidade `downloads` (ferramenta de fotos), que o jogo não usa e não está declarada.
