# VMF · Edição automática · missão do canal #edicao-automatica

Dono e aprovador: Luiz. Escrita em 03/12/2026 pelo braço direito (Claude), a partir do chat "head audiovisual", onde os dois motores foram construídos.
Workspace: **Videomaker do Futuro** (o que já existe, ícone preto com desfoque roxo). Não criar workspace novo: a edição automática é uma frente do VMF, então ganha um canal.
Pasta da frente: `~/Downloads/Luna Projetos/6 Videomaker do Futuro/edicao-automatica/` (este kit descompactado).

## 1. Diagnóstico

### O que já existe (feito e testado no Claude)
| Motor | O que faz | Estado |
|---|---|---|
| **motor-retencao** (`motor-retencao/`) | Plano JSON vira reel 1080x1920 30 fps no estilo do Luiz: cartão de vidro que vira botão, trio tipográfico (linha fina, script lima, palavra grande cromada), cometa, cruzes, cursor, anel, arcos, bolhas, cortes com zoom, holofote, borrão de movimento real e som sintetizado. | Replica 100% a referência do Luiz (`referencias/ref-luiz-estilo-retencao.mov`). Molde de 4 batidas com texto trocável (`planos/molde-4-batidas.json` + `textos-pt.json`/`textos-en.json`). Layout relativo: o desenho acompanha as palavras em qualquer idioma. Legibilidade automática: nenhuma palavra fica mais de 2% tapada. Pessoa recortada passa na frente do cartão e do texto. Som perto de −14,5 LUFS. 7,4 s levam ~1 min 20 s + ~40 s de recorte na primeira vez. |
| **presenter-reel** (`presenter-reel/`) | Clipe cru de pessoa falando vira reel: palavras grandes atrás da cabeça com letras que piscam, faixa de ícones 3D em vidro, contador em cartão de vidro, zoom nas palavras fortes, assinatura e efeitos sonoros mixados com a voz (−14 LUFS). Transcrição palavra a palavra com Whisper e plano automático simples. | Testado com clipe de banco. Precisa de bruto real. |

Skills na conta: `motor-retencao` e `presenter-reel` (o VMF Edição e Pós já tem as duas ligadas). O código não está dentro das skills: está aqui no kit e no projeto do Claude (`claude/motor-retencao/`, `claude/presenter-reel/`).

Entregas de referência (o padrão de qualidade): `entregas/ref_en_pt_v3.mp4` (referência | inglês | português), `molde_en_v3.mp4`, `molde_pt_v3.mp4`.

### O que trava o uso diário (vira a fila, em ordem)
1. Os motores ainda não rodam no Mac do Luiz.
2. Nunca rodaram com o bruto real do Luiz (pessoa sentada sob holofote): grade de cor e recorte não foram ajustados para a câmera dele.
3. O texto do molde é escrito à mão. Falta roteiro → `textos.json` automático, com o limite de caracteres de cada chave.
4. A marca é fixa (VMF). Falta `marca` por plano (Luna, GoX, Future Sound, clientes).
5. O molde tem 4 batidas fixas e os objetos que caem estão em posição fixa.
6. A legibilidade mede texto contra texto, não texto contra a pessoa.
7. Os dois motores não conversam: o ideal é presenter-reel na fala e o motor-retencao no gancho dos primeiros 7 s.
8. Falta um comando único: bruto + roteiro → reel pronto.
9. Cada estilo novo replicado precisa virar molde numa biblioteca.

### Fatos, hipóteses, restrições
- **Fatos:** os dois motores renderizam no Linux do Claude; as medidas da referência estão no `motor-retencao/LEIA-ME.md`.
- **Hipóteses:** `[hipótese]` no Mac M o render fica igual ou mais rápido; `[hipótese]` o bruto do Luiz pede menos cinza e mais contraste que o de banco.
- **Restrições:** fontes substitutas (Inter Tight, Imperial Script, Archivo, Plus Jakarta Sans: OFL); sons do claude-motion (MIT); ícones Fluent Emoji (MIT); recorte MediaPipe (Apache). Fonte original só entra se o Luiz tiver a licença.
- **Pendências do Luiz:** mandar 2 ou 3 brutos reais; dizer se tem as fontes originais; aprovar a lista de marcas da semana 2.

## 2. Briefing (12 pontos VMF)
1. **Negócio:** Videomaker do Futuro, ferramenta interna de edição que depois pode virar produto.
2. **Objetivo:** o Luiz para de editar reel de retenção à mão.
3. **Público:** primeiro o próprio Luiz e as frentes da Luna (Instagram, Publicidade, Future Sound, Future Club); depois videomakers e agências.
4. **Percepção atual:** edição de retenção é artesanal e leva horas por reel.
5. **Transformação:** bruto + roteiro entram, reel no padrão do Luiz sai em minutos.
6. **Oferta:** `[pendência]` interno por enquanto; virar produto é decisão do Luiz (G2).
7. **Canal:** reels 9:16 do Instagram e TikTok.
8. **Marca:** VMF (lima #F8F945 no motor-retencao; degradê #F8FFB8 → #B6D62A no presenter-reel) e, na semana 2, outras marcas por plano.
9. **Recursos:** os dois motores, as skills de motion da conta (biblioteca-motion, motionmaxxing, auditar-corte-e-geracao) e o Mac do Luiz.
10. **Prazo:** primeiro reel com bruto real aprovado na sexta 11/12; comando único até 18/12.
11. **Aprovação:** Luiz (G2 molde/direção, G5 antes de publicar ou mandar a cliente).
12. **Indicador:** minutos de trabalho humano por reel (meta: menos de 10) e reels aprovados de primeira (meta: 70%).

## 3. Canal e time

Canal novo **#edicao-automatica** no workspace Videomaker do Futuro. Troca com outras frentes acontece no #geral ou no canal da outra frente, sempre com o VMF Diretor junto.

| Agente | No canal faz | Modelo · esforço | Skills (ligar se faltar) |
|---|---|---|---|
| **VMF Diretor** (chefe) | Distribui a fila, cobra, junta o resumo, leva ao Luiz só o que é decisão | Opus 5.5 · Alto | doutrina-vmf, gerente-de-producao, braco-direito-luna |
| **VMF Edição e Pós** (líder da frente) | Dono dos dois motores na prática: planos, textos, brutos, renders, ajuste de grade, pipeline combinado | Opus 5.5 · Alto | motor-retencao, presenter-reel, auditar-corte-e-geracao, formula-de-episodio, direcao-de-voz-e-narracao, roteirista |
| **VMF Motion e 3D** | Estende o desenho do motor (batidas, objetos ancorados, moldes novos), replica referências novas | Opus 5.5 · Alto | motor-retencao, biblioteca-motion, motionmaxxing, bang-motion, motion-design-lottiefiles |
| **VMF Dev de Ferramentas AV** | Instala no Mac, mantém o código, comando único, legibilidade contra a pessoa, desempenho | Opus 5.5 · Alto | layout-de-ferramentas, motor-retencao, presenter-reel + skills de dev já ligadas |
| **VMF Treinador de Agentes** | Transforma o que mudou em proposta de skill (antes e depois) e atualiza as skills aprovadas | Opus 5.5 · Alto | skill-creator, motor-retencao, presenter-reel |
| **VMF QA de Edição** (novo) | Mede cada render antes de chegar ao Luiz. Nunca corrige, devolve com motivo e tempo | Sonnet 5.5 · Alto | auditar-corte-e-geracao, motor-retencao, presenter-reel |
| **VMF Som e Mix** (novo) | Som dos dois motores: cue sheet, ganhos, LUFS, envelope contra a referência, trilha com duck na voz | Opus 5.5 · Médio | biblioteca-motion (sound-design), motor-retencao, presenter-reel, direcao-de-voz-e-narracao |

Por que dois agentes novos:
- **QA separado:** quem faz o render não pode ser quem aprova o próprio render. Os erros que o Luiz pegou até agora ("fazer" tapado no último quadro, cartão na frente da pessoa) são de conferência, não de código.
- **Som:** ninguém no VMF cuida de som hoje, e os dois motores têm mixagem própria.

**Criar os dois agentes é tarefa da Luna (VMF Diretor):** menu do workspace > Novo agente, renomear, marcar o cargo do time + o cargo da frente + o cargo próprio (textos em `01-CARGOS.md`), escolher modelo e esforço, ligar as skills e pôr no #edicao-automatica. Se o app não deixar o Diretor criar, ele avisa o Luiz no #geral com os textos prontos.

## 4. Fila inicial (`fila.json`)
| OS | O quê | Dono | Pronto quando |
|---|---|---|---|
| EA-001 | Instalar os dois motores no Mac (venv, ffmpeg, Chromium do Playwright, `preparar.sh` dos dois) e rodar a fumaça: `molde_pt` e `molde_en` + `plano-vmf-teste` | Dev AV | QA compara com `entregas/` e não acha diferença visível; tempo de render anotado |
| EA-002 | Rodar o molde e o presenter-reel com 2 a 3 brutos reais do Luiz; ajustar a grade (`grade` no plano) | Edição e Pós | QA aprova; Luiz aprova 1 reel (G5) |
| EA-003 | Roteiro → `textos.json`: tabela de limite de caracteres por chave (medida com `largura_max`) e um script ou procedimento | Edição e Pós (+ VMF Propaganda e Copy pelo #propaganda-e-copy) | 5 roteiros viram 5 reels sem texto encolhido nem tapado |
| EA-004 | Legibilidade contra a pessoa: `corrigeColisoes` também mede o texto atrás da pessoa pela máscara | Dev AV | relatório do `gravar.py` mostra a cobertura pela pessoa; nada acima de 2% sem `pode_cobrir` |
| EA-005 | Som: comparar envelope RMS da referência com o nosso nos dois motores; padronizar −14,5 LUFS e true peak −1,5 | Som e Mix | QA mede e passa nos 3 vídeos da EA-002 |
| EA-006 | `marca` por plano no motor-retencao (cores, fontes, nome do topo) + `marcas/` com vmf, luna, future-sound | Motion e 3D + Dev AV | o mesmo molde sai em 3 marcas sem mexer no código |
| EA-007 | Molde de N batidas e objetos que caem ancorados à palavra | Motion e 3D | molde de 3 e de 6 batidas passam no QA |
| EA-008 | Pipeline combinado: gancho de 7 s do motor-retencao + resto no presenter-reel, num arquivo só | Edição e Pós + Som e Mix | 1 reel de 30 a 45 s aprovado pelo Luiz |
| EA-009 | Comando único `editar bruto.mp4 roteiro.txt --marca vmf` | Dev AV | o Luiz roda uma linha e recebe o reel |
| EA-010 | Biblioteca `moldes/`: uma ficha por molde (plano, referência, o que pegar, o que não copiar) | Motion e 3D | moldes "retencao-4-batidas" e "presenter" fichados |
| EA-011 | Atualizar as skills `motor-retencao` e `presenter-reel` com o que mudou e subir para o GitHub `skills-videomaker-do-futuro` | Treinador | proposta aprovada pelo Luiz na sexta |

Status de cada OS: `fila` → `fazendo` → `no QA` → `para o Luiz` → `aprovada` ou `refazer (motivo)`.

## 5. Gates, rotinas e regras
**Gates**
- G2 (Luiz): molde novo, mudança de direção visual, virar produto.
- QA (VMF QA de Edição): todo render antes de ir ao Luiz.
- G5 (Luiz): antes de qualquer vídeo ser publicado ou ir a cliente.
- Sempre com o Luiz: gastar dinheiro, mandar mensagem a cliente, apagar arquivo.

**Rotinas que o VMF Diretor cria** (antes, conferir hora e fuso com `date`; o Mac está em −03):
- Dias úteis 9h10: VMF Edição e Pós posta no #edicao-automatica o que cada um faz hoje e o que está travado.
- Dias úteis 18h40: VMF QA de Edição posta o que passou e o que voltou, com motivo.
- Sexta 15h: entra na rotina de sexta que já existe: resumo da frente + propostas de skill para o Luiz.

**Regras da frente** (vão no cargo "Frente Edição Automática")
1. Medir antes de opinar: quadros seguidos em cada entrada, saída e corte; nunca um quadro por segundo.
2. Conferir o último quadro de cada cena em cada idioma. Uma palavra pode encostar ou ficar um pouco atrás, mas tem de ser lida (no máximo 2% da tinta tapada).
3. Ordem das camadas: fundo → cartão de vidro → textos marcados atrás → pessoa → luz → textos da frente → câmera.
4. Não reduzir tamanho à mão. Elemento que acompanha palavra usa `ancora`, nunca posição fixa.
5. Som perto de −14,5 LUFS no motor-retencao e −14 no presenter-reel; true peak até −1,5.
6. Nunca editar o bruto original: trabalhar em cópia dentro de `brutos/`.
7. Cada correção do Luiz vira regra em `regras-aprendidas.md` no mesmo dia.
8. Mudança de código: um commit por OS, com o número da OS na mensagem. Mudança de skill passa pelo Treinador e pela sexta do Luiz.
9. Copy sem travessão e sem número inventado.
10. Até 11/12 a regra do time continua: conversa com o GPT VMF um agente por vez, combinada no #conversa-com-o-vmf.

## 6. Duas primeiras semanas
**Semana 1 (sex 04/12 a sex 11/12)**
- Diretor: cria os 2 agentes, o canal, as rotinas; semeia a fila.
- Dev AV: EA-001 até sábado 05/12; EA-004 até quarta 09/12.
- Edição e Pós: EA-002 assim que o Luiz mandar os brutos; EA-003 até quinta 10/12.
- Som e Mix: EA-005 até quinta 10/12.
- Sexta 11/12: primeiro reel com bruto real aprovado pelo Luiz.

**Semana 2 (seg 14/12 a sex 18/12)**
- EA-006, EA-007, EA-008 e EA-009.
- Sexta 18/12: o Luiz roda o comando único sozinho; 3 reels em 3 marcas; primeira medição do indicador (minutos por reel e aprovados de primeira). Treinador leva a EA-011.

## 7. Pedido de arranque (colar no VMF Diretor)
Está em `02-PEDIDO-DE-ARRANQUE.md`.

## 8. O que fica com o Luiz
1. Mandar 2 ou 3 brutos reais em `edicao-automatica/brutos/`.
2. Dizer se tem licença das fontes originais.
3. Aprovar o primeiro reel com bruto real (sex 11/12).
4. Aprovar as marcas da semana 2 e cada molde novo.
5. Decidir, depois da semana 2, se a edição automática vira produto.
