# Luna · Biblioteca de posts (30/11/2026)

Pedido do Luiz (30/11, 13h38): "uma biblioteca pra visualizar os posts organizados de forma dinâmica como seria o feed".

Página: https://claude.ai/artifact/TZstky2tCAzFWfJvWmEPXq ("Luna · Biblioteca de posts"). Fonte no GitHub: `luna-ia/conteudo/biblioteca/` (`src.html` + `data.json`; o build troca `__DATA__` pelos dados e as imagens vêm de `conteudo/posts-fase1/posts`).

## O que faz
- Simula o Instagram: perfil (foto B, bio A, destaques), grid em 3:4 com ícones de carrossel, reels e fixado.
- Régua de dias de 30/11 a 18/12: mostra o perfil como estará em cada dia (os destaques que ainda não existem aparecem apagados). "Tudo" mostra os 15.
- Três abas: Grid, Feed (rolagem como no app, carrossel de arrastar com pontos e contador) e Agenda (por semana, com Saiu, Hoje, Pronto ou Em produção).
- Post aberto como no app: carrossel, legenda com "mais", hashtags, data, e "Detalhes do post" com texto da arte, texto alternativo, stories e botão de copiar a legenda. Anterior e Próximo.
- Reordenar: toque num post e depois em outro para trocar; cada post assume a data do lugar novo. A ordem fica guardada no navegador de quem usa (localStorage) e tem "Voltar à ordem original". Os fixados (institucional e depoimentos) não trocam.
- Institucional e depoimentos aparecem como "Em produção" até ter vídeo.
