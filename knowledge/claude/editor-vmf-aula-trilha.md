# Caderno de aula · Trilha sonora (módulo 04) · testes de 04 e 05/11/2026

> ↑ [[editor-vmf-escola]] · motor: [[future-sound-motor-trilha-v4]] · lições técnicas: [[future-sound-motor-trilha-v4-licoes]] · trilha entregue: [[gox-trilha-criativos-somewhere]]

**Regra do VMF (05/11, 07:57):** tudo o que for feito em trilha sonora é anotado aqui: teste, retorno, regra nova e motivo. Uma aula por rodada. Cada nova edição de trilha também fica guardada como exemplo, para servir de base para treinar e gerar trilhas por IA mais para frente.

## Aula 1 · Criativos sócio-investidor GOX (04/11): da Bittersweet à Somewhere

Os vídeos tinham 18 versões: 3 hooks × LONGA/MINI × 3 cores.

**Primeira tentativa, com a Bittersweet Symphony (Damned Anthem):**
- Foi reprovada porque "o início do vídeo está ficando sem trilha".
- Também usei a voz crua, sem tratamento. Erro: a voz certa é sempre a tratada (`*-esv2-speech-50p`).

**Segunda música, Somewhere Only We Know (LeveR Remix), instrumental:**
- **v1:** parada no meio de uma frase da música, aos 17 s → "não combinou". Volta num ponto qualquer → "corte perceptível no 19".
- **v2:** parada no fim da frase e volta no drop → "tira essa pausa".
- **v3:** contínua, sem pausa → **aprovada e exportada**.
- A trilha entrou na A3 a 0 dB, com o volume já gravado no arquivo.

**A "curta" é a MINI (77 s), não a CURTA (106 s).** Cada hook tem a sua própria trilha:
- o hook acaba em 12,48 s no H30, 12,60 s no H70 e 12,28 s no H150;
- por isso o corpo do vídeo fica deslocado +0,12 s no H70 e −0,20 s no H150.

**Nível:**
- A voz tratada está a −22,4 LUFS no arquivo e a +3,7 dB no clipe da A2, o que dá cerca de −18,7 LUFS na mixagem.
- A trilha fica 12,9 LU abaixo da voz, a mesma distância da V7 aprovada.

## Aula 2 · Validação de ouvido (04/11 à noite e 05/11 de manhã)

A página de validação é https://claude.ai/artifact/2cJkqWSbE2mXTdkMxkav5t.
- Todas as prévias foram feitas pelo motor sozinho, sem ajuste à mão.
- Usaram a voz tratada do Thiago, da MINI e da LONGA.
- As respostas estão no banco da página.

| Prévia | Retorno do VMF | O que virou regra |
|---|---|---|
| Sweet Disposition com voz, com pausa (v1) | "não ficou bom e essa pausa não deu certo"; "c ta usando música com voz" | Trilha **só instrumental**: a voz sai pelo Remover voz do Future Sound. A volta tem de ser exatamente de onde a música parou. |
| Sweet Disposition, pausa + final seco (v2) | "o final não ficou bom" | — |
| Pergunta: pausa por padrão? | "sem pausa" | **Sem pausa é o padrão.** A pausa só entra quando o editor liga. |
| Imperius, final numa "parada" de 0,37 s | "o final não terminou certo" | Final só numa parada que **fica parada ≥ 1 s**, ou no acorde final da música. |
| Somewhere B, final seco | "não deu certo, e nem pode ser final seco" | **Nunca final seco** (golpe do 1º tempo + corte). O final é sempre um fim da própria música. |
| Numina, final seco | "terminou errado" | — |
| What a Wonderful World LONGA | "não tem trilha no início, só começa no seg 26; o final terminou errado" | O começo precisa de corpo nos primeiros **8 s**, não só no 1º compasso. Música quase muda por muito tempo não serve para vídeo longo. |
| **Rodada final (05/11, 10:51–10:55)** | Sweet Disposition MINI: aceitável · Born for This MINI: aceitável · In This Shirt MINI: aceitável · Imperius MINI: aceitável · Numina LONGA: **tudo certo** · Born for This LONGA: **funciona** · Sweet Disposition LONGA: aceitável | Nenhuma reprovação: as regras abaixo viram o **padrão do motor (o cerne)**. |

## O cerne: regras do motor (05/11)

1. Usar **só o instrumental**, nunca música com voz.
2. **Sem pausa**, a não ser que o editor peça. Se pedir: a música para no fim da frase e volta de onde parou.
3. **Começo cheio:** a música abre o vídeo com corpo nos primeiros 8 s.
4. **Final de verdade:** uma parada que fica parada ≥ 1 s, o acorde final ou o fim do arquivo.
   - Pode cortar no fim do vídeo se já tiver ≥ 1 s de anel depois do golpe.
   - Nunca final seco, nunca fade.
5. **Pico em "Acesse agora"** (o CTA). Se a música não deixar, o motor tira o pico e avisa. O final vem antes do pico.
6. **Volume:** a trilha inteira fica a 12,9 LU da voz.
   - Ela abaixa na fala e sobe nas pausas.
   - Nas partes explicativas, desce mais 6 dB.
7. **Avisos para o editor:**
   - quando a música fica quase muda por mais de 6 s;
   - quando o andamento passa de 3%;
   - quando um momento sai.

## Bateria automática v8 (04/11)

São 15 músicas instrumentais em 17 situações, num total de 255 casos, sem erro de execução.
- **Segurança: 100%.** Sem estalo, sem clipar, sem fade, silêncio onde para, contrato e determinismo.
- **Qualidade:** andamento 91,3%, golpe no quadro 97,2%, começo audível 98,2%, sem buraco 96,0%.
- **Final sem esvaziar: 84,2%.** As paradas que esvaziam, como a da Somewhere, foram aceitas pelo VMF.

## Para a próxima demanda de trilha
- Conferir antes se a música tem voz. Se tiver, passar pelo Remover voz primeiro.
- Usar a voz tratada da A2 e medir o nível com o ganho do clipe.
- Cada hook e cada duração tem a sua trilha.
- Ouvir os primeiros 8 s e os últimos 3 s de toda prévia antes de mandar.
- Guardar a trilha aprovada e o plano dela (JSON) junto com a edição: é o material de treino para as trilhas geradas por IA.

## Aula 3 · Ligação com o painel e referências (05/11, manhã)

**Ligação com o painel:**
- O motor com o cerne virou o pacote `trilha_v4` (4.1.0), que entra no app Future Sound por trás das rotas do painel do Premiere.
- O painel não muda: ele recebe a trilha montada como um arquivo só, com o volume em quadros-chave e os marcadores das emendas.
- Testado na nuvem: plano, prévia e MP3.

**Falta, para chegar ao Premiere:**
- religar o Mac;
- o ok do VMF para instalar o Beat This (a grade de batidas boa);
- o teste no projeto de teste.

**Referências de skills de trilha:** não existe skill pronta de music editor. O resumo das que servem está em [[future-sound-skills-trilha-referencias]]. A proposta é escrever a nossa, `music-editor-vmf`.

**Lição:** sem a grade de batidas boa (só o librosa), o final da Born for This caiu ~1 s fora. Batida e compasso certos vêm antes de tudo.

## Aula 4 · Vídeo do Cauã, "Aprovado pelo artista" (GO-X, 20 s, 09/11)

**Pedido:** "cria a trilha sonora para esse mp3 do vídeo do Cauã". A voz é a acapella exportada do Remover voz (separação do vídeo original). A música é "Stay Still" (Le Youth, Forester, Lyrah), a que estava tocando no print, no instrumental da Máxima.

**O vídeo:** gancho (0–1,9 s), b-roll explicativo (2,0–12,7 s), o Cauã volta em 12,7 s ("A chance de melhorar de vida? Chegou."), CTA "Comente GO ou fale com o time comercial" (17,3–19,8 s). A fala é contínua: a maior pausa tem 0,34 s, antes do "Chegou". Palavras pelo Whisper small; cortes pelo `scdet`.

**O que o motor v4 do Mac propôs** (cópia de 04/11, antes do cerne):
- final em 19,45 s com 0,25 s de anel, o que fere a regra do ≥ 1 s depois do golpe;
- o "pico" virou um compasso forte qualquer no meio do drop, com troca de andamento (0,997 → 1,011) só para acertar o momento, sem ganho musical;
- finais da música achados: paradas em 95,7 s e 128,9 s e "fim" em 251,8 s. Conferido no espectro:
  - em 95,7 s, a bateria sai, mas um riser começa 1,2 s depois e soa como continuação;
  - em 251,8 s, o compasso seguinte ainda tem bumbo filtrado;
  - em 128,9 s, a bateria sai limpa e a música esvazia ~10 dB para o breakdown.

**Plano escolhido** (à mão, com o mapa do motor e a grade do Beat This):
- trecho contínuo do 1º drop (compassos 57 a 65), sem emenda, andamento −0,68%;
- a frase de 8 compassos começa em 1,97 s, no corte do b-roll (2,0 s);
- a batida sai no fim do drop em 17,68 s, exatamente no "GO" do "Comente GO";
- depois, o breakdown da própria música soa 2,2 s até o fim do vídeo, por baixo de "ou fale com o time comercial".

**Pico:** não tem. Pico no "Chegou" e final ≥ 1 s antes do fim não cabem juntos em 20 s, porque do drop até o fim de um drop há no mínimo 4 compassos (7,8 s). O "pico" do CTA virou a saída da batida no "GO".

**Volume** (cerne):
- 12,9 LU abaixo da voz (voz −11,0 LUFS);
- no b-roll explicativo, mais 6 dB abaixo (rampa de 1,94 a 2,24 s);
- volta na entrada do Cauã (12,40 a 12,71 s);
- trilha inteira a −26,8 LUFS.

**Entregue** em `Trilhas montadas/Cauã GO-X - Aprovado pelo artista (09-11)/`:
- WAV com o volume pronto;
- WAV sem volume (32 bits: o instrumental da Máxima passa de 0 dBFS);
- prévia em MP3 e no vídeo;
- plano JSON.

**Para o ouvido do VMF:** o final é do tipo que esvazia (lição 7, ponto aberto). Se não servir, a alternativa é outra música, com final de verdade a ≤ 18,8 s do começo do trecho.

**Lições:**
- Em vídeo de 20 s com fala contínua, o motor precisa do cerne do 4.1.0: anel ≥ 1 s e pico só quando houver drop + final que caibam.
- O instrumental da Máxima vem em float acima de 0 dBFS: exportar em 24 bits sem ganho corta o pico. Entregar em float ou com o volume já aplicado.
- A grade do Beat This colocou o bumbo no lugar certo (±0,014 s). O `desvio` de +0,125 s no drop era o hi-hat da semicolcheia, não o ataque.

**Retorno do VMF:** pendente.
