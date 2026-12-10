# GoX Franquias · criativos de captação (aporte a partir de R$ 30 mil), 30 s e 60 s

Pedido do Eduardo em 16/10/2026, 00:25: "Desenvolva 2 criativos para captação de franqueado com o aporte de 30 mil. Quero um criativo de 30 seg e outro de 60 seg." Junto vieram 11 vídeos de referência de motion. Às 00:39: **"Pode fazer sem a voz, coloca uma legenda da narração apenas."**

Estado: **primeira versão em produção, texto aguardando a aprovação dele** (a regra continua valendo: ele aprova todo o conteúdo).

## Referências (16/10)
- As 11 são do @madebyvedubi: explainers de fintech e SaaS (Vale, Upliq, Opptics) e reels de bastidor do After Effects. Os longos têm narração em inglês, com a frase-chave cinética na tela.
- O que foi tirado delas: pílulas de interface em vidro que nascem com desfoque, cartões em perspectiva 3D num carrossel, órbita de itens em volta do produto, explosão de raios atrás do número e da marca, celular com a ilha que vira aviso, mapa com pontos acendendo, ritmo de 1 a 2 s por ideia.
- O que ficou da GoX: estúdio azul de dois fachos, 911 preto com placa GO-X (o carro do motor dos motions, malha completa), Outfit no lugar da Gilroy, destaque em azul-claro #A8D6FB, número em dourado, logo GOX no canto (x 80, y 276, 170 px) o vídeo todo, contador de cenas, fechamento igual ao do motion 01 (logo grande, frase, botão "link na bio", linha legal, 911 embaixo).

## Texto (só com o que já estava liberado)
Fontes: "a partir de R$ 30 mil" (número liberado), "a franquia é o carro" (regra de 06/10), a lista do que a GoX faz (vídeo da lista do franqueado, 15/10), "o lucro da sua franquia todos os meses" (copy aprovada do Cauã). Um número por peça: o R$ 30 mil.

**30 s:** A partir de R$ 30 mil, você já pode ter uma franquia GoX. · E aqui, a franquia é o carro. · Seu investimento vira parte de um carro de luxo por assinatura. · A GoX compra o carro, escolhe o cliente e cuida do contrato, da revisão e das cobranças. · Sem loja, sem ponto, de qualquer lugar do Brasil. · Para você, sobra uma tarefa: conferir o lucro da sua franquia, todo mês. · Fale com o time de expansão. O link está na bio.

**60 s:** Uma franquia GoX começa a partir de R$ 30 mil. E ela não é uma loja. · Aqui, a franquia é o carro. Um carro de luxo por assinatura, para quem poderia comprar e escolhe assinar. · Funciona assim: você conversa com o time de expansão, escolhe o seu plano de investimento e assina o contrato. · O seu investimento vira parte da frota. · E a operação é toda da GoX: comprar e avaliar o carro, escolher o cliente, analisar o perfil, fazer o contrato, levar para a revisão, cuidar das multas e das cobranças. · Você não precisa entender de carro, não abre ponto e investe de qualquer lugar do Brasil. · Para você, sobra uma tarefa: conferir, todo mês, o lucro da sua franquia. · **[confirmar]** E o retorno acompanha o que você investe: quanto maior o plano, maior a sua parte. · Um carro para cada momento. · Fale com o time de expansão. O link está na bio.

- "Quanto maior o plano, maior a sua parte" saiu da fala dele de 06/10 (retorno proporcional); entra só com o ok dele. Sem valores, sem percentual.
- Nada de cidade, polo ou sede na tela (a lista dos polos não veio; BH ainda não confirmado).

## Legenda (sem voz)
- A narração corre como legenda no ritmo de uma fala (~3 palavras por segundo), 2 a 5 palavras por bloco, Outfit leve, palavra-chave em negrito, número em dourado, logotipo no lugar de "GoX". Entra subindo 24 px em 0,2 s e sai por corte.
- **Desvio do modelo de design:** a legenda fica alinhada à esquerda, logo abaixo do título (y 650 a 830), e não centralizada em y 1180, para nunca passar por cima do carro, do mapa ou do celular. Quando o título já é a própria frase falada ("a franquia é o carro", fechamento), a legenda não aparece.

## Cenas
30 s (7): gancho (911 freia, "R$ 30 mil" conta com raios) · a franquia é o carro (arco de câmera, X vazado em 3D atrás) · sua parte (anel tracejado no piso, um trecho acende em dourado, pílula "sua parte") · operação em órbita (5 pílulas giram em volta do carro, ligadas por fio) · de qualquer lugar (o carro vira um ponto de luz; mapa do Brasil em perspectiva, pontos acendendo, "você" pula de um ponto a outro) · uma tarefa (celular sobe, a ilha vira o aviso "sua franquia · lucro do mês · confira na sua conta", sem valor, e os 12 meses acendem) · fechamento.
60 s (10): gancho + pílula "loja" riscada · modelo · passo a passo em três cartões de vidro num carrossel (balões de conversa; três planos com pilhas de 2, 4 e 7 moedas e moldura dourada, sem número; contrato com assinatura e selo) · sua parte · órbita com 7 pílulas · mapa · celular · "quanto maior o plano" (o dourado do anel cresce até fechar e a frota chega: 9 carros em preto, prata e branco, onda dourada) · frase de marca (X vazado centralizado) · fechamento.

## Como foi feito (sessão; some com ela)
- Pasta `scratchpad/gox30/`: `web/kit.js` (palco, texto por máscara, legenda, câmera cilíndrica, desfoque, anel no piso), `web/scenes.js` (as cenas), `web/c30.js` e `web/c60.js` (composição e tempos da narração), `web/style.css`. O carro é o `carreal.js` do motor dos motions (malha `p911_full`, varredura já aprovada), com a câmera por função.
- Ordem do quadro: linha do tempo → estado das cenas → render do 3D → o que projeta pontos 3D na tela (pílulas, fios). Com o render antes do estado, a frota sumia em quadros pulados.
- Render em 1620 × 2880 (`render.py <página> <pasta> 1.5 a b`), cerca de 8 s por quadro com carro por processo. Trilha e efeitos: `mix_gox.py` (Dm9, Bbmaj7, Gm7, A sus a 104 bpm; motor e freada do 911, impacto no número, brilho do X, aviso do celular, assinatura e carimbo, frota chegando).
