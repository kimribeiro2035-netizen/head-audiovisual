# Editor VMF · estudo semanal · 08/11/2026

Relacionado: [[editor-vmf]], [[editor-vmf-plano-de-fases-e-trilha-v2]], [[editor-vmf-estudo-semanal-2026-11-01]], [[editor-vmf-aula-trilha]], [[future-sound-motor-trilha-v4-licoes]], [[gox-trilha-criativos-somewhere]].

## Leitura que fiz (ler primeiro)
- **O Mac de novo não abriu.** A tarefa diz que `~/Editing-Notes` e `~/Movies/Edicao` estão ligadas, mas o Mac respondeu "nenhuma pasta ligada nesta sessão". Pedi acesso uma vez (domingo, 21h33). O pedido fica esperando um **"Permitir"** no Mac por cerca de 2 horas. Se você clicar, as próximas rodadas leem sem pedir de novo. Eu só vi os nomes das pastas do caderno (`_sistema`, `clients`, `ESCOLA`, `scripts`), não o que tem dentro.
- Por isso **não li o caderno, nenhum DECUPAGEM.md e nenhum `_edit/RELATORIO.md`**. A semana foi avaliada só com os docs do projeto mexidos de 02 a 08/11 e o banco do Escritório.
- Semana avaliada: 02/11 a 08/11. Plano de 3 meses começou em 28/10 → **mês 1, semana 2** (dia 12). A revisão do mês 1 cai no fim de novembro; a avaliação completa, no fim de janeiro de 2027.
- Leitura que fiz do trabalho da semana: **não houve demanda nova de decupagem/corte**. O trabalho do editor foi a **trilha dos criativos** (VMF-048) e as aulas de trilha (módulo 04 da escola). O Odonto Rio foi da sala de motion e o VMF Legendas é do chat do plugin; não contei como trabalho do editor.

## A semana em números
| Item | Valor | Fonte |
|---|---|---|
| Demandas novas de edição (decupagem → corte) | 0 | docs + banco |
| Demanda trabalhada | 1 (VMF-048, trilha dos criativos sócio-investidor) | gox-trilha-criativos-somewhere |
| Versões de criativo cobertas pela trilha | 18 (3 hooks × LONGA/MINI × 3 cores) → 6 arquivos de trilha | idem |
| Rodadas até aprovar a trilha | 4 (Bittersweet reprovada; Somewhere v1 e v2 reprovadas; **v3 aprovada**) | editor-vmf-aula-trilha |
| Validação de ouvido (prévias do motor) | 8 reprovadas na 1ª rodada → **7 de 7 passaram** na final (05/11) | idem |
| Bateria automática do motor | 255 casos, 0 erro; segurança 100%; final sem esvaziar 84,2% | future-sound-motor-trilha-v4-licoes |
| % de cortes mantidos sem mexer | sem dados (sem relatório) | — |
| Correções por sequência | sem dados | — |
| Estimado × real | sem dados (Mac fechado) | — |
| Tempo do VMF por demanda | sem dados | — |

## Maturidade por etapa
| Etapa | 01/11 | Agora (08/11) | Evidência |
|---|---|---|---|
| 1 Decupagem | Supervisionado | Supervisionado | sem dados novos; mantém a nota da 1ª demanda (7 de 8 marcadores exatos) |
| 2 Organização | Supervisionado | Supervisionado | sem dados novos |
| 3 Selects | Assistido | Assistido | sem dados novos; o erro de escolher take pelo áudio segue sem ferramenta |
| 4 Primeiro corte | Assistido | Assistido | sem dados novos |
| 5 Versões de criativo | Supervisionado | Supervisionado | trilha feita por hook e por duração, certo; 1 confusão de nome (a "curta" é a MINI de 77 s, não a CURTA de 106 s), corrigida na aula |
| 6 Preparação de finalização | Assistido | Assistido | sem dados novos; o plugin de legenda está em melhoria (fase 1, VMF-058) |
| 7 Trilha | Assistido | Assistido (subindo) | 4 rodadas até a Somewhere v3; depois o cerne virou regra e **7 de 7 prévias passaram sem ajuste à mão** |

Nenhuma etapa mudou de nível. A trilha é a única com evidência nova, e melhorou dentro da semana, mas uma rodada boa não basta: falta repetir numa demanda nova, no Premiere, sem reprovação. O critério de "autônomo" (≥ 80% dos cortes mantidos e zero erro de estrutura em 5 demandas seguidas) segue sem como medir.

## O que foi feito, o que não foi e por quê
**Feito:**
- Trilha dos 18 criativos: Somewhere Only We Know (LeveR Remix), instrumental, v3 contínua, uma trilha por hook e duração, a 12,9 LU da voz tratada.
- Validação de ouvido do motor v4 e o **cerne** (só instrumental, sem pausa por padrão, corpo nos primeiros 8 s, final de verdade, pico no CTA, 12,9 LU, −6 dB nas partes explicativas).
- Motor virou o pacote `trilha_v4` 4.1.0 dentro do Future Sound, testado na nuvem.
- Pesquisa de skills de trilha: não existe skill pronta de music editor; a proposta é escrever a `music-editor-vmf`.

**Não feito:**
- **Relatório por demanda** (`_edit/RELATORIO.md`): 2ª semana sem sinal dele. Sem relatório, este estudo não mede as etapas 1 a 6.
- Colocar as 6 trilhas na A3 das 18 sequências: não há registro de que foi feito (próximo passo da VMF-048).
- Trilha no Premiere pelo painel: parado esperando o Mac, o seu ok para o Beat This e o teste no projeto de teste.
- Propostas de 01/11 (relatório, folha de contato, teste do whispermlx, conferir a ponte, revisão de ritmo): sem resposta.

## Padrões de erro da semana (todos em trilha)
| Tipo | Vezes | Exemplo |
|---|---|---|
| Final errado (seco, respiro curto, fade) | 5 | Sweet Disposition v2, Imperius (parada de 0,37 s), Somewhere B, Numina, What a Wonderful World |
| Começo sem corpo | 2 | Bittersweet ("o início está sem trilha"); What a Wonderful World só entra aos 26 s |
| Pausa / volta em lugar errado | 3 | Somewhere v1 (para no meio da frase, corte no 19 s), v2 ("tira essa pausa"), Sweet Disposition v1 |
| Material errado | 2 | voz crua no lugar da tratada; música com voz no teste |
| Nome/versão | 1 | CURTA × MINI |
| Take errado, frase cortada, longa/curta trocada | sem dados | sem demanda de corte |
| Perguntou demais/de menos | sem dados | — |

Padrão: o motor passa na bateria e reprova no ouvido em **final** e **começo**. A grade de batidas também pesa: sem o Beat This (só o librosa), o final da Born for This caiu ~1 s fora.

## O que o editor aprendeu
- Voz é sempre a tratada (`*-esv2-speech-50p`); medir o nível com o ganho do clipe na A2.
- A "curta" é a MINI; cada hook e cada duração tem a sua trilha.
- Ouvir os primeiros 8 s e os últimos 3 s de toda prévia antes de mandar.
- Conferir se a música tem voz; se tiver, passar no Remover voz antes.
- Guardar a trilha aprovada e o plano (JSON) junto da edição, como material de treino.
- O cerne do motor (lista acima).

## Pesquisa da semana (sugestão, não regra)
| Ferramenta | O que faz | Licença | Mac M | Maturidade | Custo | Risco | Instalação |
|---|---|---|---|---|---|---|---|
| **Beat This!** 1.1.0 (CPJKU) | batida e 1º tempo do compasso, o que faltou no final da Born for This | MIT | sim, pela CPU (MPS não está documentado) | versão de 14/04/2026; artigo ISMIR 2024 | 0 | baixo; puxa o PyTorch (~1 GB) | `pip install torch tqdm einops soxr rotary-embedding-torch && pip install beat-this` (no Python do Future Sound) · teste: `beat_this musica.wav -o musica.beats` |
| **beat-this-mlx** (schism-audio) | o mesmo modelo convertido para MLX; saídas iguais ao original nos testes da página, ~22 ms por 30 s | MIT | sim, feito para Apple Silicon | pouco usado (18 downloads no mês) | 0 | médio: pacote `schism_mlx` sem comando de instalação na página | `pip install "huggingface_hub[hf_xet]" && huggingface-cli download --local-dir beat-this-mlx schism-audio/beat-this-mlx` (+ `schism_mlx`, a conferir) |
| **all-in-one-mps** 1.0.0 | seções (intro, verso, refrão) + batida, em PyTorch/MPS | MIT | sim (macOS 13+) | beta, 1 mantenedor, 27/02/2026 | 0 | médio; usar depois do Beat This | `pip install all-in-one-mps` |
| **premiere-pro-mcp** (leancoderkavy) | upstream tem marcadores em grade de batida numa transação só (com desfazer), relatório de revisão da sequência (buracos, clipes desligados, mídia offline), plano de bins com confirmação | MIT, 247★ | sim | ativo (678 commits); a página mostra **v1.15.1** | 0 | o doc diz que o Mac tem 1.26.0: pode ser outro pacote com nome parecido (a própria página avisa que `adobe-premiere-pro-mcp` instala um executável com o mesmo nome) | só conferir: `npm ls -g --depth=0 \| grep -i premiere` e `npm view premiere-pro-mcp version repository.url` |
| **ButterCut** | primeiro corte com Claude Code, exporta timeline (FCPXML) | MIT, 617★ | não diz | último commit há ~2 semanas; marcado como pouco responsivo | 0 | médio; Ruby + WhisperX | **não instalar**; só olhar como ele faz o roughcut |
| **video-use** (fork) | corte a partir da transcrição; olha uma "tira de quadros" só nos momentos de decisão | não diz | provável | 0★, fork | ElevenLabs | alto | **descartado**; a ideia da tira de quadros nos pontos de decisão vale para a folha de contato |
| **WhisperX** | tempo por palavra (alinhamento wav2vec2) | MIT, 25 mil★ | pela CPU | ativo | 0 | português: modelo de alinhamento a conferir no teste | `pip install whisperx` (ou o `whispermlx` da semana passada) |

Sunday Cut: as buscas não acharam novidade do `timknoedler/video-editing-kit`; ele atualiza sozinho. Nenhuma ferramenta pronta escolhe take pela imagem (olhar, expressão): as que existem leem a transcrição. A folha de contato continua sendo coisa nossa.

## Propostas (aceitar / recusar)
1. **Liberar o Mac + relatório obrigatório por demanda.**
   - Problema: 2 semanas sem ler o caderno nem relatório; as etapas 1 a 6 ficam "sem dados".
   - Mudança: (a) clicar em "Permitir" no aviso do Mac (ou adicionar as pastas `Editing-Notes` e `Movies/Edicao` à tarefa no app); (b) regra no `MY_PREFERENCES.md`: no fim de toda demanda o editor grava `_edit/RELATORIO.md` com sequências e duração, estimado × real, erros por tipo, perguntas feitas e % de cortes que o VMF mexeu na `_VMF`. Opcional: hook `Stop` que não deixa encerrar sem o arquivo.
   - Esforço: 2 min + 15 min. Créditos: 0.
   - Decidir: permitir o acesso; aceitar o modelo de relatório; hook sim ou não.
2. **Instalar o Beat This no Future Sound.**
   - Problema: sem grade de batida boa, o final cai até ~1 s fora (Born for This); final é o erro nº 1 da semana (5 de 13).
   - Mudança: instalar no Python do app: `pip install torch tqdm einops soxr rotary-embedding-torch && pip install beat-this`. Testar nas 3 faixas do teste planejado (New Worlds, Numina, Nanda Devi) e na Born for This, comparando com o librosa. Se ficar pesado, a reserva é o `beat-this-mlx`.
   - Esforço: 30–45 min, fora de demanda. Créditos: 0. Risco: baixo (o motor já cai no librosa se falhar).
   - Decidir: aceitar a instalação.
3. **Escrever a skill `music-editor-vmf`.**
   - Problema: as regras de trilha estão espalhadas em 4 docs; o editor repetiu erros que já eram regra (voz crua, música com voz).
   - Mudança: uma skill com (1) o cerne de 05/11, (2) a mixagem com os nossos números, (3) o roteiro de spotting por vídeo (momentos, pico no CTA, final na última palavra) e (4) o checklist antes de mandar: voz tratada? instrumental? ouvi 8 s iniciais e 3 s finais? uma trilha por hook e duração? Eu entrego o rascunho como arquivo para você salvar; não mexo em skill.
   - Esforço: 1 sessão. Créditos: 0.
   - Decidir: aceitar que eu escreva o rascunho.
4. **Folha de contato visual antes do select (repetida, ajustada).**
   - Problema: take e b-roll escolhidos pelo áudio, o erro mais repetido das 2 primeiras demandas. A pesquisa confirmou que não existe ferramenta pronta para isso.
   - Mudança: script local que tira 6–9 quadros por take e dá nota de nitidez, rosto visível, piscada e olhar; o editor cita a folha ao justificar o take no DECUPAGEM.md. Instalação: `pip install "scenedetect[opencv]" opencv-python-headless mediapipe` (no Python do kit). Testar primeiro na 1ª demanda, comparando com as trocas que o VMF fez nas `_VMF`.
   - Esforço: 1 sessão do editor. Créditos: 0.
   - Decidir: aceitar a instalação e o teste.
5. **Conferir a ponte do Premiere (só leitura).**
   - Problema: o Mac teria a 1.26.0, o GitHub mostra a 1.15.1 → pode ser outro pacote. O upstream traz marcadores em grade de batida (etapa 7), relatório de revisão da sequência (etapa 4) e plano de bins (etapa 2).
   - Mudança: rodar `npm ls -g --depth=0 | grep -i premiere` e `npm view premiere-pro-mcp version repository.url`. Só depois, se for a mesma fonte e houver versão nova: `npm install -g premiere-pro-mcp@latest && premiere-pro-mcp --install-cep`, fora de demanda.
   - Esforço: 5 min. Créditos: 0. Risco: a atualização pode quebrar o painel.
   - Decidir: aceitar a conferência; a atualização fica para depois.

Seguem abertas de 01/11: o teste do `whispermlx` e a regra de revisão de ritmo (cortar 10–20% antes de mostrar).

## Foco sugerido para a próxima semana
1. Clicar em "Permitir" no Mac.
2. Uma demanda nova de corte, já com o relatório (proposta 1): sem ela as etapas 1 a 6 ficam paradas na nota de outubro.
3. Fechar a VMF-048: colocar as 6 trilhas Somewhere v3 na A3 e gravar o relatório da demanda.
4. Trilha no Premiere: Beat This (proposta 2) e o 1º teste do painel no projeto de teste.

## Fontes
- [premiere-pro-mcp (GitHub)](https://github.com/leancoderkavy/premiere-pro-mcp)
- [Beat This! (PyPI)](https://pypi.org/project/beat-this/)
- [beat-this-mlx (Hugging Face)](https://huggingface.co/schism-audio/beat-this-mlx)
- [all-in-one-mps (PyPI)](https://pypi.org/project/all-in-one-mps/)
- [ButterCut (SourcePulse)](https://www.sourcepulse.org/projects/27073725)
- [video-use (GitHub)](https://github.com/csoop/video-use)
- [WhisperX (SourcePulse)](https://www.sourcepulse.org/projects/1473319)
- Docs do projeto: editor-vmf, editor-vmf-plano-de-fases-e-trilha-v2, editor-vmf-estudo-semanal-2026-11-01, editor-vmf-aula-trilha, future-sound-motor-trilha-v4-licoes, gox-trilha-criativos-somewhere, future-sound-skills-trilha-referencias, vmf-legendas-missao-melhorias, escritorio-estudo-semanal-2026-11-07. Banco: https://claude.ai/artifact/KbzdLLkVpkDku6Je37VFKD
