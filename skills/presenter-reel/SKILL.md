---
name: "presenter-reel"
description: "Editar sozinho um clipe cru de pessoa falando para a câmera num reel 9:16 com palavras atrás da cabeça, ícones em vidro, contador, zoom e som, na marca VMF ou outra."
---

# Presenter-reel (edição automática)

Entra um clipe cru (pessoa falando para a câmera, take já limpo). Sai `reel.mp4` 1080×1920, 30 fps, −14 LUFS, com:
- palavras-chave grandes **atrás da cabeça** (recorte da pessoa), com linha pequena em cima e letras que piscam ao entrar;
- faixa de **ícones 3D em vidro** que acendem no tempo da fala;
- **contador** em cartão de vidro (barras e número que sobe);
- **zoom in/out** nas palavras fortes;
- **assinatura** da marca no fim;
- **efeitos sonoros** sintetizados (whoosh, pop, tick, brilho) mixados com a voz.

Tudo o que vale saber do motor está no doc `claude/presenter-reel.md` do projeto vmf. Leia antes de mexer no código.

## 1. Montar o motor (uma vez por sessão)
1. Ler do projeto (Projects `project_read`) e gravar numa pasta `reel/`:
   - `claude/presenter-reel/motor.py` → `reel/motor.py`
   - `claude/presenter-reel/transcrever.py` → `reel/transcrever.py`
   - `claude/presenter-reel/preparar.sh` → `reel/preparar.sh`
   - `claude/presenter-reel/marcas/vmf.json` → `reel/marcas/vmf.json`
   - `claude/presenter-reel/exemplos/plano-vmf-teste.json` (só de exemplo)
2. `bash reel/preparar.sh` (dependências, fontes Archivo e Plus Jakarta Sans, modelo de recorte, 16 ícones Fluent Emoji).

## 2. Transcrever
`python3 reel/transcrever.py bruto.mp4 palavras.json --nomes "VMF, GoX, <nomes do vídeo>"`
Sempre passe `--nomes` com as marcas e nomes próprios: sem isso o Whisper erra marca ("WMF").

## 3. Escrever o plano (é aqui que está a edição)
Leia `palavras.json` e escreva `plano.json`. Regras:
- **Palavras grandes:** 1 a cada 2,5–4 s, a palavra que carrega o sentido da frase (substantivo ou verbo forte), escrita certa e com maiúscula inicial; `linha` = as 1–3 palavras faladas antes, em minúsculas. `de` ≈ 0,1 s antes de a palavra ser dita; `ate` 1,0–1,6 s depois. `pos: "atras"` (o motor acha a altura e vai para a frente sozinho se a cabeça tapar demais). Palavra curta (≤ 4 letras) pode ter `tamanho` 320–340.
- **Ícones:** quando a fala lista 2 a 4 coisas ("clínicas, barbearias e estúdios"), um ícone por item, `em` = segundo em que o item é dito; a faixa entra 0,3 s antes do primeiro e sai ~0,8 s depois do último. Ícones em `reel/assets/emoji`; outro ícone = baixar de `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/<Nome>/3D/<nome>_3d.png`.
- **Contador:** quando a fala tem número ou comparação ("de 4 horas para 3 minutos", "R$ 30 mil"). Cada barra com `em` no segundo em que o número é dito; `formato` tempo (valor em minutos), moeda, porcentagem ou numero; a barra de destaque com `cor: "marca"`, a de comparação `"neutra"`. Nunca invente número que a pessoa não falou.
- **Não sobrepor** ícones e contador (os dois ficam embaixo). Palavra grande pode coexistir com eles.
- **Zoom:** um por palavra grande, alternando 1,10–1,18.
- **Assinatura:** `{"de": <início da última frase>}`; texto e sub vêm da marca, ou passe `texto`/`sub`.
- Outra marca: copie `marcas/vmf.json`, troque degradê, acento, fontes (TTF em `assets/fonts`) e assinatura, e rode com `--marca`.

Formato completo dos campos: doc `claude/presenter-reel.md`, seção "Plano". Exemplo real: `plano-vmf-teste.json`.

## 4. Renderizar e conferir
1. Prévia rápida: `python3 reel/motor.py bruto.mp4 plano.json previa.mp4 --ate 4`.
2. Final: `python3 reel/motor.py bruto.mp4 plano.json reel.mp4` (~2 min para 13 s na nuvem).
3. Ler o log: cada palavra deve dizer `atrás, cobre 15–30%`. Se uma for para `frente`, a cabeça tapava demais: aceite, ou mude o texto, ou passe `y`.
4. Tirar quadros no meio de cada palavra, ícone, contador e assinatura (ffmpeg `-ss`) e olhar: palavra legível, cabeça cobrindo só o meio, nada em cima do rosto, valores do contador certos no fim.
5. Conferir o som: `ffmpeg -i reel.mp4 -af ebur128 -f null -` → I perto de −14 LUFS.
6. Mandar o `reel.mp4` com SendUserFile e dizer em uma linha o que foi destacado.

## Limites
- O bruto precisa ter áudio e já vir limpo (o motor não corta silêncio nem erro de fala).
- Pessoa com a cabeça colada no topo do quadro: as palavras tendem a ir para a frente.
- Borda clara fina no cabelo quando o fundo é escurecido.
- Ao melhorar o motor, atualize os arquivos em `claude/presenter-reel/` e o doc `claude/presenter-reel.md`.