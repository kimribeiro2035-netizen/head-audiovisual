# ADS Radar · missão e status do CIO (thread "Criar ADS Radar portátil sem login")

Página visual para o Kim (abre primeiro): https://claude.ai/artifact/XrUSisyjggkvagnrV4ygTQ
Este .md é o apoio para os agentes.

## O que é
ADS Radar ("Private ADS Radar"): vigia a Biblioteca de Anúncios da Meta. Cadastra concorrentes (uma página cada) e nichos (termos), varre sozinho, agrupa por anunciante e toca os vídeos. É o código do app.thfranquias.com (repositório grupoth/bibliotecadeanuncio, de terceiros; o Claude não tem acesso pelo GitHub).
Stack: Node 24, Express 5, Playwright (Chromium invisível), SQLite embutido, front em JavaScript puro, Docker na porta 3270.

## Onde está (Mac do Kim)
- Ferramenta: `~/Documents/PROJETOS LUNA/Ferramentas/ads-radar-portatil/` e o `ads-radar-portatil.zip` ao lado.
- Código original, intacto: `~/Downloads/Luna Projetos/bibliotecadeanuncio/`.
- Nome que se explica: "ADS Radar · versão portátil · encaixa em qualquer CRM ou projeto · código Node · 05/12".

## Decisões do Kim (05/12/2026)
1. Versão completa, sem tela de login, para encaixar em qualquer CRM ou projeto (iframe, módulo Node, API).
2. Cada conexão gera um usuário automático; o uso serve para melhorar os outros usuários (sempre agregado e anônimo).
3. Ferramentas ficam juntas em Documentos / PROJETOS LUNA / Ferramentas.
4. Só agentes criados na Luna têm acesso. Cada projeto tem a sua chave e gestão privada dos outros projetos.
5. Vídeos: limite de espaço sem perder vencedores, usados, selecionados e favoritos. Sem uso por muito tempo sobe para o Drive; ao clicar, volta (ou toca pelo Drive) e o ciclo se repete.
6. Projeto novo começa sem anúncios; cada projeto coleta e monta as suas coleções no privado.
7. Não precisa mais do GitHub: o código baixado basta para rodar.

## Decisão da cúpula · servidor pesado (05/12/2026)
Cargos: Gestor de publicidade, Estrategista de criativos, Produção (copy, motion, edição), Tech Lead, QA e segurança. Resultado: fila de varreduras, sem gasto novo.
- Fila persistente; manual passa na frente do automático; pedido igual se junta ao que já existe.
- Vagas: 1 por vez em servidor pequeno, 2 em servidor de 4 GB. A automática nunca fica sem rodar.
- Automáticas entre 1h e 6h: concorrentes todo dia, nichos a cada 2 dias.
- Por projeto: 1 rodando e 2 esperando; 10 manuais por dia (6 de pessoas, 4 de agentes); busca de anunciante 20 por dia; a primeira varredura de concorrente novo não conta.
- Resultado guardado vale 6 h (página) e 12 h (termo), só dentro do mesmo projeto, com o selo "varrido há X h". "Forçar atualização" gasta cota.
- Segurança: limite de 6 min por varredura, 20 s entre inícios, teto global por hora, pausa de 30 min se a Meta bloquear. Varredura parcial não vale como resultado nem marca anúncio como encerrado.
- "Pronto" só quando o vídeo já toca. Painel de saúde com 5 números.
- Servidor separado só para varrer é gasto (gate do Kim). Gatilho para propor: espera manual acima de 10 min com frequência por uma semana, ou reinício por falta de memória.
- Veto do QA: não vai ao ar sem teto global por hora e sem a pausa de bloqueio.

## Status (05/12/2026, 9h15 UTC)
- Saiu: Radar portátil pronto e ligado no Mac do Kim em http://127.0.0.1:3270/ (só atende no próprio Mac, liga sozinho; `servico-mac.sh` status/desligar/ligar/remover).
- Saiu: chave por projeto (sem chave tudo responde 401), chave mestra só administra (`data/master.key`), sala de projetos em `#/projetos`, usuário automático, coleções privadas, marcas (favorito, selecionado, usado, vencedor), fila e cotas da cúpula, limite de espaço e campo "Pasta do arquivo".
- Saiu: 73 de 73 conferências automáticas (Meta de mentira) e 1 varredura real na Meta: busca em 12 s, 120 de 1.076 anúncios lidos, 49 mídias, vídeo de 90 s tocou, sem login nem captcha. Corrigido defeito só de Mac na busca de anunciante.
- Decidido pelo Kim (cartão aprovado às 5h53): opção A, um Radar central com uma chave por projeto.
- Feito: pasta "ADS Radar" criada no Google Drive do Kim (id 1p8u7L00vr9wX-bke5GPkzMdXmzBOoEdB).
- Travou: Docker (o Mac recusou a instalação pelo brew); envio de vídeo ao Drive e cópia de segurança (o Mac não tem Google Drive para computador).
- Criados 10 projetos vazios no Radar central, um por CIO do registro (motion, Agência Luna e Publicidade, CRM, Future Sound, Future Club, FutureCut, Future Refs, Bumma, Dev Secret, Future Glass), cada um com a chave em `data/chaves/<projeto>.txt` no Mac (só a conta do Kim lê). Isolamento conferido com 2 chaves. Nenhuma chave foi entregue a agente: a entrega no cofre do Luna é do Kim. O "Projeto principal" continua com a chave antiga.
- Página visual: https://claude.ai/artifact/XrUSisyjggkvagnrV4ygTQ

## Onde parou e próximo passo
1. Kim entrega cada chave no cofre do agente no Luna (gate de acesso). Uso: cabeçalho `X-Radar-Key` ou `http://127.0.0.1:3270/?chave=<chave>`. Começar pelo motion.
2. Quando o Google Drive para computador estiver no Mac: colar o caminho da pasta "ADS Radar" na tela Armazenamento (pede a chave mestra), testar o envio e a volta de um vídeo e ligar a cópia de segurança.
3. Se o Kim instalar o Docker (`brew install colima docker docker-compose` no Terminal dele): subir o Radar numa porta de teste e conferir.
4. Juntar as respostas da seção 2 da missão dos CIOs e rodar a cúpula da estratégia reversa.
   - Em 05/12, 9h11 UTC: só o CIO de motion respondeu (5 marcas e 5 nichos, no Painel Motion VMF). Os 7 líderes do Luna receberam a missão, mas o Luna está sem crédito na semana; as respostas vêm depois da cota renovar. Primeira chave recomendada: projeto de motion.

5. Future Glass: o agente "FG Conselheiro" foi criado em 05/12; projeto e chave criados no Radar às 9h16 UTC (`data/chaves/future-glass.txt`).
6. Entrega das chaves: o Head audiovisual pediu que o Claude entregue pela janela do Luna quando tiver a vez. Posição desta frente: chave é gate de acesso e precisa do sim do Kim; o Claude não digita nem cola chave em campo de outro app nem manda chave em mensagem. Alternativa proposta: mandar ao agente só o caminho do arquivo da chave dele e o endereço do Radar, para ele ler sozinho (pesar: um agente poderia ler o arquivo de outro). DECIDIDO pelo Kim em cartão (05/12, 9h34 UTC): opção A, o agente lê o próprio arquivo. Próximo passo: mandar a cada agente, pela janela do Luna e quando o Head audiovisual der a vez, a mensagem com o caminho do arquivo dele, o endereço do Radar e o guia COMO-O-AGENTE-ENTRA.md. Textos em `claude/cios/ads-radar-mensagens-aos-agentes.md`. O Luna está com 0% de crédito na semana; retomar quando a cota renovar.

7. ONDE PAROU (05/12, 9h40 UTC): as 10 mensagens aos agentes estão escritas em `claude/cios/ads-radar-mensagens-aos-agentes.md` e NENHUMA foi enviada. O acesso ao app Luna foi concedido, mas os cliques na janela 14880 não pegam enquanto o Luna está em outra mesa e o Kim usa um app em tela cheia. Próximo passo: com o Luna numa mesa normal, abrir a conversa de cada agente no workspace dele, conferir o nome no topo, digitar a mensagem (uma linha só) e enviar; marcar "Enviada" na tabela do arquivo de mensagens; soltar a janela e avisar o Head audiovisual.

8. ATUALIZAÇÃO (05/12, 10h17 UTC = 7h17 Brasília): 9 das 10 mensagens enviadas pelo Luna (janela numa mesa normal funcionou: clicar no campo, digitar, clicar na seta rosa). Falta só a Maia (CRM), que estava trabalhando; não clicar no botão quadrado (é parar). Vários agentes já tinham `ads-radar-respostas.md` na conversa (Future Sound, Future Club, FutureCut).
9. Respostas do Kim na Central (7h01 e 7h02 Brasília): Docker = "Deixar para depois". Drive = "é so usar o drive do kim aberto no canvas no luna": não instalar o Drive para computador; usar o Drive já logado (aba do Drive no navegador do canvas do Luna, workspace PROJETO LUNA IA). Plano: modo de arquivo "link do Drive": o vídeo sem uso sobe para a pasta "ADS Radar" pelo conector do Drive, o Radar guarda o id do arquivo e toca pela visualização do Drive.

10. ARQUIVO NO DRIVE (05/12, 10h25 UTC): modo "link do Drive" construído e testado. 82 de 82 conferências. Teste real: 1 vídeo de 4.573.377 bytes enviado para ADS Radar/teste pelo conector do Drive da sessão do Mac, tamanho conferido, cópia local apagada, tocou pela visualização do Drive. Limites: trazer o arquivo de volta para o Mac ainda é manual (o conector devolve base64, pesado demais); a visualização só toca para quem está logado na conta dona da pasta. O envio não é automático: precisa de uma sessão do Claude no Mac seguindo `ROTINA-ARQUIVO-NO-DRIVE.md` (na pasta da ferramenta). O modo foi pedido para ligar no Radar oficial às 10h22 UTC (conferir).

11. Modo "link do Drive" LIGADO no Radar oficial (conferido 05/12, 10h27 UTC): pasta "ADS Radar", 10 GB, 30 dias, listas vazias. Tarefa agendada diária "Arquivo do ADS Radar no Drive" às 6h41 de Brasília (id trig_01AWAQzHQgkomSrAgnagmkit) roda a rotina pela sessão do Mac; só escreve ao Kim se falhar, se o espaço passar de 8 GB ou na primeira vez que arquivar de verdade.

12. PRIMEIRA HORA (05/12, 10h59 UTC): 9 dos 10 agentes entraram no próprio projeto (falta o CRM, a Maia ainda não recebeu o aviso). Somando: 26 concorrentes, 25 nichos, 30 varreduras feitas, 26 na fila (parada no teto de 30 por hora; volta sozinha). Por projeto (concorrentes/nichos): agência-luna 4/1, bumma 5/1, dev-secret 0/4, future-club 2/5, future-glass 3/2, future-refs 5/1, future-sound 3/5, futurecut 4/1, videomaker-do-futuro 0/5, crm 0/0. Pontos em correção: a estimativa de espera não considerava o teto por hora; memória livre do Mac chegou a 65 MB; espaço de vídeo sendo medido.

13. CORREÇÃO E MEDIDAS (05/12, 11h17 UTC): as "30 varreduras" do item 12 eram 30 buscas de anunciante (buscas contam no teto de 30 por hora). Às 11h17: 3 varreduras feitas, 1 rodando, 18 na fila. Estimativa de espera corrigida (simula vaga, intervalo e teto por hora); 87 de 87 conferências; commit f2c3516. Espaço de vídeo: 0,3 GB (bumma 292 MB, 69 vídeos); nada para arquivar. Memória: Radar 212 MB + navegador até 924 MB só durante varredura; ele fecha o navegador 60 s depois da última. Os 65 MB livres vêm do Mac inteiro (app Claude ~2,2 GB, Magnific, Luna).

14. MAIA (05/12, 12h30 UTC = 9h30 Brasília): terceira tentativa não aconteceu, porque o Mac parou de responder (sessão do Mac estacionada, ferramentas de computador indisponíveis; provavelmente dormindo). Sem novo agendamento avulso: a rodada diária das 6h41 tenta avisar a Maia enquanto a linha dela na tabela de mensagens disser NÃO. Com o Mac dormindo, o Radar também para de coletar até ele acordar.

15. FIM DO DIA (05/12, 22h52 UTC = 19h52 Brasília): os 10 agentes foram avisados; a Maia (CRM) recebeu às 19h52. Radar no ar. Totais: 34 concorrentes, 25 nichos, 106 vídeos (0,55 GB de 10 GB), fila vazia; no dia, 8 varreduras (5 ok, 3 estouraram o tempo) e 50 buscas (46 ok). Causa das falhas: o Mac ficou na bateria e dormiu das 8h21 às 14h42 (Brasília). Na tomada o ajuste já é nunca dormir; na bateria dorme em 1 minuto. Pedido na Central reescrito: deixar o Mac na tomada à noite. O acesso do Claude ao app Luna expira depois de 2 horas sem uso e precisa de nova aprovação do Kim.

16. REGRA NOVA (06/12, 00h40 UTC): antes de perguntar ao Kim, consultar `regras` na Central (where vale:true); caso parecido se decide sozinho e grava em `autodecisoes/<id>`. Regras que já valem para o ADS Radar: `r-docker-depois` (não perguntar de Docker até haver servidor) e `r-drive-canvas` (não pedir Drive instalado no Mac). O pedido do Mac na tomada continua aberto porque é caso novo e só o Kim pode fazer.

17. 06/12, 02h05 UTC (23h05 de 05/12 em Brasília): o Kim respondeu "ok" ao pedido de deixar o Mac na tomada à noite. Pedido fechado na Central. A rodada das 6h41 confere se a coleta da madrugada rodou.

18. DOIS ACHADOS (06/12, 02h08 UTC): (a) o conector do Drive usado no teste entra na conta de trabalho da GoX, não no Drive pessoal do Kim; a pasta "ADS Radar" (id 1p8u7L00vr9wX-bke5GPkzMdXmzBOoEdB) e o vídeo de teste estão na conta GoX. Pela regra `r-drive-canvas`, decidido sozinho (Central, `autodecisoes/a-ads-radar-drive-do-kim`): o arquivo vai para o Drive do Kim pela aba do Drive já aberta; o caminho pelo navegador ainda precisa ser construído e testado; nenhum vídeo de verdade foi arquivado. (b) O disco do Mac está em 458 de 460 GB. Em execução no Mac: trava de disco (menos de 5 GB livres = não baixa vídeo novo, guarda capa e endereço) e limite de vídeo de 10 GB para 2 GB. Conferir o relato antes de dar como feito.

19. TRAVA DE DISCO LIGADA (06/12, 02h20 UTC, conferido): abaixo de 5 GB livres (MIN_FREE_DISK_GB) o Radar não baixa vídeo; guarda anúncio, capa e endereço, marca "não baixado por falta de espaço" e baixa depois. 93 de 93 conferências, commit 77ae0bf. Espaço livre: 2,5 GB, então a trava está ATIVA e a coleta da 1h guarda anúncios sem vídeo. O limite de vídeo ficou em 10 GB (não foi baixado para 2 GB; com a trava não faz diferença agora). Drive pessoal do Kim: logado no Chrome (2 abas na pasta fx30, em uso pela conversa "Liberar espaço no Mac com backup no Drive"). Próximo passo do arquivo: combinar com essa conversa o jeito de enviar ao Drive pessoal e só então trocar o destino do Radar; não há vídeo para arquivar agora.

20. RODADA DIÁRIA (06/12, 09h41 UTC = 6h41 Brasília): o Mac não respondeu (desligado, dormindo ou sem rede). O pedido de conferência ficou guardado e roda quando o Mac voltar, se voltar em poucas horas. Não deu para confirmar se a coleta da madrugada rodou. Não insistir; quando o relato chegar, atualizar aqui os números.

21. 07/12, 09h41 UTC: rodada diária pedida ao Mac, sem resposta até 17h27 UTC. 07/12, 17h27 UTC (14h27 Brasília): o Kim viu agentes abrindo o TikTok dele e disse que só o projeto do Luna deve rodar, "nenhum outro". O ADS Radar não abre TikTok (só Biblioteca de Anúncios da Meta, navegador invisível). Pedido ao Mac: pausar no Radar os 9 projetos que não são da Luna (deixar só agencia-luna ativo; pausa reversível), conferir log e processos por "tiktok" e responder a rodada pendente. AGUARDANDO o relato do Mac: conferir se a pausa foi feita antes de dar como feita. Para voltar: reativar os 9 projetos na tela Projetos quando o Kim liberar.

22. CONFIRMADO (07/12, 17h30 UTC): (a) TikTok não é do Radar: nada no código, log ou fontes; navegador do Radar fechado; nenhum navegador automatizado na lista de processos. (b) PAUSADOS os 9 projetos que não são da Luna (videomaker-do-futuro, crm-ribeiro-advocacia, future-sound, future-club, futurecut, future-refs, bumma, dev-secret, future-glass); ativos só agencia-luna e o principal. Chave de projeto pausado recebe 403; a coleta da madrugada só pega projeto ativo. Nada apagado: 65 concorrentes e nichos, 1.769 anúncios. Para voltar: reativar na tela Projetos, só quando o Kim liberar. (c) Rodadas: Radar no ar há 1 dia e 15 h. Madrugada de 06/12: 8 varreduras, 7 ok ou parciais, 1 estourou o tempo. Madrugada de 07/12: 9 varreduras, todas estouraram o tempo, porque o Mac estava na bateria e dormiu. (d) Disco: 86,8 GB livres, trava de disco desligada, nenhum vídeo pendente, lista "devem sair" 0. (e) Mac na bateria com 23% às 17h30 UTC.

23. 08/12, 09h41 UTC (6h41 Brasília): (a) o Kim respondeu na Central ao pedido da tomada: "Hoje fica na bateria" (07/12, 14h59 Brasília). Pedido `p-ads-radar-mac-na-tomada-0712` fechado. Não perguntar de novo: com o Mac na bateria o Radar coleta só enquanto ele está acordado, e isso é escolha dele. (b) A sessão do Mac ficou fora do ar desde 07/12 18h30 UTC. Rodada diária (só leitura) enviada às 09h41 UTC; AGUARDANDO o relato. Se não chegar, não insistir.

24. RODADA DE 08/12 (relato das 09h45 UTC, só leitura): Radar no ar há 2 dias e 7 h (desde 06/12, 02h07 UTC). Coleta da madrugada RODOU: 1 varredura automática à 1h, do agencia-luna (5 fontes): 461 anúncios lidos, 160 novos, 230 mídias; 1 das 5 fontes passou de 6 min e o pedido ficou como "tempo estourado" (lentidão da Meta; o Mac estava acordado). Ativos: agencia-luna (4 concorrentes, 1 nicho, 519 anúncios) e principal (vazio). Os 9 pausados seguem pausados. Vídeo: 2,6 GB de 10 GB, 508 vídeos (mídia total 4,4 GB). Disco: 81 GB livres, trava desligada. 0 vídeos "não baixados", lista "devem sair" 0. Mac na tomada, 98%; ficou acordado entre 1h e 6h. Nada a pedir ao Kim.

25. RODADA DE 09/12 (09h41 UTC = 6h41 Brasília): o Mac não respondeu (desligado, dormindo ou sem rede; agora aparece como "MacBook-Air-de-Luiz"). O pedido de leitura ficou guardado e roda se o Mac voltar em poucas horas. Não deu para confirmar a coleta da madrugada de 09/12. Sem insistir e sem chamar o Kim: ele escolheu deixar o Mac como está ("Hoje fica na bateria"). Se o relato chegar, anotar os números aqui.

26. RELATO DE 09/12 (lido às 13h33 UTC = 10h33 Brasília, só leitura): Radar no ar há 3 dias e 11 h. Coleta da madrugada rodou mas NÃO TROUXE NADA: 1 varredura do agencia-luna (1h07 a 2h24), 4 fontes, todas estouraram os 6 min (Squadcom, Inner AI BR, Viver de IA, GPT Maker); 0 anúncios novos. Causa: Mac na bateria, dormiu a madrugada inteira (acordava só por segundos). Em 08/12, na tomada, funcionou (160 novos; só o Squadcom estourou). agencia-luna: 4 concorrentes, 1 nicho, 519 anúncios. 9 pausados iguais. Vídeo 2,6 GB de 10 GB, 508 vídeos. Disco 80,7 GB livres, trava desligada. 0 "não baixados", "devem sair" 0. Mac na bateria, 82%.

27. CENTRAL MUDOU (09/12): a Central antiga do claude.ai foi apagada a pedido do Kim. Agora é a Central Luna no Mac (http://127.0.0.1:4747); pedido novo vai pela conversa "Central Luna" ou pelo coordenador. Guia: /mnt/project-files/central/COMO-REGISTRAR-PEDIDO-NA-CENTRAL.md. Cópia das regras antigas: /mnt/project-files/central/migracao-para-central-luna_2026-12-07/decisoes-do-kim_regras-e-autodecisoes_2026-12-07.json (nenhuma regra cobre o horário da coleta).

28. PARADO (09/12, 16h10 UTC): o Kim mandou parar tudo para não gastar crédito. A tarefa "Rodada diária do ADS Radar" (trig_01AWAQzHQgkomSrAgnagmkit) foi DESLIGADA (não apagada; religar com enabled:true). Nenhuma retomada agendada. O Radar em si continua ligado no Mac (http://127.0.0.1:3270/) e não gasta crédito do Claude: coleta sozinho de 1h às 6h quando o Mac está acordado, só para a Agência Luna. ONDE PAROU: 10 projetos criados, 9 pausados a pedido do Kim, 1.769 anúncios guardados, 93 conferências ok, commit 77ae0bf só no Mac. PRÓXIMOS PASSOS (para quem assumir): (1) reativar os 9 projetos só quando o Kim liberar; (2) construir o arquivo de vídeos no Drive pessoal do Kim (hoje aponta para a conta GoX; nada real arquivado); (3) juntar as respostas dos CIOs e rodar a cúpula / estratégia reversa; (4) Docker só quando houver servidor; (5) copiar o ZIP da versão portátil para fora do Mac. Página: https://claude.ai/artifact/XrUSisyjggkvagnrV4ygTQ

## Espera o Kim (gates)
Nada aberto. DECIDIDO pelo Kim em 09/12, 13h36 UTC (cartão): "Deixar como está". O Radar segue coletando de 1h às 6h; nas noites em que o Mac dorme na bateria não vem anúncio novo, e isso NÃO é falha nem motivo para chamar o Kim. Não propor de novo tomada nem mudança de horário, a não ser que ele peça.

Antes: nada aberto em 08/12, 09h41 UTC. O pedido da tomada (`p-ads-radar-mac-na-tomada-0712`) foi respondido ("Hoje fica na bateria") e fechado. Os 9 projetos pausados só voltam quando o Kim disser (não é pedido aberto). A rodada das 6h41 já sabe da pausa. Página publicada na versão 1796664750-989c.

Antes (06/12, 02h10 UTC): nada aberto. O pedido `p-ads-radar-disco-cheio` foi retirado: o disco cheio é tratado pela conversa "Liberar espaço no Mac com backup no Drive". A trava de menos de 5 GB no Radar fica.

## Cuidados abertos
- O app.thfranquias.com está no ar sem senha: quem tem o link vê e mexe em tudo. Não foi tocado.
- Sem GitHub, a única cópia da versão portátil está no Mac (o ZIP ainda não foi copiado para o Drive).
- O programa gh continua instalado no Mac (a remoção foi recusada pela trava); não atrapalha.
