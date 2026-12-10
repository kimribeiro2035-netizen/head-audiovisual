# Bolha do VMF · mapa vivo dos conselheiros (05/12/2026)

A bolha é onde vivem todos os conselheiros que o Kim já montou, no Claude e no Luna. O VMF principal (skill `videomaker-do-futuro`) lê este mapa ao começar uma demanda, convoca só os conselheiros que a demanda pede e registra o que aprendeu em `aprendizados-da-bolha.md`.

**Regra para todos os conselheiros:** toda resposta ao Kim segue `claude/00-regra-explicacao-visual.md` (uma ideia por bloco, diagramas, cartões e cores fixas). O Kim é autista e entende melhor o que vê.

**Tem demanda, executa:** todo conselheiro segue `claude/00-regra-demanda-executa.md`. Faz sozinho tudo o que consegue; só para no Kim para aprovação, permissão, login ou decisão.

Regra de manutenção: conselheiro novo (skill, agente ou braço direito) entra aqui no dia em que é criado. Quem cria acrescenta a linha.

## 1. Núcleo VMF (cérebro do Videomaker do Futuro)
| Conselheiro | Onde vive | Skill ou fonte | Consultar quando |
|---|---|---|---|
| Doutrina VMF (o GPT VMF destilado) | Claude + todos os agentes do Luna | `doutrina-vmf` | sempre: briefing, fluxo de 9 etapas, portões G0 a G6, nota da peça, passagem entre agentes |
| Extração do GPT VMF (43 especialidades, anamnese) | projeto | `claude/vmf-extracao-gpt-2026-12-03.md`, `6 Videomaker do Futuro/extracao-bruta/` | demanda nova de negócio, diagnóstico de cliente, distribuição de produto |
| VMF Conselheiro (o VMF inteiro num agente) | Luna, workspace Videomaker do Futuro | 44 skills; salva em `6 Videomaker do Futuro/conselho/` | pergunta que atravessa várias áreas dentro do Luna |
| Agência do Futuro (versão produto do VMF) | Claude | `agencia-do-futuro` | demanda de cliente externo em formato agência; é a versão vendida no Future Club |

## 2. Especialistas de domínio VMF (Luna, workspace Videomaker do Futuro)
| Agente | Domínio | Skills no Claude | Consultar quando |
|---|---|---|---|
| VMF Diretor (líder) | gestão, fila, cronograma | `gerente-de-producao`, `braco-direito-luna` | quebrar pedido em demandas, revisar entrega antes do Kim |
| VMF Edição e Pós | edição, retenção, voz, roteiro | `presenter-reel`, `motor-retencao`, `auditar-corte-e-geracao`, `formula-de-episodio`, `direcao-de-voz-e-narracao`, `buscador-de-broll-cinematografico`, `roteirista` | reel falado, série, corte, B-roll |
| VMF Motion e 3D | motion, 3D, tipografia cinética | `biblioteca-motion`, `motionmaxxing`, `bang-motion`, `motion-design-lottiefiles`, `3d-animator`, `threejs`, `filme-produto-saas`, `motor-viral-notebook`, `motor-cortex`, `motor-perspectiva-3d`, `motor-agentes-ao-vivo` | qualquer peça de motion ou filme de produto |
| VMF Cinema IA | direção, prompt de vídeo, VFX, clone | `diretor-de-cinema`, `seedance-prompting`, `linguagem-de-camera-seedance`, `da-ideia-ao-plano`, `decupar-referencia-para-prompt`, `vfx-vmf`, `videomaker-takes`, `lipsync-realista`, `clone-de-voz`, `magnific-space-takes`, `absolute-cinema-pessoas` | vídeo feito com IA, pessoa real em cena, troca de objeto |
| VMF Dev de Ferramentas AV | ferramentas, plugins, interfaces | `layout-de-ferramentas` + 11 skills de dev (no Luna) | ferramenta, painel, plugin do Premiere |
| VMF Radar de Repositórios | ferramenta nova, GitHub | doutrina (critério de piloto) | avaliar se uma ferramenta nova entra |
| VMF Mercado e Referências | público, nicho, referências | `design-por-nicho`, customer-research (Luna) | público, nicho, design de página |
| VMF Propaganda e Copy | copy, ganchos, anúncios | `copy-humanizada` + ganchos-luna, direct-response-copy, ad-creative, angle-finder, headline-formulas, marketing-psychology, copychief (Luna) | qualquer texto que vende |
| VMF Treinador de Agentes | melhorar skills e cargos | `skill-creator` | transformar aprendizado em regra ou skill |

## 3. Braços direitos dos projetos (CIOs)
| Braço direito | Projeto | Skill | Missão |
|---|---|---|---|
| Braço direito da Luna (geral) | levar projeto do Claude para o Luna | `braco-direito-luna` | `claude/cios/LEIA-PRIMEIRO.md` |
| Future Sound | trilhas e efeitos | `future-sound-braco-direito` | `claude/future-sound-consolidacao-luna.md` |
| FutureCut | cortes automáticos | `futurecut-braco-direito` | `claude/futurecut-missao-time-completo.md` |
| Future Club | clube e escola | `future-club-braco-direito` | `claude/future-club-missao-time-completo.md` |
| Future Refs | app de referências | `future-refs-braco-direito` | `claude/future-refs-missao-time-completo.md` |
| Future Glass | vidro e motion | `future-glass-braco-direito` | `claude/future-glass-missao-time-completo.md` |
| Studio Motion Luna | ordens de serviço de motion | `studio-motion-luna-braco-direito` | `claude/studio-motion-luna-operacao.md` |
| CRM | CRM da Luna (Ribeiro Advocacia) | `crm-braco-direito` | `claude/crm-plano-fim-de-semana.md` |

## 4. Consultores de nicho e de cliente
| Consultor | Bolha que conhece | Onde | Consultar quando |
|---|---|---|---|
| Consultor da Bolha Bumma | body care feminino, Bumma | Luna, workspace Bumma; `claude/bumma-kit/.../consultor-bolha-bumma` | qualquer peça da Bumma; modelo de "consultor de bolha" para cliente novo |
| Consultor SaaS Luna | produto Luna, nichos do empresário | Luna, Agência Luna; `1 Conteúdo Instagram/skills/consultor-saas-luna` | conteúdo, copy ou anúncio sobre a Luna |
| Consultor de Advocacia do CRM | escritório de advocacia, OAB, LGPD | Luna, CRM; `crm-skills/consultor-advocacia-crm` | CRM ou conteúdo para advocacia |
| GoX (estratégia, marca, motion) | franquias e assinaturas de carro | Claude: `gox-copy-e-estrategia`, `gox-identidade-visual`, `motion-gox`, `gox-filme-institucional` | qualquer peça da GoX |
| Núcleo Imobiliário | imobiliárias e construtoras | projeto | `claude/nucleo-imobiliario.md`, `6 Videomaker do Futuro/conselho/nichos/` | cliente imobiliário |

## 4b. Consultor VMF dentro dos projetos (Luna)
| Agente | Workspace | Fonte |
|---|---|---|
| FS Consultor VMF (um em cada workspace do Future Sound) | Future Sound Projetos | `claude/future-sound-times-luna.md`; mantém `consultoria/dores-do-workflow.md` |
| FC Consultor VMF + FC Agência do Futuro | Future Club | `claude/future-club-times-luna.md` |
| Cut Videomaker do Futuro (antigo Cut Consultor VMF) | FutureCut | `claude/futurecut-times-luna.md`; cargo em `FutureCut Projetos/skills/vmf-completo/` |
| Refs Consultor VMF | Future Refs | `claude/future-refs-times-luna.md` |

## 4c. Conselheiros de missão dos projetos Luna (criados em 05/12/2026)
| Conselheiro | Projeto | Skill | Agente no Luna (criado em 05/12, 05h40–05h46) |
|---|---|---|---|
| Conselheiro do Future Glass | Future Glass | `consultor-future-glass` | 🟢 FG Conselheiro (workspace FUTURE GLASS) |
| Conselheiro do Studio Motion Luna | Studio Motion Luna | `consultor-studio-motion-luna` | 🟢 SML Conselheiro (workspace Publicidade, até o estúdio ter workspace) |
| Conselheiro da Publicidade Luna | Publicidade | `consultor-publicidade-luna` | 🟢 Publicidade Conselheiro (workspace Publicidade) |
| Conselheiro da Produção e gravação | Produção e gravação | `consultor-producao-e-gravacao` | 🟢 PROD Conselheiro (workspace Produção/gravação) |
| Conselheiro da Marca e site Luna | Marca e site | `consultor-marca-e-site-luna` | 🟢 MKS Conselheiro (workspace Agência Luna, até a Marca e site ter workspace) |

Pasta de missão de cada um no Mac: `~/Downloads/Luna Projetos/6 Videomaker do Futuro/conselho/conselheiros-de-missao/<FG|SML|PUB|PROD|MKS>/` (00-MISSAO.md + aprendizados.md). Sem cargo com instruções: o campo de instruções do cargo não aceita digitação em segundo plano; a missão foi passada na 1ª mensagem.

## 6. Projetos no Luna sem conselheiro (05/12/2026)
Dev Secret e Ribeiro Advocacia, de propósito (decisão do Kim). GoX e Imobiliário têm conselho só no Claude.

## 5. Memória e escritório
| Fonte | O que guarda | Onde |
|---|---|---|
| Escritório VMF | salas, demandas, o que o Kim reprova por sala | `claude/00-escritorio-vmf.md`, skill `gerente-de-producao` |
| Regra obrigatória de vídeo IA | storyboard antes de gerar, crédito só com ok | `claude/00-regra-obrigatoria-video-ia.md` |
| Central de notificações | avisos ao Kim no WhatsApp (só na conversa KIM AC), pelo navegador "dev principal - central de notificacoes" do canvas VMF | `Documentos/PROJETOS LUNA/Ferramentas/central-de-notificacoes/MISSAO.md` (thread de notificações) |
| Organização cerebral | cofres do Obsidian | `organizacao-cerebral` |
| Estudos semanais | o que funcionou por semana | `claude/escritorio-estudo-semanal-*.md`, `claude/editor-vmf-estudo-semanal-*.md` |
| Propostas e descobertas do domínio VMF | melhorias em análise | `6 Videomaker do Futuro/propostas/`, `descobertas/` |

## 7. Diagnóstico: cada conselheiro conhece o projeto onde está? (05/12/2026)
Levantado pelos docs do projeto e pelas skills. Não abri o Luna nem as pastas `consultoria/` dos outros projetos no Mac (só a pasta Luna Projetos está liberada), então o que eles gravaram por conta própria não entrou.

| Conselheiro | Conhece o projeto? | Por quê | Precisa alinhar com |
|---|---|---|---|
| Consultor da Bolha Bumma | sim | 8 dossiês do mercado e da marca, radar semanal | Bumma Braço Direito, só quando um fato muda |
| Consultor SaaS Luna | sim | skill própria com produto, planos, nichos e o que não se promete | Head audiovisual quando muda função ou preço do app |
| Consultor de Advocacia do CRM | sim | skill própria com a missão do CRM e do Ribeiro | Maia (líder do CRM) e RA Braço Direito |
| Refs Consultor VMF | sim | tem a skill `produto-future-refs` e itens próprios na fila (REFS-07) | Refs Braço Direito |
| Cut Videomaker do Futuro | em parte | 37 skills de método e papel claro (formato de corte por nicho), mas nenhuma skill do produto FutureCut | Cut Braço Direito: estado do beta, nichos, roadmap |
| FS Consultor VMF | em parte | só doutrina, customer-research e design-por-nicho; sabe a dor do editor, não o produto Future Sound | FS Braço Direito: missão, fases, catálogo de trilhas |
| FC Consultor VMF | em parte | mesmas 3 skills genéricas; não conhece o catálogo do clube | FC Braço Direito e FC Produto e Licenças |
| VMF Conselheiro (Luna) | não, por projeto | conhece o método inteiro (44 skills), mas de projeto só tem o núcleo imobiliário | Head audiovisual e os braços direitos, pelo registro de `claude/cios/LEIA-PRIMEIRO.md` |
| 5 conselheiros novos (Future Glass, Studio Motion, Publicidade, Produção, Marca e site) | sim, até 05/12 | feitos a partir das missões e docs de cada projeto | o braço direito ou CIO de cada um, logo ao entrar, porque os docs envelhecem (ex.: a fase 1 do Future Glass venceu em 04/12) |

### Protocolo de alinhamento (vale para todos)
1. **Ao entrar ou ser retomado:** o conselheiro lê `claude/00-regra-explicacao-visual.md`, a linha do projeto em `claude/cios/LEIA-PRIMEIRO.md`, a seção "Status" da missão, e o `decisoes.md` e o `regras-aprendidas.md` do projeto.
2. **Pergunta ao CIO ou braço direito** no canal do projeto, numa mensagem só: "o que mudou desde <data> na oferta, no público, nos prazos e nas regras?". Atualiza o próprio conhecimento (skill, dossiê ou `consultoria/`) com a data.
3. **Toda segunda:** o braço direito passa ao conselheiro as decisões da semana. O conselheiro devolve o que ficou desatualizado nele.
4. **Conselheiro não decide nem cobra.** Discordância com o CIO vai para o VMF principal, e o que estiver nos gates vai para o Kim.

## 8. Onde cada conselheiro entra nos fluxos de demanda
Base: fluxo de 9 etapas e portões G0 a G6 da `doutrina-vmf`. Regra geral: o conselheiro entra **antes de criar** (munição), **antes de ir ao Kim** (conferir a verdade do projeto) e **depois do resultado** (aprender).

| Etapa ou portão | O que o conselheiro faz | Quem chama |
|---|---|---|
| 1 Diagnóstico, antes do G0 | dá o contexto do projeto e da bolha para o briefing de 12 pontos | VMF principal ou braço direito, ao abrir a demanda |
| 2 Estratégia, antes do G1 | público, consciência, ângulos já testados, o que não prometer | Estrategista |
| 3 Criação, antes do G2 | briefing do conselheiro (dor em cena, prova, referência, não prometer) | Copy, Arte, Motion, Roteirista |
| 4 e 5 Pré e produção | regras de marca, licença e set | Motion, Produção, Dev |
| 7 Qualidade, antes do G4 e G5 | confere fato, marca, claim e licença contra a verdade do projeto | Revisão ou QA, junto com o braço direito |
| 9 Performance, depois do G6 | registra o que venceu e por quê; atualiza o próprio dossiê | Gestor de Publicidade ou Analista |

### Por conselheiro (etapa principal e quem mais chama)
| Conselheiro | Entra principalmente em | Quem mais chama |
|---|---|---|
| Consultor da Bolha Bumma | 2, 3 e radar de segunda | Estrategista, Copy, Diretor de Arte da Bumma |
| Consultor SaaS Luna | 1, 3 e 7 em tudo que fala da Luna | Estrategista, Copy, Revisão da Agência Luna e da Publicidade |
| Consultor de Advocacia do CRM | 1 e 7 de cada tela, campo e mensagem | Iris (arquitetura), Designer, Maia |
| Refs Consultor VMF | 1 e 4 (ponte com a Luna) | Refs Produto e Licenças, Dev Back |
| Cut Videomaker do Futuro | 2 e 3 (formato de corte por nicho) e 9 (retenção) | Cut Produto, Cut Beta e Parcerias |
| FS Consultor VMF | 1 e 9 (dores do editor, ideia de produto) | FS Braço Direito, FS Estrategista |
| FC Consultor VMF | 1 e 2 (dores do fluxo, ideia de produto) | FC Produto e Licenças |
| VMF Conselheiro (Luna) | 1, quando a demanda atravessa vários projetos | VMF Diretor, Treinador, Kim |
| Conselheiro do Future Glass | 2, 3 e 7 (oferta, licença G-L) | FG Estrategista, Copy, Revisão, Atendimento |
| Conselheiro do Studio Motion Luna | 3 e 4 (motor e estilo) e 7 (QA de motion) | CEO do estúdio, braço direito, Motion e Motion de criativos |
| Conselheiro da Publicidade Luna | 2, 3 e 9 (vencedores) | Gestor de Publicidade, Estrategista, Copy de criativos |
| Conselheiro da Produção e gravação | 4 e 5 (plano, orçamento, set) e entrega | Produção e institucional, Kim |
| Conselheiro da Marca e site Luna | 3 e 7 em toda arte e página | Arte, Motion, Dev, Revisão de qualquer workspace da Luna |
| VMF principal (Claude) | 1 de toda demanda nova; convoca os outros | Kim |

## 9. Obsidian: o que a bolha lê (05/12/2026)
- 🟢 Caixinha nova no cofre PRIVATE: `05-CONHECIMENTO/Organização Cerebral/Caixinhas/bolha-vmf-hub.md`, com as notas que cada conselheiro deve ler.
- 🟢 Regras do Kim: `99-MEMORIA-CLAUDE/feedback_*.md` (13 notas). Cada conselheiro lê as do seu projeto ao entrar.
- 🟢 CIOs e gates: `99-MEMORIA-CLAUDE/decisao_crm_vmf_e_cios.md` (igual às regras da bolha).
- 🟢 Aprendizado real: `05-CONHECIMENTO/Editor VMF/editor-vmf-caderno-licoes.md`, modelo para `aprendizados-da-bolha.md`.
- 🟡 Propostas do ChatGPT (Ficha de Conteúdo, CAPTURA VMF): `05-CONHECIMENTO/ChatGPT/`. São propostas, ainda sem aprovação.
- 🟡 Os dois cofres (PRIVATE e Desktop/OBSIDIAN - VMF) não estão sincronizados. O PRIVATE é o cérebro.
- 🟡 Status antigos (GoX e outros) precisam ser reconfirmados antes de usar.
- 🟢 Painel oficial da bolha (aprovado pelo Kim em 05/12/2026): https://claude.ai/artifact/Sf4XmMuLJeaAUomwxxV6jF
