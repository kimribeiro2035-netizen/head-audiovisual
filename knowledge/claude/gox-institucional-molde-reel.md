# GOX · institucional no molde do reel (16–17/10)

Pedido (15/10): vídeo institucional imobiliário da GOX, interna e externa, com a mesma música e os mesmos movimentos de câmera do reel https://www.instagram.com/reel/DehH3_Hk0YZ/. Sem apresentador, só a voz.

## Decupagem do reel
- 65,5 s, 55 planos, plano mediano de 1 s.
- Pulso de 1 s (~60 BPM). De 22 s a 38 s há um corte por batida.
- Câmera sempre andando:
  - slides de 20 a 56% do quadro por segundo;
  - avanços e recuos de 25 a 74%/s;
  - órbitas lentas nas falas.
- Transições no borrão do próprio movimento.
- Música: não dá para extrair. Usar o áudio do Instagram ("Usar áudio") ou uma versão licenciada. O corte segue a batida.

## Storyboard e animático. Versão 2 (16/10, tarde)
- Página de revisão: https://claude.ai/artifact/FKwxMcifts7BoZzcexbc6y.
  - Reel e GOX lado a lado, animático 9:16, locução e aprovar/ajustar por take (banco `storyboard`).
- Feedback do Eduardo sobre a versão 1: "movimentações de câmera muito ruins". Ele pediu:
  - algo realmente parecido com o vídeo;
  - takes externos;
  - mostrar o posto;
  - carro na pista de drift;
  - câmera em carros;
  - câmera na loja externa;
  - a loja montando no início, com gancho forte.
- Versão 2: 46 takes na grade de tempo do reel, 27 externos e 19 internos.
  - **Gancho (0–7,2 s):** H1–H3 usam a montagem animada da página do terreno (11,5 s comprimidos em três takes contínuos). Ordem: chão, recuo, órbita alta e impacto com tremor.
  - **Drift (D1–D6):** câmera presa ao 911 azul da pista, em drift, com fumaça. A janela de drift contínuo vai de 2,5 a 40,5 s do relógio, com 6 s de pré-rolagem antes de cada take.
  - **Posto (P1–P6):** carregadores, palmeiras, cobertura em V e a ida do posto até a torre.
  - **Loja por fora:** F1–F4 (fachada, letreiro, contêiner da frente) e V1 (vitrine do showroom da avenida), mais os takes da Taycan.
- Nos externos, o movimento é escrito com a velocidade medida do reel. Os internos seguem a função `auto`, com limites para não atravessar parede (checagem por raycast, `pv/raychk.js`).
- Arquivos (scratchpad):
  - `pv/reel.py`: `NOVOS`, `follow`, `orbcar`, `ordem()`;
  - `pv/render.py`: carro da pista por take, pré-rolagem, tremor, modo `full` e `OUTDIR`;
  - `thv/reel_edit.py`: animático;
  - `thv/raw_build.py`: material bruto;
  - `sb/build.py`: página.
- Locução (PT-BR, nas janelas da fala do reel):
  - 2,9 s: "Algumas marcas escolhem crescer. A GOX escolheu construir a casa da sua rede."
  - 13,0 s: "Em Belo Horizonte, a nova matriz da GOX: um showroom com capacidade para sete carros, pensado em cada detalhe para receber quem faz parte da rede."
  - 40,9 s: "Por fora, uma vitrine para a marca. Por dentro, expansão e assinaturas no mesmo lugar, tudo pensado para fazer a franquia girar."
  - 56,2 s: "Se o seu próximo passo é ser franqueado GOX, vamos conversar."

## Material bruto entregue (16/10, noite)
- Render em 720×1280 a 24 fps, sem texto e sem áudio:
  - `gox_institucional_bruto_9x16.mp4`;
  - 46 takes;
  - `gox_institucional_tempos.csv`.
- Antes do render, revisão quadro a quadro para tirar câmera cruzando pilar, vidro ou objeto.

## Versão 4 (17/10): ajustes, trailers e 16:9
- Feedback de 16/10, 23h. Todos os pontos foram atendidos:
  - o movimento não para antes do fim do take: movimento linear com sobra de 1 s antes e depois;
  - motion blur cinemático no pós (obturador de 180°: `minterpolate` 48 fps + `tmix`);
  - fachada F1 em plano contínuo (R06+R07 juntos, total de 45 takes);
  - takes separados e mais longos (mínimo de 4 s com as sobras);
  - o último take e o drift final agora são de fim de tarde suave com nuvens (`pv/dusk.js`), sem a faixa clara.
- Showroom com Range Rover Sport, BMW M4, Taycan, Corvette C7 e 911 Carrera S 2025 (sem aerofólio).
  - Na frente da loja, a Taycan está de frente, levemente virada, e chega e para enquanto a câmera anda.
- Entregue no formato 9:16:
  - `gox_institucional_v4_9x16.mp4`;
  - 45 takes em 5 zips;
  - `gox_tempos_v4.csv`.
- **Trailers para investidores** ("estilo trailer, não tão épico, agressivo sendo milionário"), em duas versões separadas, cada uma com 30 s e 60 s:
  - **Franqueado GOX:** textos curtos na matriz, showroom para 7 carros, eletroposto, expansão e assinaturas. Fecha com "Seja franqueado GOX." e @goxfranquias. Fontes Urbanist e Michroma.
  - **Go-X Investimentos:** "Toda grande frota precisa de uma casa", "Carros de verdade. Assinantes de verdade.", "Uma debênture com lastro nessa frota", "2,8% ao mês pré-fixado" e "Invista na frota que você vê". Fecha com GO-X, o site e o rodapé de risco. Fonte Hanken Grotesk. **A taxa de 2,8% ainda precisa ser confirmada.**
  - Script: `thv/trailer.py <franquia|gox> <30|60>`. Para 16:9, usar `FMT=169`.
- **Versão 16:9 (1280×720), entregue em 17/10:**
  - 45 takes recompostos com a mesma lente (99° no lado maior) e 7 takes novos só do horizontal: aérea do terreno, fachada longa com a Taycan chegando, drift de lado, vitrine, dolly do posto, slide do showroom e slide do térreo. Arquivo `pv/reel169.py`.
  - Entregue: `gox_institucional_16x9.mp4`, 52 takes em 8 zips, `gox_tempos_16x9.csv` e os 4 trailers 16:9.

## Pendências e próximos passos
1. Confirmar a taxa de 2,8% e se a frota entra no texto (116 ativas / 236 na fila).
2. Aprovação dos takes.
3. Mapa de brilho e mapa sonoro.
4. Frames realistas e geração no Seedance com as velocidades medidas. Pedir permissão do Higgsfield antes, com o número de créditos.
