# MISSÃO · VMF Legendas: melhorias (rodada de novembro)

> Criada em 2026-11-03 · Dono: VMF · Executor: o chat do plugin.
> Base: feedback de uso real nos vídeos da GOX (dashboard V6–V8 e conteúdos do Thiago, de 29/10 a 02/11) e o módulo 07 §6 da ESCOLA (`~/Editing-Notes/ESCOLA/07-legenda-tipografia-tracking.md`).
> Documentação técnica atual: `claude/vmf-legendas-plugin-premiere.md`. O código está em `~/Movies/../VMF Legendas/com.vmf.legendas/` (pasta conectada "VMF Legendas").

## REGRA Nº 1 · Ambiente de teste separado (obrigatória)

**É proibido testar nas sequências e nos projetos de trabalho.** Isso inclui:
- os projetos do editor;
- os projetos do CRIATIVO dashboard, dos conteúdos e criativos e o "th";
- qualquer sequência que já tenha legenda aplicada;
- as pastas `~/Movies/Edicao/` das demandas.

Não abrir, não aplicar, não apagar trilha e não renomear nada nesses lugares.

Para testar:
1. Criar a pasta própria `~/Movies/Edicao/_TESTES_VMF_LEGENDAS/`, com um **projeto de teste próprio** (`VMF_Legendas_TESTE.prproj`).
2. Usar **cópias** de vídeo, nunca o original:
   - gerar uma cópia leve com ffmpeg em 1080p ou 1080×1920, de 30 a 90 s, a partir de um bruto com fala (por exemplo, um trecho do C2170 ou do C2186);
   - ou copiar um vídeo final já exportado.
   - Os brutos nunca são movidos nem alterados.
3. Montar no projeto de teste as sequências necessárias:
   - 16:9, 9:16 e 1:1;
   - uma com fala alternando entre A1 e A2;
   - uma com música numa trilha;
   - uma com um gráfico ou motion numa trilha de cima;
   - uma **duplicada**.
4. Antes de qualquer comando na ponte (ExtendScript/QE), conferir que a **sequência ativa é do projeto de teste**. Lembrete: o `qe.project.getActiveSequence()` já criou trilhas vazias no projeto do editor uma vez. Se o projeto ativo não for o de teste, parar e avisar.
5. Se o Premiere estiver com um projeto de trabalho aberto, **não fechar nem salvar esse projeto**. Pedir ao VMF para abrir o de teste, ou esperar.

## Outras regras

- **Não quebrar o que existe.** Os 4 modelos atuais continuam funcionando igual: Motivacional 1 (o padrão, o mais usado), Manchete, Finch ("Fint", de uma linha) e Editorial. Legendas já aplicadas em projetos antigos continuam sendo reconhecidas pelo nome "VMF n · texto".
- **Não instalar nada** no Mac sem o OK do VMF. Propor o comando exato.
- **Uma fase de cada vez.** Cada fase termina com demonstração no projeto de teste (antes e depois, com quadros e números) e com o OK do VMF. Só depois disso o editor instala a nova versão.
- **Versão nova a cada entrega** (0.3.0, 0.3.1…), com changelog. Atualizar o `LEIA-ME.md` e o doc `claude/vmf-legendas-plugin-premiere.md`.
- **Testes automáticos** (e2e com Premiere simulado): cada correção ganha um cenário novo, e todos os antigos continuam passando.
- O VMF decide o estilo. O plugin nunca inventa modelo novo sem pedido.

---

## FASE 1 · Não perder trabalho (prioridade máxima)

Problemas vistos em uso real:

1. **"Entre In e Out" apaga a legenda do resto da sequência.** O Aplicar substitui todos os gráficos "VMF …" da sequência. A legenda revisada do dashboard sumiu por causa disso (31/10).
   - O certo: aplicar no trecho substitui **só os gráficos daquele trecho** e mantém o resto intacto.
2. **Trocar um bloco só.** Hoje, para corrigir ou trocar um cartão, é preciso reaplicar tudo. No CTA "comente aqui" foi preciso um script por fora (`place_card.js`, que usa `NativeBuilder.wordSpecs` + `mogrt.Base.build` + `VMF_applyGraphics` com `previous:null`).
   - O certo: um botão "Aplicar só este cartão" ou "só os cartões selecionados".
3. **Sequência duplicada gera legenda dobrada.** O plugin não reconhece as legendas copiadas, que ficam registradas na sequência original, e aplica outra camada por cima.
   - O certo: ao abrir uma sequência, detectar gráficos "VMF …" que não constam no registro dela e oferecer "adotar estas legendas" ou "substituir".
4. **Versão visível.** O painel ainda mostra 0.2.0 depois de cinco rodadas de mudança.
   - O certo: mostrar no painel a versão e a data e ter um changelog. O instalador avisa qual versão está instalando.

**Aceite da fase 1:**
- legendar um trecho In/Out numa sequência já legendada não altera nenhum clipe fora do trecho (comparar a lista de clipes antes e depois);
- trocar 1 cartão mexe só nos clipes dele;
- a sequência duplicada não fica com legenda dobrada;
- a versão aparece no painel.

**Tempo:** 1 a 2 dias.

---

## FASE 2 · Texto certo (marca, nome e número)

1. **Dicionário obrigatório de troca**: arquivo `glossario.txt` por template ou por equipe, que corrige a transcrição **depois** do Whisper. Hoje o campo de nomes só serve de sugestão (`initial_prompt`).
   - Exemplos vistos nesta semana: "Goex", "WEX", "GeoX" e "Aguex" → **GOX**; "Goex Invest" → **GOX Invest**; "Boxter" → **Boxster**; "complice" → **compliance**; "calção" → **caução**.
   - Valores no padrão de anúncio: "17 .770" → "R$ 17.770", "2 ,7" → "2,7%" (ver §1.6 do módulo 07).
2. **Palavra curta engolida depois de pausa.** O plugin perdeu "É onde nós damos" no dashboard. Investigar o filtro de VAD e a 2ª passada para trechos curtos, e criar um cenário de teste com fala curta depois de silêncio.
3. **Aviso na aba Revisar** para nomes próprios e números, porque são os erros mais caros em anúncio: destacar os cartões que têm número, R$ ou nome de marca para conferência.

**Aceite da fase 2:**
- num teste com a fala do dashboard (cópia), 0 erro de GOX, Boxster, compliance e valores;
- nenhuma palavra perdida nos trechos que hoje somem.

**Tempo:** 1 a 2 dias.

---

## FASE 3 · Quebra por sentido e consistência entre formatos

1. **Regra fixa de "não separar"**, aplicada antes da quebra por tamanho:
   - artigo e nome ("o / carro");
   - preposição e termo;
   - valor e unidade ("R$ 30 / mil", "2,7 / %", "15 / dias");
   - marca e modelo ("Porsche / Boxster", "GOX / Invest").
   - Hoje existe uma penalidade (`DANGLING`/`STARTERS` em `cards.js`), mas não uma garantia.
2. **Formatos iguais.** A base de letra do vertical (0,088) é diferente da do quadrado. Para as versões de uma mesma peça ficarem com a mesma cara, foi preciso forçar `formats.portrait.base = 0.055`.
   - Definir a regra: **a mesma altura de letra em relação à largura do quadro**, ou um ajuste explícito por formato no Estilo.
   - Trocar o tamanho do quadro da sequência depois de aplicar não pode desalinhar tudo. Pelo menos avisar e oferecer "reaplicar no novo formato".
3. **Manchete.** O VMF diz que esse modelo "posiciona pior as letras". Medir contra as 5 referências originais e corrigir. Se não ficar bom, propor tirá-lo da lista.

**Aceite da fase 3:**
- relatório com 0 quebra proibida num texto de teste com 30 casos;
- a mesma peça em 1:1 e 9:16 com a letra visualmente igual (quadros lado a lado);
- o VMF aprova o Manchete ou aprova a saída dele.

**Tempo:** 2 a 3 dias.

---

## FASE 4 · Posição inteligente e legibilidade

1. **Desviar do rosto.** No 1:1, a posição padrão (y 0,6) caiu no rosto do Thiago e teve que ir para 0,85 à mão.
   - Detectar o rosto por plano (Vision `VNDetectFaceRectanglesRequest` no Mac, em um quadro por plano) e escolher entre 3 posições fixas da grade.
   - Manter a mesma posição para o mesmo enquadramento.
2. **Desviar do motion e dos gráficos.** Considerar clipes de gráfico ou vídeo com alfa nas trilhas de cima (no dashboard, os cards de preço) como "zona ocupada" naquele trecho.
3. **Contraste.** Medir o brilho do fundo na área do texto em cada bloco. Se o fundo estiver claro (carro branco, loja iluminada, céu), reforçar automaticamente com uma sombra mais densa e mais próxima, dentro do estilo do modelo.
4. **Não atravessar corte.** O bloco não passa por cima de um corte de plano, salvo quando for justificado.

**Aceite da fase 4:**
- numa sequência de teste com close, plano aberto e motion por cima, nenhum bloco sobre a boca nem sobre um gráfico;
- nenhum bloco ilegível no pior quadro (prancha de quadros).

**Tempo:** 3 a 4 dias. É a fase mais incerta.

---

## FASE 5 · Entregas e timeline mais leve

1. **Exportar .srt** da mesma segmentação, para subir legenda nas plataformas.
2. **Relatório de qualidade** a cada aplicação (`qc_legenda.csv` + resumo no painel):
   - caracteres por segundo (meta ≤ 17);
   - blocos curtos;
   - blocos que atravessam corte;
   - área segura;
   - contraste;
   - quantidade de destaques a cada 30 s.
3. **Timeline leve (estudo).** Hoje cada palavra é um gráfico em trilhas empilhadas: 1 min de vídeo vira mais de 200 clipes. Testar a legenda nativa de palavra única do Premiere 26.3 como modo opcional para modelos simples (Finch). Entregar a comparação (quantos clipes ficam, o que se perde no visual, como fica editar) para o VMF decidir.
4. **Destaque por IA (opcional, se o VMF quiser).** Escolher as palavras de destaque com critério: número > virada ou negação > benefício > marca, 1 por bloco. O editor revisa a lista antes de aplicar.

**Aceite da fase 5:**
- .srt abre certo no Premiere e numa plataforma;
- o relatório sai em toda aplicação;
- o VMF decide sobre a timeline leve e sobre a IA.

**Tempo:** 2 a 3 dias.

---

## Cronograma

| Fase | O quê | Tempo |
|---|---|---|
| 1 | Não perder trabalho (trecho, bloco isolado, duplicada, versão) | 1–2 dias |
| 2 | Texto certo (dicionário de marca, palavras perdidas) | 1–2 dias |
| 3 | Quebra por sentido + formatos iguais + Manchete | 2–3 dias |
| 4 | Posição que desvia de rosto e motion + contraste | 3–4 dias |
| 5 | .srt, relatório, timeline leve, destaque por IA | 2–3 dias |
| **Total** | | **cerca de 9 a 14 dias**, mais o tempo de validação do VMF em cada fase |

## Como começar (colar no chat do plugin)

> Leia `claude/vmf-legendas-missao-melhorias.md` e `claude/vmf-legendas-plugin-premiere.md`. Siga a REGRA Nº 1: nada de testar nas minhas sequências; crie o projeto de teste em `~/Movies/Edicao/_TESTES_VMF_LEGENDAS/` com cópias de vídeo. Comece pela fase 1 e me mostre o antes e depois no projeto de teste antes de eu instalar.
