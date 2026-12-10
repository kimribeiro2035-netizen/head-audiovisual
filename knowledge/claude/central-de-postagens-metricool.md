---
tags: [postagem, agendamento, metricool, mcp, gox, thiago, luna, instagram, tiktok, youtube, api-oficial, stories]
data: 2026-11-26
---

# Central de postagens das contas de clientes (Metricool)

Pedido do Eduardo em 23/11/2026, 16h38: um sistema para conectar contas e postar automaticamente o que é produzido aqui (Claude / escritório VMF), **separado do FutureCut**, para a GoX, o Thiago e afins. Nada de robô de navegador (a conta de teste do Instagram caiu por isso; ver [[futurecut-missao-2026-11-23-instagram]]).

## Decisão (16h45)
- **Caminho:** Metricool + conector do Metricool no Claude. Sistema próprio da VMF (Render + API da Meta + Upload-Post) fica como plano B.
- **Contas da primeira leva:** @goxfranquias, @goxassinaturas, GoX Invest e o perfil do Thiago. Cada uma vira uma **marca** no Metricool.

## Luna (@luna.agentes), aberto em 26/11/2026
- Pedido do Eduardo (26/11, 16h23): **um chat só para as postagens da Luna**, ligado ao cronograma, com um sistema de gestão de postagens e calendário.
- **Estado do Metricool em 26/11:** a conta existe e o conector está ligado no Claude. Há **uma marca** (blogId **8320892**), ainda **sem rede conectada**, no plano **Free** (1 marca, até 20 posts agendados). Essa marca fica para a Luna. A GoX e o Thiago só entram com o Starter.
- **Painel:** "Luna · Central de postagens", https://claude.ai/artifact/2w8JtGTukkrnRhgz1uvKji. Tem calendário do mês, fila por status (ideia → em produção → pronto para aprovar → aprovado → agendado → publicado), aba de conexão com os 5 passos e o rodízio de stories. Os dados ficam no banco da página (coleções `posts`, `config/main`, `setup/conexao`), e o Claude lê e escreve nelas pelo conector de artifacts.
- **Cronograma carregado (44 posts):** lançamento T1 a E2 com data relativa ao D0 (D-7 a D+14), que ganha data quando o D0 é preenchido no topo do painel; Natal em 23/12 e 25/12; janeiro e fevereiro em segunda, quarta e sexta (4/1 a 26/2). Fonte: plano de 3 meses e plano de lançamento. Horários provisórios (estático 12h, reels 19h) até haver métricas.
- **Conexão:** abrir o app do Metricool pela extensão do Chrome deixa a tela em branco (3 tentativas em 26/11). O login e a autorização do Instagram são feitos pelo Eduardo no Chrome dele. Depois o Claude confere pelo conector (`getBrandSettings`) e marca os passos no painel.

## Por que o Metricool
- Posta pelas APIs oficiais (Instagram, Facebook, TikTok, YouTube, LinkedIn, Threads, Pinterest), em segundo plano, com o Mac desligado.
- O app dele já é auditado no TikTok e no YouTube. App próprio sem auditoria só posta em privado nessas duas redes.
- O conector (MCP) funciona em qualquer plano, inclusive o Free. Os limites do plano continuam valendo (o Free tem 1 marca e até 20 posts agendados).
- **Plano necessário para todas as contas:** Starter de 5 marcas (cerca de US$ 22/mês em fonte de terceiros; confirmar em metricool.com/pt/planos).

## Fluxo
1. A sala produz a peça (carrossel, reel, story) e a legenda (skills `gox-copy-e-estrategia`, `copy-humanizada`).
2. O Claude agenda pelo conector (`createScheduledPost`) na marca certa, na data e hora do calendário, ou manda para revisão.
3. O Eduardo aprova. O Metricool publica sozinho.
- A mídia precisa estar num link acessível (o conector recebe a URL do arquivo).
- Na Luna, o status no painel acompanha cada passo: pronto para aprovar → aprovado (Eduardo) → agendado (Claude, com o ID do Metricool na ficha) → publicado.

## Stories (conferido em 23/11)
- O Metricool publica Story sozinho em conta profissional (Empresa; uma página antiga dele diz que conta Criador vai por notificação, conferir na conexão).
- **Não sai sozinho:** Story com link, enquete, caixinha, contagem ou outra figurinha interativa. Esse vai por notificação e alguém posta pelo celular.
- **Limite da API do Instagram, segundo o Metricool:** 50 publicações em 24 h por conta, **somando feed, Reels e Stories**. A página da Meta fala em 100, mas contar com 50.
- A Meta não publica um número "seguro" de Stories. Regra da casa (nossa, não da Meta): até ~8 Stories por dia por conta, em 2 ou 3 blocos (manhã, almoço, noite), com uns minutos entre um e outro, e o total do dia (feed + Reels + Stories) abaixo de ~15.
- Em conta nova ou recém-conectada: começar com 3 a 5 por dia na primeira semana e subir aos poucos.

## O que só o Eduardo faz
- [x] Criar a conta no Metricool (existe em 26/11, plano Free).
- [ ] Assinar o Starter (5 marcas) quando a GoX e o Thiago entrarem.
- [ ] Luna: conectar o @luna.agentes na marca 8320892 pelo login oficial (conta profissional Empresa; Página do Facebook se pedir) e renomear a marca para Luna.
- [ ] Criar as marcas da GoX e do Thiago e conectar cada rede.
- [x] Ligar o conector do Metricool no Claude.

## Regras de volume (valem em qualquer caminho)
- Ritmo humano: poucos posts por dia por conta, espaçados.
- Legendas nunca repetidas, sem conteúdo reaproveitado de terceiros, sem música protegida.

Fontes:
- [Metricool, limites do MCP e plano](https://help.metricool.com/pt/limites-do-mcp-e-requisitos-do-plano-h72jg)
- [Metricool, conectar o MCP ao Claude](https://help.metricool.com/pt/como-conectar-o-mcp-da-metricool-ao-claude-0l84v)
- [Metricool, Free vs pagos](https://metricool.com/pt/premium-vs-gratuito-metricool/)
- [Metricool, agendar e publicar no Instagram](https://help.metricool.com/pt/agende-e-publique-no-instagram-6b6q5)
