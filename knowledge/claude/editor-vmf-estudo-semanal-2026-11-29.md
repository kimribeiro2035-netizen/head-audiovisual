# Editor VMF · estudo semanal · 29/11/2026

Relacionado: [[editor-vmf]], [[editor-vmf-plano-de-fases-e-trilha-v2]], [[editor-vmf-estudo-semanal-2026-11-23]], [[futurecut-0.9.0-0.9.5]], [[vmf-legendas-plugin-premiere]], [[motor-retencao]], [[presenter-reel]].

## Leitura que fiz (ler primeiro)
- Rodou no domingo, 29/11, às 16h25 de Brasília. **Semana avaliada: 22/11 a 29/11.**
- O projeto ligado a esta rodada se chama "head audiovisual" e não "vmf", mas é o mesmo acervo: estão nele o `editor-vmf.md`, o plano v2 e os estudos anteriores. Escrevi aqui.
- **O Mac abriu.** Só li: `~/Editing-Notes` (MY_PREFERENCES, LESSONS, timing-log, ESCOLA e DIARIO-DE-ESTUDO) e as datas, nomes e tamanhos de `~/Movies/Edicao`. Não abri vídeo nem mudei nada.
- **Plano de 3 meses (início 28/10): hoje é o dia 33. O mês 2 começou ontem (28/11).** A avaliação completa de maturidade fica para o fim do mês 3 (27/01/2027).
- **Nenhuma demanda de edição passou pelo Editor VMF nesta semana.** Desde 18/11 às 03h20 não muda nenhum arquivo em `~/Movies/Edicao`. São 11 dias. O timing-log e o LESSONS também estão parados em 18/11, e o MY_PREFERENCES está parado em 04/11.
- O que andou foi só a **escola**: 7 entradas no diário (23, 24, 25, 26, 27 e duas em 29/11).
- Edição que **não** foi feita pelo Editor VMF no Premiere, e por isso não conta para as etapas:
  - os 18 cortes da live da GO-X feitos pelo FutureCut (VMF-098). No banco ela está com responsável "editor";
  - o VMF Legendas 0.3.2 e 0.3.3, com os modelos "Relevo" e "Acende";
  - o Motor de Retenção e o presenter-reel, feitos no chat "Edição de vídeo - Automática".
- Os níveis da tabela ficam como em 23/11, porque não houve dado novo para subir ou descer. Onde não há dado, escrevi "sem dados novos".

## A semana em números
| Item | Valor | Fonte |
|---|---|---|
| Demandas de edição feitas pelo editor no Premiere | **0** | Mac (`Edicao` sem mudança desde 18/11) |
| Arquivos novos ou alterados em `~/Movies/Edicao` | 0 | Mac |
| `_edit/RELATORIO.md` / `DECUPAGEM.md` novos | 0 / 0 (é a 5ª semana sem relatório) | Mac |
| Linhas novas no timing-log | 0 (a última é de 18/11) | Mac |
| Correções do Eduardo registradas | 0 (a `_VMF` da live dia 25 não voltou) | Mac + banco |
| Regras novas no MY_PREFERENCES | 0 (parado desde 04/11) | Mac |
| Entradas no diário da escola | 7 | ESCOLA/DIARIO-DE-ESTUDO |
| Módulos da escola atualizados | 5 (01, 02, 04, 05 e 07) | ESCOLA |
| Regras propostas pela escola esperando o caderno | 6 de 23/11 + 7 novas desta semana = **13** | diário |
| Ferramentas/scripts propostos pela escola (sem instalar nada) | 7 (`achar_acao.py`, `camera_virtual.jsx`, `ritmo_vs_batida.py`, `rastrear_texto.py`, comando `versao` na ponte, "Na agulha" por grupo, cruzamento no motor de trilha) | diário |
| Finais corrigidos para −14 LUFS (Assinaturas 01 e 04) | 0 (não existe arquivo `_-14` nas pastas) | Mac |
| Créditos de IA gastos pelo editor | 0 (nenhum arquivo `magnific_`/IA novo) | Mac |

## Maturidade por etapa
| Etapa | 23/11 | Agora (29/11) | Evidência |
|---|---|---|---|
| 1 Decupagem | Supervisionado | Supervisionado (=) | Sem dados novos. O último dado segue sendo a live dia 25: 27 min contra 115 estimados. A escola deixou pronto o método YDIF para achar o começo do gesto (24/11) |
| 2 Organização | Supervisionado (alerta) | Supervisionado (=, alerta) | Sem dados novos. As 21 versões do Assinaturas 01 continuam na mesma pasta, sem LEIA-ME e sem `_versoes/` |
| 3 Selects | Assistido | Assistido (=) | Sem dados novos. Seguem sem prova de escolha de take pela imagem |
| 4 Primeiro corte | Assistido | Assistido (=) | Sem dados novos. As 5 sequências da live dia 25 esperam a `_VMF` há 11 dias, e a live já passou (25/11) |
| 5 Versões de criativo | Supervisionado | Supervisionado (=) | Sem dados novos |
| 6 Preparação de finalização | Assistido | Assistido (=) | Os 2 finais do Assinaturas continuam a −17 LUFS: a correção da semana passada não foi feita |
| 7 Trilha | Assistido | Assistido (=) | Sem trilha nova. A escola (25/11) mostrou que o Future Sound 1.26.4 ainda roda o motor v3 (librosa, emenda seca) e que o v4 está parado |

**É o 5º estudo seguido sem mudança de nível.** Desta vez o motivo é falta de trabalho. Sem demanda não há como medir nada: o plano precisa de 5 demandas seguidas com relatório para dizer que uma etapa ficou "autônoma". O mês 1 terminou com 3 demandas reais no Premiere e **nenhum** relatório.

## O que foi feito, o que não foi e por quê
**Feito (só estudo):**
- **23/11:** a primeira semana do Premiere 27.0.
  - O Assistente de IA cobra cerca de 7 créditos por minuto cortado e não avisa antes.
  - O Modo de cor está sem Curvas e sem Clip Match.
  - Para atualizar sem perder a 26, é preciso desmarcar "Remover versões antigas".
- **24/11:** corte no movimento.
  - Corte no primeiro terço do gesto, testando ±3 quadros.
  - Direção de tela do carro e eixo de 180°.
  - Uso do YDIF do ffmpeg para achar o gesto.
- **25/11:** crítica do motor de trilha do Future Sound. O app usa o v3, que tem 6 defeitos (estalo na emenda, compasso adivinhado, "frase" que não é seção…), e o conserto (v4) está pronto e parado.
- **26/11:** câmera na pós: teto de zoom sem perder nitidez, Ken Burns com ease, tremor de mão sintético e parallax 2.5D.
- **27/11:** ritmo em batidas. Cada plano dura um número inteiro de batidas, o corte cai 0–2 quadros antes do ataque, e se usa Automatizar para sequência.
- **29/11, primeira entrada:** texto preso a objeto em movimento (tipo de rastreio, confiança, deslocamento fixo, suavização centrada).
- **29/11, segunda entrada:** sound design de carro sem música: 4 grupos de trilha, o motor como arco do vídeo e sincronia pela distância.

**Não feito:**
- **Nenhuma demanda no Premiere.** O que parece ter acontecido:
  - a semana do Eduardo foi para a live da GO-X (resolvida pelo FutureCut), para as legendas novas e para os motores automáticos na nuvem;
  - o editor não recebeu pedido.
  - O C1 (VMF-094) está com material pronto desde 11/11.
- **As propostas 1, 2 e 3 de 23/11** (portão de áudio, regras no caderno, LEIA-ME por rodada) não foram aplicadas: não há sinal no Mac. A escola continua escrevendo "regra para o caderno" todo dia, mas o caderno não muda.
- **A `_VMF` da live dia 25 (VMF-093)** não voltou corrigida. A live foi em 25/11, então talvez as 5 sequências tenham perdido a data. Isso precisa de uma decisão: usar como reaproveitamento ou fechar.
- **VMF-048, 056, 069 e 075** seguem paradas, sem mudança desde 10 a 16/11.

## Padrões de erro da semana
| Tipo | Vezes | Observação |
|---|---|---|
| Take errado, frase cortada, nome/estrutura, longa/curta trocada | sem dados | não houve demanda |
| Perguntou demais / de menos | sem dados | — |
| Pendência de entrega que ficou aberta | 2 finais | Assinaturas 01 e 04 a −17 LUFS, apontados em 23/11 |
| Regra aprendida que não chega ao caderno | 13 regras | é o padrão desde o fim de outubro: o editor lê o MY_PREFERENCES antes de cada demanda, e não o diário |

**O padrão do mês:** o editor aprende rápido na escola, mas o que aprende não chega ao trabalho. Há dois motivos: falta demanda e falta passar as regras para o caderno. Os dois dependem de uma decisão do Eduardo, não do editor.

## O que o editor aprendeu (diário)
- **Corte:**
  - corte no primeiro terço do gesto, com teste de −3 a +3 quadros;
  - o carro mantém o sentido de tela durante a sequência;
  - nunca espelhar um plano que tenha carro, placa ou logo.
- **Ritmo:**
  - cada plano dura um número inteiro de batidas: 2 ou 4, e 1 só no drop;
  - o corte entra 0–2 quadros antes do ataque, nunca depois;
  - primeiro o Remix da trilha, depois a imagem.
- **Câmera na pós:**
  - teto de zoom = resolução da fonte ÷ resolução da sequência (numa 9:16 feita de 4K deitado, só 1,125×);
  - Ken Burns de 100 para 108–115% em 4–6 s, com ease nas duas pontas.
- **Tracking:**
  - o texto fica com deslocamento fixo ao lado do objeto;
  - quando a confiança do rastreio cai, para e corrige;
  - suavização centrada de 3–5 quadros, com 1 keyframe a cada 2 quadros por script.
- **Som:**
  - trilhas separadas por grupo: ambiência, motor, efeitos duros, foley e whoosh/sub;
  - 1 quadro de atraso a cada ~11 m de distância, nunca adiantado;
  - silêncio de 6–12 quadros antes do golpe principal.
- **Trilha:** toda emenda de música leva cruzamento de potência constante, curto e um pouco antes do golpe. Quando o painel mostra "compasso incerto", conferir o 1º tempo à mão.
- **Premiere 27:**
  - o Assistente de IA não monta nem corta, porque cobra sem avisar;
  - só atualizar depois da 27.0.1 e do teste no `teste.prproj`.
  - Conferido hoje: **ainda não saiu 27.0.1**. A nota da Adobe (atualizada em 18/11) só lista a 27.0.

## Pesquisa da semana (sugestão, não regra)
| Ferramenta | O que faz | Licença | Mac M | Maturidade | Custo | Risco | Instalação |
|---|---|---|---|---|---|---|---|
| **The Sunday Cut 1.2.0** (`timknoedler/video-editing-kit`) | Kit de edição do Claude para Premiere, Resolve e FCP. A 1.2.0 (02/11) traz lições de 6 trabalhos, **receitas novas de "raw selects"** e de resumo de evento, 15 scripts novos, ferramentas de IA locais opcionais (`EXTRAS=ai`), estéreo de verdade no XML do Premiere e dicas novas de Premiere. A 1.1.x trouxe atualização automática e "nunca apaga o que você não nomeou" | PolyForm Perimeter 1.0.1 (livre para uso, inclusive em cliente; proíbe fazer produto concorrente) | sim (roda no Claude Code) | releases públicos (1.1.1 em 14/10, 1.2.0 em 02/11); 0★, projeto de uma pessoa | 0 | baixo; conferir antes qual versão está no Mac | conferir: `/plugin` no Claude Code do editor. Atualizar: `/plugin marketplace update sunday-strolls-editing-kit` e depois `/plugin install video-editor@sunday-strolls-editing-kit` |
| **premiere-pro-mcp** (leancoderkavy) | Ponte por CEP/ExtendScript: 369 ferramentas em 53 módulos, mais ~93 com o host UXP | MIT | sim | 1.15.1, 247★, 678 commits; declara Premiere 2020–2026, **sem citar 27/2027** | 0 | médio se atualizar o Premiere para a 27 | nada a instalar; segurar na 26.5.3 |
| **Premiere 27.0.1** | não saiu (as notas da Adobe só têm a 27.0, página de 18/11) | Adobe | — | — | — | — | nada |
| **Beat This! 1.1.0** (CPJKU) | Batida e 1º tempo do compasso sem DBN; é a peça que falta no motor v3 do Future Sound | MIT | sim (CPU; o README não fala de MPS) | 1.1.0 em 14/04/2026, artigo ISMIR 2024 | 0 | baixo; puxa o PyTorch (~1–2 GB) | `pip3 install beat-this` (precisa do ffmpeg, que já existe). Uso: `beat_this musica.wav -o musica.beats --gpu=-1` |
| **beat-this-mlx** (schism-audio) | O mesmo modelo convertido para MLX (Apple Silicon), ~22 ms a cada 30 s de música no M5 Max | MIT | só Apple Silicon | conversão nova; a página não mostra data nem o comando do pacote `schism_mlx` | 0 | médio: falta a instrução de instalar a biblioteca | só depois de achar o pacote; pesos: `pip3 install "huggingface_hub[hf_xet]"` e `huggingface-cli download --local-dir beat-this-mlx schism-audio/beat-this-mlx` |

**Busca de take pela imagem** (o gargalo do Selects): apareceram ferramentas locais de busca por CLIP no Mac (SCM, Edit Mind, OpenCut AI, sentrysearch), mas não abri as páginas para conferir. Fica para a próxima rodada, se houver material novo para testar.

## Propostas (aceitar / recusar)
1. **Dar ao editor 2 demandas reais nesta semana (o treino depende disso).**
   - **Problema:** foram 11 dias sem demanda. Sem demanda não há relatório nem `_VMF` corrigida, e as notas não se movem. O mês 2 começou sem nenhum dado de "% de cortes mantidos".
   - **Mudança:** mandar para o Editor VMF, pelo ritual de sempre (briefing, sequência, `_VMF`, relatório):
     - (a) o **C1 "aluguel sem imóvel"** (VMF-094, material pronto desde 11/11);
     - (b) **1 dos 18 cortes da live da GO-X** (VMF-098) refeito no Premiere a partir do corte do FutureCut, com legenda do VMF Legendas e o portão de áudio.
   - O (b) também compara pela primeira vez o robô com o editor no mesmo trecho.
   - **Decidir:** aceitar (a), (b) ou os dois; e dizer o que fazer com as 5 sequências da live dia 25 (VMF-093): reaproveitar ou fechar.
   - **Esforço:** ~10 min do Eduardo para cada briefing e ~15 min para corrigir cada `_VMF`. **Créditos:** 0.
2. **Fechar de uma vez a fila de regras: um arquivo `REGRAS-PENDENTES.md` com caixas de marcar.**
   - **Problema:** são 13 regras esperando: 6 de 23/11 e 7 desta semana (corte no movimento, ritmo em batidas, teto de zoom, tracking, sound design por grupo, cruzamento na emenda de trilha, Assistente de IA proibido). O MY_PREFERENCES não muda desde 04/11, e o erro repetido nasce aí.
   - **Mudança:** o editor junta as 13 regras, com uma linha cada, num arquivo novo `~/Editing-Notes/REGRAS-PENDENTES.md`. O Eduardo marca [x] no que aceita. Na próxima demanda, o editor move as marcadas para o MY_PREFERENCES e apaga as recusadas do arquivo de pendentes. A partir daí, a escola escreve as propostas novas direto nesse arquivo, e não só no diário.
   - **Esforço:** 10 min de leitura do Eduardo. **Créditos:** 0.
   - **Decidir:** aceitar o fluxo.
3. **Corrigir os 2 finais do Assinaturas (portão de áudio): pendente desde 23/11.**
   - **Problema:** os FINAIS do Assinaturas 01 e 04 estão a −17,0 e −16,8 LUFS, quando o padrão é −14 ±1. Se forem postados assim, soam baixos no feed.
   - **Mudança:** gerar cópias `_-14` com o script que já existe, `~/Editing-Notes/scripts/norm14.sh` (vídeo copiado, sem apagar os originais), e medir de novo. Como opção para as próximas vezes: `pip3 install ffmpeg-normalize`.
   - **Esforço:** 5 min. **Créditos:** 0.
   - **Decidir:** aceitar e dizer se os dois já foram postados.
4. **Atualizar o Sunday Cut para a 1.2.0, se o Mac estiver na 1.1.x.**
   - **Problema:** Selects segue em Assistido. Não há método de escolha de take pela imagem nem receita de "melhores momentos" de evento.
   - **Mudança:**
     - conferir a versão com `/plugin` no Claude Code do editor;
     - se for anterior à 1.2.0: `/plugin marketplace update sunday-strolls-editing-kit` e `/plugin install video-editor@sunday-strolls-editing-kit`;
     - **não** ligar o `EXTRAS=ai` agora (instala modelos locais; avaliar depois);
     - testar a receita de raw selects na demanda (b) da proposta 1.
   - **Risco:** baixo. A licença permite uso em cliente, e o kit diz que nunca apaga o que não foi nomeado. Testar primeiro numa cópia, como manda a regra do Premiere.
   - **Esforço:** 15 min. **Créditos:** 0.
   - **Decidir:** aceitar a atualização.
5. **Motor de trilha: primeiro o cruzamento na emenda, depois o Beat This.**
   - **Problema:** o Future Sound 1.26.4 cola os pedaços sem cruzamento (dá estalo) e adivinha o 1º tempo do compasso (é o "compasso incerto" de Nanda Devi e Numina). O v4 testado em 04/11 resolve, mas está parado em "em-andamento".
   - **Mudança:**
     - (a) sem instalar nada: levar ao app só o cruzamento de 12 ms (música com batida) ou 1,5 s (cinematográfica) e as duas camadas do v4;
     - (b) depois: `pip3 install beat-this` no Mac para trocar a grade do v3, mantendo o v3 como plano B;
     - (c) teste já planejado no plano v2: v3 × v4 em New Worlds, Numina e Nanda Devi, contando os acertos do 1º tempo.
   - **Esforço:** (a) ~1 h, (b)+(c) ~2 h. **Créditos:** 0.
   - **Risco:** baixo. MIT; o PyTorch ocupa ~1–2 GB.
   - **Decidir:** aceitar (a) agora e (b) depois, ou só (a).

Seguem abertas das semanas anteriores:
- LEIA-ME por rodada (23/11);
- QC de transição no `motion-gox` (23/11);
- teste do stable-ts na decupagem (23/11);
- conferir a ponte e segurar o Premiere 27 (16/11);
- fechar a VMF-048.

## Foco sugerido para a próxima semana
1. **Uma demanda real no Premiere até quarta**, com relatório no fim. Sugestão: o C1. É o único caminho para ter dado no mês 2.
2. Marcar as 13 regras no `REGRAS-PENDENTES.md` (proposta 2) e corrigir os 2 finais (proposta 3).
3. Decidir o destino das sequências da live dia 25 (VMF-093).
4. Meta do mês 2 (28/11 a 27/12): **toda demanda com `_edit/RELATORIO.md` e `_VMF` corrigida**. Sem isso, a avaliação do fim do mês 3 não terá como dar "autônomo" a nenhuma etapa.

## Fontes
- [The Sunday Cut (GitHub)](https://github.com/timknoedler/video-editing-kit) · [Release 1.2.0](https://github.com/timknoedler/video-editing-kit/releases/tag/v1.2.0) · [Release 1.1.1](https://github.com/timknoedler/video-editing-kit/releases/tag/v1.1.1)
- [premiere-pro-mcp (GitHub)](https://github.com/leancoderkavy/premiere-pro-mcp)
- [Adobe Premiere: notas da versão desktop](https://helpx.adobe.com/premiere/desktop/whats-new/release-notes.html)
- [Beat This! (PyPI)](https://pypi.org/project/beat-this/) · [beat-this-mlx (Hugging Face)](https://huggingface.co/schism-audio/beat-this-mlx)
- Mac (só leitura): `~/Editing-Notes` (diário de 23 a 29/11, MY_PREFERENCES, LESSONS, timing-log, scripts) e `~/Movies/Edicao` (datas e tamanhos). Projeto: `futurecut-0.9.0-0.9.5`, `vmf-legendas-plugin-premiere`, `motor-retencao`, `presenter-reel`. Banco: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD
