# Editor VMF · estudo semanal · 16/11/2026

Relacionado: [[editor-vmf]], [[editor-vmf-plano-de-fases-e-trilha-v2]], [[editor-vmf-estudo-semanal-2026-11-08]], [[podcast-thiago-video-01]], [[podcast-thiago-video-02-copy]], [[gox-legenda-beta-composicao-e-track]], [[gox-clone-thiago-fase-4-video]], [[editor-vmf-escola]].

## Leitura que fiz (ler primeiro)
- **Desta vez o Mac abriu.** Li, só lendo: `~/Editing-Notes` (MY_PREFERENCES.md, LESSONS.md, JOB_HISTORY.md, timing-log.csv e o diário da escola `ESCOLA/DIARIO-DE-ESTUDO.md`, com 6 entradas de 09 a 14/11). Em `~/Movies/Edicao` olhei nomes, datas e tamanhos das pastas mexidas de 09 a 15/11. Também medi o áudio de 3 vídeos exportados com o ffmpeg (só leitura).
- A rodada era para domingo (15/11) e rodou na segunda (16/11), às 10h40 de Brasília. A semana avaliada é **09/11 a 15/11**.
- Plano de 3 meses começou em 28/10 → hoje é o dia 20: **mês 1, semana 3**. A revisão do mês 1 cai no fim de novembro. A avaliação completa fica para o fim de janeiro de 2027.
- **Não existe `_edit/RELATORIO.md` nem `DECUPAGEM.md` novo nesta semana** (3ª semana seguida sem relatório). O único DECUPAGEM.md é o de outubro.
- **Nenhum projeto do Premiere de cliente foi salvo na semana.** O último foi o `teste.prproj` em 04/11. Os vídeos da semana foram montados por código (Python + ffmpeg), fora do Premiere.
- Leitura que fiz: o editor trabalhou quase a semana toda como **produtor de IA** (clone do Thiago, cenas de IA do C1, dupla Thiago + Cauã) e **montador por código** (podcast do Thiago, vídeos 01 e 02, e a legenda com track do "beta"). Para as etapas do plano, contei só o que é edição: montagem, legenda, trilha e entrega. Os erros de produção de IA entram em "padrões de erro" porque custam crédito e tempo do VMF, mas não dão nota às 7 etapas. O FutureCut (app de cortes) é da sala de dev e não entrou na conta.

## A semana em números
| Item | Valor | Fonte |
|---|---|---|
| Demandas do editor no Escritório mexidas na semana | 3: VMF-081 (entregue), VMF-075 (em execução), VMF-069 (parada) | banco |
| Vídeos montados | 2: podcast vídeo 01 (37 s, v1) e vídeo 02 (30,5 s, v3 → v4/v4b/v4c) | docs + Mac |
| Projetos do Premiere salvos | 0 | Mac |
| Relatórios `_edit/RELATORIO.md` | 0 | Mac |
| Linhas no `timing-log.csv` | 1 (09/11, curadoria do podcast do Cauã: estimado ~20 min, real 14 min) | caderno |
| Correções/reprovações do VMF registradas no diário | 5 temas: loja errada no C1; dupla (7 rodadas); rosto colado; legenda do beta (4 retornos); true peak do vídeo 02 | diário |
| Portão de áudio (−14 ±1 LUFS e ≤ −1 dBTP) | vídeo 01: **passa** (−14,1 LUFS · −1,5 dBTP). Vídeo 02 v4c 1080 e 4K: **não passa** (−13,0 LUFS · **+0,1 dBTP**) | medido hoje |
| Créditos de IA (Magnific) nas peças da semana | ~260 mil: C1 ~80,6 mil (09/11) + ~93 mil (12/11); podcast 01 ~55 mil nos takes finais + ~12 mil em testes e cenários; podcast 02 ~34,6 mil | docs |
| Créditos perdidos em rodada descartada | 22.120 (cenas do C1 com a loja errada) + ~2.400 (dupla) | diário |
| % de cortes mantidos sem mexer | sem dados | — |
| Correções por sequência | sem dados (nenhuma `_VMF` nova) | — |
| Estimado × real | 1 caso (14 min contra ~20 estimados); o resto sem dados | timing-log |

## Maturidade por etapa
| Etapa | 08/11 | Agora (16/11) | Evidência |
|---|---|---|---|
| 1 Decupagem | Supervisionado | Supervisionado | sem material gravado novo; mantém a nota de outubro (7 de 8 marcadores exatos) |
| 2 Organização | Supervisionado | Supervisionado | pastas limpas (`C1_videos_PREMIERE_ProRes/Thiago` e `Cenas_IA`, `_descartados`, `reprovadas_*`); falha: v4/v4b/v4c sem marca de QC no nome |
| 3 Selects | Assistido | Assistido | nos takes de IA o editor já escolhe medindo imagem (enquadramento, mãos, boca, palavra repetida no `verify.py`); 2 de 8 takes da garagem aprovados. Em take gravado: sem dados |
| 4 Primeiro corte | Assistido | Assistido | v01 e v02 montados por código; o v02 respeita as pausas da voz (maior pausa 0,53 s). Ainda sem aprovação do VMF; nenhum corte no Premiere |
| 5 Versões de criativo | Supervisionado | Supervisionado | sem dados novos (v4/v4b/v4c são variações de trilha, não versões de criativo) |
| 6 Preparação de finalização | Assistido | Assistido | legenda do beta com 4 retornos do Eduardo; 4 arquivos do vídeo 02 entregues acima do teto de pico |
| 7 Trilha | Assistido | Assistido | trilha Numina no v02 em 3 variações em 10 min, sem aprovação ainda; master sem limitador |

Nenhuma etapa mudou de nível, pelo 3º estudo seguido. Agora o motivo é outro: o Mac abriu, mas **não houve edição no Premiere** nem relatório. Continua sem como medir o critério de "autônomo" (≥ 80% dos cortes mantidos e zero erro de estrutura em 5 demandas seguidas).

## O que foi feito, o que não foi e por quê
**Feito:**
- **Podcast do Thiago, vídeo 01** ("Compra caro e vende barato", 37 s): 6 takes de IA, B-roll grátis, títulos no estilo DeepStory, montagem por `montar.py`. O áudio passa no padrão.
- **Podcast do Thiago, vídeo 02** ("Subida cansa"): v3 com a voz "mot 3" aprovada, 4 takes, corte que respeita o ritmo, lettering novo e trilha (v4, v4b, v4c em 1080 e 4K, 14/11).
- **Legenda do criativo "beta"** (VMF-075): composição por take e track planar no prédio e na placa do carro. 4 retornos viraram regra.
- **C1 "aluguel sem imóvel"**: falas do Thiago na garagem aprovadas e 6 cenas de IA aprovadas, já em ProRes 4444 para o Premiere (11/11). Motion por código (tipografia v7, 3D v3).
- **Escola**: 6 estudos diários (Premiere 27, pré-produção de IA, crítica do VMF Legendas, dupla com IA duas vezes, true peak). O diário já faz o diagnóstico de cada correção.

**Não feito:**
- **Relatório por demanda**: 3ª semana sem. O `timing-log.csv` parou em 09/11, e o `JOB_HISTORY.md` segue vazio. Por quê: nenhuma regra obriga, e as demandas da semana não passaram pelo ritual (briefing → Premiere → `_VMF`).
- **Montagem do C1 no Premiere**: o material está pronto desde 11/11, mas não há projeto salvo.
- **VMF-069 (Cauã 30 s)**: parada esperando a gravação das 5 frases novas.
- **VMF-048**: não há sinal de que as 6 trilhas Somewhere v3 foram para a A3.
- Propostas de 08/11 sem resposta: Beat This, skill `music-editor-vmf`, folha de contato visual, conferir a ponte. O acesso ao Mac foi resolvido.

## Padrões de erro da semana
| Tipo | Vezes | Exemplo |
|---|---|---|
| Fonte de referência errada / decidiu sem perguntar | 1 (22.120 créditos) | cenas do C1 com a loja dos takes de respiro, não a do projeto 3D oficial |
| Escala e composição de pessoas | 7 rodadas (~2.400 créditos) | dupla: altura errada, cabeça pequena, 15 cm, braço errado |
| Regra do cliente quebrada pelo número | 1 | rosto real colado (semelhança 0,80) reprovado: "nunca colar rosto" |
| Legenda | 4 | grudada na parede ficou ilegível; pilha de 3 linhas pesada; entrelinha grande; dourado some na fachada |
| Voz e atuação | 2 | v1 do vídeo 01 "pausada demais"; boca exagerada nos testes 01–03 |
| QC de entrega (áudio) | 4 arquivos | vídeo 02 v4/v4b/v4c a 0,0/+0,1 dBTP e −13 LUFS |
| Take errado, frase cortada, longa/curta trocada, nome/estrutura | sem dados | nenhuma demanda de corte no Premiere |
| Perguntou demais | 0 registrado | — |
| Decidiu quando devia perguntar | 2 | loja de referência; colagem de rosto |

**Padrão:** 4 dos 5 temas são o mesmo erro do raio-X #10, **mostrar antes de conferir**. A regra está escrita no caderno e na escola, mas não existe portão que pare a entrega. A prova é o vídeo 01: passou porque o `montar.py` normaliza sozinho. O vídeo 02 saiu da timeline sem passar por isso e estourou o pico. O segundo padrão é **gastar crédito antes de travar a referência barata** (imagem, ficha de escala, uma cena de teste).

## O que o editor aprendeu (está no diário e no caderno)
- **IA de marca:** folha de referências oficial antes de gerar, quadro-chave antes do vídeo, uma cena de teste antes do lote, conta de créditos no HANDOFF. Prova real (jornal, painel) nunca é gerada.
- **Dupla de pessoas:** a diferença de altura se decide antes, numa ficha barata. Nunca colar rosto. No máximo 3–4 referências, prompt até ~3.000 caracteres, os dois rostos ≥ 0,64 no ArcFace.
- **Legenda:** não entra nem sai a menos de ½ s de um corte de plano; valor sempre junto da unidade; texto preso a superfície que encolhe muito fica solto (modo `float`); dourado não vai sobre fachada clara.
- **Entrega:** portão de áudio em cada arquivo (1080 e 4K separados): −14 ±1 LUFS e ≤ −1 dBTP (−1,5 se mais alto que −14).
- **Premiere 27:** não atualizar no meio de demanda; testar no projeto-cópia; recurso de IA beta só com o OK e marcado `_IA`.
- **Seedance:** sempre transcrever com dois modelos (palavra repetida); referência de vídeo só do rosto (cada 10 s de referência custa ~5.400 créditos por take).

## Pesquisa da semana (sugestão, não regra)
| Ferramenta | O que faz | Licença | Mac M | Maturidade | Custo | Risco | Instalação |
|---|---|---|---|---|---|---|---|
| **Premiere 27.0** (Adobe, saiu em 10/11 no MAX) | Modo Cor (o painel Lumetri sai), Assistente de IA beta (marcadores, ordenar clipes, primeiro corte por pedido), mídia generativa, Separar diálogo sobreposto, Auto Ducking | Adobe | **só Apple Silicon** (M1+, macOS 15+) | lançada; esperar a 27.0.1 | assinatura; IA gasta créditos e o assistente não mostra o custo antes | alto: projeto salvo na 27 não abre na 26; a ponte CEP do MCP só promete até 2026 | nenhum agora; pelo app Creative Cloud, depois do teste |
| **MCP oficial da Adobe** (anunciado no MAX) | agente externo editando projeto nativo (bins, sequências) | Adobe | — | beta fechado no início de 2027 | não divulgado | — | nada a instalar; acompanhar |
| **premiere-pro-mcp** (leancoderkavy) | upstream na **1.15.1**: 369 ferramentas, marcadores em grade de batida, relatório de revisão da sequência, prévia de tempo de legenda, `--doctor --plan-fixes` | MIT, 247★ | sim | ativo; não cita o Premiere 27 | 0 | o Mac diz 1.26.0 → pode ser outro pacote | só conferir: `npm ls -g --depth=0 \| grep -i premiere` e `npm view premiere-pro-mcp version repository.url` |
| **ffmpeg-normalize** 1.44.0 | normaliza em 2 passagens (EBU R128), teto de true peak (`-tp`), copia o vídeo sem recodificar, em lote | MIT | sim (Python 3.8+, usa o ffmpeg do Homebrew) | maduro, muitos anos de versões | 0 | baixo | `pip3 install ffmpeg-normalize` · uso: `ffmpeg-normalize in.mp4 -nt ebur -t -14 -tp -1.5 -c:a aac -b:a 320k -o in_-14.mp4` |
| **SyncNet / avaliação do Wav2Lip** (LSE-C, LSE-D) | nota padrão de sincronia boca × voz, a mesma dos artigos de lip-sync | pesquisa (checar a licença do repositório) | pela CPU | antigo, estável | 0 | médio: código velho, PyTorch | não instalar agora; serve de régua se a correlação do MediaPipe (0,31–0,60) não bastar |

Sunday Cut: as buscas não acharam página nem novidade do `timknoedler/video-editing-kit`. Ele atualiza sozinho e segue sem changelog público que eu ache. Beat This, all-in-one e reamix.me: nada novo; a proposta de 08/11 continua de pé.

## Propostas (aceitar / recusar)
1. **Portão de entrega automático (áudio + nome).**
   - Problema: 4 arquivos do vídeo 02 saíram a +0,1 dBTP. A regra existe, mas depende de lembrar.
   - Mudança: o editor escreve `~/Editing-Notes/scripts/qc_entrega.sh ARQUIVO...`. O script mede (`ebur128=peak=true`), normaliza em 2 passagens com vídeo copiado (ffmpeg puro ou `ffmpeg-normalize`), mede de novo e grava `qc_entrega.csv` (arquivo, I, TP, LRA, passa/não). Só ganha sufixo `_entrega` o que passa. Regra no MY_PREFERENCES: nenhum "exportei" sem a linha da medição. Primeiro uso: gerar `podcast_thiago_video02_v4c_trilha_1080_-14.mp4` e `..._4K_-14.mp4`, sem apagar os originais.
   - Instalação (opcional): `pip3 install ffmpeg-normalize`. Sem ela, o script usa o ffmpeg que já está no Mac.
   - Esforço: ~1 h. Créditos: 0.
   - Decidir: aceitar o script e a regra; com ou sem `ffmpeg-normalize`.
2. **Relatório obrigatório, também para produção de IA.**
   - Problema: 3 semanas sem `_edit/RELATORIO.md`, o timing-log parou em 09/11 e as etapas 1 a 6 ficam sem nota.
   - Mudança: regra no MY_PREFERENCES: no fim de cada entrega, gravar `_edit/RELATORIO.md` na pasta da demanda (sequências e duração, estimado × real, erros por tipo, perguntas feitas, % de cortes mexidos na `_VMF`, **créditos gastos e perdidos**, linha do portão de áudio) e uma linha no `timing-log.csv`. Opcional: hook `Stop` do Claude Code que lembra quando falta o arquivo.
   - Esforço: 15 min. Créditos: 0.
   - Decidir: aceitar o modelo; hook sim ou não.
3. **Portão de crédito antes de lote de IA** (ajuste na skill `lipsync-realista` / `gerente-de-producao`).
   - Problema: ~260 mil créditos na semana, dos quais ~24,5 mil foram para o lixo por referência errada e rodadas cegas.
   - Mudança: antes de qualquer lote acima de ~5 mil créditos, (a) ler `_edit/REFERENCIAS.md` e recusar item sem referência oficial; (b) quadro-chave ou ficha barata; (c) conta (cenas × s × preço) mostrada ao VMF; (d) uma cena de teste; (e) lote. Eu escrevo o rascunho do ajuste como arquivo para você salvar; não mexo em skill.
   - Esforço: 1 sessão. Créditos: economiza.
   - Decidir: aceitar o rascunho e o limite (5 mil?).
4. **Premiere 27: segurar a atualização e testar a ponte.**
   - Problema: a 27.0 saiu em 10/11. Projeto salvo nela não volta para a 26, e a ponte (CEP) e o VMF Legendas não prometem a 27.
   - Mudança: não atualizar no meio de demanda. Quando sair a 27.0.1, rodar um teste no `teste.prproj` (listar sequências, inserir clipe, exportar 1 quadro, legendar 1 trecho). Antes disso, conferir a ponte (só leitura): `npm ls -g --depth=0 | grep -i premiere` e `npm view premiere-pro-mcp version repository.url`.
   - Esforço: 5 min agora + 30 min no teste. Créditos: 0.
   - Decidir: manter a 26 até o teste; se o Creative Cloud atualiza sozinho, desligar isso você mesmo.
5. **Voltar ao Premiere com a próxima demanda de corte.**
   - Problema: sem demanda no Premiere, as etapas 1 a 6 não andam. O mês 1 fecha em 2 semanas sem dado novo.
   - Mudança: a montagem do **C1** (material pronto em ProRes desde 11/11) entra pelo ritual: briefing curto, sequência no Premiere, legenda no VMF Legendas com a regra da ½ s, cópia `_VMF`, "compare e aprenda" e relatório. Junto, testar o `verify.py` dos takes de IA (enquadramento, mãos, boca) como **folha de contato** em take gravado (Cauã 30 s, quando gravar): é a ferramenta visual de selects que faltava, e já existe.
   - Esforço: 1 demanda. Créditos: 0 (material já gerado).
   - Decidir: aceitar o C1 como demanda de treino do mês 1.

Seguem abertas de 08/11: instalar o Beat This, rascunho da skill `music-editor-vmf` e fechar a VMF-048 (6 trilhas na A3).

## Foco sugerido para a próxima semana
1. Montar o C1 no Premiere, com `_VMF` e relatório (proposta 5).
2. Rodar o portão de áudio no vídeo 02 antes de aprovar (proposta 1).
3. Não atualizar o Premiere; conferir a ponte (proposta 4).
4. Na revisão do mês 1 (fim de novembro): levar pelo menos 2 relatórios de demanda.

## Fontes
- [premiere-pro-mcp (GitHub)](https://github.com/leancoderkavy/premiere-pro-mcp)
- [CineD: Adobe Premiere 27.0 released](https://www.cined.com/adobe-premiere-27-0-released-color-mode-ai-assistant-panel-and-generative-audio-tools/)
- [Adobe Basics: novidades do Premiere 27.0](https://adobebasics.com/blogs/news/whats-new-premiere-pro-2027)
- [cut.pro: Adobe MAX 2026, agentes e MCP](https://cut.pro/en/blog/adobe-max-premiere-firefly-agents-mcp-2026)
- [ffmpeg-normalize (PyPI)](https://pypi.org/project/ffmpeg-normalize/1.26.2)
- [Wav2Lip: avaliação com SyncNet (LSE-C/LSE-D)](https://huggingface.co/camenduru/Wav2Lip/blob/main/evaluation/README.md)
- Caderno no Mac: `~/Editing-Notes` (LESSONS, MY_PREFERENCES, timing-log, ESCOLA/DIARIO-DE-ESTUDO 09–14/11). Docs do projeto: podcast-thiago-video-01, podcast-thiago-video-02-copy, gox-legenda-beta-composicao-e-track, gox-clone-thiago-fase-4-video, deepstory-decupagem-podcast-motivacional, gox-caua-video-30s-recheio, futurecut. Banco: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD
