# Future B-Roll (antiga Biblioteca de B-roll · Podcast Thiago)

Ferramenta fixa: https://claude.ai/artifact/U52v2HhiQz7VyEGTgjs3sT — renomeada para **Future B-Roll** em 13/11/2026 pelo Eduardo. Duas abas:
- **B-roll livre** (`#broll`): 263 clipes nos 30 tipos aprovados (B01–B30), Pexels + Mixkit grátis e Magnific da assinatura (34 do Mixkit com licença restrita ficam escondidos; ver Custo). Tudo que for coletado depois entra nela (o `data.js` do artefato é a fonte de verdade; republicar em modo patch).
- **Future Clip · cenas de filme** (`#clip`): curadoria de cenas de filme/série pelo clip.cafe para podcast e vídeo motivacional (ex.: cena de herói).

## Future Clip (13/11/2026)
- **Achar a cena:** digita a fala ou tema em inglês → botões que abrem a busca no clip.cafe (`clip.cafe/s/<termo+com+mais>`, com opção de frase exata), YARN e PlayPhrase, mais "equivalente livre" no Pexels e Mixkit. Atalhos de busca motivacional (never give up, get back up…). Busca por cena: trocar para Scene Description dentro do clip.cafe.
- **Coletar clipe:** cola o link da página do clipe; filme, ano e fala saem do link. Campos: projeto, onde entra (Podcast / Motivacional / Reels / Só referência), observação. Fica no banco do artefato, coleção `clipes` (link, fala, filme, ano, projeto, onde, obs, status, em, por), igual para todo mundo com acesso de Contribuidor ou mais.
- **Lista:** filtro por projeto e status; status anda coletado → baixado → usado; abrir no clip.cafe; remover com desfazer; copiar lista.
- **Como baixa:** a pessoa baixa pelo próprio clip.cafe (grátis 3/dia em SD; PRO US$5/mês = 100/dia em HD). O Claude não baixa nem raspa o site (os termos proíbem robô/download em volume).
- **Regra de uso (decisão do Eduardo):** cena de filme pode entrar em podcast e vídeo orgânico, assumindo o risco de reivindicação de direitos (Content ID: vídeo mudo, bloqueado ou receita indo para o estúdio). **Não** usar em anúncio pago nem em criativo de cliente (GoX etc.): para esses, o equivalente livre ou gerar no Magnific.

## Como funciona a aba B-roll
- Campo "cole uma frase do roteiro" → sugere os tipos que combinam (por palavras que chamam).
- Cada tipo mostra: o quadro de referência do DeepStory, para que serve, palavras que chamam e a fala original sobre a qual ele entrou.
- Cada clipe: loop de 6 s, nota (forte ≥ +0,5 · fraco < −0,3), brilho comparado ao DeepStory (21–28), fonte, botão Escolher, e o link para baixar.
- Filtros: fonte (grátis / Magnific), sem IA, só os mais fortes, mostrar Mixkit restrito.

## Custo e licença
- **Mixkit tem duas licenças** (descoberto em 13/11/2026 ao baixar os escolhidos): "Free" (1080p direto em `assets.mixkit.co/videos/<id>/<id>-1080.mp4`, uso comercial livre) e **"Mixkit Restricted License"** (o 1080p dá 403; grátis só 720p e só para **uso pessoal**; uso comercial só comprando no Envato). Conferir no HTML da página do clipe: `"copyrightNotice":"Free"` ou `"Mixkit Restricted License"`. Na biblioteca: 23 Free e 34 restritos; os restritos estão marcados `restrito: true`, com selo "SÓ USO PESSOAL", fora do "Só grátis" e escondidos por padrão. Antes de colocar Mixkit novo na biblioteca, conferir a licença.
- Magnific/Freepik: baixar **pelo site com a assinatura** não gasta crédito (a ajuda do Freepik diz que crédito é só para IA e download de banco tem limite à parte). Só a API (`stock_download`, usada pelo Claude) cobra 600/150 créditos por vídeo — por isso a biblioteca dá o link da página (`magnific.com/premium-video/x_<id>`) e não baixa pelo Claude.
- Pexels: grátis, uso comercial livre; download direto `www.pexels.com/download/video/<id>/` funciona do terminal (vem em 4K quando existe). Entra pelo catálogo aberto do Hugging Face (ver `claude/broll-buscador-gratis.md`).

## Primeira escolha baixada (13/11/2026)
Eduardo escolheu 7: B06 4639, B16 52079, B19 32765 (Mixkit Free, baixados em 1080p; B16 e B19 vêm verticais 1080×1920) e B13 12987, B20 8864, B27 20739, B30 35659 (restritos). Os restritos foram trocados pelo melhor Pexels do tipo: B13 8334850 (braços erguidos, em casa), B20 10569166 (mão no capim), B27 6496862 (nuvens de tempestade), B30 4863640 (onda vista debaixo d'água).

## Lógica dos B-rolls no DeepStory (medida nas falas)
A imagem troca a cada pedaço de frase (~1,3 s) e entra na palavra concreta: "Deus" → livro/mãos em oração; "casamento" → casal girando; "decisões" → dado, xadrez; "vozinha… meu filho" → mãos de idosos, jantar em família; "enxerga" → olho abrindo; "copo meio cheio" → copo; "cavando o buraco" → obra; "tóxica" → celular em luz vermelha; "introspectivo / ressignifiquei" → silhueta com raios, água vista de dentro.

## Os clipes do DeepStory não vêm do Magnific
Os clipes da biblioteca são equivalentes no mesmo estilo, não os mesmos planos. A fonte do DeepStory não foi identificada; cerca de 40% são cenas de filme.
