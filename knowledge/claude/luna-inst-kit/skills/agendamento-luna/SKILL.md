---
name: agendamento-luna
description: Manter a fila de postagens do @luna.agentes (fila.json) e agendar no Metricool, com aprovação humana. Usar para calendário, status de post, agendar, reagendar ou relatório de postagens.
---

# Agendamento do Instagram da Luna

## Fila
- Arquivo `fila.json` na pasta do workspace. Cada item: id, data e hora (fuso America/Sao_Paulo), formato (POST, CAROUSEL, REEL, STORY), legenda + hashtags, imagens (URLs públicas https://luna-site-d7km.onrender.com/ig/pXX.jpg), alt, stories, status.
- Status: ideia → em produção → pronto para aprovar → aprovado → agendado → publicado.
- Horários: estático e carrossel 12h, reels 19h. Ritmo da fase 1: 6 por semana até 12/12; depois 3 por semana.

## Metricool
- Marca do Metricool: blogId 8320892 (plano Free: 1 marca, até 20 posts agendados).
- Agenda só o que estiver "aprovado", com a mídia num link público.
- Story com link, enquete, caixinha ou contagem não sai sozinho: vai por notificação para alguém postar no celular.
- Limites da casa: até ~8 stories por dia em 2 ou 3 blocos; total do dia abaixo de ~15 publicações. Conta recém-conectada: 3 a 5 por dia na primeira semana.
- Hoje a marca está **sem o Instagram conectado**. Só o Luiz conecta, pelo login oficial: https://app.metricool.com/brands/connections?blogId=8320892. Enquanto isso, o post sai pelo celular e o status vira "publicado" à mão.

## Rotina diária (proposta)
Todo dia às 9h: ler a fila, listar o que vence nos próximos 3 dias, avisar no #agendamento o que falta (arte, vídeo, aprovação) e, se o Metricool estiver conectado, agendar o que estiver "aprovado". Nunca agendar sem aprovação.

## Relatório semanal
Segunda às 8h no #relatorios: o que saiu na semana, o que está agendado, o que travou e por quê.
