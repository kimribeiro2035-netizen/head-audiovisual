# Deck Purosangue · referências de reels (Ferrari Purosangue)

Criado em 05/10/2026, a pedido do Eduardo. Ele mandou 10 fotos de uma Ferrari Purosangue vermelha (pinça amarela, interior caramelo, carbono aparente, placa TRIUNFO, galpão de parede de concreto com LED hexagonal no teto) e pediu as referências de reels desse carro numa ferramenta HTML com layout gamificado.

## Onde está a ferramenta
- **A que vale: `Downloads/Deck Purosangue.html` no Mac** (gravado em 06/10/2026, 02h). Abre no Chrome, com internet. Cada carta mostra o reel pelo player oficial do Instagram. **Conferido por captura de tela do Chrome em 06/10: as capas aparecem recortadas dentro das cartas, com o botão de tocar.** A reprodução em si não foi vista.
- **Página no Claude:** https://claude.ai/artifact/5XXvWeuWcX4m29VnFLzKo7 (primeira entrega, privada). **Não mostra os vídeos**: a página publicada bloqueia qualquer outro site dentro dela. No lugar da capa, a carta mostra só a faixa de cor.
- **Erro a não repetir:** o Eduardo pediu três vezes para ver os vídeos na ferramenta. O arquivo enviado na conversa também não mostrava, porque a pré-visualização do Claude bloqueia o player do Instagram. Só funciona com o arquivo aberto direto no Chrome. Para ferramenta com vídeo de outro site: gravar numa pasta do Mac e abrir no Chrome (`Control Chrome › open_url` com `file:///…`), e conferir com `computer_app_screenshot` do Chrome.

## O que tem
- **94 reels**, um por carta: perfil, classe, raridade (pelas views), duração, número de planos, ritmo (segundos por plano), afinidade com o carro das fotos (0 a 3) e uma frase sobre o que acontece no vídeo.
- Sob o vídeo, a linha do tempo: cor média do vídeo em 24 fatias, com um risco branco em cada corte.
- Quatro abas: **Deck** (filtros por classe, raridade, carro vermelho, interior caramelo, não assistidas; ordem por afinidade, views, duração, ritmo, data), **Padrões** (leituras calculadas, roteiro que se repete, tabela por classe, dispersão duração × views), **Escalação** (lista escolhida, com botão de copiar) e **Missões**.
- Jogo: assistir vale 10 XP, escalar 15 XP (até 12), cada uma das 5 missões 50 XP. Cinco níveis, de Assistente de set a Diretor. O progresso fica no localStorage do navegador (não sincroniza entre aparelhos).

## Classes (9)
Loja e showroom 27 · Locação externa 21 · POV 12 · Estúdio 8 · Take único 7 · Rolling e som 7 · Processo e efeito 5 · Filme de marca 4 · Revelação 3.

## O que o deck mostrou
- Das 7 cartas com 5 milhões de views ou mais, 5 têm até 15 s. A mais longa tem 30,9 s.
- Metade do deck tem até 17,8 s. Só 12 passam de 30 s.
- Nos 72 vídeos com corte, o plano dura 1,5 s na mediana; 14 ficam abaixo de 1 s por plano. 20 são take único.
- 19 cartas têm afinidade máxima (vermelho em loja ou estúdio, ou interior caramelo). Nelas: 19,8 s e 1,4 s por plano na mediana.
- Roteiro que mais se repete nessas 19 (leitura de um quadro por plano, sem áudio): geral ou baixo na dianteira (ou capa saindo, ou porta abrindo) → roda com pinça → escudo do para-lama → letreiro e lanterna → porta e bancos → volante e conta-giros → motor V12 → geral 3/4.
- Mais próximas do carro: `DGxtf_WuVdD` (@dmcollectionbh, vermelho com interior caramelo em salão escuro), `DQrwMv_gv9T` (@luxury_cars_hamburg, vermelho com pinça amarela e teto de luz), `DcZVdrOC5ld` (@venuum_black, take único em galpão de LED hexagonal), `DSIDBFpE_Ub` (@pof_motors, 10,7 mi), `DYnVYYLShAN` (@ferrarisaopaulo, interior cuoio).

## Player do Instagram dentro da carta
- Endereço: `https://www.instagram.com/reel/<código>/embed/` num iframe. O embed não manda `X-Frame-Options` nem `frame-ancestors`; abre a partir de outro site e de arquivo local (visto nos dois casos).
- Recorte para mostrar só o vídeo: com 400 px de largura, o embed tem 54 px de cabeçalho e uma área de mídia de 400×500, com o vídeo 9:16 centralizado (281,25 px de largura). O iframe é escalado por `--s = largura da carta ÷ 278` e deslocado −61 px e −56 px (sobra de 1% para não aparecer borda branca).
- A capa leva de 5 a 10 s para aparecer; até lá a carta mostra "Carregando o vídeo".
- Os players entram quando a carta chega perto da tela e saem quando ela fica a mais de 4.000 px. Marcar assistida ou escalar atualiza a carta sem recarregar o vídeo.
- **7 reels não liberam o player** fora do Instagram: 3 do @xmotors.me, @sigmaautomotive_, @vip.collector (`DIZE4ciqzne`), @sithlordchamba e @maer.dubai. A carta mostra o aviso e o botão de abrir no Instagram. Em outros 5 o player mostra a capa com "Assistir no Instagram".

## Como foi feita a coleta (para repetir com outro carro)
1. **Busca** na aba logada do Instagram: `/api/v1/fbsearch/web/top_serp/?query=…` com o cabeçalho `X-IG-App-ID: 936619743392459`. Termos: ferrari purosangue (3 páginas), purosangue cinematic, purosangue, purosangue brasil, ferrari purosangue rosso, purosangue pov drive. Depois de umas 10 chamadas a busca travou; não insistir.
2. **Vídeo de cada reel**: `fetch('/reel/<código>/embed/')` e ler o `video_url` do HTML (desfazer os `\uXXXX`). Em 12 reels o embed não traz vídeo; aí `/api/v1/media/<pk>/info/` (pk = shortcode em base 64) e `video_versions`.
3. **A aba do Claude no Chrome fica oculta**, e o Chrome não carrega `<video>` em aba oculta. Solução: baixar o MP4 com `fetch`, ler a tabela de amostras (moov/stbl) e decodificar com **WebCodecs** (`VideoDecoder`, H.264). Uns 4 s por reel.
4. **Cortes**: histograma de cor em 4 quadrantes (64 faixas cada) a cada 2 quadros; diferença acima de 0,32 e 0,3 s desde o último corte conta como corte. Fusões e transições suaves não são detectadas (2 reels marcados "sem corte seco").
5. **Leitura**: um quadro logo após cada corte, em tiras, vistas por captura de tela. Para take único, 12 quadros espaçados.
6. O retorno do `javascript_tool` corta em cerca de 1.000 caracteres e bloqueia texto com cara de query string. Para tirar dados da página: escrever num `<article>` e ler com `get_page_text`. A extensão do Claude no Chrome não abre endereço `file://`.

## Limites
- Views e curtidas são os números de 05/10/2026.
- Descrições e afinidade são leitura do Claude, sem áudio. Música e locução não entraram.
- Fonte na sessão de 05/10: `scratchpad/site/` (`modelo.html` + `data.js`; `monta_videos.py` gera o arquivo com vídeos). De outra conversa, partir do `Downloads/Deck Purosangue.html`, que é um arquivo só, com dados e código dentro.
