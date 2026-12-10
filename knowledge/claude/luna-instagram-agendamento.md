# Luna · Automação do Instagram (01/12/2026)

Pedido do Luiz (15h49): o projeto do Instagram completo e automatizado (posts, quantidade, biblioteca com datas, agendamento, conexão com o Instagram).

## Pronto
- Fila de agendamento: `luna-ia/conteudo/agendamento/fila.json` (+ LEIA-ME), cópia no Mac em Downloads/Luna Projetos/1 Conteúdo Instagram/Agendamento. Vem da Biblioteca de posts (`conteudo/biblioteca/data.json`): data, fuso America/Sao_Paulo, formato, legenda + hashtags, imagens, alt, stories, status.
- Imagens públicas (necessárias para o Metricool): https://luna-site-d7km.onrender.com/ig/pXX.jpg (42 artes, 1080x1350, ramo luna-site do vmf-funil-sites, commit eb315b3). Todas as 38 usadas na fila respondem 200.
- Status: prontos 4, 6, 7, 9, 11, 12 · data passou 1 e 2 · faltam vídeos dos reels 3, 5, 8, 10, I, D1, D2.

## Travado
- Metricool (marca 8320892) sem rede conectada: getBrandSettings responde "This brand doesn't have any social network connected yet". Só o Luiz pode conectar (login do Instagram): https://app.metricool.com/brands/connections?blogId=8320892
- Proposto: assim que conectar, agendar a fila com createScheduledPost (autoPublish true, instagramData type POST) e uma tarefa diária que agenda o que entrar na fila como "pronto".
