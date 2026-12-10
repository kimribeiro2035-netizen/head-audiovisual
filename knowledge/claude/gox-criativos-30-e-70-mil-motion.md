# GoX Franquias · 6 copies para motion (R$ 30 mil e R$ 70 mil) · APROVADAS 16/10/2026

Pedido do Eduardo em 16/10/2026 (11:26 a 12:22): curadoria de 3 criativos gravados (CRT 1 · 30 mil, CRT 2 · 70 mil, Thumb Azul · 30 mil) e adaptação da copy original em 6 variações **100% motion** (sem gravação) para teste de conversão. Estrutura: gancho → apresentação (gancho para o desenvolvimento) → desenvolvimento → ponte (prova, liga ao CTA) → CTA. Cada tela continua a frase da anterior. **As seis foram aprovadas por ele às 12:22.**

- Doc: "GoX Franquias · 6 copies para motion" (https://claude.ai/code/artifact/2783bfd6-e66e-4e58-9b59-66908ea3a090)
- Página de aprovação das copies (db `aprovacoes/c1..c6`, todos `aprovado`): https://claude.ai/artifact/5Qadeya2o6r51CU3TW8Uiv
- Arquivo entregue: `GoX-Franquias-6-copies-motion-aprovadas.docx`
- Storyboard v2 (tipografia cinética + UI + chapado), superado: https://claude.ai/artifact/Qj9aZbgFdx2Ct1oRGHUY16
- Storyboard 4 direções plano a plano (16/10, ~13:40), superado pela Gemini v3: https://claude.ai/artifact/2Nzy9AP56bLpTE8f7V6iSZ (db `direcoes`).
- **Storyboard atual: Gemini v3, versão 4 (16/10, ~17:40): clean claro + estúdio escuro espelhado só nas cenas escuras, sem logo no cenário, BMW corrigida:** https://claude.ai/artifact/5zutzwdMBgrg5xPxgJsHUg (db `planos/<id>`, nenhum plano marcado até 18:50). Para mudar: ler os arquivos publicados (`Artifact read` com `paths`), editar e republicar no mesmo link.
- **Motions renderizados (16/10, ~18:50, "crie os motions")**: 6 MP4 1080×1920 30 fps, sem áudio, entregues no chat: `GoX-motion-01-estrutura-30mil` e `02-estrutura-70mil` (42 s), `03-escala-30mil` e `04-escala-70mil` (39,2 s), `05-melhor-parte-30mil` e `06-melhor-parte-70mil` (30,4 s). Feitos localmente (three.js + overlay HTML animado + ffmpeg), **sem Higgsfield e sem crédito**. Contam como a etapa 2 (animático) da regra do projeto: aguardando aprovação dele.

## Storyboard: 3 corpos + 6 intros (pedido dele, para economizar crédito)
O corpo é igual nos dois vídeos do par; só a intro (~2,3 s, "imagina você, com apenas R$ X mil,") muda, e cada uma das seis tem animação própria, terminando no quadro de entrada do corpo.

### Histórico de correções do storyboard (16/10)
- 12:43 "recrie usando essas referências" (4 vídeos: Joi app, fintech pink em After Effects, abertura de série coreana, Gemini).
- 12:50 "crie uma variação para cada referência. quero 3d, carros, movimentos de câmera, transições. celular em 3d flutuando, letreiros animados destacados em evidência centralizados."
- **12:56 "você colocou o celular em tudo. os motions tão horríveis. vc não usou as referências."** Regras: **cada direção segue os planos reais da referência (quadro da referência ao lado do quadro GoX)**; **celular só onde a referência usa celular** (só A5, B2 e C2 na Gemini); **carro 3D renderizado de verdade**.
- **13:02 "use esses carros"**: **Taycan branca, Range Rover Sport 2018 preta e BMW Série 3 2023 prata** (`~/Downloads/altera-garage/models` do Mac). Corpo A = Taycan, Corpo B = BMW (frota dos três), Corpo C = Range Rover.
- **14:55** motion simples, sem marca, faltam elementos ilustrativos, letreiros pequenos, carros sem ângulo/luz de cinema, faltam cenários. Aplicar só na Gemini.
- **15:36 "esse cenário tá horrível. usa esses cenários no modo escuro nos motions."** Reprovou a garagem; mandou prints de estúdio infinito preto com chão espelhado e o logo X GOX em pé no espaço.
- **17:05 "não precisa da logo da gox no cenário."** **17:06 "vc praticamente deixou os conteúdos dark. eu falei pra usar esse cenário em cenas que forem escuras. o conteúdo tem que ser clean."** → Regras: **conteúdo clean (claro) por padrão; estúdio escuro espelhado só nas cenas escuras; nada de logo no cenário 3D** (o logo fica só no overlay).
- **17:20 "a bmw tá com uma renderização horrível. as texturas tão feias."** Causa: normais quebradas na malha da lataria + shadow acne da luz principal. Correção: normais recalculadas com ângulo de vinco 45° só na pintura da BMW, `shadow.bias -0.0004` / `normalBias 0.03`, placa GO-X no suporte (BMW pf .315 / pr .55, offset .03) e textura da placa pré-carregada (antes saía preta no primeiro quadro).

### Gemini v3 (a direção em andamento)
- 25 planos: iA30, iA70, iB30, iB70, iC30, iC70, A1–A7, B1–B7, C1–C5; cada um com quadro da referência, telas da copy, letreiro e elementos, câmera, transição, botões aprovado/ajustar/reprovado e observação (db `planos/<id>`: `status`, `nota`, `at`).
- **Claros (14):** iA30, iA70, iB30, iB70, A1, A2, A4, A5, A7, B2, B3, B4, C3, C5 — estúdio claro infinito com chão espelhado suave e sombra de contato, overlay claro com gradiente azul da marca.
- **Escuros (11):** iC30, iC70, A3, A6, B1, B5, B6, B7, C1, C2, C4 — estúdio preto de chão espelhado, tons `noir` (luz fria), `azul` (brilho azul) e `ouro` (brilho âmbar); overlay escuro com gradiente azul-claro→dourado.
- Técnica: env `studio` em `lib3d/scene.html` com tint (`claro`, `noir`, `azul`, `ouro`); reflexo por segundo passe (cena invertida em render target, desfoque e fade pela distância); no claro o chão não passa por tone mapping e tem sombra de contato elíptica por carro; vidros com reflexo reduzido. Câmeras em `frames4.json`, renders em `rfr4/`. Logo 3D existe (`img/gox_full.png`) mas está desligado (`logo:false`).
- Overlay: logo GOX no canto, X vazado recorrente, letreiros de 110–300 px com tratamento diferente por plano, ícones de traço em bolhas de vidro, estrelas de brilho, anéis de luz, cards de vidro em perspectiva.

### Como os motions foram feitos (some com a sessão)
- Duração por plano = palavras ÷ 2,9 + 0,9 s (mín. 2,4 s; intros 2,3 s) → corpo A 41,8 s, B 39 s, C 29,6 s.
- 3D: `lib3d/motion3d.html` (cena montada uma vez por plano, `shot()` por quadro), modelos simplificados a 30% com gltfpack (`lib3d/lod/`), 720×1280; movimento de câmera por plano em `motion_plan.json` (push-in, recuo, órbita, grua, travelling lateral, giro da plataforma) com easing senoidal; renderizado a 4 fps (iA30, iA70, B1 a 8 fps) e interpolado para 30 fps com `minterpolate` (mci). SwiftShader leva ~3,5 s por quadro.
- Overlay: `gem3/mot.html` reaproveita `app.js` (composições do storyboard) e anima com Web Animations pausadas (`build(id,dur)` / `at(t)`): entrada por linha (subir, escala com desfoque, wipe, máscara, tracking, deslize), caixa de destaque varrendo, risco, letras soltas se juntando, contadores (R$ 50, 30 dias, 236, 7), ícones que pulam e flutuam, celular entrando, anéis, saída com desfoque. Fontes Outfit/Inter locais (`gem3/fonts`). PNG transparente a 30 fps.
- Composição: `compose.py` (clip por plano: 3D interpolado + overlay; vídeo: intro + corpo com `xfade` de 0,3 s — fadewhite, fadeblack, hblur, zoomin, circleopen, smoothleft, wiperight, slideup).
- Último quadro do C5 corrigido para "a sua única responsabilidade / agora é / tocar em saiba mais.".
- Pendências: linha legal no C5 passa por cima do carro preto (pouco legível); sem trilha/locução (vem no mapa sonoro).

- Próximo: ele aprova os motions (animático) → mapa de brilho e sonoro → trilha/locução e, se ele quiser, refinamento por IA (Higgsfield só com permissão e créditos informados).

## Copies aprovadas (X = 30 nos ímpares, 70 nos pares)
**1 e 2 · Estrutura:** Imagina você, com apenas R$ X mil, ser dono de uma franquia de carro de luxo e receber o seu lucro sem cuidar da operação nem da equipe. Porque quem assume toda a estrutura para a sua franquia funcionar é a GoX. Ela cuida da implantação, do marketing e das campanhas, da captação de clientes, dos contratos e da cobrança. É simples: você coloca o capital e a GoX te entrega o cliente. Ou seja, o seu dinheiro trabalha num negócio que já está rodando, e o seu tempo continua sendo seu. Quer ver isso funcionando de perto? Toque em saiba mais e fale hoje com o time de expansão.

**3 e 4 · Escala:** Imagina você, com apenas R$ X mil, ser franqueado de uma operação de mais de R$ 50 milhões, que te entrega o seu primeiro resultado em apenas 30 dias. Isso é possível porque, na GoX, a franquia é o carro. O seu aporte vira parte de um carro de luxo por assinatura, e toda a parte burocrática, a gestão do ativo e as vendas ficam com a GoX. E cliente não falta: são 236 pessoas na fila, esperando um carro para assinar. Então seja um franqueado GoX. Toque em saiba mais e aproveite essa oportunidade, porque hoje só tem 7 franquias disponíveis.

**5 e 6 · Melhor parte:** Imagina você, com apenas R$ X mil, ser dono de uma franquia de assinaturas de carro de luxo sem precisar cuidar da operação. Porque toda a parte difícil fica com a GoX: a burocracia, a gestão do ativo e as vendas. E você fica com a melhor parte: recebe o lucro da sua franquia todos os meses. É o seu dinheiro trabalhando por você, e não você trabalhando pelo dinheiro. A sua única responsabilidade agora é tocar em saiba mais.

Linha legal no último quadro: "Investimento envolve riscos. Leia o contrato antes de investir."

## Correções dele que valem como regra
- Cada tela continua a frase da anterior; usar a copy dos criativos de referência como base.
- A apresentação é gancho para o desenvolvimento; entre desenvolvimento e CTA entra uma ponte de prova que conecta com o CTA.
- Reprovado: "coloque o seu dinheiro onde ele realmente trabalha por você: num negócio que já está rodando". Tirado também: "O que falta é o seu."
- "mais de R$ 50 milhões"; "hoje só tem 7 franquias"; "franquia", nunca "unidade" ou "mini franquia".
- Fora: "até 3,1% ao mês", "400%", "capital totalmente protegido", "sócio", "garantido".
- Variações de teste: corpo único por par, só a intro muda (economia de crédito).
- Motion: **conteúdo clean (claro) por padrão**; estúdio escuro de chão espelhado só nas cenas escuras; **sem logo no cenário 3D**; marca GoX no overlay; letreiros grandes; elementos ilustrativos animados; carro em ângulo e luz de cinema; acabamento do carro sem manchas (conferir normais e sombra). Garagem, estrada e conteúdo todo escuro reprovados.

## A confirmar com a GoX
R$ 50 milhões (frota, faturamento ou patrimônio?), 30 dias, 7 franquias na data do anúncio, 236 na fila (site, 06/10), linha legal com o jurídico.
