# GoX · Finalização do vídeo (camadas de informação) — FASE 2, implementar depois do primeiro conteúdo

Pedido do Eduardo em 24/09 (00h50). **Só implementar depois de gerar o primeiro conteúdo com a troca de carro e cenário.** A prioridade agora é a geração em massa: subir só as fotos do carro, com o cenário base.

## O que a ferramenta entrega no fim
O vídeo praticamente pronto, com as camadas institucionais e de informação por cima do vídeo gerado. O vídeo de exemplo não importa; a **estrutura** das informações, sim.

Estrutura observada nos exemplos (Range Rover Sport 2022, Range Rover 2020, Corvette 2026, Porsche Cayenne "caindo"), vertical 1080×1920 com música:
1. **Abertura:** o carro surge (cai do céu ou aparece no escuro). Entra a **marca/logo do carro** (wordmark do fabricante, ex. "RANGE ROVER Sport", "CORVETTE") por cima do carro.
2. Transição de luz.
3. **"MODELO 2022"**: o ano, em destaque, com o carro.
4. **Preço:** "A partir de **R$ 12.900** /mês" (arte `preco_a_partir_de.png`: "R$" em cinza-azulado e o valor em branco).
5. Detalhes do carro (rodas, faróis, interior).
6. **Pílula "DISPONÍVEL PARA ALUGUEL"** com o X da GoX (`pill_disponivel_para_aluguel.png`), às vezes seguida de **"Incluso"** com chips: IPVA, Manutenção, Seguro.
7. **Logo da GoX no final** (`gox_logo_branco.png`, branca).

Campos que a ferramenta vai pedir por carro: marca (e o logo exato do fabricante), modelo, ano, valor do aluguel ("a partir de X por mês") e o que está incluso.

## Arquivos
No Mac: `gerador/marca/`, com `gox_logo_branco.png`, `pill_disponivel_para_aluguel.png`, `preco_a_partir_de.png` e as folhas de exemplo `exemplo_range_rover_sport.jpg` e `exemplo_corvette.jpg`.
Os vídeos de exemplo foram mandados no chat de 24/09: corvete.mp4, RANGE_ROVER_2020_-_DISPONIVEL.mp4, RANGE_ROVER_SPORT_2022_-_DISPONIVEL.mp4, PORSCHE_CAYENNE-_CAINDO.mp4 e um horizontal do Higgsfield.
