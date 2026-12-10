# Luna · motion "gatinhos montando o site" (27/11/2026)

Pedido: animação da ferramenta Luna montando um site animado, como na referência (reel de editor com free transform: imagem entra puxada pelo canto em perspectiva, caixas com alças e cursores, a peça vive e é desmontada ao contrário). Contexto do chat "squad conteúdos" (site, gatos, vidro, serifa).

## Entrega
`luna-gatinhos-montando-site.mp4`: 1080×1350 (4:5, mesmo formato da referência), 13,4 s, 30 qps, H.264 14 Mbps, com som. Enviado no chat.

## Roteiro (o que acontece)
1. 0–0,9 s: a Luna aparece com "chamando o time"; o cartão de vidro "Você pediu · A página da padaria" se escreve.
2. 0,9–2,1 s: a Luna puxa a janela do navegador pelo canto (free transform em perspectiva, como a referência). O balão vira "4 gatos montando o site".
3. 2,1–5,3 s: o time sai dela em leque, com as camadas da página explodidas em profundidade e a câmera orbitando. Pipa escreve o título "Pão quentinho às 7h." letra por letra; Bento escreve o texto e monta o topo; Mia monta o botão com um toque e o pão 3D cai do alto; Tom puxa os três cards pelo canto e põe o rodapé. Caixas de seleção verdes com etiquetas (Topo, Título, Texto, Botão, Imagem 3D, Card, Rodapé), como no demo do site.
4. 5,3–6 s: as camadas assentam no plano com flash e varredura de luz.
5. 6–8,6 s: a Luna testa "Fazer pedido" (aviso "Pedido recebido"), aparece "A Luna quer · Publicar a página nova", o cursor "Você" aprova, o endereço vira padariadobairro.com.br e entra a pílula "No ar".
6. 8,6–10 s: desmontagem rápida, como a referência: cards saem, título apagado, pão sobe, janela puxada pelo canto até sumir.
7. 10–13,4 s: fim com o ícone, "Gatinhos ao vivo", "Peça uma página em palavras e veja os *gatinhos* montarem ao vivo." (copy do site) e "Baixar grátis · lunathecat.com"; os gatos em volta e a Luna clicando no botão.

## Técnica
- Cena em HTML/CSS 3D (perspectiva, camadas com profundidade), linha do tempo GSAP pausada com `seek(t)`, cursores posicionados pela projeção real dos elementos na tela.
- Pão modelado em three.js (esfera deformada com ruído, corte em cruz com orelhas, cor por vértice, luz quente e contraluz verde da Luna).
- Efeitos: profundidade de campo nos cartões fora de foco, varredura de luz, flash no assentamento, tremor de câmera no impacto, grão de filme, vinheta, borrão de movimento (render a 120 qps, média de 3 quadros).
- Som sintetizado no código (cliques, digitação, whoosh, impacto, sinos e um pad leve). Trocar pela trilha da sala de som se for anúncio.
- Assets do site no ar (cat-0/1/4/6/7/9, ícone, aurora escura, grão, Inter, Fraunces, Newsreader, Plex Mono).
- Código em `/home/claude/luna-motion` (some com a sessão): `index.html`, `style.css`, `main.js`, `render.py` (Playwright + ffmpeg).

## QA
Folha de contato a 3 qps; saltos de quadro medidos (nenhum quadro acima de 2,1× os vizinhos depois de corrigir a sobreposição de dois movimentos de câmera em 7,2 s).

## Pendências possíveis
- Versão 9:16 para reels e versão clara.
- Trilha da sala de som.
