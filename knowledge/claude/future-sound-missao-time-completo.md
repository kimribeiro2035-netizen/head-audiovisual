# Future Sound · missão do time completo no Luna

**CEO e aprovador:** Kim. O braço direito fecha o trabalho do time antes de chegar ao Kim.
**Montado em:** 03/12/2026 (times importados no Luna às 01:31), a partir do formulário (`claude/future-sound-formulario.md`), com a skill gestor-luna.
**Executa:** o time no app Luna, em quatro workspaces.

**Nesta missão:**
- Retoma o que já está pronto: app 1.26.4, servidor de contas, site, marca, plano dos 48 posts e kits dos times de 01 e 02/12.
- Leva o Future Sound até o lançamento com 30 dias grátis e, depois, pela escala em 3 fases.

---

## 1. Diagnóstico

### O que já existe (fatos)
| Frente | O que está pronto | Onde |
| --- | --- | --- |
| **App de Mac** | Versão 1.26.4, que se atualiza sozinha a partir da cópia-mestra. Tem cinco funções: biblioteca por intenção (13 intenções), remover voz, melhorar voz, efeitos sonoros e baixar vídeo e música. É feito em Python com Flask, janela pywebview e a interface `web/index.html`. | `~/Downloads/Future Sound (app)/Future Sound.app` (cópia-mestra) |
| **Servidor de contas** | Já programado, mas ainda não está no ar.<br>• Funções: cadastro, login, Minha conta no site, painel /admin, licença assinada que o app confere e cortesias.<br>• Assinatura pelo Mercado Pago com 30 dias grátis e cobrança no dia 31.<br>• Teste com Mercado Pago de mentira, 28 verificações.<br>• `render.yaml` pronto. | `~/Downloads/Future Sound (app)/servidor-de-contas/` |
| **Site** | Página de venda publicada. A oferta escrita nela é a antiga. | https://futuresounds.netlify.app |
| **Marca** | Logo fechada (a gota com o keyframe; "future" em Plus Jakarta 300 e "sound" em Archivo 900), logo animada, ícone do app e cetim (foto e vídeo).<br>Cores: grafite #0A0B09, limão #E9F56A e verde-água #2A7A62.<br>Paleta nova e texturas em proposta. | `2 Marca e design/` e canvas da paleta |
| **Conteúdo** | Plano dos 48 posts em 8 blocos.<br>Posts 1 a 6 com arte pronta, posts 7 a 12 com copy pronta.<br>Fila no formato da Luna e Sala de aprovação (porta 8791). | `4 Instagram e conteúdo/` |
| **Time de dev** | Pasta "1 App" pronta para virar repositório git.<br>Scripts de teste, sincronização e publicação com trava de aprovação.<br>Fila `correcoes.json`. | kit em `5-times-no-luna/` no GitHub |

### O que trava o lançamento (em ordem)
1. **O servidor de contas não está no ar.** Falta subir no Render (cerca de US$ 13 por mês, `[a validar]`). As chaves do Mercado Pago e as variáveis são coladas pelo Kim.
2. **O app só atualiza no Mac do Kim.** O `gerente.py` copia da cópia-mestra local, então o cliente precisa de um canal de atualização pela internet: o app consulta a versão no servidor e baixa o pacote assinado. **É o item técnico mais importante antes de vender.**
3. **Falta o instalador assinado (.dmg).** Precisa do certificado Developer ID da Apple (US$ 99 por ano), do `xcode-select` e da senha de app. Quem digita é o Kim.
4. **A oferta nova não está no código.** O código tem dois planos (Básico R$ 16,99 e Premium R$ 34,99); a decisão é um plano único com o lote dos 300 (seção 2).
5. **E-mails de cobrança.** Faltam o aviso antes da primeira cobrança, as boas-vindas e o "esqueci a senha". Para isso é preciso escolher o serviço de e-mail.
6. **Cancelamento:** botão de cancelar dentro do app (Minha conta) e termos de uso e privacidade revisados para a cobrança recorrente.
7. **Licenças:** Demucs 4 e 6 faixas não pode ser vendido; a licença do BS-Roformer não é clara; ffmpeg (GPL), baixadores, Stable Audio e a coleção de trilhas também precisam de decisão. Tudo isso antes de cobrar.
8. **Conta do Instagram:** ainda não existe.

### Sobre "reservar o valor no cartão"
O Mercado Pago não segura um valor no cartão por 30 dias. A reserva (autorização sem captura) vence em poucos dias e ainda prenderia o limite do cliente. O jeito certo, que já está programado:
- **Cadastro:** a pessoa cadastra o cartão e o Mercado Pago valida.
- **Período grátis:** a assinatura nasce com 1 mês grátis (`free_trial`).
- **Cobrança:** a primeira cobrança sai sozinha no dia 31.
- **Se a cobrança falhar:** o Mercado Pago tenta de novo e o app bloqueia os recursos pagos depois de um prazo de tolerância.

Para a frase "cancelou antes, não paga nada" ser verdade, o aviso por e-mail antes da cobrança e o botão de cancelar precisam existir (CDC).

### Separando
- **Fatos:** a tabela acima e as decisões do formulário.
- **Hipóteses:**
  - os custos de Render e Apple;
  - o tamanho do público;
  - a conversão do teste grátis para pago;
  - as datas das fases.
- **Restrições:**
  - não há verba de anúncio no lançamento;
  - o app é só para Mac;
  - o painel do Premiere fica fora do lançamento (versão UXP até 2027);
  - o app não faz a trilha no tamanho do vídeo.
- **Pendências do Kim:** seção 8.

---

## 2. Briefing (12 pontos VMF)
| # | Ponto | Resposta |
| --- | --- | --- |
| 1 | **Negócio** | Future Sound, da Videomaker do Futuro: app de Mac que junta, num lugar só, a música certa para o vídeo, a voz limpa, os efeitos e o download da referência. |
| 2 | **Objetivo** | Pôr a ferramenta no ar e fechar o **lote dos 300 assinantes** com cartão cadastrado. Meta: 300 no lançamento `[prazo a validar]`. |
| 3 | **Público** | Editor de vídeo que usa Mac: freelancer, social media que edita, YouTuber, editor de agência, videomaker de evento. Também quem edita com IA e trava na trilha. |
| 4 | **Percepção atual** | "Achar música é assim mesmo: ouvir a pasta inteira, abrir quatro sites, aguentar pop-up." |
| 5 | **Transformação** | "Eu acho a música certa pela intenção da cena e resolvo voz e efeito sem sair do Mac." |
| 6 | **Oferta** | **30 dias grátis** com o cartão cadastrado e a primeira cobrança no dia 31. Plano único com tudo. Os **300 primeiros pagam R$ 16,99 por mês para sempre**; depois deles, **R$ 34,99**. Cancela quando quiser, dentro do app. |
| 7 | **Canal** | Instagram (orgânico), comunidade no WhatsApp (Future Sound club) e a página de venda. Anúncio só quando houver verba (fase 2). |
| 8 | **Marca** | Logo fechada: só se aplica, não se redesenha. Grafite, limão como destaque e verde-água como luz.<br>Letras: Plus Jakarta Sans e Instrument Serif itálica.<br>Capas do grid em pôster de filme.<br>Sem citar marca de IA. Nunca prometer "trilha no tamanho do vídeo", "sem vírus" ou "100% seguro". |
| 9 | **Recursos** | Sem verba de anúncio agora. O time no Luna, o Claude e o Kim como CEO. |
| 10 | **Prazo** | Fase 1 (no ar) é a próxima entrega que importa. Data de lançamento `[pendência do Kim]`. |
| 11 | **Aprovação** | **Kim** aprova a estratégia (G2), a publicação (G5), qualquer gasto, mensagem a cliente, apagar e release do app. O **braço direito** fecha o trabalho dos times e leva ao Kim só o que precisa de decisão. |
| 12 | **Indicador** | Cadastros com cartão (rumo aos 300), conversão do teste grátis para pago no dia 31, cancelamentos, MRR, seguidores e salvamentos. Na fase 2 entram o custo por cadastro (CAC) e o retorno dos anúncios. |

---

## 3. Estratégia de partida
- **Público e consciência:**
  - a maioria está consciente do problema ("trilha demora") e não da solução: não sabe que dá para buscar música por intenção num app;
  - por isso os blocos 1 e 2 do plano batem na dor antes de mostrar o produto.
- **Posicionamento:** para editores de vídeo que usam Mac, o Future Sound é o app de trilha que acha a música pela intenção da cena e resolve voz e efeito no mesmo lugar, sem site em site.
- **Ângulos para testar:**
  1. A trilha é o gargalo (até para quem edita com IA).
  2. Pare de ouvir a pasta inteira: procure pela cena.
  3. Um app no lugar de quatro sites, sem pop-up nem botão falso.
- **Pilares de conteúdo:**
  1. Dores da edição.
  2. Intenção da trilha (educativo).
  3. Bastidores e comunidade (o app cresce com quem usa).
  4. Antes e depois (voz limpa, voz removida).
  5. Lançamento e oferta.
- **Concorrentes:** Artlist, Epidemic Sound, Musicbed, Soundstripe e os bancos gratuitos. O Estrategista confirma na semana 1.
  - Todos vendem catálogo.
  - O espaço livre: ninguém organiza pela intenção da cena dentro do Mac nem junta voz e efeito no mesmo app, por um preço de entrada.
- **Videomaker do Futuro no produto:**
  - o Estrategista e o Tech Lead avaliam com a doutrina VMF que funções audiovisuais aumentam o valor (ex.: música que encaixa no corte quando o painel UXP voltar, prévia da trilha em cima do vídeo);
  - cada função nova vira demonstração para os reels.

### Escala em 3 fases
| Fase | Quando | Meta | O que entra |
| --- | --- | --- | --- |
| **1 · No ar e lançamento** | Agora até o lote dos 300 fechar `[prazo a validar]` | Ferramenta vendendo com 30 dias grátis e os 300 primeiros cadastros com cartão | • Servidor no Render e Mercado Pago em produção.<br>• Atualização pela internet, instalador assinado e site com a oferta nova.<br>• E-mails de cobrança, cancelar no app, termos e licenças resolvidos.<br>• Instagram com 3 posts por semana e a comunidade do WhatsApp. |
| **2 · Tração** | Do dia 31 ao 90 depois do lançamento | Converter o teste grátis em pagante, segurar o cancelamento e achar o canal que traz cadastro barato | • Onboarding e "momento uau" no primeiro uso; métricas no /admin.<br>• Relatório de conversão no dia 31.<br>• Primeiros anúncios pagos com a receita do lote (fase 1 amplo, fase 2 por nicho).<br>• Parcerias com editores e criadores e indicação (indique e ganhe).<br>• Depoimentos reais autorizados. |
| **3 · Escala** | Depois de 90 dias | Passar de R$ 34,99 × base para um negócio previsível | • Plano anual e plano para agências e times.<br>• Coleção de trilhas licenciada.<br>• Painel do Premiere (UXP).<br>• Inglês e espanhol.<br>• Programa de afiliados, mais nichos nos anúncios e suporte com base de respostas.<br>• Avaliar a versão para Windows. |

Fase 2 e fase 3 são proposta. O Kim aprova o plano de cada fase antes de começar (G2).

---

## 4. Time e workspaces

Todos os workspaces usam a logo do Future Sound (a gota): é projeto com logo própria. Pastas em `~/Downloads/Future Sound Projetos/`.

| Workspace no Luna | Pasta | Líder | Para quê |
| --- | --- | --- | --- |
| **FS Diretoria** ("Future Sound Projetos") | a raiz | FS Braço Direito | Gestão da empresa: fecha os times, painel do CEO, finanças e métricas, suporte e comunidade, fases de escala |
| **FS App** (1A) | `1 App` | FS Tech Lead | Programação: app, servidor de contas, pagamento, site, instalador, atualização e QA |
| **FS Conteúdo** (4I) | `4 Instagram e conteúdo` | FS Gestor | Agência de conteúdo orgânico do Instagram |
| **FS Publicidade** (novo) | `5 Publicidade` | FS Gestor de Publicidade | Criativos e anúncios. Sem verba agora: produz e testa no orgânico |
| 2M e 3S | `2 Marca e design`, `3 Site e venda` | (sem agentes) | Bases de consulta da marca e da página. O código do site passa a morar no repositório do FS App. |

### Time completo (20 agentes e o Consultor VMF nos quatro workspaces)
| Workspace | Agente | Função | Modelo · esforço | Skills |
| --- | --- | --- | --- | --- |
| Diretoria | **FS Braço Direito** (líder) | Fecha o dia dos líderes, monta o painel do CEO, leva só as decisões ao Kim, grava cada correção como regra e acompanha as fases | Opus 5.5 · Alto | doutrina-vmf, marca-future-sound |
| Diretoria | FS Financeiro e Métricas | Cadastros, conversão, MRR, cancelamentos, custos (Render, Apple, Mercado Pago) e relatório semanal. Nunca move dinheiro | Sonnet 5.5 · Alto | — |
| Diretoria | FS Suporte e Comunidade | Dúvidas e problemas dos assinantes e da comunidade. Bug vira item no FS App (pelo Braço Direito). Respostas prontas para o Kim mandar | Sonnet 5.5 · Médio | copy-future-sound |
| Todos | **FS Consultor VMF** (um em cada workspace, pedido do Kim às 01:26) | Especialista audiovisual com a mente do Videomaker do Futuro: dores do fluxo de edição (videomaker, editor, social media, motion, agência), dicas, evolução do produto. Consultado por todas as frentes; grava em `consultoria/` | Opus 5.5 · Alto | doutrina-vmf, customer-research, design-por-nicho |
| App | **FS Tech Lead** (líder) | Triagem, plano técnico, revisão, merge, release e deploy | Opus 5.5 · Alto | dev-future-sound, layout-de-ferramentas |
| App | FS Dev Front | Interface do app, onboarding, Minha conta, site e páginas do servidor | Opus 5.5 · Alto | dev-future-sound, frontend-design, layout-de-ferramentas, web-design-guidelines, ui-ux-pro-max, emil-design-eng, animation-performance, fix-layout-shift |
| App | FS Dev Back | Servidor de contas, Mercado Pago, licença, atualização pela internet, e-mails, Render e banco | Opus 5.5 · Alto | dev-future-sound, supabase-postgres-best-practices |
| App | FS QA | Testes, fumaça, fluxo do Mercado Pago de mentira, vigia do registro | Sonnet 5.5 · Alto | qa-future-sound, webapp-testing |
| Conteúdo | **FS Gestor** (líder) | Única conversa da agência; plano do mês, distribui, Sala de aprovação | Opus 5.5 · Alto | doutrina-vmf, marca-future-sound, agendamento-future-sound |
| Conteúdo | FS Estrategista | Mercado, concorrentes, público, ângulos, pilares e calendário | Opus 5.5 · Alto | doutrina-vmf, customer-research, marketing-psychology |
| Conteúdo | FS Copy | Ganchos, carrosséis, legendas e roteiros | Opus 5.5 · Médio | copy-future-sound, doutrina-vmf, ganchos, headline-formulas |
| Conteúdo | FS Arte | Capas em pôster de filme, carrosséis e texturas | Opus 5.5 · Médio | marca-future-sound |
| Conteúdo | FS Motion | Reels, logo animada e motion de UI | Opus 5.5 · Alto | marca-future-sound |
| Conteúdo | FS Referências | Referências e tendências do nicho de edição | Sonnet 5.5 · Médio | — |
| Conteúdo | FS Revisão | Checklist de marca, texto e promessas | Sonnet 5.5 · Alto | marca-future-sound, copy-future-sound |
| Conteúdo | FS Agendamento | Fila, xadrez do feed, publicação do aprovado | Sonnet 5.5 · Médio | agendamento-future-sound |
| Publicidade | **FS Gestor de Publicidade** (líder) | Quadro de criativos, mistura de nichos e revisão antes do Kim | Opus 5.5 · Alto | doutrina-vmf, marca-future-sound |
| Publicidade | FS Estrategista de criativos | Anúncios vencedores do nicho de edição e música (Meta Ad Library, TikTok Creative Center) | Opus 5.5 · Alto | doutrina-vmf, angle-finder |
| Publicidade | FS Copy de criativos | Remodela o vencedor para o Future Sound: roteiro fala e tela, 3 ganchos | Opus 5.5 · Médio | copy-future-sound, direct-response-copy, ad-creative |
| Publicidade | FS Motion de criativos | Decupa estilos que estão rodando e faz as peças | Opus 5.5 · Alto | marca-future-sound |
| Publicidade | FS Produção | Gravações de tela e de pessoa, pós, versões por nicho | Sonnet 5.5 · Médio | marca-future-sound |

Cada agente tem dois cargos: o do time do workspace (dono, aprovação, marca, regras) e o da sua função (o que entrega, onde salva, para quem passa, o que nunca faz). Os textos estão em `0X-cargos-*.md` em cada pasta.

---

## 5. Filas, canais, rotinas e gates

### Filas já semeadas
- **FS App · `1 App/correcoes.json`** (fila do lançamento, em ordem):
  1. Render;
  2. Mercado Pago em produção;
  3. plano único com o lote dos 300;
  4. atualização pela internet;
  5. instalador;
  6. e-mails (aviso antes da cobrança, boas-vindas, esqueci a senha);
  7. cancelar no app;
  8. site com a oferta nova;
  9. termos e privacidade;
  10. licenças;
  11. onboarding;
  12. métricas no /admin;
  13. o restante dos itens de 01/12.
- **FS Conteúdo · `4 Instagram e conteúdo/Agendamento/fila.json`:** posts 1 a 12, com a oferta trocada para 30 dias grátis, e os blocos 3 a 8 no backlog.
- **FS Publicidade · `5 Publicidade/criativos/quadro.md`:** 3 criativos por ângulo para testar no orgânico (reels) até haver verba.
- **FS Diretoria · `00-PAINEL-DO-CEO.md`, `regras-aprendidas.md` e `metricas/`.**

### Canais
| Workspace | Canais |
| --- | --- |
| Diretoria | #geral, #painel-do-ceo, #financeiro, #suporte |
| App | #geral, #correcoes, #dev, #releases |
| Conteúdo | #geral, #calendario, #copy, #arte-design, #motion-reels, #agendamento, #relatorios |
| Publicidade | #geral, #criativos |

### Rotinas (os líderes criam; relógio do Mac = Brasília menos 2 h)
| Workspace | Rotina | Quando (Mac) |
| --- | --- | --- |
| Diretoria | Fechamento do dia (junta os resumos e monta o painel do CEO) | seg a sex, 18:30 |
| Diretoria | Métricas da semana | seg, 08:30 |
| Diretoria | Estudo da semana (o que travou, regras novas, proposta de melhoria) | sex, 17:00 |
| App | Triagem do dia | seg a sex, 07:30 |
| App | Vigia do registro | 12:00 e 18:00 |
| App | Fila de QA | 15:00 |
| App | Resumo da semana | sex, 16:00 |
| Conteúdo | Planejamento do mês | dia 20, 07:00 |
| Conteúdo | Checagem da fila | 08:00 |
| Conteúdo | Publicar o aprovado | seg, qua e sex, 10:00; reels na seg, 17:00 |
| Conteúdo | Conferência das aprovações | de hora em hora |
| Conteúdo | Relatório | seg, 08:00 |
| Conteúdo | Resumo do dia | 18:00 |
| Publicidade | Vencedores da semana | seg, 09:00 |
| Publicidade | Quadro de criativos | qua, 09:00 |

### Gates
- **G2 (conceito e plano de cada fase)** e **G5 (publicar)** são do Kim.
- Também ficam sempre com o Kim:
  - gasto e assinatura de serviço;
  - mensagem a cliente fora do suporte padrão;
  - apagar;
  - release do app e deploy do site ou do servidor.
- **Conteúdo:** o Kim aprova na Sala (127.0.0.1:8791).
- **Dev:** o Kim aprova no chat do Tech Lead; o Tech Lead registra a aprovação no item e só então roda o `publicar.py`.
- **Braço Direito:** junta tudo o que espera o Kim no painel do CEO, uma vez por dia. Nunca aprova no lugar dele.
- **Autonomia inicial N2:** o time executa o interno sozinho e o Kim aprova o que sai. Subir de nível segue a tabela de confiança do braço direito.

---

## 6. Duas primeiras semanas
**Semana 1**
- **Tech Lead:**
  - plano técnico do lançamento com prazos, a partir da fila;
  - pedido ao Kim do que só ele faz: conta no Render, chaves do Mercado Pago, Developer ID, serviço de e-mail e domínio;
  - primeira release com correções pequenas (C-013 e textos).
- **Dev Back:** servidor de contas rodando no teste com os 28 checks; plano único com lote; desenho da atualização pela internet.
- **Dev Front:** site com a oferta nova (30 dias grátis e lote dos 300), em prévia para o Kim aprovar; desenho do onboarding.
- **Estrategista:** mercado, os 5 concorrentes, público e os 3 ângulos confirmados (G2).
- **Arte:** fecha as artes dos posts 7 a 12. **Copy:** troca a oferta nos posts e escreve alt e stories.
- **Estrategista de criativos:** 10 anúncios vencedores do nicho.
- **Braço Direito:** primeiro painel do CEO. **Financeiro:** custo mensal do lançamento.

**Semana 2**
- Primeiras peças aprovadas e na fila (enquanto a conta não existe, tudo fica "aprovado").
- Servidor no ar no Render (depois do OK e das chaves do Kim) e o fluxo de assinatura testado com o cartão de teste.
- Site novo publicado com o OK do Kim.
- Primeira release pelo `publicar.py`.
- Primeiro relatório completo para o Kim: o que está pronto para o lançamento e a data proposta.

---

## 7. Pedidos de arranque (colar no chat de cada líder no Luna)

**FS Braço Direito (FS Diretoria)**
> Você é o braço direito do Kim, CEO do Future Sound. Leia `00-MISSAO.md`, `00-DIAGNOSTICO.md`, `00-PAINEL-DO-CEO.md` e os cargos.
> - **Todo dia:** junte o resumo do FS Tech Lead, do FS Gestor e do FS Gestor de Publicidade (`1 App/correcoes.json`, `4 Instagram e conteúdo/Agendamento/fila.json` e `5 Publicidade/criativos/quadro.md`) e feche o painel do CEO em uma tela: para aprovar agora, travado esperando o Kim, feito, números.
> - **Rotinas:** crie as 3 da Diretoria (seção 5).
> - **Primeiro painel:** até amanhã às 18:30, com a lista do que só o Kim pode fazer para o lançamento.

**FS Tech Lead (FS App)**
> Você lidera o dev do Future Sound. Leia `00-LEIA-ME-dev.md`, o briefing, os cargos e o `correcoes.json`.
> 1. Rode `python3 scripts/sincronizar.py --simular` e `python3 scripts/testar.py --fumaca` e poste o resultado no #dev.
> 2. Crie as 4 rotinas do time.
> 3. Escreva em `plano-lancamento.md` o plano técnico da fase 1, em ordem e com estimativa. Comece pelos itens L-01 a L-12.
> 4. Liste no #geral o que só o Kim faz (contas, chaves, certificado, e-mail, domínio).
>
> Nada vai para a cópia-mestra, o Render ou o Netlify sem a aprovação dele registrada.

**FS Gestor (FS Conteúdo)**
> Você lidera a agência de conteúdo do Future Sound. Leia `00-LEIA-ME-time.md`, o briefing, `01-time-e-canais.md` e `02-cargos-e-rotinas.md`.
> 1. Crie as rotinas da tabela.
> 2. Mande o Estrategista entregar mercado, concorrentes e ângulos até sexta.
> 3. Peça à Copy para trocar a oferta para "30 dias grátis, R$ 16,99 para sempre para os 300 primeiros" nos posts 6 e 12 e na bio, e para escrever alt e stories.
> 4. Peça à Arte as artes dos posts 7 a 12 e ao Motion os reels 7 e 10.
> 5. Avise o Kim no #geral que os posts 1 a 6 estão na Sala.
>
> Não publique nada: a conta ainda não existe.

**FS Gestor de Publicidade (FS Publicidade)**
> Você lidera a publicidade do Future Sound. Ainda não há verba: o time estuda, produz e testa no orgânico. Leia `TIME-DE-PUBLICIDADE.md` e os cargos.
> 1. Crie as 2 rotinas.
> 2. Peça ao Estrategista de criativos os 10 vencedores do nicho (edição de vídeo, música para vídeo, apps para criadores).
> 3. Monte em `criativos/quadro.md` 3 criativos por ângulo para virar reels orgânicos, passando pelo FS Gestor do Conteúdo via Kim.
>
> Nenhum anúncio sobe sem verba aprovada pelo Kim.

---

## 8. O que fica com o Kim
1. Aprovar esta missão e o plano da fase 1 (G2).
2. Escolher a data do lançamento.
3. Criar a conta no Render e colar as variáveis (chaves do Mercado Pago, DATABASE_URL vem do Render).
4. Gerar as credenciais do Mercado Pago (teste e produção).
5. Comprar o Apple Developer ID e digitar a senha de app no instalador.
6. Escolher o serviço de e-mail e o domínio (ex.: futuresound.com.br `[a validar]`).
7. Decidir as licenças: o que sai do app antes de cobrar (Demucs 4 e 6 faixas e os outros da lista).
8. Revisar os termos de uso e a privacidade (de preferência com advogado).
9. Criar a conta do Instagram.
10. Aprovar as peças na Sala e as releases no chat do Tech Lead.
11. Decidir a paleta (nova ou limão) e a busca da marca no INPI.
