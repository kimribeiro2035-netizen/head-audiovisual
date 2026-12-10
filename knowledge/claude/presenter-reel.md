---
tags: [ferramenta, edicao-automatica, presenter-reel, reel, palavras-atras-da-cabeca, vmf]
criado: 2026-11-27
fonte: chat "Edição de vídeo - Automática"
---
# 🎬 Presenter-reel: edição automática de clipe de apresentador

> Pedido de 27/11/2026 (04:09): referência de um reel (@holcdenis) onde um clipe cru de pessoa falando entra e sai um reel editado, com **palavras atrás da cabeça, faixa de ícones em vidro, letras piscando, contador, zoom in/out e som**. Decisões do Eduardo: **motor + skill**, marca **VMF**. Não mandou clipe cru; o teste usou banco grátis (Mixkit 28287, apresentador em fundo verde, recortado sobre o Mixkit 4030 desfocado) com narração sintética Piper (pt_BR faber). A boca não bate com a fala: era só para testar o motor.

## Onde está
- Código no projeto: `claude/presenter-reel/` → `motor.py`, `transcrever.py`, `preparar.sh`, `marcas/vmf.json`, `exemplos/plano-vmf-teste.json`.
- Para montar numa sessão nova: ler os arquivos do projeto, gravar numa pasta `reel/` e rodar `bash reel/preparar.sh` (instala mediapipe, opencv-contrib, faster-whisper; baixa Archivo, Plus Jakarta Sans, o modelo `selfie_multiclass_256x256` e 16 ícones 3D Fluent Emoji, MIT).

## Fluxo
1. `python3 transcrever.py bruto.mp4 palavras.json --nomes "VMF, GoX"` (faster-whisper small, palavra a palavra; `--nomes` acerta marca: sem ele saiu "WMF" e "rio" no lugar de reel).
2. Claude lê a transcrição e escreve o **plano.json** (as palavras-chave, os ícones e os números vêm do sentido da fala; o `--auto` só escolhe palavras longas e serve de rascunho).
3. `python3 motor.py bruto.mp4 plano.json reel.mp4 [--marca marcas/vmf.json] [--ate 4]` → 1080×1920, 30 fps, −14 LUFS.
4. Conferir quadros (entrada de cada palavra, ícones, contador, assinatura) e o log `palavra 'X': atrás, cobre 22%`.

## Plano (campos)
- `palavras`: `de`, `ate`, `palavra`, `linha` (texto pequeno em cima), `pos` = `atras` | `baixo` | `meio`, opcionais `tamanho` (px, padrão 270, encolhe até caber em 92% da largura), `y` (0–1).
- `icones`: `de`, `ate`, `itens` [{`icone`: arquivo em assets/emoji, `em`: segundo em que aparece}], `y` (padrão 0,79).
- `contadores`: `de`, `ate`, `titulo`, `barras` [{`rotulo`, `valor`, `formato` = tempo (minutos) | moeda | porcentagem | numero, `cor` = marca | neutra, `em`}], `y` (padrão 0,76).
- `zoom`: [{`de`, `ate`, `escala` 1,08–1,18, `rampa` 0,35}], ancorado no rosto.
- `assinatura`: {`de`, `texto`, `sub`} (padrão da marca: "VMF · edição automática").
- `trilha` (opcional, não testado): {`arquivo`, `volume_db` −24}, com abaixamento na fala.

## Como cada efeito funciona
- **Recorte:** MediaPipe `selfie_multiclass` em VIDEO, 540×960, média 65/35 com o quadro anterior; refinado com guided filter na hora de compor. Cabelo + rosto dão a caixa da cabeça (mediana de 9 quadros).
- **Palavra atrás da cabeça:** procura a altura em que a pessoa cobre **~22%** das letras, perto do topo da cabeça; se nenhuma altura cobre menos de 45%, a palavra vai **para a frente**, a 64% da altura. Fundo claro atrás da palavra é escurecido até 38% (só o fundo, a pessoa não).
- **Letras piscando:** cada letra começa entre 0 e 0,32 s e pisca 0,2 s antes de firmar; saída com desfoque, escala 1,06 e fade em 0,22 s.
- **Vidro:** desfoque 20 px do que está atrás, ×0,78 + clareamento, brilho de cima, borda branca 42%.
- **Som (sintetizado, sem arquivo):** whoosh em cada palavra e zoom, pop em cada ícone, ticks no contador, brilho na assinatura; mix com a voz e loudnorm −14 LUFS.

## Teste (27/11)
- 13,3 s, 399 quadros: **2 min** para renderizar na nuvem (o recorte é ~0,2 s por quadro).
- Clipe 1 (podcast, cabeça colada no topo): a cabeça cobria 60–70% das palavras → criada a busca de altura e a ida para a frente.
- Clipe 2 (apresentador com espaço acima): as 4 palavras ficaram atrás cobrindo 20–23%. −13,8 LUFS.
- Erro corrigido: o contador mostrava "3 h 60" (arredondamento); agora arredonda os minutos antes.

## Limites conhecidos
- Borda clara fina no cabelo quando o fundo é escurecido (máscara de 256 px). Melhorar: apertar o limiar da máscara ou só escurecer longe da borda.
- O vídeo bruto precisa ter áudio.
- Não corta silêncios nem erros de fala: entra um take já limpo.
- Ícones só os 16 baixados; outro = baixar do Fluent Emoji (`<Nome>/3D/<nome>_3d.png`).

## Próximos passos
- Rodar num clipe cru real (Thiago, Cauã ou cliente) e medir o que o Eduardo mantém.
- Paleta de outras marcas em `marcas/` (GoX: azul #193452, dourado #B3A686, Gilroy/Aktiv).
- Corte de silêncio e de respiro antes do motor (aproveitar a lógica do FutureCut).

## Relacionadas
- [[futurecut]] (legenda, ganchos e loudnorm)
- [[vmf-legendas-referencias-pinterest-2026-11]] (famílias de texto e efeitos)
- [[future-sound-sfx-guia-de-uso]]
- [[00-escritorio-vmf]]
