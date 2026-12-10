# FutureCut · missão do time completo no Luna

**CEO e aprovador:** Luiz. O braço direito fecha o trabalho do time antes de chegar ao Luiz.
**Montado em:** 03/12/2026, a partir do formulário (`claude/futurecut-formulario.md`), com a skill braco-direito-luna.
**Executa:** o time no app Luna, num workspace só, "FutureCut".

**A virada (pedido do Luiz, 03/12, 02h20):** o FutureCut deixa de ser a ferramenta que corta lives de grandes streamers para contas da VMF. Ele passa a ser **o app que o próprio streamer usa para cortar as próprias lives**:
- por **comando de voz**;
- por **roteiro da live**, que divide a live em blocos;
- por **assunto**.

Saem cortes curtos e vídeos de YouTube, em qualquer nicho de live.

---

## 1. Diagnóstico

### O que já existe (fatos)
| Frente | O que está pronto | Onde |
| --- | --- | --- |
| **App** | Versão 0.9.5, só para Mac com chip Apple.<br>Python com Flask, janela pywebview e interface `web/index.html`.<br>Atualiza sozinho pela cópia-mestra local (`gerente.py`). | `~/Downloads/FutureCut (app)/FutureCut.app` |
| **Entradas** | Live ao vivo (Twitch, Kick, YouTube e TikTok), VOD por link e arquivo. | `motor_live.py`, `motor_link.py`, `motor_corte.py` |
| **Fala** | Transcrição local (mlx-whisper large-v3-turbo) com escuta contínua da live (0.8.3). | `motor_corte.py`, `motor_live.py` |
| **IA local** | Qwen3-8B pelo MLX. Escreve os títulos.<br>Tem o **editor de assuntos**, que escolhe trechos de 30 a 90 s pelo que se fala (modo conversa, 0.9.0 ao vivo e 0.9.3 em VOD). | `ganchos.py` |
| **Gatilhos que já existem** | "Clipa isso" falado pesa o dobro na nota do momento.<br>Pedido do chat (`!clip`, 3 pessoas em 12 s).<br>Botão "Clipar agora". | `motor_corte.py`, `motor_live.py` |
| **Montagem** | Composição automática: cam e jogo, conversa, personagem do jogo e "palco" (pessoa falando, 0.9.2).<br>Legenda palavra a palavra, título fixo do início ao fim, capa e versão 16:9 opcional. | `composicao.py`, `motor_corte.py` |
| **Postagem** | Robôs de navegador para TikTok, YouTube e Instagram, desligados desde 23/11. | `postar.py`, `robo_*.py` |
| **Uso real** | 18/11: 1.039 cortes de 11 lives.<br>25/11: 18 cortes por assunto da live da GO-X. | `~/Downloads/FutureCut/Projetos/` |
| **Marca** | Ícone de tesoura menta sobre degradê azul, violeta e marinho.<br>Visual em vidro escuro (o mesmo do Future Sound), cores Vice City.<br>Legenda em lima #E9F56A e título amarelo #FFE02E em Anton. | `claude/futurecut.md` |
| **Docs** | Histórico completo das versões. | `claude/futurecut.md`, `claude/futurecut-0.7.*` a `0.9.0-0.9.5.md` |

### O que trava o beta com streamers (em ordem)
1. **Só roda em Mac com chip Apple.** A fala e a IA usam MLX, e a decisão é app para Windows e Mac. É preciso portar:
   - **fala:** faster-whisper com CUDA, e o processador como reserva;
   - **IA local:** llama.cpp ou Ollama com o Qwen em GGUF;
   - **render:** ffmpeg com NVENC, QuickSync ou AMF.

   A maioria dos streamers faz live no Windows `[hipótese]`.
2. **A placa de vídeo é dividida com o jogo e o OBS.** Durante a live, o FutureCut precisa de um modo leve: um modelo pequeno, ou um detector de palavra-chave, só para os gatilhos. O pesado (transcrição completa, editor de assuntos e montagem) fica para o fim da live. **Medir antes de prometer.**
3. **O motor foi feito para lives dos outros:** radar de lives em alta, crédito do canal de terceiros, robôs postando em contas da VMF. O streamer precisa:
   - ler a própria gravação do OBS (arquivo local, ou obs-websocket `[conferir o que a versão atual do OBS expõe]`);
   - ou conectar o próprio canal.
4. **Faltam as funções do pedido:**
   - palavra de gatilho escolhida pelo streamer;
   - roteiro da live com blocos;
   - abertura sempre cortada;
   - vídeo de YouTube por bloco;
   - perfil treinado do streamer.
5. **Faltam a distribuição e a licença:**
   - instalador Windows (.exe) e Mac (.dmg) assinados;
   - atualização pela internet (hoje só pela cópia-mestra no Mac do Luiz);
   - licença do beta por convite;
   - telemetria opcional, com consentimento.
6. **Licenças de terceiros:** conferir antes de distribuir:
   - o build do ffmpeg (GPL ou LGPL);
   - os modelos (Whisper, Qwen, YuNet, NanoDet);
   - as fontes (Anton, Archivo Black, Plus Jakarta Sans);
   - streamlink, yt-dlp e mlx.
7. **Termos das plataformas:** o robô de navegador fica fora do produto. Postar só pelas APIs oficiais, nas contas do streamer, ou ele baixa e posta.
8. **Não existe página, conta nas redes nem comunidade do FutureCut.**

### O mercado já tem (conferido em 03/12)
- **Eklipse:** conecta o canal da Twitch, do YouTube ou da Kick, gera cortes verticais e publica.
  - Tem comando de voz ("Clip It", "Clip This", "Clip That"), só no plano pago e em inglês.
  - Diz cobrir gameplay, IRL, Just Chatting e podcast.
- **Medal:** app de PC com "Medal, clip that" ou uma frase do usuário. Depende do idioma do Windows estar em inglês.
- **StreamLadder (ClipGPT):** analisa o VOD, faz cerca de 10 cortes por live e tem nota de viralização. O plano com IA custa perto de US$ 27 por mês.

**O espaço livre** `[hipótese, o Estrategista confirma na semana 1]`:
- **português de verdade:** gatilho com as palavras do streamer, gíria e nomes;
- **roteiro da live** e **vídeo de YouTube inteiro por bloco**, com capítulos, e não só cortes de 30 s;
- **editor de assuntos** para live de conversa, que já funciona;
- **roda no PC do streamer:** a live não sai do computador dele e não tem custo de servidor por hora.

### Separando
- **Fatos:** a tabela acima e as respostas do formulário.
- **Hipóteses:** público e plataformas, desempenho no Windows com jogo e OBS juntos, o espaço livre no mercado e a data do beta.
- **Restrições:**
  - sem verba de anúncio agora;
  - nada é publicado ou enviado a streamer sem o Luiz;
  - nenhum robô de navegador no produto;
  - nunca mexer nos projetos reais do FutureCut para testar (usar cópia).
- **Pendências do Luiz:** seção 9.

---

## 2. O produto para o streamer (spec v0, vai ao G2)
| Recurso | Como funciona | Base que já existe |
| --- | --- | --- |
| **Comando de voz** | O streamer escolhe as palavras (ex.: "corta isso", "FutureCut, clipa").<br>Falou, o FutureCut marca o momento e corta para trás o que acabou de acontecer, com sobra depois.<br>Tempos padrão a definir no teste. | Escuta contínua e o peso do "clipa isso" |
| **Troca de assunto** | Uma palavra fecha o bloco atual e abre o próximo.<br>Sem a palavra, o editor de assuntos acha a troca pela fala. | Editor de assuntos (0.9.0 e 0.9.3) |
| **Roteiro da live** | Antes da live, o streamer monta os blocos: abertura, notícia, react, gameplay, perguntas do chat, encerramento.<br>Para cada bloco: nome, o que vira (vídeo de YouTube, cortes ou os dois) e a palavra de troca. | Novo |
| **Abertura** | A apresentação do começo da live sempre vira corte. | Novo |
| **Vídeo de YouTube por bloco** | O bloco inteiro em 16:9, sem cortar.<br>Capítulos pelos assuntos, título, descrição e sugestão de miniatura. | Versão 16:9 e editor de assuntos |
| **Cortes curtos** | 9:16 com legenda e título, para TikTok, Shorts e Reels, dentro de cada bloco. | Montagem atual |
| **Perfil do streamer ("treinar")** | Guarda:<br>• o nicho de cada bloco;<br>• os gatilhos;<br>• nomes e bordões (para a transcrição acertar);<br>• o layout da cam e a duração preferida;<br>• o que nunca cortar.<br>Aprende com o que ele aprova e descarta. | Caderno e crivo (0.8) |
| **Revisão rápida** | Aprovar, descartar, ajustar início e fim, baixar. | Tela de cortes |
| **Postagem** | Fase 2: pelas APIs oficiais, nas contas do streamer (YouTube primeiro). No beta, ele baixa e posta. | Novo |

**Fluxo do streamer:**
1. **Antes da live:** abre o roteiro e confere os gatilhos.
2. **Durante:** fala os gatilhos. O modo leve só marca, sem pesar no jogo e no OBS.
3. **Depois:** em minutos, recebe os blocos para o YouTube e os cortes, revisa, baixa ou posta.

**Nichos do beta:** gameplay, IRL, react e conversa. Cada um tem o seu formato de corte, definido pelo Consultor VMF.

**Fica fora do produto** (continua só no uso interno da VMF, desligado na versão distribuída):
- o radar de lives dos outros;
- o crédito de canal de terceiros;
- os robôs de postagem.

---

## 3. Briefing (12 pontos VMF)
| # | Ponto | Resposta |
| --- | --- | --- |
| 1 | **Negócio** | FutureCut, da Videomaker do Futuro: app de Windows e Mac para o streamer cortar as próprias lives por comando de voz, roteiro e assunto. |
| 2 | **Objetivo** | Beta com 10 a 30 streamers parceiros em 90 dias. |
| 3 | **Público** | Streamer brasileiro sem editor, pequeno ou médio, de gameplay, IRL, react ou conversa `[hipótese]`. |
| 4 | **Percepção atual** | "Cortar live dá trabalho, editor custa caro e ninguém assiste minha live de 4 horas de novo" `[hipótese]`. |
| 5 | **Transformação** | "Eu falo a palavra na live e o corte sai pronto. Minha live vira vídeos de YouTube e cortes, sem eu editar." |
| 6 | **Oferta** | Beta grátis por convite, com acordo de feedback e depoimento autorizado por escrito. Preço e modelo depois do beta `[G2]`. |
| 7 | **Canal** | Comunidade de streamers, conteúdo com demonstração real dos parceiros, parcerias e indicação entre streamers `[hipótese]`. |
| 8 | **Marca** | Nome FutureCut, tesoura, vidro escuro, lima e amarelo. O Designer revisa para o público streamer.<br>Sem citar marca de IA.<br>Nunca prometer número de seguidores, views ou "viralizar". |
| 9 | **Recursos** | Sem verba de anúncio. O time no Luna, o Mac do Luiz e um PC Windows de teste `[pendência]`. |
| 10 | **Prazo** | Data do beta `[pendência G2]`. |
| 11 | **Aprovação** | O Luiz aprova a estratégia (G2), a publicação (G5), gasto, convite e mensagem a streamer, release, termos e apagar. |
| 12 | **Indicador** | Streamers ativos, lives processadas por semana, taxa de cortes aprovados, cortes que os streamers postaram, retenção semanal e depoimentos autorizados. |

---

## 4. Estratégia de partida
- **Posicionamento:** para o streamer que não tem editor, o FutureCut é o app que corta a própria live pelo que ele fala. Transforma a live em vídeos de YouTube e cortes no mesmo dia, sem a live sair do computador dele.
- **Ângulos para testar:**
  1. "Fala 'corta' e pronto": o comando de voz em português.
  2. "Sua live de 4 horas já tem vídeos de YouTube dentro": o roteiro por blocos.
  3. "Cresça sem editor": cortes todo dia, sem pagar ninguém.
- **Pilares de conteúdo:**
  1. Demonstração real, a live e o corte que saiu dela.
  2. Crescimento de streamer, com dicas que servem mesmo sem o app.
  3. Bastidores do produto (construindo em público).
  4. Casos dos parceiros do beta (só com autorização).
  5. Tutorial: OBS, gatilhos e roteiro.
- **Videomaker do Futuro no produto:** o Consultor VMF define, por nicho:
  - o que é um bom corte e o que é um bom vídeo de YouTube feito a partir de live;
  - a duração e a abertura;
  - o título fixo e a capa.

  O Tech Lead transforma isso em regras do motor.

### Fases
| Fase | Quando | Meta | O que entra |
| --- | --- | --- | --- |
| **1 · Beta fechado** | 90 dias `[datas no G2]` | 10 a 30 streamers usando toda semana | • Porte para Windows e modo leve na live.<br>• Gatilho de voz, roteiro, abertura e YouTube por bloco.<br>• Instaladores, atualização pela internet e licença beta.<br>• Comunidade, conteúdo e lista de espera. |
| **2 · Beta aberto e preço** | Depois do G2 da fase 1 | Primeiros pagantes | • Postagem pelas APIs oficiais.<br>• Plano pago testado com os parceiros.<br>• Depoimentos e página de venda. |
| **3 · Escala** | Depois | Negócio previsível | • Mais idiomas e mais nichos.<br>• Plano para agência de cortes e times.<br>• Afiliados e indicação. |

---

## 5. Time e workspace

**Workspace:** "FutureCut", um só. Ícone preto e redondo com a tesoura do FutureCut (ferramenta do Videomaker do Futuro). Pasta raiz `~/Downloads/FutureCut Projetos/`:

| Subpasta | Para quê |
| --- | --- |
| a raiz | Missão, diagnóstico, painel do CEO, cargos, decisões, regras aprendidas, licenças, métricas, suporte e consultoria |
| `1 App` | Repositório git do código do FutureCut. A cópia-mestra continua em `~/Downloads/FutureCut (app)` e só recebe versão aprovada, pelo `sincronizar.py`. |
| `2 Marca e design` | Logo, ícone e identidade para o público streamer |
| `3 Site e beta` | Página do beta e lista de espera |
| `4 Instagram e conteúdo` | Agência de conteúdo |
| `5 Publicidade` | Criativos (sem verba: produzem para o orgânico) |
| `6 Beta e comunidade` | Streamers convidados, acordos, feedback e respostas |

### O time (22 agentes, um time só)
O primeiro da lista é o líder do workspace.

| Frente | Agente | Função | Modelo · esforço |
| --- | --- | --- | --- |
| Gestão | **Cut Braço Direito** (líder) | Fecha o dia dos líderes, monta o painel do CEO, leva só as decisões ao Luiz, grava cada correção como regra | Opus 5.5 · Alto |
| Gestão | Cut Consultor VMF | Formato de corte e de vídeo de YouTube por nicho, retenção, o que o streamer precisa no fluxo. Grava em `consultoria/` | Opus 5.5 · Alto |
| Gestão | Cut Produto e Licenças | Spec do produto (gatilhos, roteiro, perfil, saídas), roadmap, licenças de terceiros, termos do beta, proposta de preço para o G2 | Opus 5.5 · Alto |
| Gestão | Cut Financeiro e Métricas | Números do beta, custos (certificados, PC de teste, servidor), relatório semanal. Nunca move dinheiro | Sonnet 5.5 · Alto |
| Gestão | Cut Suporte e Comunidade | Dúvidas e problemas dos parceiros, comunidade. Bug vira item no dev | Sonnet 5.5 · Médio |
| Beta | Cut Beta e Parcerias | Perfil dos parceiros, lista de candidatos, roteiro do convite e do onboarding, coleta de feedback e depoimento | Opus 5.5 · Médio |
| Dev | **Cut Tech Lead** | Triagem, plano técnico, revisão, merge, release | Opus 5.5 · Alto |
| Dev | Cut Dev Motor de IA | Fala, gatilho de voz, editor de assuntos, porte para Windows (CUDA e processador), modo leve | Opus 5.5 · Alto |
| Dev | Cut Dev Vídeo | Entrada pelo OBS e pelo canal, composição, render com NVENC e VideoToolbox, YouTube 16:9 por bloco e cortes 9:16 | Opus 5.5 · Alto |
| Dev | Cut Dev App e Plataforma | Interface (roteiro, perfil, revisão), instaladores, atualização pela internet, licença beta, telemetria | Opus 5.5 · Alto |
| Dev | Cut QA | Testes no Mac e no Windows, live de teste com OBS, regressão da qualidade dos cortes | Sonnet 5.5 · Alto |
| Marca | Cut Designer de Marca e Site | Marca para o público streamer, ícone, página do beta | Opus 5.5 · Alto |
| Conteúdo | **Cut Gestor de Conteúdo** | Única conversa da agência, plano do mês, distribui e cobra | Opus 5.5 · Alto |
| Conteúdo | Cut Estrategista | Mercado, concorrentes, público, ângulos, pilares e calendário | Opus 5.5 · Alto |
| Conteúdo | Cut Copy | Ganchos, legendas, roteiros e carrosséis | Opus 5.5 · Médio |
| Conteúdo | Cut Arte | Capas, carrosséis e peças na marca | Opus 5.5 · Médio |
| Conteúdo | Cut Motion | Reels de demonstração, motion de interface | Opus 5.5 · Alto |
| Conteúdo | Cut Revisão | Checklist de marca, texto e promessas | Sonnet 5.5 · Alto |
| Conteúdo | Cut Agendamento | Fila, feed, publica o aprovado | Sonnet 5.5 · Médio |
| Publicidade | **Cut Gestor de Publicidade** | Quadro de criativos, revisão antes do Luiz | Opus 5.5 · Alto |
| Publicidade | Cut Copy de criativos | Roteiro fala e tela, 3 ganchos por peça | Opus 5.5 · Médio |
| Publicidade | Cut Motion de criativos | Peças em motion a partir dos estilos que estão rodando | Opus 5.5 · Alto |

**Cargos:** cada agente tem dois.
- **O do time:** o dono, quem aprova, a marca e as regras (sem travessão, copy humanizada, nada de promessa sem prova, nada publicado nem enviado sem o Luiz).
- **O da função:** o que entrega, onde salva, para quem passa e o que nunca faz.

Os textos ficam em `02-CARGOS.md`.

**Skills:**
- **Novas do FutureCut:** `marca-futurecut`, `copy-futurecut`, `produto-futurecut` e `dev-futurecut`.
- **Da casa:**
  - `doutrina-vmf`: líderes, Estrategista, Copy e Consultor;
  - `copy-humanizada`: Copy, Copy de criativos e Beta;
  - `design-por-nicho`: Designer e Estrategista;
  - `layout-de-ferramentas` e `frontend-design`: devs e Designer;
  - `auditar-corte-e-geracao`: QA, Dev Vídeo e Consultor;
  - `motor-retencao` e `biblioteca-motion`: os Motion.

---

## 6. Filas, canais, rotinas e gates

### Filas semeadas
**`1 App/correcoes.json`** (fase 1, em ordem):
| Item | O que é |
| --- | --- |
| CUT-01 | Repositório git do código, `sincronizar.py` (repositório → cópia-mestra, VERSAO por último, md5) e os testes que já existem em `tests/` |
| CUT-02 | Prova de conceito no Windows: fala com CUDA, IA local em GGUF, render com NVENC. Medir com jogo e OBS na mesma máquina |
| CUT-03 | Camada de plataforma: a mesma interface para MLX (Mac) e CUDA ou processador (Windows) |
| CUT-04 | Entrada pela gravação do OBS (pasta e obs-websocket), além do link do canal |
| CUT-05 | Gatilho de voz com as palavras do streamer, em português, no modo leve |
| CUT-06 | Roteiro da live e mapa da live por bloco |
| CUT-07 | Abertura sempre cortada |
| CUT-08 | Vídeo de YouTube por bloco, com capítulos, título e descrição |
| CUT-09 | Perfil do streamer e aprendizado com aprovar e descartar |
| CUT-10 | Tela do streamer e a versão distribuída sem o radar, o crédito de terceiros e os robôs |
| CUT-11 | Instaladores assinados (Windows e Mac) e atualização pela internet |
| CUT-12 | Licença beta por convite e telemetria com consentimento (nunca o vídeo) |
| CUT-13 | Onboarding da primeira live |
| CUT-14 | Termos do beta, privacidade e licenças de terceiros |

**Outras filas:**
- **`6 Beta e comunidade/beta.json`:** o funil do parceiro: candidato → convidado (com o OK do Luiz) → aceitou → instalou → primeira live → ativo → depoimento.
- **`4 Instagram e conteúdo/Agendamento/fila.json`:** 12 ideias de posts nos 5 pilares, todas em "ideia". Nada publica até a conta existir e o Luiz aprovar.
- **`5 Publicidade/criativos/quadro.md`:** 3 criativos por ângulo, para o orgânico.
- **Na raiz:** `00-PAINEL-DO-CEO.md`, `decisoes.md`, `regras-aprendidas.md` e `licencas.md`.

### Canais (o Braço Direito está em todos)
| Canal | Quem |
| --- | --- |
| #geral | todos |
| #painel-do-ceo | Braço Direito, Financeiro e Métricas |
| #reuniao | Braço Direito, Consultor VMF, Produto, Tech Lead, Beta e Parcerias, Gestor de Conteúdo, Gestor de Publicidade |
| #produto-e-licencas | Braço Direito, Produto, Tech Lead, Consultor VMF, Beta e Parcerias |
| #dev-e-automacao | Braço Direito, Tech Lead, Dev Motor de IA, Dev Vídeo, Dev App e Plataforma, QA |
| #releases | Braço Direito, Tech Lead, QA, Produto, Suporte |
| #beta-e-parcerias | Braço Direito, Beta e Parcerias, Produto, Suporte, Consultor VMF |
| #suporte | Braço Direito, Suporte, QA, Tech Lead |
| #marca-e-site | Braço Direito, Designer, Dev App e Plataforma, Copy |
| #copy | Braço Direito, Gestor de Conteúdo, Copy, Revisão |
| #arte-e-motion | Braço Direito, Gestor de Conteúdo, Arte, Motion, Revisão |
| #agendamento | Braço Direito, Gestor de Conteúdo, Agendamento, Revisão |
| #publicidade | Braço Direito, Gestor de Publicidade, Copy de criativos, Motion de criativos, Estrategista |
| #lancamento-e-venda | Braço Direito, Produto, Estrategista, Gestor de Conteúdo, Gestor de Publicidade, Financeiro |

### Rotinas
Os líderes criam as rotinas. Horários de Brasília: antes de criar uma rotina, confira a hora e o fuso do Mac com `date`.

| Rotina | Quem | Quando |
| --- | --- | --- |
| Fechamento do dia e painel do CEO | Braço Direito | seg a sex, 20:30 |
| Estudo da semana | Braço Direito | sex, 19:00 |
| Triagem do dev | Tech Lead | dias úteis, 09:30 |
| Fila de QA | Tech Lead | 17:00 |
| Contato com os parceiros e feedback | Beta e Parcerias | seg e qui, 10:00 |
| Planejamento do mês | Gestor de Conteúdo | dia 20 |
| Checagem da fila | Gestor de Conteúdo | 10:00 |
| Vencedores da semana | Gestor de Publicidade | seg, 11:00 |

### Gates
- **G2 (conceito, spec do produto, plano de cada fase e preço) e G5 (publicar) são do Luiz.**
- **Também ficam sempre com o Luiz:**
  - convite e qualquer mensagem a streamer;
  - gasto;
  - release e instalador;
  - termos;
  - apagar.
- **Release:** só vale com a aprovação registrada no item (`aprovacao.quem = "Luiz"`).
- **Autonomia inicial:** N2.

---

## 7. Duas primeiras semanas
**Semana 1**
- **Produto e Licenças:** spec v1 do FutureCut para streamers (seção 2 detalhada), com as perguntas em aberto para o G2. Também a lista de licenças de terceiros com o que pode ser distribuído.
- **Tech Lead:** CUT-01 e plano técnico do porte com prazos.
- **Dev Motor de IA:** prova de conceito do gatilho de voz no Mac, com o motor atual, numa gravação de live da casa. Medir quanto acerta e quanto atrasa.
- **Dev Vídeo:** YouTube por bloco a partir da live da GO-X de 25/11, numa cópia.
- **Estrategista:** mercado, os 5 concorrentes (Eklipse, Medal, StreamLadder e outros), público, ângulos e calendário (G2).
- **Consultor VMF:** formato de corte e de vídeo de YouTube por nicho (gameplay, IRL, react, conversa).
- **Beta e Parcerias:** perfil do parceiro e 50 candidatos com o motivo de cada um. Também o roteiro do convite, que só sai com o Luiz.
- **Designer:** proposta de marca e ícone para o público streamer.
- **Braço Direito:** primeiro painel do CEO.

**Semana 2**
- O gatilho de voz e o roteiro testados em 2 lives da casa (VMF ou GO-X), com o Luiz vendo os cortes.
- Primeiro build interno no Windows (CUT-02) com a medida de jogo, OBS e FutureCut juntos.
- Página do beta em prévia (G5).
- Os 6 primeiros posts aprovados e prontos.
- Primeiros convites, com o OK do Luiz.
- Primeiro relatório: o que falta para o beta e a data proposta.

---

## 8. Pedidos de arranque (colar no chat de cada líder no Luna)

**Cut Braço Direito**
> Você é o braço direito do Luiz, CEO do FutureCut. Leia `00-MISSAO.md`, `00-DIAGNOSTICO.md`, `00-PAINEL-DO-CEO.md` e `02-CARGOS.md`.
> - **Todo dia:** junte o resumo dos líderes (Tech Lead, Produto, Beta e Parcerias, Gestor de Conteúdo, Gestor de Publicidade) e feche o painel do CEO em uma tela: para aprovar agora, travado esperando o Luiz, feito, números.
> - **Rotinas:** crie as 2 da gestão (seção 6).
> - **Primeiro painel:** até amanhã às 20:30, com a lista do que só o Luiz pode fazer para o beta.

**Cut Tech Lead**
> Você lidera o dev do FutureCut. Leia `1 App/00-LEIA-ME-dev.md`, a missão, os cargos e o `correcoes.json`.
> 1. Faça o CUT-01 e poste o resultado dos testes no #dev-e-automacao.
> 2. Escreva em `1 App/plano-beta.md` o plano técnico da fase 1, em ordem e com estimativa, começando pelo porte (CUT-02 e CUT-03).
> 3. Liste no #geral o que só o Luiz faz (PC Windows de teste, certificados, repositório no GitHub).
> 4. Crie as rotinas do dev.
>
> Nada vai para a cópia-mestra sem a aprovação do Luiz registrada. Nunca teste nos projetos reais de `~/Downloads/FutureCut/Projetos`: use cópia.

**Cut Produto e Licenças**
> Leia a seção 2 da missão e escreva a spec v1 em `produto/spec-v1.md`: gatilhos, roteiro, abertura, YouTube por bloco, perfil, revisão e o que fica fora. Também `licencas.md`, com cada componente de terceiros e se pode ser distribuído. Leve as decisões em aberto ao Braço Direito para o G2.

**Cut Beta e Parcerias**
> Monte em `6 Beta e comunidade/` o perfil do parceiro ideal e a lista de 50 candidatos, com o canal e o motivo de cada um. Escreva o roteiro do convite e do onboarding. Nada é enviado sem o OK do Luiz.

**Cut Gestor de Conteúdo**
> Crie as rotinas. Peça ao Estrategista mercado, concorrentes e ângulos até sexta. Transforme as 12 ideias da fila em plano. Não publique nada: as contas ainda não existem.

**Cut Gestor de Publicidade**
> Sem verba: o time estuda, produz e testa no orgânico. Peça ao time os criativos de apps para streamer que estão rodando e monte 3 criativos por ângulo em `5 Publicidade/criativos/quadro.md`. Nenhum anúncio sobe sem verba aprovada pelo Luiz.

---

## 9. O que fica com o Luiz
1. Aprovar esta missão e a spec v0 (G2).
2. Confirmar o nome FutureCut e o público (streamers brasileiros primeiro).
3. PC Windows com placa NVIDIA para teste, ou máquina de um parceiro (gasto).
4. Certificados de assinatura: Apple Developer ID (o mesmo do Future Sound) e um para Windows (gasto).
5. Criar o repositório privado no GitHub para o código do FutureCut. O Claude sobe o código.
6. Aprovar a lista de streamers e cada convite.
7. Termos do beta e privacidade (de preferência com advogado).
8. Criar as contas do FutureCut nas redes e a comunidade (Discord ou WhatsApp).
9. Decidir se o uso interno (lives dos outros e robôs) continua como "modo VMF", separado da versão distribuída. A recomendação é que sim.
10. Data do beta.

Fontes do mercado (03/12/2026): suporte do Medal (Voice Clipping), Eklipse (página Voice Command e "Eklipse vs Medal") e StreamLadder (ClipGPT).
