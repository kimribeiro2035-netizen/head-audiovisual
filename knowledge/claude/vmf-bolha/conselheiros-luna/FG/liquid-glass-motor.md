---
tags: [ferramenta, motor, liquid-glass, vidro, motion, vmf]
criado: 2026-11-27
atualizado: 2026-11-27 14:50
fonte: chat "Liquid Glass" (agente Liquid Glass)
---
# 🧊 Motor Liquid Glass: plano em JSON vira filme com vidro de verdade

> Pedido de 27/11/2026 (05:12): "Reproduza esse vídeo 200% (https://pin.it/52IBbx8nn) e crie o motor Liquid Glass".
> **O motor está pronto e testado. A reprodução do vídeo está pendente:** o link do Pinterest não abre da nuvem (o Pinterest não libera leitura automática e os navegadores do computador não estavam ligados à conversa). Falta o usuário anexar o arquivo do vídeo.

## Onde está
- **GitHub (no ar desde 27/11, 14:47):** `kimribeiro2035-netizen/motor-liquid-glass-apple`, **privado, sem colaboradores** (só o dono entra). Ramo `main`, commit `0e15688`. Nome pedido pelo usuário ("motor liquid glass apple"). Vai sem `lib/` (licença do plugin) e com as fontes.
- Código no projeto: `claude/liquid-glass-motor/` → `motor.js`, `motor.html`, `gravar.py`, `som.py`, `preparar.sh`, `LEIA-ME.md`, `marcas/vmf.json`, `planos/vmf-demo.json`, `planos/vmf-titulo-vidro.json`.
- **Fora do projeto e do GitHub (têm licença própria):**
  - `lib/`: três arquivos do plugin Agentic Liquid Glass 1.5.0, sem alterar: `web/agentic-liquid-glass.js`, `web/own-presets.js` e `web3d/vp-glass-3d.js`. O `preparar.sh` copia.
- `fontes/`: `Archivo.ttf` e `PlusJakartaSans.ttf` (OFL), de `raw.githubusercontent.com/google/fonts/main/ofl/archivo/Archivo[wdth,wght].ttf` e `.../plusjakartasans/PlusJakartaSans[wght].ttf`. Estão no GitHub, não no projeto.
- Entregue no chat: `motor-liquid-glass.zip` (motor completo, com `lib/` e `fontes/`) e `vmf-motor-liquid-glass-demo-v2.mp4` (filme de prova corrigido).

### Como o repositório foi criado (vale para os próximos)
A sessão da nuvem não cria repositório pela API (barrado) e só enxerga os que já existem. O que funcionou: com o computador ligado à conversa, criar o repositório em `github.com/new` pelo Chrome do usuário (já logado), marcar **Privado**, e só então ligar o repositório à sessão e dar o `push`. Repositório novo aparece para a sessão assim que existe; o problema de antes era que `vmf-motor-liquid-glass` nunca tinha sido criado.

## Como funciona
- `motor.html` + `motor.js`: `renderAt(t)` desenha o quadro inteiro só a partir do tempo. Ordem: fundo → atrás → vidros (em passos) → por cima → corpo 3D → câmera → frente → acabamento.
- `gravar.py`: abre o motor num Chrome sem janela, pede cada quadro em JPEG, manda direto para o ffmpeg (um MP4 por processo, depois junta sem recodificar) e põe o som. Tem `--quadros` (imagens paradas), `--de/--ate`, `--formato`, `--previa`, `--folha`, `--borrao`, `--ss`.
- `som.py`: efeitos sintetizados (sopro, pop, tique, vidro, impacto, brilho, sobe) e cama de fundo, nos tempos do plano. Sobe até −14 LUFS com pico em −1,5 dBTP; o limitador tira no máximo 4 dB.
- Marca: `marcas/vmf.json` no mesmo formato do presenter-reel (limão #E9F56A, Archivo 900, Plus Jakarta Sans 600), mais `fundo` (base e cores).

## O que o plano sabe fazer
- Fundos: `faixas` e `orbes` (nas cores da marca, fecham em laço), `nativo` (os do plugin), `imagem`, `video`, `cor`.
- Vidro 2D: pílula, círculo, cartão e letras de vidro; presets e os 30 parâmetros; **mistura de presets no tempo** (`chaves.preset`); transformar pílula → círculo → cartão animando `l`, `a`, `r`.
- **Passos:** o vidro do passo 1 refrata o do passo 0 com o conteúdo dele (lente andando sobre a barra de abas). `ancora` prende uma forma a outro vidro.
- Por cima do vidro: texto, número (porcento, tempo, moeda), ícone (20), barra, ponto, imagem.
- Corpo 3D (esfera, disco, pílula, gota, lente) sobre o quadro inteiro, com posição, rotação e ondulação por chaves.
- Legendas com palavras subindo uma a uma e destaque no degradê da marca; assinatura.
- Câmera (zoom, deslocamento, giro, tremor), vinheta, grão, borrão de movimento.

## Defeito da esfera (apontado pelo usuário às 06:10) e correção
O usuário marcou um quadro do primeiro filme: dentro da esfera havia um **disco cinza fosco, granulado, de borda dura**. Era defeito. Causas medidas e o que mudou:

| Causa | Correção |
|---|---|
| Fundo longe demais (3,4 raios): a imagem dentro da esfera encolhia e o resto caía fora do quadro, formando o disco de borda dura. | `distancia_fundo` passou a ser em **raios do corpo**, padrão 2,4 (imagem invertida e nítida enchendo a esfera). |
| A esfera passava só por cima do cartão fosco, depois de o conteúdo sumir: refratava um borrão cinza. | A esfera agora passa por cima do número e da barra, e o conteúdo do cartão só some depois que ela sai. |
| Luz do preset "Neon Lens" é toda difusa (`soft` 0,6 a 0,9): sem brilho, vidro com cara de fosco. | Luz própria do motor: duas caixas de luz de borda firme (`soft` 0,14 e 0,16), preenchimento fraco e ambiente neutro. |
| 8 amostras de cor: franja de arco-íris granulada. | 16 amostras no corpo. |
| Grão de filme por cima (0,012). | 0,005 no filme de prova. |

Também medido: antisserrilhado no passo 3D amolece o quadro inteiro (−9% de nitidez no texto). Por isso o motor faz **duas passadas** quando o corpo está visível: quadro inteiro com 1 amostra por pixel, e só o corpo com antisserrilhado, juntados por uma máscara redonda de borda suave.

Distâncias testadas sobre conteúdo nítido: 1,0 dá defeito (buraco preto); 1,15 a 1,5 fica no foco da esfera e vira preenchimento liso; 2,0 a 2,6 é o ponto bom; 3,4 encolhe e escurece a borda.

## Teste (27/11)
- Filme de prova `planos/vmf-demo.json`: 10 s, 1080×1920, 30 fps, em laço. Lente sobre "VMF" → cartão fosco com contador → barra de abas com lente → esfera 3D rolando sobre o número.
- **v2 (06:26):** na nuvem, sem placa de vídeo (llvmpipe), qualidade `media`, 2 processos: **8,2 min** para 300 quadros (1,6 s por quadro em média). 11,3 MB. Som −14,6 LUFS, pico −1,4 dBTP.
- Conferido na v2: folha de contato, recortes da esfera em tamanho real tirados do MP4 final (9 quadros), movimento entre quadros sem saltos, emenda do laço (13,7 entre vizinhos de 13,2 e 14,6).
- Também testados em imagens paradas: 16:9 com o mesmo plano, letras de vidro (`vmf-titulo-vidro.json`), dois textos de vidro no mesmo quadro, fundo de vídeo (busca quadro a quadro certa), fundo de imagem com zoom, borrão com 4 subquadros, prévia ao vivo.

## Lições
- **Olhar o corpo 3D em tamanho real antes de entregar.** Na folha de contato reduzida o defeito da esfera não aparecia; no celular com zoom, sim.
- **Corpo 3D sobre conteúdo nítido**, com `distancia_fundo` entre 2 e 3 e luz de borda firme.
- **Emenda do laço:** opacidade e zoom com `peso`/`entra` encostados na emenda dão um piscar de um quadro. Usar `suave` dos dois lados.
- **Grão pesa no arquivo:** grão de 1 px a 0,025 levou o filme a 75 MB. O grão é de 2 px e fraco; CRF 17 com teto de 20 Mbps.
- **Som só de efeitos:** normalizar direto para −14 LUFS fazia a cama de fundo virar um zumbido alto. A cama ficou 9 dB mais baixa e o ganho é limitado pelo pico.
- **Lente sobre letras brancas:** Droplet vira uma bola branca. Prism mostra a letra ampliada com borda de arco-íris.
- O plugin roda o caminho de canvas (VPLiquidGlass, VPGlass3D) mesmo sem placa de vídeo. Só os blocos `data-glass` caem no CSS.
- O passo 3D sozinho é rápido (0,5 s em 1080×1920 sem placa). O que pesa é o vidro 2D com frost em `q` 2 ou 3.
- O comando `rm` com curinga é barrado na nuvem. O gravador sobrescreve os arquivos de mesmo nome.
- **GitHub:** antes de dizer que um repositório "não aparece", abrir a lista de repositórios do usuário no navegador e conferir se ele existe.

## Próximos passos
1. Receber o arquivo do vídeo do Pinterest e medir: cortes, tempos de cada batida, quadros de troca. Com o computador ligado à conversa, dá para tentar abrir o link pelo Chrome do usuário.
2. Escrever o plano da reprodução, comparar REF × RÉPLICA nos mesmos instantes e gravar.
3. ~~Subir no GitHub~~ feito em 27/11 (`motor-liquid-glass-apple`, privado).
4. Site do Liquid Glass ([[liquid-glass-pagina-vmf]]): o usuário perguntou "cadê o site" às 06:23. Só existe em zip; publicar como link exige ler inteiros os arquivos do plugin antes.
5. Se a referência pedir algo que o motor não tem (forma livre, mais de um corpo 3D), estender o motor.
6. Virar skill, como o presenter-reel.

## Relacionadas
- [[liquid-glass-pagina-vmf]] (página da VMF com o vidro ao vivo)
- [[presenter-reel]] (mesmo formato de marca e de plano)
- [[replicas-sites-estudo]] (método de comparação REF × RÉPLICA)
