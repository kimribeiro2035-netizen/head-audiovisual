---
name: "buscador-de-broll-cinematografico"
description: "Usar para achar B-roll cinematográfico para um roteiro falado (estilo DeepStory): busca grátis no catálogo Pexels de 400 mil vídeos e no Mixkit, Magnific só como opção da assinatura, ordena por cara de cinema e guarda tudo na Biblioteca de B-roll."
---

# Buscador de B-roll cinematográfico

Transforma um roteiro em B-roll escolhível: cada trecho de fala ganha vídeos de banco com prévia rodando, ordenados por parecença com o B-roll de referência (DeepStory) e por cara de cinema. Tudo o que for coletado entra na **Biblioteca de B-roll** (artefato fixo) e fica lá para sempre.

## A ferramenta: Biblioteca de B-roll
- Página: https://claude.ai/artifact/U52v2HhiQz7VyEGTgjs3sT (slug `db36e607-8a73-4572-9e19-05473af45e86`). Arquivos: `index.html`, `data.js` (`window.LIB={tipos:{B01..B30:{nome,como,serve,gatilhos,fala}}, clips:[...], atualizado}`), `v/<id>.mp4` (loop de 6 s; o card mostra um quadro do próprio vídeo, sem pôster .jpg), `ref/B##.jpg`.
- Cada clipe: `tipo, nome, id, titulo (PT), fonte (Pexels|Mixkit|Magnific), gratis, ia, dur, luma, nota, pagina, baixar (Pexels/Mixkit), adicionado`.
- **Limites do artefato:** no máximo 512 arquivos por versão e 256 caminhos (files + remove) por chamada. Por isso só um .mp4 por clipe (cabem ~480 clipes). Passando disso, abrir uma segunda biblioteca por grupo de tipos.
- **Sempre acrescentar, nunca recriar:** ler o `data.js` atual do artefato (read_file / list_files), juntar os clipes novos sem repetir id, gerar `data.js` de novo e republicar com `publish_files` em modo patch (só `data.js` + os `v/` novos, base_version = versão atual). O `index.html` só muda se a interface mudar.
- Tipo novo de B-roll: acrescentar em `tipos` com nome, como é filmado, para que serve e palavras que chamam.

## Regras
- Nunca usar cena de filme ou série (Rocky, Interstellar etc.). Buscar o equivalente licenciado com a mesma sensação; o que não existir no banco vira take de IA.
- **Fontes, nesta ordem (o Eduardo não quer depender do Magnific):**
  1. **Pexels pelo catálogo aberto** — dataset `jovianzm/Pexels-400k` no Hugging Face (MIT): 400.476 vídeos com título, miniatura e link. Baixar `https://huggingface.co/datasets/jovianzm/Pexels-400k/resolve/main/pexels_400k.parquet` (18 MB, precisa de `pip install pyarrow`). Sem chave e sem crédito. Miniatura: `images.pexels.com/videos/<id>/...jpg?w=480`. Prévia leve: `https://www.pexels.com/download/video/<id>/?h=360&w=640` (redireciona para o arquivo 640×360; se der 404, tirar os parâmetros). Arquivo final: `https://www.pexels.com/download/video/<id>/` (Full HD/4K). Licença Pexels: uso comercial livre, sem atribuição. A busca pelo site e a API do Pexels bloqueiam o terminal; o catálogo resolve.
  2. **Mixkit** — grátis, sem chave, licença livre para uso comercial; o terminal acessa.
  3. **Pixabay** — só com chave de API gratuita do Eduardo.
  4. **Magnific/Freepik** — banco da assinatura, só como opção a mais.
- **Magnific não se baixa pelo Claude:** `stock_download` (API) cobra 600/150 créditos por vídeo, mas baixar pelo site com a assinatura Premium não gasta crédito. Então a biblioteca guarda o link da página (`https://www.magnific.com/premium-video/x_<id>` redireciona para o vídeo certo) e o Eduardo baixa logado. Só usar `stock_download` se ele pedir, com o total de créditos confirmado antes.
- Uma página publicada não carrega imagem de site de fora: as prévias precisam ser baixadas e publicadas como arquivos da própria página.

## Passo a passo
1. **Quebrar o roteiro em trechos** de 3 a 6 palavras (um trecho = um plano de ~1,5 s).
2. **Achar a palavra concreta** de cada trecho e transformá-la numa imagem literal ("do seu trabalho" → pessoa de costas numa escrivaninha com abajur; "decisões" → xadrez; "esperança" → mãos com vela no escuro). Gente de costas, em silhueta ou fora de foco.
3. **Busca em inglês** com o assunto + 1 ou 2 modificadores (cinematic, slow motion, dark, silhouette, backlit).
   - Pexels (primeiro), no catálogo: filtrar títulos por palavras-chave (regex), ficar com os 1.500 mais vistos, ordenar pela similaridade CLIP texto-texto com a descrição da cena, pegar os 60 primeiros, baixar as miniaturas e ordenar pela fórmula do passo 6 aplicada às miniaturas. Codificar texto em lotes de 128 e imagem em lotes de 16 (a máquina tem 2 CPUs e 7 GB; lote grande mata o processo). Não codificar os 400 mil títulos inteiros: leva horas. Script de referência no doc do projeto `claude/broll-buscador-gratis.md`.
   - Mixkit: `curl https://mixkit.co/free-stock-video/discover/<palavras-com-hífen>/`; cada item tem `item-id-value="<id>"`, `alt` (título) e `href` da página. Prévia `https://assets.mixkit.co/videos/<id>/<id>-360.mp4`, arquivo final `.../<id>-1080.mp4` (grátis). Pegar até 10 por busca.
   - Magnific: `mcp__Magnific__stock_search` com content_type=video, video_type=footage, orientation=landscape (vêm 50).
4. **Pré-seleção pelo título:** ~13 candidatos por trecho, tirando o que é fora do assunto. Guardar id, o uuid do previewUrl (`videocdn.cdnpk.net/videos/<uuid>/horizontal/...`), se é gratuito (creditCost 150) e se é IA (aiGenerated). Salvar num `cands.json`.
5. **Baixar as prévias** com curl, em paralelo (Pexels: a de 640×360; Mixkit: o 360p; Magnific: `.../previews/magnific_watermarked/small.mp4`). Conferir a duração: há vídeo de menos de 1 s no Pexels, que não serve.
6. **Ordenar com CLIP** (open_clip ViT-B-32, laion2b_s34b_b79k): média de 3 quadros (25/50/75%) da prévia. Pontuação = 0,40 × z(parecença com a média dos quadros de B-roll de referência) + 0,35 × z(similaridade com "a cinematic film still: <busca>") + 0,25 × z("cinematic film still, shallow depth of field, moody dramatic lighting, film grain" menos "cheap corporate stock video, flat lighting"). z = normalizado dentro do trecho/tipo, juntando todas as fontes na mesma régua. No Mixkit, descartar relevância z < −0,3. Referência de estilo: quadros de B-roll não-filme do DeepStory (zip `deepstory_quadros_referencia.zip`, pasta broll).
7. **Conferir** uma folha de contato com os candidatos antes de publicar e tirar à mão o que está fora do assunto (o CLIP às vezes acha que carro, alienígena ou assalto servem). Evitar crianças em destaque e rosto reconhecível em close quando o Thiago for quem fala.
8. **Entrar na biblioteca:** cortar 6 s de cada prévia (640 px, H.264 CRF 30, sem som) + pôster, título curto em português, e acrescentar na Biblioteca de B-roll (ver acima). Se o pedido veio de um roteiro, dizer quais tipos/clipes servem para cada trecho.
9. **Depois da escolha:** Pexels e Mixkit — baixar o arquivo final direto (grátis) e entregar nomeado pelo trecho. Magnific — mandar os links para o Eduardo baixar no site com a assinatura (sem crédito).

## O que não achar no banco
Gerar com IA no estilo (skills magnific-space-takes / diretor-de-cinema): mesma luz baixa, contraluz, foco raso, câmera parada ou lenta, pessoa sem rosto reconhecível.