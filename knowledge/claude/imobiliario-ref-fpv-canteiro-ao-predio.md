# Imobiliário · referência "FPV do canteiro ao prédio pronto" (03/12/2026)

O Luiz mandou esta referência em 03/12, às 18h58, para a Agência Imobiliária do VMF. É um vídeo de 5,8 s, em 720×1280 e 30 qps, com a marca d'água @umutcancelikis. Serve só como referência: a marca, as pessoas e o prédio dele não entram no nosso vídeo.

## O que acontece (medido por fluxo óptico, a cada 0,5 s)
| Tempo | Câmera | O que se vê |
|---|---|---|
| 0 a 1 s | Drone FPV a cerca de 1 m do chão, avançando devagar e começando a girar | Três operários de colete amarelo e capacete, braços cruzados, na frente do tapume. Ao fundo, os pilares da obra. |
| 1 a 2,5 s | Acelera muito: avança, sobe e gira (o rolamento chega ao máximo) | Passa por cima dos operários. Os andares se montam e começa a explosão de poeira. |
| 2,5 a 3,5 s | Continua subindo rente a um pilar e desacelera | A poeira toma o quadro. |
| 3,5 a 4 s | Quase parada | A poeira cobre a lente inteira. É a transição. |
| 4 a 5 s | Sai da poeira avançando e subindo | O prédio pronto aparece, com fachada de vidro azul refletindo o céu. |
| 5 a 5,8 s | Recua e inclina um pouco para baixo | Os painéis de vidro voam e se encaixam na fachada, e a câmera assenta. |

- **Lente:** grande-angular com olho de peixe, cerca de 14 mm.
- **Luz:** fim de tarde, com nuvens espalhadas, e a cor não muda durante o take.
- **A ideia:** um take só, sem corte aparente. A poeira faz a passagem da obra para o prédio pronto, e o vidro se encaixando é o momento de arremate.

## Receita do núcleo
É um **híbrido das receitas A e C** do `claude/imobiliario-metodo-video-ia.md`:
- da C, a obra real que vira o prédio pronto;
- da A, as peças se montando;
- e entra uma **lente de poeira** como transição.
O último quadro tem de bater com a foto ou o render do prédio pronto. É a mesma lógica do "Car From Sky": a foto do lugar é o último quadro.

## Entradas
- **@Image1:** foto da obra no estado atual, com a estrutura de concreto e o tapume, tirada do ângulo de início.
- **@Image2:** render ou foto do prédio pronto, no mesmo ângulo do fim.
- **@Image3 (opcional):** a equipe da construtora, de colete e capacete. Só pessoas reais, com autorização.

## Prompt de partida (Seedance 2.5, 9:16, 6 s)
```
Single continuous FPV drone take, fisheye 14mm lens, no cuts.
0s-1s: Low FPV flight one meter above wet paving, pushing forward toward three construction workers in yellow hi-vis vests and white helmets, arms crossed, in front of the site hoarding of @Image1. Slight clockwise roll begins.
1s-2.5s: The drone accelerates over the workers' heads and climbs the bare concrete structure of @Image1; as it rises the floors assemble upward, slabs and columns locking into place, construction dust bursting outward.
2.5s-3.5s: The camera keeps climbing along one concrete column, a thick wall of dust fills the frame.
3.5s-4s: Dust fully covers the lens.
4s-5s: The drone bursts out of the dust in front of the finished building of @Image2: blue reflective glass curtain wall, glass panels flying in and locking into the frame.
5s-6s: The drone eases back and tilts down slightly. Last frame: the finished building exactly as in @Image2.
Lighting: soft late-afternoon sun, scattered clouds, consistent color through the whole take.
Physics: dust drifts and settles, glass panels land with a short settle, no bounce.
Audio: FPV drone whoosh, deep concrete rumble, glass panels clicking into place. No music.
No text, no logos.
```

## Antes de gerar
- Simular o custo e esperar o sim do Luiz. Fazer um teste em 720p, e o 1080p só sai depois do take aprovado.
- Pela tabela de 25/11, o Seedance 2.5 em 720p custa 440 créditos por segundo, então 6 s dão cerca de 2.640 créditos. O valor tem de ser simulado de novo antes de gerar.
- Medir o take gerado com a skill `auditar-corte-e-geracao` e comparar com a tabela acima.
