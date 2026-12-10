# Luna · site lunathecat.com refeito na identidade nova (25 e 26/11/2026)

No ar: https://luna-site-d7km.onrender.com. O tema escuro abre com `?tema=dark` e o claro com `?tema=white`. A chave de sol e lua na barra troca o tema e guarda a escolha do visitante.

## Pedido do Eduardo (25/11, 22h50)
- "Refaz esse site na identidade visual da Luna, na cor white e na cor dark."
- "Mudar logo, lettering, tudo. Manter as animações e o restante. Melhorar background, texturização, tipografia, composição, degradê."

## O que foi feito
- **Base:** espelho do site atual (HTML, CSS, JS e assets). Todo o JavaScript ficou como estava: o demo do canvas e do chat, a troca de palavras do título com a Pipa rabiscando "agentes", o escritório, as rotinas, as trilhas e o céu animado. A abertura (os gatos montando a página) foi refeita (ver 26/11, noite).
- **Logo:** o ícone 3D da Luna (claro ou escuro, conforme o tema) com o nome "Luna" em Archivo 900. Favicons novos.
- **Lettering:**
  - Inter 900/800 nos títulos, encaixada (-0,05em).
  - Uma palavra serifada por título (ver a serifa nos ajustes de 26/11): agentes, gatinhos, gato., adiante., madrugada., outro., tela., estiver., dados., lembram, frequentes, hoje.
  - Saiu a Geist Pixel e a Manrope.
- **Olhinho de capítulo** acima de cada título: Gatinhos ao vivo, O escritório, Rotinas e outros.
- **Cores:**
  - O rosa #FC3B7F virou o verde #C8E06A, com texto preto nos botões. No claro, o verde em texto vira #4A6310.
  - O azul-noite e o creme viraram preto, grafite e verde.
  - Todas as cores do CSS viraram tokens com valor claro e escuro (`css/tema.css`).
- **Gatos:**
  - 0 Luna, 1 Pipa, 2 Theo, 3 Lola, 4 Bento, 5 Fred, 6 Mia, 7 Tom, 8 Zeca.
  - 9 ("Você") é a Luna em cinza.
  - Avatar redondo com o gato inteiro: `cat-N.webp`, um arquivo por gato, já que os estados eram cópias iguais.
  - Fileira do topo com o ícone 3D inteiro: `tile-N.webp`.
- **Ficaram como estavam:**
  - o escritório em pixel art (`office.png`), porque é a tela real do app;
  - a página do demo fictício Caravela (`prumo/`).
- O botão "Acessar" aponta para https://lunathecat.com/app/.

## Ajuste de 25/11, 23h09
Pedido: "background pode ser melhor, não vi as texturas da identidade; a parte dos gatos ficou ilegível".
- **Fundos da identidade** em `assets/fundos/` (16:9 no computador, 9:16 no celular):
  - Topo: Aurora (claro ou escuro), com o céu animado por cima em mistura, como textura que se mexe.
  - Rotinas: Órbita escura com vinheta. O texto fica sempre na parte escura, nunca sobre o núcleo de luz.
  - Onde roda: Vidro canelado escuro.
  - Fim: Vidro canelado (claro ou escuro).
  - Halo verde atrás do demo e do escritório.
- **Texturas:** grão de filme, grade de pontos de 18 px na página toda e vinheta nas seções escuras.

## Ajuste de 26/11, 15h40
Pedidos: textura no escuro, headline áspera, falta o glass do design system.
- A grade de pontos voltou no escuro (um `background` apagava a imagem), e entraram luzes verdes discretas.
- **Vidro do design system** (`css/vidro.css`), com as medidas do `.gl` da apresentação de marca, nos cartões de Times, Memória e Skills; na Nuvem; nas etapas; no "Não é vídeo"; na conversa do escritório; nas pílulas de estado; nas Trilhas; nas Rotinas e nas Perguntas.
- **Componentes:**
  - cartões flutuantes no topo ("Você pediu" e "A Luna quer"), a partir de 1180 px;
  - a Luna espiando no fim, com dois cartões;
  - a pílula de chamada.

## Ajustes de 26/11, fim da tarde
- **Serifa:** Fraunces itálica macia (padrão) e Newsreader itálica quando a palavra tem g, h, d, l, b, f ou k. As duas em peso 800, congeladas nesse peso (20 KB cada).
- **Patas:** a Luna espia por trás de uma beirada de mesa, com as patas em camada separada por cima da beirada.
- **Topo para a segunda seção:** a aurora esmaece com máscara, sem linha dura.
- **Vidro com as referências do Pinterest:**
  - bisel de luz;
  - borda de lente, um mapa de deslocamento SVG que só funciona no Chrome e no Edge e hoje fica só nos controles pequenos e parados.

## Ajustes de 26/11, noite (pedidos do Luiz)
- **Abertura:**
  1. A Luna aparece sozinha no centro, com o logo no cursor e o balão "chamando o time". Depois o balão muda para "4 gatos montando o site".
  2. O time sai dela num leque. A Pipa escreve o título letra por letra, o Bento escreve o texto palavra por palavra, a Mia monta os botões com um toque e o Tom faz a nota. A Luna vai ao demo por último.
  3. O demo e os cartões de vidro já aparecem desde o começo, para não serem desenhados no meio da montagem.
  4. Os balões trocam de verbo com uma mola.
  5. Cada cursor sai no seu tempo: o balão encolhe para dentro da seta e some. A camada termina com fade.
  6. As letras animam só a opacidade, para não engasgar. No fim o HTML não é trocado, o que antes dava um pulo no texto.
- **Gatos subindo na mesa (Seedance 2.5):** detalhes em `claude/luna-gatos-subindo-na-mesa.md`.
  - Ficam na fileira do topo, no logo da barra (no tema claro) e na Luna grande do fim da página.
  - São folhas de quadros animadas em CSS, não vídeo, para tocar até no iPhone em modo de pouca bateria.
  - Usam a silhueta do ícone como máscara, sem recorte em volta.
- **Rabisco "gatos":** laranja por tema, com contorno da cor do fundo e sombra.
- **Escuro:** fundos refeitos sem o grão grosso queimado na imagem (`fundos_lisos.py`), com grão fino por cima a 4,5%.
- **Celulares:** viraram mockups parados com flutuação em CSS (pedido do Luiz para ficar leve).
  - São fotos do mesmo iPhone 3D (`telefone3d.js`), com a tela dentro da borda preta, uma por tema: `assets/iphone/mock-NOME-white|dark.webp`, uns 60 KB cada.
  - No site não há mais WebGL nem three.js.
  - Para refotografar: `LUNA_3D=1 python3 build.py` e capturar os canvas com `window.__mockup = true`.
- **Desempenho:**
  - As janelas grandes do demo ficaram sem desfoque de fundo, que era o maior custo de desenho.
  - Os cartões ficaram com desfoque menor.
  - O céu animado do topo ficou com resolução de 1,25x (no iPhone eram 2x, redesenhados 10 vezes por segundo) e fica parado durante a abertura. Era ele que dava a travada no meio do título.
  - Uma folha de estilo só (`css/site.min.css`) e JS minificados com esbuild (`/tmp/esb`). O `sky.js` não é minificado, porque monta um Web Worker com o texto das próprias funções.
  - Fundo de vidro escuro de 260 KB para 15 KB, e o celular passou a usar a versão 9:16 dele.
  - CSS e JS ganham versão nova a cada build, porque a CDN do Render guarda os arquivos por 5 min pela URL.
  - Na última medição, a primeira carga no celular caiu de uns 3,1 MB para 770 KB, e o primeiro desenho saiu em 0,77 s.

## Técnico
- **Scripts em `luna-rebrand/`:**
  - `build.py` monta tudo a partir de `luna-site-src` (o espelho);
  - `colors.py` reescreve as cores;
  - `marca.css` é a camada de marca;
  - `vidro.css` traz o vidro e os componentes;
  - `liquido.css` traz os três níveis de vidro, o bisel e a lente;
  - `abertura.js` e `abertura.css` fazem a abertura e os gatos subindo;
  - `iphone.css` estiliza os mockups;
  - `avatars2.py` gera os avatares;
  - `fundos_lisos.py` gera os fundos escuros.
- **Gatos subindo:** `/home/claude/gato-mesa`.
  - `sprite.py` monta as folhas de quadros dos ícones.
  - `espia_sprite.py` faz a Luna grande, com o fundo azul recortado.
- **Código:** ramo órfão `luna-site` do `kimribeiro2035-netizen/vmf-funil-sites`.
- **Render:** site estático `luna-site` (srv-dc3qvkrl550s73fb0cg0), sem build, pasta `./`, deploy automático.

## Próximos passos possíveis
- Versão da Luna subindo com o fundo do ícone escuro, para o logo animar também no tema escuro (uma geração em 1080p).
- Cache longo no Render para assets com versão: hoje é `max-age=0`, configurado no painel.
- Imagem de compartilhamento (og-image) nova.
- Aprovação do Eduardo para a troca da serifa: os decks ainda usam DM Serif.
