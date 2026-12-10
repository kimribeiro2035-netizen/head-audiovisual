# Future Refs · missão do time no Luna

**CEO e aprovador:** Luiz Kim. O **Refs Braço Direito** fecha o trabalho do time e leva ao Luiz só o que precisa de decisão.
**Montado em:** 03/12/2026, a pedido do Luiz no chat head audiovisual, pela skill braco-direito-luna.
**No Luna:** projeto novo **"Future Refs"**, ícone **roxo e redondo**. É roxo porque serve à Luna e ao Videomaker do Futuro e pode ser vendido fora da Luna. Pasta: `~/Downloads/Future Refs Projetos/`.
**Missão irmã:** a mesma regra de download entra antes no Future Sound do Mac, item C-015, com o time do Future Sound (`Future Sound Projetos/missoes/2026-12-03-instagram-1-hora.md`).

---

## 1. Diagnóstico

### O pedido do Luiz (03/12, 17h44 e 17h46, resumo fiel)
- **Para quem é:** um app de celular para quem precisa de referência para produzir conteúdo:
  - gestor e chefe de marketing;
  - social media avançado;
  - influencer avançado.
- **O que ele faz:**
  - baixa vídeo do Instagram e do YouTube;
  - busca anúncios na biblioteca de anúncios;
  - corta anúncio;
  - guarda os vídeos no celular, além da coleção do Instagram, para facilitar a execução;
  - manda a referência para o braço direito da Luna.
- **Regra de download:**
  - o vídeo não vai para biblioteca nenhuma: fica um histórico com o link e a capa;
  - o arquivo fica 1 hora para a pessoa salvar e depois apaga sozinho;
  - para ter de novo, baixa outra vez pelo link do histórico.
- **Design:**
  - mobile de verdade, sem animação de intro;
  - com todo o estudo de design e o **Liquid Glass** (visual da Apple), no máximo do que o plugin entrega;
  - o design de celular serve também para a roupagem mobile do Future Sound e da Luna.
- **Agente de design com o Liquid Glass:** o Luiz mandou o plugin e pediu que ele entre neste fluxo. Neste time, ele é o **Refs Designer Liquid Glass**.
- **Referências de vidro:** usar as animações já renderizadas do Future Glass, listadas em "O que já existe".
- **Músicas salvas no Instagram (20h56):**
  - ligar o Instagram e trazer as músicas salvas para uma playlist "Meu Insta", no Future Refs e no Future Sound;
  - o Instagram às vezes dá o link do Spotify e às vezes não, e muita música salva está incompleta;
  - identificar a música (tipo Shazam) e ter a versão completa.
- **Execução:** o braço direito desenvolve com o time no Luna.

### O que já existe (fatos, conferidos em 03/12)
- **Motor de download:**
  - `motor_download.py` do Future Sound baixa pelo yt-dlp (Instagram, YouTube, TikTok) e lista qualidades e formatos;
  - baixa só um trecho, no quadro exato, em H.264 (versão 1.22.0), e esse é o "cortar";
  - traduz os erros comuns.
  - Fica em `~/Downloads/Future Sound Projetos/1 App/codigo/Contents/Resources/app/`. **Reaproveitar, não reescrever.**
- **Regra de 1 hora:** o desenho está na missão do Future Sound (C-015). O Future Refs usa a mesma regra e os mesmos textos.
- **Plugin Agentic Liquid Glass 1.7.2**, licenciado para o Luiz (kimribeiro2035@gmail.com):
  - **o que tem:** barra de navegação de vidro (inclusive "Tab Bar"), botões de vidro que acendem, ícone de vidro a partir da logo, vidro em página, vidro 3D e cenas para vídeo;
  - **onde está:** `~/Downloads/Luna Projetos/1 Conteúdo Instagram/skills/instalar/agentic-liquid-glass/`;
  - **licença:** "uso nos próprios projetos e nos dos clientes; compartilhar, redistribuir ou revender o pack ou os arquivos não é permitido".
- **Renders do Future Glass:**
  - 17 vídeos de demonstração (navegação capsule, header e tab, botões, ícones, vidro que escorre) em `~/Downloads/Future Club Projetos/Future Glass/3 Site e venda/pagina/media/`;
  - página: https://claude.ai/artifact/U9arDeDVj5GbwFeNgCm2fB (privada);
  - **os renders são nossos** pela licença.
- **Motor de filme com vidro:** `motor-liquid-glass-apple` no GitHub, para vídeos de demonstração do app. Ele usa os arquivos do plugin só em casa.
- **Biblioteca de anúncios:**
  - a curadoria do Squad (25/11) foi feita pelo site da Biblioteca de Anúncios da Meta, com os vídeos baixados no Mac;
  - **o que a API cobre:** a API oficial (`ads_archive`) só devolve anúncio político ou de causa e anúncio que rodou na União Europeia. Anúncio comercial que rodou só no Brasil não vem pela API; aparece só no site da biblioteca.
- **Repositórios de anúncio no GitHub:** nenhum dos dois busca na biblioteca.
  - `rastreamentodeanuncios` é o rastreador estilo Tintim (anúncio → WhatsApp → venda);
  - `LOOPLY` é a automação de comentário → DM do Instagram.
  - **[pendência do Luiz]** dizer qual repositório ele chamou de "busca de anúncio e cortar anúncio".
- **Lojas:** a App Store (regra 5.2.3) e o Google Play recusam app que baixa vídeo do Instagram ou do YouTube sem autorização da fonte.

### Decisões do Luiz (03/12, 17h44 a 18h)
| Tema | Decisão |
| --- | --- |
| Nome | **Future Refs** (sigla dos agentes: Refs) |
| No Luna | Projeto novo, **roxo** e redondo |
| Como chega ao celular | **Os dois:** app web instalável (pela tela de início, sem loja) **com** download, e app de loja (App Store e Google Play) **sem** download |
| Ordem | A regra de 1 hora entra primeiro no Future Sound do Mac, depois no Future Refs |
| Execução | Missão para o braço direito; o time no Luna desenvolve |

### O que trava (em ordem)
1. **Prova técnica do download no servidor:** Instagram e YouTube costumam barrar servidor de nuvem ("confirme que não é robô"). Sem isso, o app web não baixa. Ver REFS-02.
2. **Licença (G-L):**
   - se os arquivos do plugin podem ir dentro do app publicado;
   - os termos de uso do download;
   - se baixar o vídeo de um anúncio da biblioteca é permitido.
3. **Ligação com a Luna:** como a referência chega ao braço direito da Luna no Mac. Ver REFS-07.
4. **Marca:** não há logo ainda; o ícone do Luna é provisório.
5. **Preço e conta:** não definidos. Ficam para o G2.

### Separando
- **Hipóteses:**
  - que o público paga por isto sozinho ou dentro do Future Club e da Luna;
  - que o app web resolve o download no iPhone;
  - os concorrentes (Foreplay, SnapInsta, baixadores avulsos).
- **Restrições:**
  - app de loja sem download;
  - nada do plugin sai de casa sem o G-L;
  - sem intro;
  - sem verba de anúncio;
  - nada publicado sem o Luiz.
- **Pendências do Luiz:** seção 8.

---

## 2. Briefing (12 pontos VMF)
| # | Ponto | Resposta |
| --- | --- | --- |
| 1 | Negócio | Future Refs: app de celular de referências para quem produz conteúdo. Baixa, guarda, organiza e manda a referência para o time (Luna). |
| 2 | Objetivo | Fase 1: app web instalável funcionando no celular do Luiz, com download, histórico, coleções e "mandar para a Luna". |
| 3 | Público | Gestor e chefe de marketing, social media avançado, influencer avançado, editor que trabalha com referência. [hipótese a validar pelo Estrategista] |
| 4 | Percepção atual | "Salvo no Instagram, mando print no WhatsApp, baixo num site cheio de anúncio e perco o link quando vou usar." |
| 5 | Transformação | "Achei, guardei, mandei para o time em 10 segundos, e o link está lá quando eu precisar." |
| 6 | Oferta | [G2] avulso, dentro do Future Club ou como parte da Luna |
| 7 | Canal | Luna (para os clientes da Luna), Future Club, Instagram do VMF |
| 8 | Marca | Roxo do projeto, vidro líquido no visual da Apple, sem intro. Logo a criar. |
| 9 | Recursos | Motor de download do Future Sound, plugin Liquid Glass licenciado, renders do Future Glass, time no Luna |
| 10 | Prazo | Fase 1 em 2 a 3 semanas a partir do G2 do design [hipótese do Tech Lead a confirmar] |
| 11 | Aprovação | Luiz: G2 (design, oferta, plano), G-L (licença e termos), G5 (publicar), gasto, conta de loja, mensagem a cliente, apagar, release |
| 12 | Indicador | Fase 1: links baixados sem erro (%), tempo do colar ao arquivo, referências mandadas à Luna. Depois: contas ativas, retenção na semana 4 |

## 3. Estratégia de partida
- **Posicionamento:** para quem vive de referência, o Future Refs é o bolso de referências que baixa, guarda e entrega ao seu time de IA, sem site de download e sem perder o link.
- **3 ângulos para testar:**
  - "Do feed para o time em 10 segundos";
  - "O link não some mais";
  - "Sua coleção, pronta para virar roteiro".
- **Diferencial:** a ponte com a Luna. A referência chega ao braço direito, que já sabe o que fazer com ela: briefing, roteiro, pedido de arte.
- **Concorrentes:** o Refs Estrategista mapeia 5 na semana 2, entre eles Foreplay (coleção de anúncios), baixadores avulsos e a própria coleção do Instagram.

---

## 4. Projeto, time e canais
**Um workspace só:** "Future Refs".
- Ícone roxo redondo: `2 Marca e design/icone-workspace-future-refs.png`. É provisório até a logo.
- O líder é o Refs Braço Direito, que está em todos os canais.

| Frente | Agente | Função | Modelo · esforço | Skills |
| --- | --- | --- | --- | --- |
| Gestão | **Refs Braço Direito** | Líder, painel do CEO, decisões e regras | Opus 5.5 · Alto | doutrina-vmf, produto-future-refs, marca-future-refs |
| Gestão | Refs Produto e Licenças | Spec, termos de uso, licenças (plugin, yt-dlp, Meta), regras das lojas, proposta de preço | Opus 5.5 · Alto | produto-future-refs |
| Gestão | Refs Consultor VMF | Como o videomaker, o social media e o editor usam referência; o que a Luna faz com ela | Opus 5.5 · Alto | doutrina-vmf, produto-future-refs |
| Design | **Refs Designer Liquid Glass** | Design de celular com o Liquid Glass: telas, componentes, ícone e marca (com o Luiz), renders para loja e vídeo | Opus 5.5 · Alto | agentic-liquid-glass, marca-future-refs, layout-de-ferramentas, design-por-nicho, frontend-design |
| Dev | **Refs Tech Lead** | Plano, prova técnica, revisão, release | Opus 5.5 · Alto | dev-future-refs, layout-de-ferramentas |
| Dev | Refs Dev Front | App web instalável (telas, vidro próprio, instalar na tela de início, compartilhar) | Opus 5.5 · Alto | dev-future-refs, frontend-design, web-design-guidelines, emil-design-eng, animation-performance, fix-layout-shift |
| Dev | Refs Dev Back | Servidor de download (motor do Future Sound), regra de 1 hora, histórico, contas, ponte com a Luna | Opus 5.5 · Alto | dev-future-refs, supabase-postgres-best-practices |
| Dev | Refs Dev App de Loja | App de App Store e Google Play sem download, com a mesma interface | Opus 5.5 · Alto | dev-future-refs, frontend-design |
| Dev | Refs QA | Testes no iPhone e no Android, links de teste, regra de 1 hora, nada vai sem passar | Sonnet 5.5 · Alto | dev-future-refs, webapp-testing |
| Lançamento | Refs Estrategista | Público, concorrentes, ângulos, plano de lançamento (fase 2) | Opus 5.5 · Alto | doutrina-vmf, customer-research, marketing-psychology, produto-future-refs |
| Lançamento | Refs Copy | Textos do app, página, loja e posts | Opus 5.5 · Médio | copy-humanizada, marca-future-refs, produto-future-refs |
| Lançamento | Refs Motion | Vídeos de demonstração e telas da loja, com o vidro | Opus 5.5 · Alto | marca-future-refs, motionmaxxing, agentic-liquid-glass |

**Cargos:** cada agente tem o cargo "Time Future Refs" e o cargo da função. Os textos estão em `02-CARGOS.md`.

**Canais (o Braço Direito está em todos):**
| Canal | Quem está |
| --- | --- |
| #geral | todos |
| #painel-do-ceo | Braço Direito, Produto e Licenças, Tech Lead |
| #reuniao | todos |
| #produto-e-licencas | Braço Direito, Produto e Licenças, Consultor VMF, Tech Lead, Estrategista |
| #design-liquid-glass | Braço Direito, Designer, Dev Front, Dev App de Loja, Motion, Consultor VMF |
| #dev-e-automacao | Braço Direito, Tech Lead, Dev Front, Dev Back, Dev App de Loja, QA |
| #releases | Braço Direito, Tech Lead, QA, Produto e Licenças |
| #ponte-com-a-luna | Braço Direito, Dev Back, Consultor VMF, Produto e Licenças |
| #lancamento | Braço Direito, Estrategista, Copy, Motion, Designer |

---

## 5. Filas, rotinas e gates

### Fila do dev semeada: `1 App/correcoes.json`
| Item | O que é | Dono |
| --- | --- | --- |
| REFS-01 | Repositório git e plano técnico da fase 1 (pilha, onde roda, custo por mês) | Tech Lead |
| REFS-02 | **Prova técnica:** motor do Future Sound num servidor de nuvem, com 20 reels públicos e 20 links do YouTube. Medir a taxa de sucesso e o tempo. Se o servidor for barrado, propor caminhos com custo para o G2 | Tech Lead e Dev Back |
| REFS-03 | Design de celular com o Liquid Glass: 8 telas, componentes e o guia de vidro (o que é render e o que é vidro no código) para o G2 | Designer |
| REFS-04 | App web instalável: estrutura, ícone, instalar na tela de início, receber link pelo compartilhar do celular | Dev Front |
| REFS-05 | Download com a regra de 1 hora: arquivo temporário no servidor, contagem na tela, salvar no celular, apagar sozinho, histórico com link e capa, baixar de novo | Dev Back e Dev Front |
| REFS-06 | Coleções e notas: guardar o link e a capa com nota e etiqueta, sem guardar o vídeo | Dev Front |
| REFS-07 | Ponte com a Luna: "Mandar para a Luna" leva link, capa, nota e etiqueta ao braço direito da Luna. Testar o webhook das rotinas do Luna e a pasta sincronizada; escolher um caminho para o G2 | Dev Back e Consultor VMF |
| REFS-08 | Busca de anúncios: abrir a Biblioteca de Anúncios da Meta já com a busca (país Brasil), guardar link e capa na coleção. Sem raspar o site | Dev Front |
| REFS-09 | Cortar trecho (vídeo baixado e anúncio): reaproveitar o trecho no quadro exato do Future Sound. Anúncio só depois do G-L | Dev Back |
| REFS-10 | Termos de uso e aviso de referência ("o vídeo é de quem publicou"), privacidade e licenças de terceiros | Produto e Licenças |
| REFS-11 | App de loja sem download (mesma interface): coleções, busca de anúncios, mandar para a Luna. Conta de desenvolvedor só com o Luiz | Dev App de Loja |
| REFS-12 | Contas e acesso (login, plano) depois do G2 da oferta | Dev Back |
| REFS-13 | Telas do Future Sound no celular (o C-016 do Future Sound) com o mesmo design | Designer com o FS Dev Front |
| REFS-14 | Testes no iPhone (Safari) e no Android (Chrome): instalar, compartilhar, baixar, salvar, apagar em 1 hora | QA |
| REFS-15 | **Músicas do meu Insta:** colar ou compartilhar o link do reel ou do áudio, ou importar a exportação de dados do Instagram (não há API oficial dos áudios salvos); o que tem música informada vira link do Spotify; o resto passa pelo reconhecimento (ShazamKit no app de loja, no iPhone e no Android; no app web, serviço pago ou o Future Sound do Mac, a decidir no G2); manda para a playlist "Meu Insta" do Future Sound, que baixa a faixa completa (C-017 do Future Sound). O que não for identificado fica em "Não achei" | Dev Back e Dev App de Loja |

### Rotinas (os líderes criam; conferir o fuso com `date` antes)
| Quem | Rotina | Quando |
| --- | --- | --- |
| Braço Direito | Fechamento do dia e painel do CEO | seg a sex, 18:30 |
| Braço Direito | Estudo da semana | sex, 17:00 |
| Tech Lead | Triagem do dia | seg a sex, 08:00 |
| QA | Fila de QA | seg a sex, 15:00 |

### Gates
- **G2 (Luiz):** design das 8 telas, caminho do download (REFS-02), caminho da ponte com a Luna (REFS-07), reconhecimento de música no app web (REFS-15), oferta e preço.
- **G-L (Luiz):** licença do plugin no app publicado, termos de uso do download, download de anúncio da biblioteca.
- **G5 (Luiz):** publicar o app web, mandar para as lojas, qualquer post.
- **Sempre com o Luiz:** gasto (servidor, proxy, conta Apple ou Google), mensagem a cliente, apagar e release.
- **Autonomia inicial N2:** o time faz o interno sozinho; o Luiz aprova o que sai.

---

## 6. Duas primeiras semanas
**Semana 1**
- Braço Direito: primeiro painel do CEO com a lista do que só o Luiz decide.
- Tech Lead: REFS-01 e REFS-02 (resultado da prova técnica, com números).
- Designer: REFS-03, as 8 telas para o G2:
  - colar ou compartilhar o link;
  - escolher a qualidade;
  - baixando e pronto com a contagem de 1 hora;
  - histórico;
  - coleção;
  - busca de anúncios;
  - mandar para a Luna;
  - ajustes.
- Produto e Licenças: o que a licença do plugin permite no app; termos de uso em rascunho; resumo das regras da Apple e do Google.
- Dev Back e Consultor VMF: REFS-07, testes da ponte com a Luna.

**Semana 2 (depois do G2)**
- App web instalável no celular do Luiz (link de prévia): download com a regra de 1 hora, histórico, coleção e mandar para a Luna.
- QA: REFS-14 passando no iPhone e no Android.
- Relatório ao Luiz: o que falta para a fase 2 (app de loja, contas, lançamento).

## 7. Pedido de arranque (colar no Refs Braço Direito)
Ver `03-ARRANQUE.md`.

## 8. O que fica com o Luiz
1. **G2 do design:** as 8 telas e o guia de vidro.
2. **G2 do caminho do download:** depende da prova técnica; pode ter custo.
3. **G-L:**
   - os arquivos do plugin dentro do app publicado;
   - os termos de uso;
   - o download de anúncio.
4. **Qual repositório** é a "busca de anúncio e cortar anúncio".
5. **Contas de desenvolvedor** Apple e Google (com o serviço ShazamKit ligado) e o servidor (gasto).
6. **Oferta:** avulso, Future Club ou dentro da Luna.
7. **Logo** do Future Refs (o Designer traz 3 direções).
