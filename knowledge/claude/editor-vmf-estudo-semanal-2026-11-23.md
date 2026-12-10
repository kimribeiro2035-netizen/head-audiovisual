# Editor VMF · estudo semanal · 23/11/2026

Relacionado: [[editor-vmf]], [[editor-vmf-plano-de-fases-e-trilha-v2]], [[editor-vmf-estudo-semanal-2026-11-16]], [[gox-assinaturas-3-motions-site]], [[gox-clone-thiago-fase-4-video]], [[vmf-legendas-referencias-pinterest-2026-11]], [[future-sound-sfx-guia-de-uso]].

## Leitura que fiz (ler primeiro)
- A rodada era para domingo (22/11) e rodou na segunda (23/11), às 14h10 de Brasília. **Semana avaliada: 16/11 a 22/11.**
- **O Mac abriu.** Li, só lendo: `~/Editing-Notes` (MY_PREFERENCES, LESSONS, timing-log.csv, ESCOLA/DIARIO-DE-ESTUDO com 4 entradas de 16 a 18/11). Em `~/Movies/Edicao` olhei nomes, datas e tamanhos do que mudou desde 16/11, e medi o áudio de 4 finais com o ffmpeg (só leitura, nada foi gravado).
- **Plano de 3 meses (início 28/10): hoje é o dia 27, mês 1, semana 4.** O mês 1 fecha nesta sexta (27/11). Por isso, no fim, há uma revisão curta do mês 1. A avaliação completa de maturidade fica para o fim de janeiro de 2027.
- **O editor parou em 18/11 às 19h47.** Não há arquivo, linha de caderno nem entrada de diário de 19 a 22/11. A semana útil foi de 16 a 18/11.
- Demandas de edição que achei: **GoX Assinaturas 01** ("um carro para cada momento", motion 3D, 17/11), **GoX Assinaturas 04** ("comprar ou assinar", 18/11), **decupagem dos Conteúdos live dia 25** (Black Friday, 18/11) e a **faixa GOX de intro do C1** (16/11). A pasta da live dia 25 **não está dentro das pastas conectadas**: só sei dela pelo timing-log e pelo LESSONS. Não li o DECUPAGEM.md dela.
- Contei para as etapas só o que é edição. O FutureCut, o Future Sound (dev) e os sites não entram.

## A semana em números
| Item | Valor | Fonte |
|---|---|---|
| Demandas de edição mexidas | 4 (Assinaturas 01, Assinaturas 04, live dia 25, faixa do C1) | Mac + caderno |
| Nenhuma delas existia no Escritório com responsável "editor" | criei VMF-092, 093 e 094 | banco |
| Sequências montadas no Premiere | 5 (live dia 25, 9:16, J-cut, zoom, marcadores, `_VMF`) | timing-log |
| Projetos do Premiere salvos em `~/Movies/Edicao` | 0 (o projeto da live está fora das pastas conectadas) | Mac |
| `_edit/RELATORIO.md` | 0 (4ª semana seguida) | Mac |
| `DECUPAGEM.md` novo | 1 (live dia 25, segundo o timing-log) | timing-log |
| Linhas novas no timing-log | 1: live dia 25, **estimado 115 min, real 27 min** | timing-log |
| Rodadas de versão no Assinaturas 01 | 6 (v2, v3, v4, v5-A, v5-B, v6, v7 → FINAL 4K) em 4h30, 21 arquivos na mesma pasta, sem LEIA-ME | Mac |
| Arquivos para uma faixa de 2,5 s (C1) | 6, em 3 codecs (o arquivo estava certo; era bug do Premiere no Mac) | diário 16/11 |
| Correções do Eduardo registradas | 1 (v6 "911-corrigido": carro de cabeça para baixo na transição) | nome do arquivo + diário |
| Portão de áudio nos finais (−14 ±1 LUFS e ≤ −1 dBTP) | **Assinaturas 01 FINAL: −17,0 LUFS · −1,5 dBTP → não passa.** **Assinaturas 04 FINAL: −16,8 LUFS · −1,5 dBTP → não passa.** Pico ok, volume 3 dB baixo | medido hoje (1080-post e master HEVC) |
| Regras novas no MY_PREFERENCES | 0 (o arquivo não muda desde 04/11) | Mac |
| % de cortes mantidos sem mexer na `_VMF` | sem dados (a `_VMF` da live ainda não voltou corrigida) | — |
| Créditos de IA gastos pelo editor na semana | sem dados (só a referência `magnific_ref04…loja_v3` de 18/11 aparece; sem conta) | Mac |

## Maturidade por etapa
| Etapa | 16/11 | Agora (23/11) | Evidência |
|---|---|---|---|
| 1 Decupagem | Supervisionado | Supervisionado ↑ | live dia 25: 9 takes transcritos, escolha e DECUPAGEM.md em 27 min (estimado 115). Achou sozinho o take sem áudio (C2225) e o erro de 0,5–1 s do whisper; cortou pela energia. Falta a correção do VMF para medir |
| 2 Organização | Supervisionado | Supervisionado ↓ (alerta) | Assinaturas 01 com 21 arquivos e 7 versões numa pasta, sem LEIA-ME; faixa do C1 com 6 arquivos para 1 gráfico. A regra existe no diário (16 e 17/11), não no caderno |
| 3 Selects | Assistido | Assistido | live: escolha de take pela transcrição; não há prova de escolha pela imagem (raio-X #1) |
| 4 Primeiro corte | Assistido | Assistido ↑ | 1º corte no Premiere desde 04/11: 5 sequências com J-cut, zoom e `_VMF`. Ainda sem o retorno do VMF |
| 5 Versões de criativo | Supervisionado | Supervisionado | sem dados novos (v2–v7 do Assinaturas são rodadas de correção, não versões) |
| 6 Preparação de finalização | Assistido | Assistido | 2 FINAIS 3 dB abaixo do padrão (−17 LUFS); transição com carro invertido chegou ao Eduardo; 6 arquivos para a faixa do C1 |
| 7 Trilha | Assistido | Assistido | sem trilha nova aprovada; o estudo de 18/11 achou 6 falhas do "Na agulha" do Future Sound (SFX sem nível). Nos finais do Assinaturas: sem dados de aprovação da trilha |

Nenhuma etapa mudou de nível pelo 4º estudo seguido. A diferença desta semana: **apareceu o primeiro dado bom de decupagem e de corte no Premiere** (live dia 25, rápido e com diagnóstico próprio). O que segura as notas continua sendo a entrega: o volume dos finais e a pasta sem registro.

## O que foi feito, o que não foi e por quê
**Feito:**
- **GoX Assinaturas 01** (29 s, 9:16, motion 3D de plataforma-maquete): v2 → v7 e FINAL 4K (master HEVC 10 bits, 1080 para post e prévia), 17/11. Uma correção do Eduardo (911 invertido na virada da plataforma), refeita na v6.
- **GoX Assinaturas 04** ("comprar ou assinar"): FINAL 4K, 1080 e prévia, 18/11 às 03h20.
- **Conteúdos live dia 25 (Black Friday)**: decupagem e 5 sequências 9:16 no Premiere 26.5.3 com `_VMF`, em 27 min. 4 lições novas no LESSONS (take sem áudio, tempo de palavra do whisper, rabicho de áudio, import de XML).
- **Faixa GOX de intro do C1**: 2,5 s com alfa; o diário provou que o arquivo estava certo e que o problema é um bug conhecido do Premiere no Mac com ProRes 4444 do ffmpeg.
- **Escola**: 4 estudos (Premiere 27, alfa, transição 3D com gravidade, crítica do "Na agulha" do Future Sound).

**Não feito:**
- **Relatório por demanda** (4ª semana) e **LEIA-ME por rodada**. Por quê: as regras ficam no diário da escola, mas nenhuma entrou no MY_PREFERENCES, que é o que o editor lê antes de cada demanda.
- **Portão de áudio**: proposto em 16/11, não aceito ainda. Os dois finais da semana saíram 3 dB baixos.
- **Montagem do C1 no Premiere**: material pronto desde 11/11; só a faixa de intro andou.
- **VMF-048** (6 trilhas Somewhere na A3), **VMF-069** (Cauã 30 s, falta gravar) e **VMF-075** (legenda do beta, falta a versão final): parados.
- **19 a 22/11 sem atividade** de edição.

**Para conferir (sem alarme):** em 18/11, entre 19h32 e 19h47, ficaram vazias as pastas `FINAIS_9x16_SOCIO/AZUL, BRANCO, DOURADO`, `FINAIS_PARA_DRIVE/CRIATIVO dashboard`, e saíram arquivos de `takes de respiro` e `C1…/Thiago/_original_GARAGEM`. Parece mudança para o Drive ou arquivamento. Se não foi você, vale olhar.

## Padrões de erro da semana
| Tipo | Vezes | Exemplo |
|---|---|---|
| QC de entrega (volume) | 2 finais (4 arquivos) | Assinaturas 01 e 04 a −17,0 e −16,8 LUFS (o padrão é −14 ±1) |
| Mostrar antes de conferir o quadro do meio | 1 (custou a v6) | 911 grudado de cabeça para baixo na virada da plataforma, 15,5 s |
| Re-exportar sem diagnosticar | 1 | faixa do C1 exportada 3 vezes em 8 min; o arquivo já estava certo |
| Nome/estrutura (versões sem registro) | 2 pastas | 7 versões do Assinaturas 01; 6 arquivos da faixa |
| Take errado, frase cortada, longa/curta trocada | sem dados | a `_VMF` da live ainda não voltou |
| Perguntou demais | 0 registrado | — |
| Decidiu quando devia perguntar | 0 registrado | — |

**Padrão:** é o mesmo das 3 semanas anteriores, **raio-X #10 (revisão antes de entregar)**. A escola já escreveu a regra de cada caso, com comando pronto. Falta ela virar portão no caderno e no script.

## O que o editor aprendeu (diário e caderno)
- **Decupagem:** silêncio faz o whisper inventar texto ("Legenda por…"); medir o nível por segundo antes. O tempo de palavra do whisper erra 0,5–1 s em tentativas repetidas; cortar pela energia (envelope de 20 ms) e conferir os 60 ms antes do out.
- **Alfa no Mac:** provar o alfa do arquivo em 1 comando antes de re-exportar; gráfico curto em QuickTime Animation ou PNG-em-MOV; nunca ProRes 4444 de 12 bits do ffmpeg; um arquivo bom por resolução e um LEIA-ME.
- **Motion 3D:** objeto em cima de base obedece à gravidade; uma linguagem de transição por peça; folha de 5 quadros em cada transição antes de mostrar; texto entra 4–6 quadros depois de a cena assentar.
- **SFX:** nunca no nível do arquivo; golpe 8–12 dB abaixo da voz; repetir sempre variando; trilhas FX por grupo.
- **Premiere 27:** só com OK, fora de demanda, por cópia `_v27`.

## Pesquisa da semana (sugestão, não regra)
| Ferramenta | O que faz | Licença | Mac M | Maturidade | Custo | Risco | Instalação |
|---|---|---|---|---|---|---|---|
| **stable-ts** 2.19.1 | Alinha um texto já transcrito ao áudio e refina o tempo de cada palavra do Whisper; suprime silêncio; exporta SRT/TSV | MIT | sim (backend MLX, flag `-mlx`) | madura, muitos anos; última versão 16/08/2025 | 0 | baixo | `pip3 install -U "stable-ts[mlx]"` (precisa do ffmpeg, que já existe) |
| **whispermlx** 3.14.0 | WhisperX em MLX: transcrição + alinhamento de palavra por wav2vec2 + diarização (pyannote) | BSD-2 | só Apple Silicon | ativa (30/09/2026) | 0 (diarização pede token do Hugging Face) | médio: a página não confirma o alinhamento em português | `pip3 install whispermlx` |
| **mlx-whisperx** 0.1.15 | o mesmo caminho (VAD + MLX + alinhamento forçado), modelo de alinhamento trocável (`--align_model`) | MIT | sim | nova (28/10/2026), versão 0.1 | 0 | médio-alto: projeto jovem | `pip3 install mlx-whisperx` |
| **premiere-pro-mcp** (leancoderkavy) | segue na **1.15.1**, 247★, MIT; declara Premiere 2020–2026, **sem citar o 27** | MIT | sim | ativo | 0 | o Mac diz 1.26.0: pode ser outro pacote | só conferir: `npm ls -g --depth=0 \| grep -i premiere` e `npm view premiere-pro-mcp version repository.url` |
| **Premiere 27.0.1** | não achei nota oficial da 27.0.1; a página de correções da Adobe só lista 26.x | Adobe | — | — | — | manter a 26.5.3 | nada a instalar |
| **ffmpeg-normalize** (da semana passada) | normaliza em 2 passagens com teto de pico, vídeo copiado | MIT | sim | madura | 0 | baixo | `pip3 install ffmpeg-normalize` |

Sunday Cut (`timknoedler/video-editing-kit`): de novo nenhuma página ou changelog público achado. Beat This, all-in-one e reamix.me: sem busca nova nesta semana (sem trilha nova em produção); a proposta de 08/11 segue de pé.

## Propostas (aceitar / recusar)
1. **Portão de áudio nos finais, agora com caso real.**
   - Problema: os dois FINAIS da semana estão a −17 LUFS (3 dB abaixo do padrão −14). No Instagram vão soar mais baixos que os vizinhos do feed. Na semana passada foi o contrário (pico estourado).
   - Mudança: o script `~/Editing-Notes/scripts/qc_entrega.sh` da proposta de 16/11 (medir, normalizar em 2 passagens com vídeo copiado, medir de novo, gravar `qc_entrega.csv`, só ganha `_entrega` o que passa). Primeiro uso: gerar `GoX-Assinaturas-01-…-FINAL-4K-1080-post_-14.mp4` e `GoX-Assinaturas-04-…-FINAL-4K-1080-post_-14.mp4`, sem apagar os originais.
   - Instalação opcional: `pip3 install ffmpeg-normalize` · uso: `ffmpeg-normalize ARQ.mp4 -nt ebur -t -14 -tp -1.5 -c:a aac -b:a 320k -o ARQ_-14.mp4`.
   - Esforço: ~1 h. Créditos: 0.
   - Decidir: aceitar o script; corrigir os 2 finais antes de postar.
2. **Passar em lote as regras da escola para o caderno (MY_PREFERENCES).**
   - Problema: o MY_PREFERENCES não muda desde 04/11. A escola propôs 6 regras com número em 2 semanas, mas o editor lê o caderno antes de cada demanda, não o diário. Por isso o erro volta (alfa: 02/11, 12/11 e 16/11).
   - Mudança: o editor cola no MY_PREFERENCES, numa seção "Regras aprovadas 23/11", as 6 regras curtas: portão de áudio; alfa no Mac (Animation/PNG, nunca 12 bits); gravidade e uma transição por peça no motion 3D; folha de 5 quadros por transição; SFX nunca no nível do arquivo; Premiere 27 só com OK e por cópia `_v27`. O texto de cada uma já está pronto no diário (16, 17 e 18/11).
   - Esforço: 15 min. Créditos: 0.
   - Decidir: aceitar todas ou riscar as que não quer.
3. **LEIA-ME por rodada + relatório no fim (um arquivo só, curto).**
   - Problema: 21 arquivos do Assinaturas 01 numa pasta sem dizer qual é o aprovado; 4 semanas sem `_edit/RELATORIO.md`; o timing-log tem 1 linha na semana. As etapas 2, 5 e 6 não têm como subir sem isso.
   - Mudança: regra no caderno: cada render novo grava/atualiza `LEIA-ME.txt` na pasta (versão aprovada, o que mudou e em que segundos, codec, linha do portão de áudio) e move as versões velhas para `_versoes/` (mover, não apagar). No fim da demanda, o LEIA-ME vira `_edit/RELATORIO.md` com estimado × real, correções do VMF por tipo e créditos. Opcional: hook `Stop` do Claude Code que avisa quando falta o arquivo.
   - Esforço: 15 min de regra + 0 por demanda (é escrita automática). Créditos: 0.
   - Decidir: aceitar; hook sim ou não.
4. **QC de transição no motor de motion (ajuste na skill `motion-gox`).**
   - Problema: a virada da plataforma com o 911 invertido custou uma rodada (v5 → v6) e chegou ao Eduardo. O erro estava visível em um quadro.
   - Mudança: ao renderizar, o motor grava `qc_transicoes.jpg` (5 quadros por transição) e avisa se um carro passar de 60° fora do chão. Eu escrevo o rascunho do ajuste como arquivo para você salvar; não mexo em skill.
   - Esforço: ~2 h no motor three.js. Créditos: 0 (economiza rodada).
   - Decidir: aceitar o rascunho.
5. **Testar o stable-ts para o tempo de palavra na decupagem.**
   - Problema: na live dia 25, o tempo de palavra do whisper errou 0,5–1 s nas tentativas repetidas, e o editor teve que cortar pela energia na mão.
   - Mudança: instalar `pip3 install -U "stable-ts[mlx]"` e, num take da live, comparar 3 métodos nos mesmos 10 cortes: whisper atual, `stable-ts` alinhando o texto já transcrito (`align`), e o método da energia. Ganha o que errar menos quadros; se o stable-ts ganhar, entra no pipeline de decupagem. Deixar o whispermlx para depois (não confirma alinhamento em português).
   - Esforço: ~45 min. Créditos: 0. Risco baixo (MIT, só Python).
   - Decidir: aceitar a instalação e o teste.

Seguem abertas: Beat This e skill `music-editor-vmf` (08/11); conferir a ponte e segurar o Premiere 27 (16/11; ainda sem 27.0.1 oficial que eu ache); portão de crédito antes de lote de IA (16/11); fechar a VMF-048.

## Revisão curta do mês 1 (28/10 a 27/11)
- **Demandas de edição de verdade:** 3 no Premiere (conteúdos Thiago, CRIATIVO dashboard, live dia 25) + criativos 9:16 (04/11) + várias montagens por código e motion.
- **O que avançou:** decupagem (rápida, com diagnóstico próprio), organização de pastas de material, escola com diário diário e diagnóstico de cada correção.
- **O que não avançou:** relatório por demanda (0 em 4 semanas), portão de entrega (3 casos de áudio fora do padrão em 2 semanas), regras que não entram no caderno.
- **Critério de "autônomo"** (≥ 80% dos cortes mantidos e zero erro de estrutura em 5 demandas seguidas): **impossível medir ainda**, por falta de `_VMF` corrigida e de relatório. Meta do mês 2: ter os dois em toda demanda.

## Foco sugerido para a próxima semana
1. Corrigir o volume dos 2 finais do Assinaturas antes de postar (proposta 1).
2. Colar as 6 regras no caderno (proposta 2) e começar o LEIA-ME por rodada (proposta 3).
3. Receber a correção da `_VMF` da live dia 25 e fazer o "compare e aprenda": é o primeiro dado de % de cortes mantidos.
4. Montar o C1 no Premiere.

## Fontes
- [premiere-pro-mcp (GitHub)](https://github.com/leancoderkavy/premiere-pro-mcp)
- [Adobe Premiere: problemas conhecidos e corrigidos](https://helpx.adobe.com/premiere-pro/kb/fixed-issues.html)
- [stable-ts (PyPI)](https://pypi.org/project/stable-ts/)
- [whispermlx (PyPI)](https://pypi.org/project/whispermlx/)
- [mlx-whisperx (PyPI)](https://pypi.org/project/mlx-whisperx/)
- Mac: `~/Editing-Notes` (LESSONS 18/11, timing-log, ESCOLA/DIARIO-DE-ESTUDO 16–18/11) e `~/Movies/Edicao` (Assinaturas 01 e 04, CLONE THIAGO/fase4_video). Banco: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD
