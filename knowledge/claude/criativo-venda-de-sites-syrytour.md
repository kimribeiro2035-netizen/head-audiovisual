# Criativos para captar clientes de site · Mac com sites na tela

Feito em 14/11/2026. **Objetivo:** criativos para captar clientes que querem fazer site. A oferta (Site Profissional · por apenas R$597 · ou 12x de R$53) aparece sempre.

## Arte aprovada (referência Notaut, pedido das 14h22)
- **Formato:** 4:5, 1080x1350, fundo branco.
- **Cena:** Mac visto de baixo, na quina de uma mesa grafite (`gen/desk4.png`, Magnific).
- **Palavra de fundo:** "site" gigante em Fraunces Italic, atrás do Mac, com degradê nas cores de cada site.
- **Oferta no alto, à esquerda:** em Manrope.
- **Sobre a mesa:** "Peça o seu pelo WhatsApp →" e três pílulas: Design sob medida, Versão para celular, Botão de WhatsApp.
- **Vidro fosco (14h56, "deixa glass"):**
  - a pílula "OU 12X DE R$53" e as três pílulas de benefício são vidro de verdade: fundo desfocado (blur 14), véu branco, brilho em cima, borda que vai de clara a apagada e sombra;
  - referência: um card de clima em vidro.
- **Movimento (15h31):** só a intro se move (os textos entram subindo, a palavra "site" sobe de trás do Mac e a tela acende). **Depois tudo fica parado: sem aproximação e sem a palavra deslizando.** A única coisa que se mexe é o site rolando na tela.

## Mockup calibrado (pedido das 14h45)
O Eduardo apontou que o site não estava no ângulo certo, porque o canto de baixo da tela tinha sido chutado. Agora:
1. **Bordas:** as bordas visíveis do vidro do Mac são medidas na foto (cima, esquerda e direita), além da borda da frente da base, que é paralela à dobradiça.
2. **Pontos de fuga:** o horizontal vem da borda de cima com a borda da base; o vertical, das bordas esquerda e direita. Deles sai a distância focal.
3. **Cantos escondidos:** calculados para o vidro ter a proporção real do MacBook Pro 16 (1,475). O canto de baixo à direita caiu exatamente na dobradiça visível, o que confirma a conta.
4. **Tela:** inset da tela (1% nas laterais, 3,1% em cima, 3,4% embaixo), entalhe da câmera redesenhado e máscara só do vidro visível, com a base do Mac na frente.

Arquivos:
- Cálculo: `scripts/mockup_fit.py`, que gera `gen/desk4_mockup.json`.
- Teste com grade: `out/mockup_grid.png`.

**Regra:** para qualquer cena nova de dispositivo, calibrar o mockup com uma grade antes de pôr conteúdo.

### Sem serrilhado (15h23)
O site saía serrilhado porque a perspectiva reduzia a imagem cerca de 2,5x de uma vez, sem filtro. Agora são três passos:
1. pré-filtro Lanczos até 3x o tamanho que a tela ocupa na arte;
2. perspectiva num quadro 3x maior (supersampling);
3. redução Lanczos para o tamanho final.

As letras pequenas do site ficaram legíveis. Fica em `put_screen()`, dentro de `scripts/render_static.py`.

### Faixas da tela (15h54)
Quando o site é mais largo que a tela do Mac (Engaged, Fxology e FXIFY 2), entram faixas em cima e embaixo. Antes elas pegavam a cor do canto do site a cada quadro e piscavam de verde no Fxology. Agora a cor é fixa por site: a mediana do fundo no vídeo todo, no campo `bar` de `SITES`.

### Emenda do fundo (16h20)
A cena foi esticada para cima com uma cor de preenchimento. Isso deixava uma emenda fraca no branco, à altura do "R$597".
- **Correção:** o preenchimento passou a usar a cor de cada coluna da foto original, com uma transição de 160 px.
- **Resultado:** o fundo varia menos de 1 nível entre linhas.
- **Pendência:** os stories já saíram com a correção. Os 4:5 entregues às 16h05 ainda têm a emenda fraca e podem ser renderizados de novo.

## Entrega (14/11, ~16h05): 17 versões em 4:5, cada uma em vídeo e em estático
Pacotes: `vmf-sites-videos.zip` e `vmf-sites-estaticos.zip`. Arquivos `vmf-site-<nome>.mp4/.png`.

| Nome | Origem da tela | Duração |
|---|---|---|
| syry-tour | gravação ao vivo, syrytour.higgsfield.app | 26,8 s |
| gox-assinaturas | gravação ao vivo, goxassinaturas.com.br | 24,8 s |
| gox-franquias | gravação ao vivo, goxfranquias.framer.website | 24,8 s |
| fxify | pin 959477895675347031 | 25,6 s |
| lifemed | pin 1128362881682762266 | 19,7 s |
| noomo-labs | pin 914019686865063560 | 15,0 s |
| unseen-studio | pin 1082200985437511610 | 25 s |
| engaged | pin 418905202858074987 | 25 s |
| btc-markets | pin 1010917447609129664 | 16 s |
| cedro | pin 596515913185699494 (início a partir de 6 s, sem a tela de carregamento) | 24 s |
| travel-globo | pin 630996597788653090 | 21 s |
| campy | pin 234398355598861981 | 17 s |
| fxology | pin 1022809765389692129 | 24 s |
| mustang | pin 713257659756696868 | 14,4 s |
| fxify-2 | pin 739645938837605820 (início a partir de 3,3 s, sem a tela de carregamento) | 20,7 s |
| machinafusion | pin 1096485840541493650 | 23 s |
| tidy | pin 606086062398825953 | 9 s |

## Entrega (14/11, ~16h40): as mesmas 17 em stories (9:16, 1080x1920)
Pacotes: `vmf-sites-stories-videos.zip` e `vmf-sites-stories-estaticos.zip`. Arquivos `vmf-site-stories-<nome>.mp4/.png`.
- **Mesma arte do 4:5**, colocada a 230 px do topo. Assim a oferta fica abaixo da faixa de perfil do stories, e o "Peça o seu pelo WhatsApp" e as pílulas ficam acima da caixa de resposta (y ≈ 1380–1510).
- **Cena estendida para baixo:** continuação da mesa por outpaint no Magnific (`images_expand`, 130 créditos), em `gen/story_bg_raw.png`. A parte original ficou idêntica (diferença média de 0,04).
- **Topo do 9:16:** a cor do fundo da cena, com uma transição de 70 px.
- **Renderizador:** `FMT=story` em `scripts/render_static_anim.py`. O lote está em `scripts/run_story.sh` e a saída em `out/story/`.

### Como foi feito
- **Pins:** o mp4 sai do HTML do pin, buscado pelo Chrome logado (fetch na própria página do Pinterest).
  - O retângulo do site é achado por gradiente médio e conferido a olho.
  - Depois, recorte, corte de tempo e **upscale 2x no Magnific** (Topaz Proteus, 30 fps), de 180 a 450 créditos por vídeo.
  - No pin 630996597788653090, o arquivo "720p" era 240x180; foi usada a versão HEVC `_t5`, em 720x540.
- **Sites no ar:** gravados com `scripts/record_site.py` (variáveis `URL`, `AUTOPLAN` e `SKIP3D=0`), em 1440x900 quadro a quadro.
  - Plano automático: 3 s na home e depois passos de 85% da tela.
  - Os selos do Framer e do Higgsfield são escondidos.
- **Renderizador:**
  - `scripts/render_static_anim.py <chave> <video|rec:pasta> <saida>`;
  - `STILL=1` gera o estático e `FMT=story` gera o 9:16;
  - o lote fica em `scripts/run_all.sh` (4:5) e `scripts/run_story.sh` (9:16), 2 em paralelo, já com a trilha.
- **Configuração por site:** o degradê, o modo de encaixe (cortar ou colocar faixas) e a cor da faixa ficam em `SITES`, dentro de `scripts/render_static.py`.

## Histórico de pedidos (14/11)
- **14h08:** o conceito do Mac com o site de turismo foi aprovado, e ele pediu um rebrand da arte. Os links do Pinterest são sites para a tela, não referências de arte.
- **14h18:** o rebrand escuro com limão foi reprovado ("a arte ficou muito ruim").
- **14h20–14h24:** ele mandou a referência Notaut e pediu "quero essa composição", sempre com a oferta.
- **14h27:** pediu tudo animado, os benefícios mais visíveis e mais qualidade nas telas.
- **14h43:** mandou os 11 pins novos.
- **14h45:** "faz o mockup certinho antes de botar a imagem".
- **14h49:** mandou os 2 sites da GoX.
- **14h56:** pediu o vidro fosco.
- **15h23:** o site estava serrilhado na tela.
- **15h31:** "o background tá mexendo, tem que ser estático, só a intro e o scroll".
- **15h54:** faixas bugadas em cima e embaixo no Fxology.
- **16h06:** pediu o formato stories.

**Lições:**
- Perguntar o papel de cada link (conteúdo da tela ou referência).
- Calibrar o mockup antes de compor.
- Manter a oferta em todas as peças.
- Nada de movimento de câmera fora da intro.
- Reduzir conteúdo em perspectiva sempre com supersampling.
- Faixas com cor fixa.
- Respeitar as áreas seguras do stories.

## Em aberto
- O preço R$597 / 12x R$53 é o da referência; confirmar o real.
- **Autoria dos sites dos pins:** a maioria é de outros estúdios (Unseen Studio, Noomo, QClay, Fxology etc.). Só publicar se a VMF fez o site ou tem autorização; se não, ficam como mockup interno.
- O @ e a logo da VMF no topo, se ele quiser.
- Renderizar de novo os 4:5 com a emenda do fundo corrigida, se ele quiser.
