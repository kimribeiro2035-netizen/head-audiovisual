# Future Sound: motor de trilha v2, teste 1 (30/10/2026)

Relacionado: [[editor-vmf-plano-de-fases-e-trilha-v2]], [[future-sound-trilha-no-premiere]], [[modelo-de-trilha-motion-e-conteudo]].

Feito na nuvem (código e 5 músicas copiados do Mac; nada instalado no Mac nem no Future Sound). Código de teste: `src/motor_trilha_v2.py` (grade do Beat This), `src/montagem_v2.py` (regra de emenda mais exigente), `src/checa_emenda.py` (checagem de áudio). Prévias no Mac: `Future Sound/Trilhas montadas/Teste motor v2 (30-10)/`.

**Grade (Beat This × motor atual)** — "grave no 1º tempo" > 1 = compasso certo:

| Música | BPM atual | BPM v2 | Grave 1º tempo atual | v2 |
|---|---|---|---|---|
| Numina | 144 | 136 | 0,93 (errado) | 1,18 |
| Nanda Devi | 136 | 68 | 2,50 | 3,12 |
| New Worlds | 123 | 125 | 4,43 | 4,28 |
| Born for This | 117 | 120 | 2,25 | 2,29 |
| Trap Royalty | 99 | 143 | 1,24 | 1,91 |

Pendente: o VMF ouvir o teste de clique da Nanda Devi e da Trap Royalty (andamentos discordam).

**Régua de emenda calibrada pelo ouvido do VMF:**
- New Worlds, croma 0,89 → percebeu (e final seco: era a prévia cortando a cauda; corrigido com fade de 0,8 s na cauda).
- Numina, croma 0,954 → percebeu.
- Born for This, croma 0,993 → 1ª versão não percebeu; versão com cruzamento de 80 ms "pouco, mas deu pra perceber".
- Nanda Devi, croma 0,985 → "praticamente bugou": ataques desencontrados 0,28 s (a grade não caía na batida real ali).
- **Regra v2:** croma ≥ 0,98 **e** ataques dos dois lados alinhados (≤ 40 ms) **e** timbre (MFCC) ≥ 0,96 antes e depois do corte. Com isso, em 30 s quase sempre sobra fade; em 60 s a Nanda Devi passou com uma repetição de 8 compassos.
- Faixa com cauda longa (Numina, 22 s) sempre soa como fade no fim de vídeo curto.

**Conclusão:** com 1 corte só, emenda invisível em 30 s é rara. Próximo: seções do All-In-One (cortar na fronteira entre partes) e várias emendas pequenas (método reamix.me). Decisão pendente do VMF: sem emenda invisível, fade ou final real com corte levemente perceptível?

All-In-One: o NATTEN novo é incompatível; rodou com torch 2.1.2 + NATTEN 0.17.1 compilado (o servidor de wheels da shi-labs está com certificado vencido).

## Teste 2: motor v3 (30/10/2026, 01h–02h)

Código: `montagem_v3.py`, `teste2.py`, `cine_render.py` (salvos no Mac em `em-andamento/trilha-no-premiere/v3-teste/`). All-In-One rodou nas 5 faixas (torch 2.1.2 + NATTEN 0.17.1 compilado; ~15–20 min por faixa na CPU da nuvem).

**O que o v3 faz:**
- Escolhe a grade por música entre motor atual, Beat This e All-In-One: vale o andamento em que 2 detectores concordam; entre esses, o de mais ataque na batida × grave no 1º tempo. (Nanda Devi: 136, não 68.)
- Usa as seções do All-In-One; emenda só em fronteira de seção ou no mesmo ponto da frase (mod 4) de duas seções com o mesmo nome.
- Até 3 emendas pequenas (programação dinâmica compasso a compasso).
- Régua de emenda calibrada pelo ouvido do VMF: harmonia ≥ 0,96, ataques alinhados ≤ 40 ms, timbre (MFCC normalizado) ≥ 0,30, energia ≤ 2,5 dB.
  | Emenda | timbre | ataques | ouvido |
  |---|---|---|---|
  | Born for This (v2) | 0,41 | 16 ms | não percebeu |
  | Numina (v2) | 0,41 | 183 ms | percebeu |
  | New Worlds v1 | −0,43 | 5 ms | percebeu |
  | Nanda Devi (v2) | 0,37 | 285 ms | bugou |
- Final: mira o **último golpe forte** (último compasso a ≥ corpo − 5 dB), não o fim do encerramento baixo; 1,2 s de cauda.
- Drop pode cair ±1 compasso do momento-chave se isso permitir o final real.

**Avaliações do VMF:**
- Nanda Devi v3 (1 emenda intro → último refrão, final real): "melhorou".
- New Worlds v3 (3 emendas): "emendas ficaram boas", mas final soou fade → causa: o motor mirava o fim do encerramento baixo (209–244 s). Corrigido para o golpe final (v3b, aguardando avaliação).
- Clique Trap Royalty A (atual): acerta, mas se perde no drop (grade constante). Nanda Devi A e B: não acertam o bumbo (bumbo não bate em todo compasso). Numina: orquestral, sem bumbo, clique não serve de teste.
- **Regra do VMF: fade não é saída aceitável.** "Ou acerta ou recria a trilha baseada nela."

**Modo cinematográfico (aprovado: "gostei", 30/10 01:59)** — para faixas sem batida marcada (orquestral/ambiente):
- emenda só em fronteira de seção, cruzamento longo de 1,5 s;
- termina no golpe final real (cadência) + ~1 s de eco do último acorde;
- pode esticar/encolher o tempo até ±3% para caber exato (Numina: 0,5%).
- Exemplo aprovado: Numina 30 s = 96,5 → 106,5 s (intro) + 147,6 → 166,75 s (último clímax), drop aos 10 s.
- Se não houver caminho: **final construído** com as faixas separadas da própria música (último acorde sustentado + golpe de percussão dela). Nunca fade.

**Próximos passos:** aplicar o modo cinematográfico automaticamente (detectar faixa sem batida marcada); "final construído" por stems; ajuste de tempo ±3% também no modo com batida; depois, a tela "Montar trilha" no Future Sound.

## Decisões do VMF sobre o fluxo de trilha (30/10, 02:06)
- **Sugerir trilhas entra como opção** na fase de trilha: o motor sugere 3 faixas da biblioteca que encaixam no vídeo (duração, energia, onde fica o clímax); o VMF escolhe.
- **Futuro:** a fase de criação de trilha vai ser **automatizada pelo Editor VMF** (etapa 7 do plano de fases). Até lá, a escolha da faixa é do VMF; quando a etapa 7 chegar a "autônomo" na avaliação, o editor passa a escolher e montar sozinho, com o VMF aprovando.
- Fluxo previsto: faixa (escolhida ou sugerida) + vídeo (duração, marcadores de momento-chave do Editor VMF, cortes) → análise da faixa (grade, seções, golpe final, tipo) → 3 opções (drop no momento-chave, final real, emendas invisíveis; senão reconstrução por faixas; nunca fade) → mixagem (abaixa na fala, −14 LUFS) → arquivo pronto e, depois, direto na timeline pelo painel.

## Teste 3: reconstrução e ACE-Step (30/10, 02h–04h50)

**Reconstrução por faixas separadas (htdemucs):** Born for This soou "robótico, sem qualidade" (faixas separadas + esticar tempo). Troca para **render híbrido** (mix original em tudo; faixas separadas só ±½ compasso em volta da emenda; sem esticar): qualidade boa; Born "emenda perceptível mas encaixou, final soa como final de música, sentido musical bom" (a voz entrega a emenda). New Worlds: "qualidade boa, percebi a emenda e terminou em fade".
- Cauda construída (golpe + eco sintético) **soa como fade**. Não usar.
- **New Worlds não tem final próprio:** depois do último golpe (209 s) vem um encerramento baixo de 30 s que some (240 s). Não há nenhuma "parada seca" (golpe seguido de silêncio) na música inteira.
- Instrumental do Future Sound (Máxima) na New Worlds: "qualidade não ficou muito boa e terminou em fade".

**ACE-Step 1.5 instalado no Mac** (`~/ACE-Step-1.5`, MLX, Gradio em 127.0.0.1:7860; modelo turbo 2B, 8 passos; saída mudada para WAV 16-bit, fade in/out = 0).
- Trilha do zero (30 s, trailer, 120 BPM): ~1,5 min por 2 versões. VMF: "bom".
- Repaint do final da New Worlds (original até 21 s, ACE recria 21–30 s): A = final bom, mas emenda perceptível e qualidade abaixo da original; B = emenda muito perceptível, qualidade muito pior, **robótica**.
- C (original até 25 s + só a pancada final e a cauda do ACE, troca em cima da pancada): "horrível"; "dá pra perceber a pancada" e "o final tá robótico".
- Conferido: o ACE preserva o trecho original intacto; o som robótico é só a parte gerada.

**Conclusão:** o ACE-Step turbo não serve para completar música comercial (a diferença de qualidade aparece). Serve, no máximo, para trilha 100% gerada. Opções em aberto: testar o modelo XL (4B, ~10 GB, ≥ 20 GB de memória recomendado; só com OK do VMF) ou, para faixas sem final próprio, o motor avisar e sugerir outras faixas.

## 1ª demanda real: trilhas dos vídeos GO-X (30/10, 05h–06h)

Pedido do VMF: trilha dos 12 vídeos que o Editor VMF montou (sequências "VERSAO 2 VMF" no teste.prproj). Fluxo usado: o motor sugeriu 3 músicas por vídeo; o VMF escolheu a 1ª de cada e **a mesma trilha nos 6 criativos** (para o teste de hook medir só o hook).
- Escolhas: V01 Nanda Devi · V02 What A Wonderful World (sem voz) · V03 Chasing Cars (sem voz) · V04 Imperius · V05 Born for This (sem voz) · V06 Imperius · Criativos (longa ~2:25, curta ~1:46) Nanda Devi.
- Músicas com voz vão sem voz embaixo da fala: separadas no Future Sound (Máxima, ~7 min cada no Mac).
- Duração e falas de cada sequência lidas direto do teste.prproj (itens de áudio + transcrições do Editor), para achar momentos-chave: V04 "Cauã" aos 23,9 s; V03 gancho sem música até 6 s e "Hoje eu sou sócio-fundador" aos 26,5 s.
- Script: `trilha_video.py` (no Mac em `em-andamento/trilha-no-premiere/v3-teste/`): motor v3 + **final próprio da música** (o arquivo termina no fim real da música, dentro do vídeo; se sobrar, tira batidas do começo) + −16 LUFS, WAV 48 kHz.
- Resultado: 10 de 12 sem nenhuma emenda (o trecho final da música já cabia); V03 com 2 emendas perto do fim. Imperius não tem final: **para seco** no fim do arquivo (usado como "parada seca"). Wonderful World termina desacelerando por ~14 s (risco de soar como fade).
- Entrega: `Future Sound/Trilhas montadas/GO-X conteudos e criativos (30-10)/` + LEIA-ME_trilhas.md. O Editor VMF aplica na timeline (duplicata " - TRILHA" de cada sequência, faixa nova, clipe a −12 dB, sem fade).
- Limite da ponte com o Mac: arquivo até ~25 MB por cópia direta; até 30 MB enviando antes. Trilhas longas vão em WAV 16-bit.
- **Reprovadas pelo VMF (30/10, tarde):** "não foram feitas para os vídeos, não acompanham a dinâmica e têm voz". As faixas foram tiradas das 12 VERSAO 2 VMF. Lições:
  - tocar o trecho final de uma música "que cabe" não é trilha: a trilha tem que seguir os cues da fala (entra, sobe, para, pico, resolve);
  - sobra de voz da separação (Born, Wonderful World, Chasing Cars) e coral reprovam; usar só faixas instrumentais de origem;
  - os tempos que eu tirei da transcrição erraram até 0,6 s (V04 "Cauã": 23,9 × 24,52 na legenda). Usar os tempos da legenda.
- O Editor VMF fez `TRILHAS_BRIEFING.md` (na pasta da demanda): cues por vídeo com tempo, intensidade 0–5, hits e paradas, + marcadores roxos "♪" nas sequências. O VMF vai mandar as músicas novas.
