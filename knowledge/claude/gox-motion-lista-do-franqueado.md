# GoX Franquias · motion "lista do que um franqueado não faz"

Criado em 15/10/2026. Estado (16/10, 13:35): **ENTREGUE. A versão aprovada é a opção 3 (app da GoX). O Eduardo monta o vídeo final manualmente no editor, então foi entregue só o motion (16,84 s) em alta, na pasta do Mac `GoX-Franquias-Export/GoX-Lista-Motion/`.**

## O vídeo
- Arquivo do Eduardo: `lista_do_que_um_franqueado_nao_faz__1.mp4`, 38,2 s, 2160×3840, 25 qps. Apresentador falando, fundo claro com palmeira.
- **O motion entra só na tela preta: 4,84 a 21,68 s** (16,84 s, quadros 121 a 541 do vídeo).
- Fala no trecho (tempos por palavra, Whisper small):
  - "Escolher um carro, avaliar e comprar não fica com você." (5,02 a 8,54; não 7,72, fica 8,02, com 8,26, você 8,54)
  - "Escolher o cliente, analisar o perfil e fazer o contrato também não." (8,88 a 12,96; também 12,66)
  - "Levar o carro para a revisão e toda gestão de multa e cobranças mensais também fica com GoX." (13,26 a 18,72; também 17,94, fica 18,34)
  - "E fica restando apenas uma tarefa para você," (19,16 a 21,56)
  - Depois do corte ele diz "conferir todos os meses o seu pagamento em sua conta".

## Entrega final (16/10, 13:35)
O motion fica na pasta do Mac `GoX-Franquias-Export/GoX-Lista-Motion/` e entra em 4,84 s do original: 16,84 s, 421 quadros, 25 qps, sem áudio.

| Arquivo | Tamanho | O que é |
|---|---|---|
| `GoX-Lista-motion-ProRes422HQ-4K-2160x3840.mov` | 349 MB | Ampliado com lanczos para o mesmo tamanho do vídeo original |
| `GoX-Lista-motion-ProRes422HQ-1080x1920.mov` | 126 MB | Resolução nativa do render |
| `GoX-Lista-motion-MASTER-lossless-1080x1920.mkv` | 72 MB | H.264 RGB sem perda; é a fonte |
| `GoX-Lista-motion-SFX.wav` | — | Só os efeitos, 48 kHz 24 bits, alinhado ao início do motion |

- Sobras que não puderam ser apagadas: `_partes_motion/` (partes da transferência) e `GoX-Lista-Motion/log1080.txt` (vazio).
- Como foi a transferência: o mkv foi dividido em partes de 25 MB, enviado e juntado no Mac, com o md5 conferido. O ProRes foi gerado no Mac com o ffmpeg do shell. Um processo em segundo plano morre ao fim da chamada, então é preciso rodar em primeiro plano; o 4K levou menos de 1 min.

## Correções finais (16/10, depois da aprovação às 10:26)
- **Pulo do carro quando o celular entra:** o fundo desfocado era desenhado 40 px maior.
  - Agora vai uma base nítida e, por cima, a cópia desfocada sem ampliar, sem bordas cinza.
  - A câmera também não faz mais vai e volta: o plano da roda (12,98 a 13,70) termina na pose de entrada do app.
- **Corte seco escondido em 12,98 (item 2 → 3):** vinha de janelas de mistura desalinhadas. Corrigido para `[12.95,13.75]` e `[13.70,14.15]`.
- **Placas:** colocadas por raio e pela normal da superfície.
  - A traseira fica no painel branco, na altura .84.
  - A dianteira fica no ponto mais à frente do para-choque, na altura .58 ("A de baixo", escolha do Eduardo).
- **Velocidade:** `shadowMap.autoUpdate=false`, com atualização uma vez por quadro, reduz pela metade o tempo dos quadros com desfoque.
- Quadros finais: `sb3d/final_app/f0121…f0541.png` (421 quadros, 1080×1920).

## Storyboard
- Artifact: https://claude.ai/artifact/XdEtZ9cHisYf3JXccAv46q. As decisões vieram pelo chat.
- Versões:
  - v1 (SVG)
  - v2 (3D com Taycan, Range e BMW)
  - v3 (logo, placa e X vazado oficiais, Taycan branca)
  - v4 (clean estilo Apple × estúdio azul)
- Logo, placa e X vazado oficiais:
  - página do Modelo de Design: https://claude.ai/artifact/3PpVtmbLF2osNygYD8tNSM
  - arquivos: `img/logo.webp`, `img/logo_dark.webp`, `img/x_vazada.webp`, `motionlib/plates/placa_gox.png`
- **Varredura da Taycan:** a malha tem amassados.
  - Correção: `smoothNormals` (300 passadas, vinco acima de 44°) e luz difusa.
  - Só funciona em branco e sem close no para-lama traseiro.

## Animação (versão clean estilo Apple)
### Regras que ficam (correções do Eduardo)
- Carro parado no centro; troca de cena por arco de câmera em volta dele. Carros que saem deslizam para fora do quadro, nunca ficam transparentes.
- O final segue na vista de cima, com giro lento e leve subida, sem câmera de vai e volta.
- O fechamento de cada item vira transição de letra com a fala:
  - "Não fica / com você."
  - "Também não."
  - "Também fica / com a [logo]."
- Cartões e frases com tempo na tela. Rodas paradas. Desfoque de movimento sutil. Notificações legíveis.
- **Nada some "do nada":** a peça cresce um pouco, encolhe, bate no chão e sai (mola com easeOutBack ou easeInBack).
- Cena 3: a oficina foi recusada. Das propostas 1 (anatomia) e 3 (app), **venceu a 3**, que pode ser reaproveitada em outros motions.
- Celular no estilo da referência dele: iPhone em titânio natural, em três quartos, com tela escura e fundo desfocado.

### Cena 3, app da GoX (`anim.js?v3=app`)
- iPhone 3D numa cena própria (`phScene`): `RoundedBoxGeometry` 0,78 × 1,6 × 0,088, titânio 0xd3cec5, vidro preto, botões e Dynamic Island.
- Posição: preso à câmera, 3,35 m à frente, escala 0,74, girado 0,72 rad em Y, −0,16 em X e −0,12 em Z.
- App em modo escuro, na ordem:
  - "Seu carro · Taycan · GO-X"
  - Revisão: "Agendada" vira "Concluída ✓"
  - Notificação: "Multa recebida · A GOX já está cuidando disso."
  - "Multa · Resolvida ✓"
  - "Cobrança do mês · Recebida ✓"
- Entra com mola de 13,6 a 14,2 e sai de 16,55 a 17,0.
- Funções reaproveitáveis: `drawScreen(t)`, `appCard(...)`, `phone(t)`, `phScene`.
- A opção 1 (anatomia) está em `?v3=anat` e na prévia `GoX-Lista-cena3-opcao1-anatomia.mp4`.

### Linha do tempo (tempo do vídeo)
| Tempo (s) | Evento |
|---|---|
| 4,84 a 5,25 | Entrada em branco |
| 5,02 / 5,32 / 5,62 | Escolha: Range, BMW, Taycan |
| 5,85 a 6,55 | Range e BMW saem deslizando |
| 5,98 | "Escolhido" |
| 6,42 / 6,72 / 7,02 | Procedência, laudo, quilometragem |
| 7,40 a 8,9 | "Compra à vista" |
| 7,72 a 8,8 | "Não fica / com você." |
| 8,70 a 9,45 | Arco ao item 2 |
| 8,95 | "Cliente." |
| 9,2 / 9,34 / 9,48 | Cartões |
| 9,9 | Destaque |
| 10,3 a 11,3 | "Perfil aprovado" |
| 11,55 a 11,95 | Vira contrato |
| 12,04 a 12,6 | Assinatura |
| 12,66 a 13,3 | "Também não." |
| 12,95 a 13,75 | Arco à roda |
| 13,6 a 17,0 | Celular |
| 16,75 a 17,45 | Vista de cima |
| 17,94 a 19,05 | "Também fica com a GOX." |
| 20,22 / 20,62 | "Sobra só uma tarefa." / "A sua." |
| 21,36 a 21,62 | Clarão |

## Código (ambiente da sessão, some com ela)
- `sb3d/anim.html` e `sb3d/anim.js`:
  - `window.seek(t)` usa o tempo do vídeo;
  - `scene3(t)` é a cena 3D; o overlay é HTML.
- Scripts de render: `renderx.py` (com `V3=app` no ambiente) e `rerender_app.py`.
- Cópias anteriores: `anim_v1/v2/v3.js`, `anim_oficina.js`, `anim_app1.js`, `anim_app2_bug.js`.
- Som: `lista/sfx.py app`; com `--stem`, gera só os efeitos.
- Lições:
  - Processo em segundo plano pode morrer sem aviso; conferir com `ffprobe`.
  - `pkill -f` com um padrão que aparece no próprio comando mata o próprio shell.
  - O servidor local (porta 8765) morre no limite de 2 h.
  - Conferir as bordas dos quadros com desfoque.
- Ressalva: as marcas Porsche, Land Rover e BMW ficam visíveis nos modelos.
