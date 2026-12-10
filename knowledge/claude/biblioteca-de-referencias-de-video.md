# Biblioteca de referências de vídeo (Genjutsu · Seedance 2.0 4K · Seedance 2.5)

Criada em 05/10/2026, a pedido do Eduardo. Cada referência guarda quatro peças de um vídeo feito com IA: o vídeo original, as referências utilizadas, o prompt e o vídeo final. Serve para repetir o que deu certo e para virar tutorial. Uma referência também pode entrar só com o vídeo original e ser refeita depois (RV-002).

**Página no Claude:** https://claude.ai/artifact/4UcNe25t2XBEzrSSNX346K (versão 2, 05/10/2026)

| ID | Referência | Peças | Técnica | Status |
|---|---|---|---|---|
| RV-001 | Porsche rosa vira BMW M4 com samurai | 4 de 4 | troca de carro, personagem e cenário mantendo a câmera | capturado, com defeito de cor e de placa |
| RV-002 | Loop em FPV: Hummer, dançarino e gato em Tóquio | 1 de 4 | loop: o último quadro repete o primeiro | referência (só o original, de @shoha_jin) |

Próximo número livre: RV-003.

## Onde fica
- **Página** (publicada em 05/10/2026, depois que o Eduardo pediu para abrir a biblioteca no Claude; a primeira decisão, "só no Obsidian", foi substituída no mesmo dia). É privada até ele compartilhar. A RV-002 traz o vídeo inteiro de outro criador: pensar nisso antes de abrir o link para fora.
- **Cofre PRIVATE**, pasta `05-CONHECIMENTO/IA Vídeo/biblioteca-de-referencias-de-video/`. É onde os arquivos completos ficam:
  - `biblioteca-de-referencias-de-video.md`: o mapa e a tabela das referências. Está nas caixinhas Bibliotecas, Biblioteca de referências e Seedance.
  - `guia-motores-genjutsu-seedance.md`: qual motor usar e o limite de cada um. Está nas caixinhas Seedance, Ferramentas e Tutoriais.
  - uma pasta por referência: `rv-00N-nome-curto/`, com a ficha, os arquivos e um `_INDEX.md`. Cada ficha entra na caixinha Biblioteca de referências.
- O molde de ficha: `05-CONHECIMENTO/Organização Cerebral/Modelos/modelo-ficha-referencia-de-video.md`.
- Memória no cofre: `99-MEMORIA-CLAUDE/ia_video_biblioteca_de_referencias.md` (só no cofre; a memória interna do Claude no Mac não foi gravada).

## A página
- Três abas: **Referências** (menu à esquerda, a referência aberta à direita), **Motores** (as três perguntas e a tabela) e **Como adicionar** (passos e modelo de mensagem para copiar).
- Menu: filtros Todas, Casos completos e Só o original. Cada item mostra a capa do original e a do final; sem final, a segunda capa é um quadro vazio tracejado.
- **Caso completo** (RV-001): original e final andando juntos (um botão, uma barra, 0,25×, 0,5×, 1×, passo de um quadro, Loop, trechos da câmera clicáveis); ao lado, "O que veio de onde", item a item, com selo e o botão "Ver aos X s"; depois as referências (abrem em modal), o prompt com botão de copiar, o que aprender, o que testar na v2 e o que falta confirmar.
- **Só o original** (RV-002): um vídeo só, em loop por padrão, e ao lado dele o último e o primeiro quadro (a emenda); a coluna da direita vira "Como o loop fecha"; entra a faixa "As quatro peças" (guardado ou falta); "Para a v2" vira "Como refazer".
- Tudo sai do objeto `BIB` no topo do script (`refs`, `motores`, `adicionar`). Campos que mudam o desenho da ficha: `pecas` (4 = caso completo), `loop`, `sum` (resumo próprio da coluna da direita), `leitura_titulo`, `v2_titulo`, `aberto_titulo`, `nota_player`, `criador`. Em `leitura`, `r` é a classe do selo (`ok`, `bad`, `none`, `hl`) e `rot` o texto dele.
- Arquivos publicados por referência, em `rv-00N/`: `original.mp4` e `final.mp4` (cópias leves para a web: H.264 CRF 21 ou 22, um quadro-chave por segundo, sem som; o limite é 15 MB por arquivo), `capa-original.jpg`, `capa-final.jpg`, `ref-N-papel.webp` e a miniatura `ref-N-papel-p.jpg`. Na RV-002: `original.mp4` (só os 14,96 s do loop), `capa-original.jpg`, `q-primeiro.jpg`, `q-ultimo.jpg`.
- Sem capabilities (página estática).
- Visual: escuro único, irmão da Biblioteca de reels (Outfit + Inter, abas no topo), com amarelo claro como destaque. Verde, vermelho e cinza ficam só para o veredito.
- Fonte da página nesta sessão: `scratchpad/site/biblioteca-de-referencias-de-video.html`. De outra conversa, ler o artifact pelo link e republicar com `url`.
- Conferido antes de cada publicação, em 1440 px e 400 px: sem erro de script, sem rolagem horizontal, imagens carregando, troca de referência, filtros, abas, modal fechando por Esc, "Ver aos X s" levando a barra ao trecho certo. Os vídeos não tocam no navegador de teste (sem H.264), então a reprodução só foi vista pelo Eduardo.
- Bug da versão 1 corrigido antes de publicar: `querySelector("#st+")` é seletor inválido e derrubava o player inteiro; os botões de passo viraram `#stm` e `#stp`.

## Como é uma referência
- Arquivos no cofre com nome padrão: `rv-00N-original.mp4`, `rv-00N-ref-1-papel.webp` (o papel da imagem vai no nome), `rv-00N-final.mp4`. O prompt fica dentro da ficha, copiado como foi colado.
- O Claude acrescenta arquivos de conferência: `rv-00N-lado-a-lado.mp4` e `rv-00N-folha-comparativa.jpg` (caso completo); `rv-00N-folha.jpg` e `rv-00N-emenda-do-loop.jpg` (loop só com o original).
- A ficha tem a leitura: o que veio do original, o que veio de cada referência, o que falhou. Medido sempre que der: sincronia da câmera por fluxo óptico, matiz da cor do carro, texto de placa lido em quadro inteiro, semelhança entre primeiro e último quadro.
- Status: `referência` (só o original) → `capturado` (as quatro peças) → `conferido` → `repetido` → `tutorial`. Campo `publico` separado: sim, não, a confirmar.
- Uso interno e público (decisão do Eduardo): a interna é completa, e cada referência leva a marcação de se pode ir a público. O critério proposto, ainda não aprovado: só `sim` com original autoral ou autorizado, com crédito.

## Como entra uma referência nova
Mandar numa mensagem só: o vídeo original, as imagens de referência na ordem em que foram anexadas, o prompt colado, o vídeo final e uma linha com motor, modo e resolução. Se só houver o vídeo original, entra como `referência`. Entra no cofre e na página.

## Motores (conferido em 05/10/2026 no catálogo do Higgsfield)
| | Genjutsu | Seedance 2.0 | Seedance 2.5 |
|---|---|---|---|
| Para quê | refazer um vídeo mantendo câmera e movimento | entrega em 4K | take longo, muitas referências, editar e estender |
| Duração | a do vídeo de entrada, 4 a 30 s | 4 a 15 s | 4 a 30 s |
| Resolução | até 1080p | até 4K (1080p e 4K só no modo padrão) | até 1080p |
| Modelos no conector | `hf_mult_motion_control`, `hf_mult_replace_object` | `seedance_2_0` (modos std e fast) | `seedance_2_5` (t2v, omni_reference, video_edit, video_extension; rascunho 480p finalizável em 1080p em 7 dias) |

Genjutsu: 1 vídeo e até 30 imagens, prompt opcional; 15 s custam 40, 104 ou 144 créditos em 480p, 720p ou 1080p (Higgsfield, setembro de 2026). Os dois Seedance aceitam primeiro e último quadro (`start_image`, `end_image`). Limites de quantidade de referência vêm do fal (2.0: 9 imagens, 3 vídeos, 3 áudios; 2.5: 30, 10, 10) e podem ser outros no Higgsfield.

## RV-001 · Porsche rosa vira BMW M4 com samurai
- Original: passeio de câmera de 20 s por um Porsche 911 rosa fosco num estúdio rosa, com um manequim. 720×1280, 24 quadros por segundo, sem áudio. Dono e link a confirmar.
- Referências (5): folha da personagem samurai; grade do interior do M4; grade de detalhes externos; 7 vistas do M4 vermelho com a placa ALTERA; quadro horizontal do cenário (pátio japonês escuro, bordo vermelho, faixa com 侍).
- Final: 720×1280, 24 quadros por segundo, 20,04 s, sem áudio.
- O que deu certo: a câmera saiu sincronizada quadro a quadro (atraso 0; correlação do movimento lateral 0,81); cenário, personagem, roda e interior batem com as referências. Folhas com várias vistas funcionaram como referência sem duplicar o sujeito; a referência de cenário era horizontal e o vídeo vertical.
- Defeitos: o carro saiu verde fosco (matiz 165°) e as referências eram vermelho brilhante (355° a 5°); o Eduardo registrou como defeito da geração. O fosco é o do Porsche do original. A placa saiu ALTRRA nos planos de traseira. O verde é o oposto exato do rosa do original (345°) no círculo de cores: é uma medida, não uma explicação.
- Em aberto: motor e modo (o vídeo tem 20 s, então não foi um take do Seedance 2.0); o prompt certo (o texto informado fala de uma jaqueta de camurça, órbita de 180° e 6 s, e não descreve este vídeo); a ordem das imagens; o dono do original; se pode ir a público.
- Para a v2, ainda não testado: declarar no prompt o papel de cada imagem e a cor do carro, no formato do `magnific-genjutsu-workflow.md`; limpar a folha de vistas (fundo recortado com halo vermelho); dar à placa uma imagem própria.

## RV-002 · Loop em FPV: Hummer, dançarino e gato em Tóquio
- O Eduardo mandou em 05/10/2026 como "loop referência". Só o vídeo original; ainda sem versão nossa.
- De @shoha_jin (marca d'água o vídeo inteiro e cartela no fim). Link do post a confirmar.
- Arquivo: 720×1280, 24 quadros por segundo, HEVC, 30 MB, com áudio. 18,97 s: 14,96 s de vídeo e 4 s de cartela com o logo do Instagram.
- O que é: tomada única com câmera grande-angular em voo. Sai do asfalto, passa colada na roda de um Hummer verde rebaixado, fica de frente, sobe ao teto, gira em volta de quem dança, encosta no rosto de um gato no ombro, atravessa o capuz preto, voa para a frente e mergulha no asfalto.
- Como o loop fecha (medido): o último quadro antes da cartela e o primeiro são quase a mesma imagem (asfalto borrado com faixa branca; semelhança 0,83, cor média quase igual). Nenhum corte seco. Dos 11,2 aos 11,4 s há 7 quadros quase pretos (a passagem pelo capuz): é onde dá para esconder emenda entre duas gerações; se foi usada assim, o arquivo não diz.
- Câmera (fluxo óptico, segundo a segundo, com o script da skill decupar-referencia-para-prompt): movimento lateral acima de 80% da largura por segundo em 4 dos 15 segundos; tremor perto de 2%. Tudo "very fast / whip".
- Como refazer, ainda não testado: mesma imagem como primeiro e último quadro; cabe num take de 15 s do Seedance 2.0 (4K) ou do 2.5; se dividir em duas gerações, emendar no escuro; cortar a cartela e proibir texto e marca d'água no prompt; como vídeo de referência em peça publicada, só com autorização do criador (regra que já vale na GoX).

## Limite da transferência para o Mac
- `device_commit_files` com `stagedPath` recusou vídeos de 28,6 MiB e de 30,1 MiB (HTTP 400). Pelo `SendUserFile` + `fileUuid` passou o de 28,6 MiB, e o arquivo chegou idêntico byte a byte. O limite do `SendUserFile` é 30 MiB.
- Imagens e vídeos menores gravados por `stagedPath` ganharam um selo de procedência (Content Credentials) no arquivo; a imagem não muda (conferido byte a byte nos dois vídeos da RV-001).
- O `rv-001-final.mp4` tem 31,5 MB: foi gravado em duas partes e remontado no Mac, e o selo dele não valida. Para publicar, usar o `generation.mp4` do Eduardo.
