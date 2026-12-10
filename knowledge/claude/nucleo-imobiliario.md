---
tags: [imobiliario, nucleo, indice]
criado: 2026-10-01
atualizado: 2026-10-12
fonte: claude-project-vmf
---

# Núcleo Imobiliário — Videomaker do Futuro

Linha de trabalho do Videomaker do Futuro para projeto imobiliário: modelo 3D navegável, implantação no terreno, variações de projeto, ferramentas, aplicativos, prompts e vídeo com IA. O primeiro caso é a loja física da GoX. Tudo o que foi aplicado nele está guardado aqui para ser repetido em outro terreno e em outro tipo de imóvel (loja, prédio, condomínio).

Esta nota é o ponto de entrada. No Claude ela vive no projeto **vmf** como `claude/nucleo-imobiliario.md`; no Obsidian, em `08-NUCLEO IMOBILIARIO`.

## Como o núcleo funciona (a ponte)

Três chats do projeto vmf trabalham sobre o mesmo assunto. Eles não conversam entre si: o que os liga são as notas do projeto (na nuvem) e o Obsidian.

| Chat | O que faz | Notas que ele mantém | Página publicada |
|---|---|---|---|
| **Projeto 3D loja Gox** | A loja por dentro: planta, interiores, personagem, pontos de decisão | [[gox-loja-modelo-3d]] · `gox-loja-3d-codigo-e-continuidade` | GOX Loja 3D |
| **IMOBILIARIO - VFX** | Terreno, entorno, tráfego, montagem animada, carros reais, fotos, mapa para jogo e vídeo com IA | [[gox-modelo-3d-loja]] · [[gox-loja-externa-3d-como-foi-feito]] · [[gox-loja-externa-3d-codigo]] · [[gox-loja-externa-3d-carros]] · [[gox-loja-externa-3d-fotos]] · [[gox-loja-externa-3d-mapa-de-jogo]] · [[gox-loja-externa-do-chao-ao-ceu]] · [[imobiliario-estudo-vfx-unificado]] · [[altera-garage-terreno-gox]] | GoX Loja Externa 3D · VFX Imobiliário (estudo unificado) · Kit do Terreno GoX · Rising From The Earth |
| **Núcleo (este)** | Lê os dois, guarda o método, recebe demandas novas, alimenta o Obsidian | [[nucleo-imobiliario]] e as notas `imobiliario-*` · [[gox-loja-ficha-do-projeto]] | — |

Regras de uso:

1. Cada chat de produção escreve só nas suas notas. O núcleo não reescreve as notas deles: copia para o Obsidian e consolida o estado na ficha do projeto.
2. Antes de mexer num modelo, o chat lê a nota do outro e a ficha [[gox-loja-ficha-do-projeto]]. O erro mais caro de 01/10 veio de pular essa leitura (otimização feita na página errada).
3. Uma página publicada tem um chat dono. Dois chats publicando na mesma página geram conflito de versão.
4. Demanda nova entra em [[imobiliario-demandas]] e sai daqui para o chat certo.
5. Para sincronizar, peça neste chat: "atualiza o núcleo". Ele relê os dois chats e as notas, atualiza a ficha e copia para o Obsidian.

Frase para colar nos dois chats de produção, para eles passarem a ler o núcleo:

> Antes de continuar, leia no projeto `claude/nucleo-imobiliario.md` e `claude/gox-loja-ficha-do-projeto.md`. Ao terminar uma entrega, atualize a sua nota do projeto com o que mudou e o que ficou em aberto.

## Mapa de temas

| Tema | O que entra | Onde está |
|---|---|---|
| Projeto 3D | Planta para modelo navegável, interiores, texturas, luz, desempenho | [[imobiliario-metodo-projeto-3d]] |
| Imobiliário, terreno | Lote pelo mapa, implantação, entorno, acessos, tráfego, estratégia do local | [[imobiliario-metodo-terreno-e-entorno]] |
| Gamificação | Órbita, voo livre, personagem em 1ª e 3ª pessoa, elevador, minimapa, atendimentos interativos | [[imobiliario-metodo-projeto-3d]] |
| Variação de projeto | Pontos de decisão com opções clicáveis, ambientes renomeáveis, escolhas gravadas | [[imobiliario-metodo-projeto-3d]] |
| Vídeo imobiliário | Do chão ao céu, depth map do modelo, obra para pronta, sala pronta | [[imobiliario-metodo-video-ia]] · o estudo unificado, com os três modelos de montagem do terreno da GoX (voo por dentro, drone que trava e rua): [[imobiliario-estudo-vfx-unificado]] |
| Prompt | Prompts prontos de imagem e vídeo | [[gox-loja-externa-do-chao-ao-ceu]] · [[imobiliario-prompt-drone-loja-pronta]] · [[sala-pronta-moveis-surgindo]] · [[magnific-genjutsu-workflow]] |
| Ferramenta e aplicativo | Visualizador 3D, apresentações, exportação GLB, scripts de teste | seção "Ferramentas" abaixo · código e testes da página do terreno em [[gox-loja-externa-3d-como-foi-feito]] |
| Conteúdo imobiliário | Peças de divulgação a partir do modelo e dos vídeos | ainda sem nota: nada foi produzido |
| Replicar em outro local | Insumos, etapas, o que é fixo e o que muda por terreno | [[imobiliario-checklist-novo-local]] |

## Projetos

| Projeto | Tipo | Estado em 06/10/2026 | Ficha |
|---|---|---|---|
| GoX — loja Raja Gabáglia | Loja de franquia em lote de 2.500 m² | Dois modelos 3D no ar (o da loja na versão 13, pela nota de 02/10; o do terreno na versão 17, com carros reais e modo Fotos). O projeto do terreno também existe em GLB, para Blender e jogo. Vídeo e imagens ainda não gerados | [[gox-loja-ficha-do-projeto]] |

Projeto novo: duplicar [[template-projeto-imobiliario]] e seguir [[imobiliario-checklist-novo-local]].

## Páginas publicadas

- GOX Loja 3D (loja navegável, versão 13 em 02/10): https://claude.ai/artifact/4VzGyawaRSiLhrbFf9sWnP
- GoX Loja Externa 3D (terreno, entorno, trânsito, montagem, entrega, drift, 19 carros reais e modo Fotos; versão 17, de 06/10): https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg
- Rising From The Earth (tutorial do chão ao céu, com a seção Loja GoX): https://claude.ai/artifact/VgMwnNSbFFcLjaX32uLLi7
- VFX Imobiliário (desde 07/10, o estudo unificado: os três tutoriais num método só, com os guias em depth map, os quadros e os prompts do terreno da GoX): https://claude.ai/artifact/5PzpD5WiZu1VmSRBDDSTzS
- Kit do Terreno GoX (mapa, pontos de foto, vagas e três luzes, para o menu game car): https://claude.ai/artifact/BKG9MGzvLEYFTycJdNxcUn

## Ferramentas

| Ferramenta | Uso no núcleo |
|---|---|
| Three.js 0.160 (módulos, via jsdelivr) | Modelo procedural em código, publicado como página única |
| `pdftoppm`, `pdftotext` | Ler a planta em PDF: 700 dpi, recortes por zona |
| `ffmpeg`, `ffprobe` | Folhas de contato e quadros dos vídeos de referência |
| Playwright + Chromium em modo software | Capturas por vista, passeio roteirizado, teste aleatório |
| Checagem do trânsito (`chk.py`) | Ciclo inteiro a cada 0,1 s: nenhum carro toca outro nem um obstáculo |
| Auditoria de faces no mesmo plano (`zf.py`) | Achar por conta o que treme na placa de vídeo e não aparece no teste |
| Banco da página publicada | Nomes dos ambientes (`ambientes`) e escolhas (`decisoes`) |
| GLTFExporter + validador do glTF + Blender (módulo `bpy`) | O projeto em GLB para Blender e para jogo: mapa, mapa com carros e casca de colisão, conferidos fora da página. [[gox-loja-externa-3d-mapa-de-jogo]] |
| glTF-Transform e meshoptimizer (Node) | Converter os carros que o cliente manda: escala, orientação, menos triângulos, texturas reduzidas. [[gox-loja-externa-3d-carros]] |
| Modo Fotos da página do terreno | Imagem enquadrada e prompt para o gerador de imagens, com pose e ângulo da biblioteca de referências. [[gox-loja-externa-3d-fotos]] |
| Seedance 2.5 (Higgsfield ou Magnific) | Vídeo: do chão ao céu, troca de obra por loja pronta, sala pronta |
| Editor de imagem (Seedream, Nano Banana) | Keyframes de primeiro e último quadro |
| Skills do Claude | `decupar-referencia-para-prompt` (medir câmera), `seedance-prompting`, `linguagem-de-camera-seedance` |

## Regras que valem para todo projeto

- Separar sempre o que é medido (planta cotada) do que é estimado (render, vídeo, foto). A página e a nota dizem qual é qual.
- Ler a planta em 700 dpi desde o início. Em 110 e 300 dpi passaram cinco erros de leitura.
- Não implantar o prédio no terreno sem o mapa com o lote marcado e o croqui de distribuição. A implantação feita só pela foto aérea foi refeita pelo croqui e de novo pelo mapa.
- Uma página, um chat dono. Conferir o link antes de publicar.
- Definir a ordem da montagem animada com o cliente antes de animar.
- Não reproduzir logotipos de terceiros que aparecem nos renders. A marca aplicada é a do cliente.
- Não inventar uso para área que o cliente não definiu. Deixar vazia e perguntar.
- Carro no modelo reage como trânsito de verdade: dá a preferência, não atravessa outro carro, não raspa em obstáculo. Conferir pela conta, no ciclo inteiro.
- Antes de publicar, rodar a auditoria de faces no mesmo plano. O teste sem placa de vídeo não mostra o tremido que o cliente vê.
- Dizer o que não foi testado. A página do terreno foi aberta pelo Eduardo no computador dele em 02/10; as correções que saíram depois ainda não foram conferidas por ele. A página da loja e o celular continuam sem teste em aparelho real.

## Registro

| Data | O que mudou |
|---|---|
| 2026-10-01 | Núcleo criado. Método extraído dos chats "Projeto 3D loja Gox" e "IMOBILIARIO - VFX" e do chat "Prompt para vídeo da loja" (29/09). Fila de demandas aberta com o que ficou pendente nos dois chats. |
| 2026-10-02 | A pedido do Eduardo, o chat "IMOBILIARIO - VFX" atualizou direto o Obsidian (os dois cofres) e as notas do projeto com as versões 11 e 12 da página do terreno. Entraram: a nota [[gox-loja-externa-3d-como-foi-feito]], a pasta do código `gox-loja-externa-3d-codigo`, as demandas IMB-028 a IMB-035 e as lições de 02/10 no método do terreno. A ficha, a fila, o método e esta nota são do núcleo e foram editados por aquele chat nesta data. Na coluna da página "GOX Loja 3D", só a versão no ar foi atualizada, pela nota do chat dono; o núcleo ainda precisa reler os dois chats e consolidar. |
| 2026-10-12 | O chat "IMOBILIARIO - VFX" recebeu uma referência nova de montagem e a aplicou ao terreno como o modelo Rua (câmera na altura dos olhos); a pedido do Eduardo, os três modelos de montagem ficaram lado a lado no alto da página VFX Imobiliário, versão 4 ([[imobiliario-estudo-vfx-unificado]]). Entraram e saíram as demandas IMB-046 e IMB-047. Nada foi gerado: a IMB-009 segue esperando a escolha do modelo e o ok. No mesmo dia, às 14h03, o Eduardo pediu a curadoria do interior antes de gerar: a apresentação **Interior da Loja GoX** (https://claude.ai/artifact/D3Rh434MjwPWKYSgZG64H2) põe os 25 renders do projeto ao lado do modelo e faz oito perguntas (IMB-048). |
| 2026-10-07 | O chat "IMOBILIARIO - VFX" fez duas entregas e atualizou as notas dele: o kit do terreno para o menu game car ([[altera-garage-terreno-gox]], com a página Kit do Terreno GoX) e o estudo de vídeo unificado ([[imobiliario-estudo-vfx-unificado]], na página VFX Imobiliário, versão 3). Na fila entraram as demandas IMB-043 a IMB-045 e saiu a IMB-010. A nota [[imobiliario-metodo-video-ia]], que é do núcleo, não foi mexida: ela ainda diz que o depth map da montagem não foi gravado, e ele foi. |
| 2026-10-06 | O chat "IMOBILIARIO - VFX" atualizou de novo o Obsidian (os dois cofres) e as notas do projeto, agora com as versões 13 a 17 da página do terreno. Entraram três notas dele: [[gox-loja-externa-3d-carros]], [[gox-loja-externa-3d-fotos]] e [[gox-loja-externa-3d-mapa-de-jogo]]; a pasta do código passou para a versão 17. Na ficha, na fila e nesta nota, que são do núcleo, aquele chat mexeu só no que diz respeito à página do terreno: a coluna dela na ficha, as demandas IMB-036 a IMB-042 e a IMB-008, e as linhas de versão e de ferramentas aqui. O método do terreno ganhou a parte de exportar para jogo. O resto continua como o núcleo deixou em 02/10. |

## Relacionadas
- [[gox-loja-ficha-do-projeto]]
- [[gox-loja-externa-3d-como-foi-feito]]
- [[imobiliario-metodo-projeto-3d]]
- [[imobiliario-metodo-terreno-e-entorno]]
- [[imobiliario-metodo-video-ia]]
- [[imobiliario-estudo-vfx-unificado]]
- [[altera-garage-terreno-gox]]
- [[imobiliario-checklist-novo-local]]
- [[imobiliario-prompt-drone-loja-pronta]]
- [[imobiliario-demandas]]
- [[_GoX]] · [[gox-memoria]] · [[_IA Vídeo]]
