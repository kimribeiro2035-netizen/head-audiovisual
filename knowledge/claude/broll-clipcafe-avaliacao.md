# clip.cafe como fonte de B-roll de filme — avaliação (13/11/2026)

Pedido: engenharia reversa do clip.cafe para puxar o acervo de cenas de filme para o workflow de B-roll.

## O que o site é
Buscador de falas de filme/série com o clipe da cena (~5 milhões de clipes, 20 mil títulos). Busca por `clip.cafe/s/<termo+com+mais>`, página do filme `clip.cafe/<titulo>-<ano>/`, página do clipe `clip.cafe/<titulo>-<ano>/<slug>/`. Vídeo em HLS; download (e HD) é recurso do plano PRO.

## Por que não foi feito o raspador
- A API oficial (`api.clip.cafe`) foi **fechada**: não emitem chave nova e nenhum plano inclui API.
- Os Termos proíbem baixar, indexar ou guardar conteúdo em volume ou de forma sistemática, usar robô/script/headless, montar cópia ou dataset do acervo e contornar limites. O robots.txt bloqueia o robô da Anthropic.
- Os clipes são cenas de filme protegidas por direito autoral dos estúdios, não do clip.cafe. Em vídeo comercial (anúncio GoX, criativos, podcast monetizado) o risco é de derrubada/mudo por Content ID e de notificação. Já estava anotado na biblioteca: cenas de filme, não usar.

## O que dá para usar
- Uso manual, pessoa no site: buscar a fala e assistir para referência de enquadramento/ritmo. Atalho de link `clip.cafe/s/<frase>` pode entrar na Biblioteca de B-roll como botão "ver referência de filme".
- Para o material final, fontes com licença: Pexels/Mixkit (já no buscador), filmes em domínio público (Prelinger / Internet Archive), filmes abertos da Blender (CC-BY, com crédito), bancos pagos de cara de cinema (Artgrid, Filmsupply), ou takes gerados no Magnific/Seedance a partir da referência.
