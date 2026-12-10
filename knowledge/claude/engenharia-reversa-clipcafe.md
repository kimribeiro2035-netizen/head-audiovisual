# Engenharia reversa: clip.cafe

Página analisada em 13/11/2026: https://clip.cafe/ (home, página de filme, busca, planos PRO e documentação da API antiga no GitHub).
Legenda: **[dito]** = está no site ou na documentação. **[inferido]** = dedução minha a partir do que aparece.
Complementa `claude/broll-clipcafe-avaliacao.md` (lá ficou decidido **não** puxar o acervo deles; aqui é só entender como o produto funciona e o que dá para copiar com material próprio).

## 1. O que é, em uma linha
Um buscador de falas de filme e série: você digita uma frase, ele mostra a cena exata em que ela é dita e deixa baixar o trecho. Números da home: 5 milhões de clipes, 82 milhões de frases, 20 mil títulos. [dito]

## 2. A estratégia de negócio
- **Cada fala vira uma página no Google.** Cada clipe tem URL própria `clip.cafe/<filme>-<ano>/<fala-em-slug>/`, com a transcrição na página. Quem pesquisa a frase de um filme cai lá. Na Semrush, a 2ª palavra que mais traz visita é uma fala de filme ("you expect me to help you after all that"). [dito]
- **Tráfego:** cerca de 1 milhão de visitas por mês (Semrush, jun/2025), ~44% do Google e ~43% direto; sessão média de quase 8 min. [dito pela Semrush]
- **Malha de páginas internas:** filme → elenco → ator → gênero (`/t/action`) → ano (`/movies-by-year/1999/`) → coleção (os 4 Matrix) → "você também pode gostar". Tudo ligado entre si para o Google varrer. [dito]
- **12 idiomas na interface**, incluindo português. [dito]
- **Jogos para fazer voltar todo dia:** "Adivinhe o filme", "The Daily Clip" (um quebra-cabeça por dia, estilo Wordle) e jogo multiplayer. É o que explica os 43% de tráfego direto. [dito; motivo inferido]
- **Comunidade:** Discord, Reddit, avaliações por filme, curtidas e comentários. [dito]
- **Preço baixo, cobrança por dia:**
  | Plano | Preço | Limite |
  |---|---|---|
  | Grátis | — | 3 downloads por dia em SD (426p) |
  | PRO | US$5/mês (US$48/ano) | 100 clipes HD/4K por dia, download em lote |
  | Creator | US$10/mês (US$96/ano) | ilimitado, ZIP em lote, suporte prioritário |
  Assistir e buscar é sempre livre; o que se paga é **baixar**. Formatos: MP4, WEBP, AV1, GIF, MP3, WAV, SRT, VTT. Ferramentas: cortar, velocidade, legenda queimada, escolher qualidade. Pagamento pelo Stripe. [dito]
- **Por que funciona:** o público-alvo é o criador de vídeo/meme que precisa "daquela cena". O limite diário (e não mensal) empurra quem usa sério para o pago. [inferido]
- **Banner de outro produto do mesmo dono** (WalkStreet, jogo de imóveis) no topo: o tráfego também serve para lançar outras coisas. [dito; dono comum inferido]

## 3. O risco jurídico do modelo (por que não dá para copiar o acervo)
- A empresa é a **1337 LLC, registrada em Nevis** (paraíso fiscal no Caribe), com página de DMCA. [dito] A estrutura offshore é uma proteção contra cobrança dos estúdios. [inferido]
- O conteúdo é filme dos estúdios. Sites que catalogam ferramentas de licença dizem claramente: **não há licença de uso**; serve para referência, crítica, ensino. [dito por terceiros]
- O próprio clip.cafe já teve reclamação no Trustpilot de quem achou que podia usar livre. [dito]
- Conclusão: o **modelo** pode ser estudado; o **acervo** não serve para material da VMF (anúncio, criativo, podcast monetizado).

## 4. O pipeline técnico, etapa por etapa
| Etapa | O que aparece | Como provavelmente é feito |
|---|---|---|
| Fonte | Filmes e séries com várias faixas de áudio e legenda (filtro de idioma do áudio e da legenda com ~60 opções; selo "+26" idiomas por clipe) | Arquivos completos de filme com faixas múltiplas, mais legendas de bancos tipo OpenSubtitles. [inferido] |
| Corte | Matrix tem 551 clipes, quase todos com menos de 30 s, em ordem de cena | O filme inteiro é fatiado nas linhas de legenda: cada fala (ou grupo de falas) vira um clipe, com folga antes e depois. 136 min ÷ 551 ≈ um clipe a cada 15 s. [inferido pela conta] |
| Tempo da fala | A API devolve `subtitles` como lista de `TimeStart`, `TimeEnd`, `Text` | Os tempos vêm da legenda, não de transcrição de IA. [dito] |
| Nome do clipe | Título e slug são a própria fala, às vezes em maiúsculas e com repetição | Gerado automático a partir do texto da legenda, sem revisão humana (por isso há duplicados). [dito; motivo inferido] |
| Busca | Resposta da API tem `took`, `_shards`, `hits`, `_score` | É **Elasticsearch/OpenSearch** — esse é o formato de resposta dele. [inferido com alta certeza] |
| Busca por cena | Filtro "Scene descriptions (AI)" e descrição em itálico em alguns resultados | Um modelo de visão descreve o clipe em texto e essa descrição entra no mesmo índice. Só parte do acervo tem. [dito; método inferido] |
| Metadados | IMDb, Metascore, elenco com personagem, diretor, roteirista, bilheteria, prêmios, pôster | Puxados de base de filmes (IMDb/OMDb/TMDB) pelo código IMDb. [inferido] |
| Player | Vídeo em HLS, "deslize para o próximo" | Cada clipe em HLS; o download PRO gera o arquivo na hora no formato pedido (ffmpeg). [inferido] |
| Limites | 3/dia grátis, 100/dia PRO, zera à meia-noite UTC | Contador por conta no banco. [dito] |
| API (fechada) | 10 req/min e 1.000 downloads/mês no PRO; 60 req/min e 5.000 no PRO+ | Era a mesma busca Elasticsearch exposta com chave. Hoje não emitem chave. [dito] |

## 5. Pontos fracos
- Títulos de clipe crus (caixa alta, lixo de formatação, falas repetidas).
- A busca por cena por IA cobre só parte dos clipes.
- Página de filme tem filtro por personagem em JavaScript, que o Google não segue.
- Informação contraditória na página de preço (reembolso "sem discussão" vs "caso a caso"; cita planos PRO+ e PRO++ que não existem).
- O negócio inteiro depende de conteúdo sem licença: um processo grande derruba tudo.

## 6. O que a VMF pode montar com isso: um "clip.cafe interno"
A ideia que vale é o **motor**, aplicado ao **material que a VMF tem direito de usar**: podcasts do Thiago, vídeos e takes da GoX, takes gerados no Magnific, B-roll do Pexels/Mixkit já salvo na Biblioteca.

O que ele faria: digitar uma frase ("franquia que dá retorno") e ver todos os momentos em que alguém falou isso, com o trecho pronto para arrastar para a timeline. Ou digitar uma cena ("carro preto em estrada à noite") e achar o take.

| Peça do clip.cafe | Peça da VMF que já existe | Falta |
|---|---|---|
| Legenda com tempo por fala | Whisper do VMF Legendas / whisper-cli large-v3-turbo do Editor VMF | rodar em lote no acervo |
| Fatiar em clipes pela fala | FutureCut (corte por frase) | regra de folga antes/depois |
| Descrição da cena por IA | — | modelo de visão descrevendo 1 quadro a cada X segundos |
| Índice de busca | Biblioteca de B-roll | índice de texto (SQLite FTS5 basta para o tamanho da VMF; Elasticsearch só se crescer muito) + busca por significado |
| Página por clipe com player | Central de sites | — |
| Baixar o trecho no formato | Future Sound, aba "Baixar vídeo" (ffmpeg) | botão "baixar trecho" direto do resultado |
| Filtros (pessoa, projeto, ano, duração) | — | ficha do clipe com quem fala, cliente e data |

Ordem sugerida: transcrever o acervo → fatiar por fala → índice de texto → tela de busca com player → descrição de cena por IA → baixar trecho.

## 7. O que vale copiar da estratégia (mesmo sem fazer a ferramenta)
- **Cada pedaço de conteúdo com URL própria e texto na página**: é o que gera tráfego do Google sozinho. Vale para cortes de podcast com transcrição publicados no site.
- **Jogo diário** para criar hábito de voltar.
- **Grátis para olhar, pago para levar**, com limite diário.
- **Preço baixo e simples** (2 planos), cobrado pelo Stripe.

## Fontes
- clip.cafe (home): https://clip.cafe/
- Planos PRO: https://clip.cafe/pro
- Página de filme (Matrix): https://clip.cafe/the-matrix-1999/
- Página de busca: https://clip.cafe/s/When+Harry+Met+Sally...
- Documentação da API: https://github.com/ClipCafe
- Tráfego: https://ja.semrush.com/website/clip.cafe/overview e https://cw.semrush.com/website/clip.cafe/overview
- Licença: https://licenseorg.com/guide/video/clip-cafe
- Trustpilot: https://ie.trustpilot.com/review/clip.cafe
