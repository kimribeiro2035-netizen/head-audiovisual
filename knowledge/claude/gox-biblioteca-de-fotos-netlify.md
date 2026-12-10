# GoX · Biblioteca de fotos para o Netlify (02/10/2026)

Pedido do Eduardo: uma página para subir no Netlify, acessar de qualquer lugar e baixar as fotos originais em alta resolução, por personagem. Depois ele pediu também um campo para os prompts base de cada personagem.

## Versão atual (v3, corrigida às 14h05)
Pasta `site-biblioteca-gox/`:
- `index.html` (4,7 MB), **autossuficiente**: miniaturas, prévias, fonte Archivo e JSZip embutidos. Abre certo sozinho, em qualquer lugar, inclusive na prévia do app do Claude.
- Originais (byte a byte) em pastas ao lado do `index.html`: `fotos-parte-01` (dentro do zip principal) até `fotos-parte-11` (zips separados) e `magnific-precise.png` na raiz.
- `_headers` e `robots.txt` (noindex).

Ao abrir, a página confere quais originais existem (HEAD no site publicado; fora de site, testa um original pequeno). O que não está lá fica com o download desligado e uma faixa no topo diz quais pastas faltam. Ela também aceita o arranjo antigo `fotos/<personagem>/<arquivo>`.

Por personagem, duas abas:
- **Fotos** (`#caua`, `#th`): filtro por tipo, download do original, botão de RAW quando existe, seleção de várias com zip montado no navegador (sem recompressão; acima de 150 MB sai em partes), visualização ampliada com setas.
- **Prompt base** (`#caua/prompt`, `#th/prompt`): texto com "Copiar prompt" e "Baixar em .txt"; quando há explicação de uso, ela aparece ao lado.

Dados na constante `CATALOGO` do `index.html`. Por foto: `arquivo`, `url`, `slug`, `titulo`, `detalhe`, `genero`, `w`, `h`, `bytes`, `formato`, `transparente`, `raw`, `thumb` e `previa` (data URI). Por personagem: `prompt` com `titulo`, `nota`, `texto` e, opcionais, `serve`, `fixo`, `livre`, `camadas`, `fluxo`, `regra`, `regraCurta`, `objetivo`, `usos`.

## Bugs encontrados e corrigidos
1. **`index.html` solto abria quebrado** (12h55): dependia de arquivos vizinhos (miniaturas, fonte, zip). Resolvido embutindo tudo.
2. **Clicar em Thiago não fazia nada na prévia do app** (14h00, print do Eduardo com `SecurityError ... replaceState`): a prévia roda a página numa moldura isolada, onde o navegador proíbe `history.replaceState`; o erro interrompia a troca de personagem e de aba. Resolvido com `try/catch` em `gravarHash`. Num site publicado esse erro não acontecia.
3. Pasta publicada incompleta entregava página de erro no lugar do original. Resolvido com a conferência dos originais.

Lição para as próximas páginas: o Eduardo abre o HTML na prévia do app antes de publicar. Testar sempre dentro de um `iframe srcdoc` com `sandbox`, não só em `http://` e `file://`, e não deixar chamada de `history`/`storage` sem proteção.

Testado só em Chromium (computador, tela de celular e moldura isolada); Safari/iPhone não foi testado.

## Acervo (23 fotos, 25 arquivos, 384 MB)
- **Cauã** (5, tudo Estúdio): frontal braços cruzados · três quartos braços cruzados · sentado no cubo com holofotes (PNG 25,8 MB) · sentado no cubo fundo liso · polo recortado (WebP 800×1250, fundo transparente). As quatro primeiras são 3072×5504.
- **Thiago / TH** (18):
  - Estúdio (3): retrato sorrindo · retrato sério de gola alta · mão no queixo.
  - Visita (14): 6 da ZV-E10 (3 sozinho em frente à loja em obra, 3 com franqueado) + 8 da ILCE-6600 exportadas do Lightroom (camisa preta, com franqueado e conversando). Duas têm RAW `.arw`: "Com franqueado, plano aberto" (DSC09855) e "Andando, fora de foco" (DSC09990).
  - Loja pronta (1): 11008×6144, 121,5 MB, o `magnific-precise.png` do Eduardo (baixa como `th-loja-pronta-horizontal.png`).

## Prompts base (texto como o Eduardo enviou)
- **Thiago**: "THIAGO — MASTER CHARACTER IDENTITY PROMPT" (3.868 caracteres, inglês), com a explicação de uso: três camadas (01 identidade = prompt base + fotos reais · 02 referência visual = como será fotografado · 03 prompt da cena = o que acontece), lógica do sistema, regra principal ("Referência = estética. Fotos do Thiago = identidade.") e objetivo final.
- **Cauã**: "Base Face Prompt for Cauã" (1.422 caracteres, inglês), retrato fechado em fundo cinza claro, campos de [Image Type] a [Negatives]. Sem explicação de uso.

## Como montar
1. Descompactar `site-biblioteca-gox.zip`.
2. Descompactar `fotos-parte-02.zip` a `fotos-parte-11.zip` e arrastar as dez pastas para dentro de `site-biblioteca-gox`.
3. Copiar o `magnific-precise.png` para dentro de `site-biblioteca-gox` (mesmo nome).
4. Arrastar `site-biblioteca-gox` para o Netlify.

## Pendências
- O limite de envio do chat fica em torno de 26 MB por arquivo; por isso os 11 zips, e o PNG de 121,5 MB não foi enviado.
- Pedido de acesso à Mesa do Mac para gravar a pasta pronta expirou sem resposta; refazer só quando o Eduardo disser que quer.
- O link do Netlify é público para quem tiver o endereço (só fica fora dos buscadores).
