---
name: "gox-filme-institucional"
description: "Usar junto com motion-gox ao fazer filme institucional ou de captação da GoX (16:9 ou 9:16) com pessoas reais em takes de IA, cenas de dados e narração."
---

# Filme institucional GoX (cinematográfico)

Complementa `motion-gox` (regras de carro, take único, QA), `videomaker-takes`, `seedance-prompting` e `linguagem-de-camera-seedance`. Vale para peças como o vídeo da apresentação GO-X Scale. Estado do projeto Scale: `claude/gox-video-apresentacao-scale.md`.

## Princípio (Eduardo)
- Material de origem (apresentação, PDF, deck) é **modelo de informação, não de design**. Tirar dele os fatos e números; a linguagem visual é de propaganda premium, cinematográfica.
- Tudo animado, inclusive as pessoas. Foto parada de pessoa não entra: vira take de vídeo.
- **Nível único de acabamento**: o filme inteiro precisa ter a mesma qualidade dos takes de pessoas. Lição de 26/10: prévia com takes de IA bons + cenas do motor 3D com cara de jogo (luz chapada, carros sem acabamento, bonecos de maquete, 12 fps interpolado) foi reprovada: "tá horrível o motion".

## Arquitetura do filme (a partir de 26/10)
1. **Placas filmadas com IA** para toda cena com objeto real (frota, BMW, dinheiro, loja, pessoas): mesmo estúdio azul-marinho, mesma luz, Seedance com quadro inicial e final.
2. **Camada de motion design de verdade** por cima (Remotion ou HTML com GSAP, renderizado quadro a quadro): tipografia cinética, números que se constroem, gráficos que crescem com ritmo, máscaras, rastreio na câmera, variação de velocidade, transições casadas no corte. Fade + subida leve em todo letreiro é reprovado (parece apresentação animada).
3. **Motor 3D (`scale3d.html`) só onde o dado precisa de geometria exata** e mesmo assim como elemento gráfico (barras, cubos, globo em pontos), nunca para carro realista: sem placa de vídeo no container o carro sai sem acabamento e leva 10 a 30 s por quadro.
4. **Ritmo**: cada ideia 3 a 5 s, filme cortado no tempo da narração (alvo da versão completa ≈ 2:15). Narração aprovada antes de animar; cada tela entra 0,12 s antes da fala.

## Estrutura de um plano
Para cada plano, decupar: tempo na narração, fala, imagem (o que se vê), câmera (posição, uma fase de movimento), texto na tela (curto), rodapé jurídico, fonte (take IA, motion, 3D gráfico).
- Um assunto por plano. Letreiros grandes, legíveis, compondo a cena em posições variadas; nunca fixos sempre à esquerda; nunca rótulo pequeno de detalhe.
- Câmera contínua dentro do bloco; nada parado.
- Sequência de gráficos: entram um por vez, os anteriores ficam na tela. Exceção: quando a ideia é a distribuição inteira (ex.: "quem assina"), tudo aparece junto, num movimento só.
- Não mudar cena já aprovada ao mexer em outra (ex.: o tablet escuro do Valor).

## Pessoas (Cauã, Thiago) em take de IA: método que funcionou
1. **Quadros-chave no Nano Banana Pro 4K** (Magnific `imagen-nano-banana-2`, 150 créditos por imagem) com a foto real + a placa do estúdio vazio como referências. Nunca recortar a foto e colar no fundo: reprovado como "qualidade horrível".
2. Prompt base do Cauã: `claude/gox-personagem-base-cauan.md`. Thiago: pele fresca, poucas rugas (ele reclamou de "muita ruga").
3. **Ação de entrada, não pose**: Cauã começa no escuro, o spot acende, cruza os braços e termina sorrindo. Thiago entra andando do fundo ajustando o blazer, para, levanta o olhar e sorri.
4. **Seedance 2.0** (`bytedance-seedance-pro-2.0`) com quadro inicial e final limpos, sem o X. 4K = 1.400 créditos por segundo; 1080p = metade. Conferir o rosto quadro a quadro.
5. **X vazado na pós**: composto quadro a quadro atrás da pessoa com máscara rembg (`takes/postx.py`), na parede, sem tocar no chão, linha fina azul-clara, opacidade ≈ 0,55. A IA deforma o X: nunca gerar o X.
6. Conferir que o contrato de imagem cobre IA antes de publicar.

## Identidade no filme
- Logo: wordmark GOX sem o ícone. Abertura e final com o vídeo das lâminas metálicas (`background_gox.mp4`).
- Estúdio azul-marinho escuro; "clean" quer dizer menos poluição, não estúdio branco.
- Fatiar o carro = holograma do próprio carro, não corte do carro real. Mapa = globo. Loja = modelo 3D do kit V24 ou take de IA fiel a ele.
- Gancho final: planos de investimento um por vez e, depois, a frase de impacto.

## Jurídico
- Rodapé onde houver rentabilidade: prevista, não garantida; sem FGC; risco de crédito.
- Projeção futura leva aviso de estimativa. Matéria paga identificada como "Conteúdo de marca".
- Sem comparação com CDB ou poupança sem decisão do Eduardo. Nunca "garantido", "seguro" ou "sem risco".

## Créditos (regra do projeto)
Antes de qualquer vídeo no Magnific ou no Higgsfield: escopo, duração, resolução e créditos (usar `simulate_cost`), e o OK do Eduardo. Imagens de quadro-chave podem ser geradas e informadas depois.

## Fluxo
Referência de motion aprovada → quadros-chave de cada plano (placa + composição do letreiro) → aprovação → narração (Ines, ElevenLabs v4) → placas de IA → camada de motion no tempo da voz → trilha com a voz sempre acima → render 1080p (H.264) + master → versão curta com as mesmas cenas.

## QA antes de entregar
- Folha de contato a cada 2 s; checar letreiro sobre fundo carregado, colisão com o logo, texto cortado na borda.
- Números contra a fonte (R$ 30 mil → R$ 630; 50 mil → 1.150; 100 mil → 2.500).
- Mesmo nível de acabamento em todos os planos: se um plano parece jogo ou slide, não entrega.
- Arquivo grande para o Mac: a ponte aceita até 30 MB por arquivo; acima disso, entregar pelo chat.