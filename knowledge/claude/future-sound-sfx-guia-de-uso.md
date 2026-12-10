---
tags: [sfx, efeitos-sonoros, sound-design, motion, edicao, overtone, future-sound, guia]
criado: 2026-11-04
fonte: chat do Future Sound (pesquisa)
---
# Guia de uso de SFX da VMF (v1, 04/11/2026)

> Pedido do Eduardo (04/11, 20:00): as marcações automáticas da aba Efeitos "não podem ser utilizadas como padrão, tem que ver a usabilidade de cada um"; fazer uma pesquisa "para entender para que serve cada tipo de efeito dentro do que a gente está executando agora".
> Este guia junta a pesquisa (fontes no fim) com as regras que o Eduardo já aprovou ([[modelo-de-trilha-motion-e-conteudo]], [[gox-institucional-16x9-sistema-de-motion]]). As marcações do app partem daqui, mas **só valem depois de conferidas no ouvido**.

## 1. Regras gerais
- **O efeito é pontuação, não protagonista.** Ordem de importância: voz → efeito de destaque → música. Efeito não pode pedir atenção maior que a mensagem.
- **Kit pequeno por vídeo.**
  - Um curso de motion propõe um kit de quatro: um whoosh de transição, um impacto, um tique de destaque e, se precisar, um riser. Num exercício curto, usa de 3 a 5 acentos no total.
  - Vários elementos que se mexem juntos pedem um som só.
  - É o que o kit do projeto no Future Sound organiza.
- **Só onde algo muda de estado:** troca de cena, revelação, impacto, palavra-chave. Som em todo movimento cansa. O teste é tirar o som: se a peça funciona sem ele, ele sai.
- **Um espaço só.** Tudo seco ou tudo com pouca sala. Não misturar impacto enorme com eco e clique seco, nem efeito "de desenho" com estrondo de cinema (a não ser de propósito).
- **Não repetir o mesmo arquivo em seguida.** Variar o som, a altura ou o tamanho. Guardar o som maior para o maior movimento.
- **Silêncio é efeito.** Antes do impacto final, tirar quase tudo por uma batida faz o impacto parecer maior. No modelo de trilha da VMF, a parada da música ganha um som que sobe até a volta, um whoosh e um impacto grave na volta. Sem isso, a parada parece um buraco.

## 2. Posição: onde o som cai
| Efeito | O ponto que manda | Regra |
|---|---|---|
| Whoosh | O momento mais rápido do movimento, ou o meio do corte | Começa um pouco antes do movimento e o pico cai no ponto mais rápido. Ajustar quadro a quadro e assistir em velocidade normal. Numa transição de 0,5 s, o whoosh ocupa uns 400 a 500 ms. |
| Riser | O impacto, o drop ou a revelação | A crista cai **exatamente** no alvo, nem antes nem depois. Corte o começo do riser para caber, nunca o fim. |
| Impacto (hit) | O quadro do contato ou da chegada | O ataque do som no quadro em que o objeto para, encaixa ou aparece. |
| Descida (downer) | Logo depois do impacto | Tira a energia depois do pico. |
| Carro passando | O quadro em que o carro está mais perto da câmera | O pico do som nesse quadro; o estéreo acompanha o lado em que o carro entra e sai. |
| Clique e interface | O quadro do toque ou do botão | Curto e seco, um por ação. |
| Obturador e flash | O quadro do branco ou da foto | Para fotos em sequência e cortes "tipo foto". |

**No Future Sound:** cada efeito tocado mostra **"impacto em … s"**, o ponto mais forte do som. Para o impacto cair no corte em `T`, o clipe começa em `T − impacto`. Isso vale para riser, hit e whoosh e evita contar a cauda.

## 3. Nível
- **Regras aprovadas da VMF** ([[modelo-de-trilha-motion-e-conteudo]]):
  - a voz fica em −18 dBFS RMS e a saída em −14 LUFS;
  - os efeitos têm ganho próprio e descem 4 dB onde há fala;
  - o som da logo animada fica 7 dB abaixo do original, para não brigar com a última fala;
  - efeito tocando não puxa a música para baixo.
- **Referência de fora:** whoosh entre 12 e 18 dB abaixo da referência de diálogo. Corte grave abaixo de 80–100 Hz no whoosh, para não embolar com a trilha.
- **Não pôr whoosh longo nem impacto alto em cima de palavra importante.** Encaixar nos respiros da fala e da música.
- **Alguns MP3 do Overtone passam de 0 dB no pico** (o app mostra "pico +2 dB", por exemplo). Baixe o clipe antes de somar camadas.

## 4. Por situação: o que a VMF está fazendo agora
| Situação | O que usar (pastas do Overtone) | Como posicionar | Cuidado |
|---|---|---|---|
| **Letreiro / palavra-chave entrando** (tipografia do institucional, palavras dos reels) | Whips (0,3 s), Sweeteners, Crystal (brilho), clique solto curto | O ataque no quadro em que a palavra assenta; palavra grande pode ganhar um whip + um toque | Um som por palavra-chave, não por letra. A regra da VMF é palavra-chave, não legenda: som em cada palavra da fala vira ruído |
| **Número subindo / odômetro / dashboard** ("2017 → 2025", contadores) | Clicks & Buttons › Sequence (tique-tique), engrenagens pequenas | O tique acompanha a troca de número; termina com um toque ou impacto leve no valor final | Sequência longa cansa; cortar no valor final |
| **Transição de motion** (forma que cresce, troca de bloco, mergulho no X) | Whooshes › Shorts e Epics, Transitions, Downer | O pico no ponto mais rápido da troca; no institucional, a transição só entra entre blocos, na pausa de 1,0 s da narração | Não pôr whoosh em troca de cena sem nada se mexendo; o tamanho do som segue o tamanho do movimento |
| **Montagem rápida / cortes no ritmo** | Fast Cuts, Glitches curtos, Whips | Na batida da trilha | Fast Cuts são sequências (~7,7 s): usar um trecho |
| **Câmera que anda** (3D da loja, carro girando, drone, push-in) | Whooshes › Long, Slow Motion, Windshields; Cameras › Lenses Zoom para aproximação | O pico na maior velocidade da câmera (a VMF já mede isso com o fluxo óptico do `camflow.py`); sobe no avanço, desce no recuo | Câmera contínua e suave pede som suave; nada de whoosh forte em movimento lento |
| **Interface / app / site na tela** | Clicks & Buttons (solto), Cameras › Digital, glitch de interface curto | Um clique por toque ou troca de tela | Interface pede som rápido, claro e consistente: o mesmo tipo de clique em todo o vídeo. No institucional, os cards de interface foram reprovados |
| **Revelação de logo / CTA / valor** | Risers (Short Risers de 1–2 s para social) → Deep Impacts, Epic Hits ou Bass Drops; Sweeteners/Crystal para o brilho; Downer depois | A crista do riser cai no impacto; a camada grave fica embaixo do impacto principal | O maior impacto fica para o fim; logo animada 7 dB abaixo do original |
| **Carro** (o produto da GO-X: passagem, frota chegando, pouso) | Cinematic Elements › Cars (passagem), Foley › Inside Transport (interior), Bass Drops no pouso | O pico da passagem no quadro em que o carro está mais perto | O som do carro tem que combinar com o carro (esportivo agudo, SUV mais grave, elétrico quase sem motor) |
| **Foto / momento capturado** | Cameras › Shutters, Shutter Vintage, Flash, Flashbulb, Shutter Sequences | No branco do flash ou na troca de foto | Combinar com o visual (flash de verdade na imagem) |
| **Tecnologia / erro / retrô** | Glitches, Retro (VHS, fita, filme) | Na falha visual | Vira clichê rápido: só onde a imagem tem falha |
| **Parada da música** (o "buraco" antes da frase importante) | Short Risers ou Sub Risers subindo até a volta + whoosh + Bass Drop / Sub na volta | O riser termina na volta da música | É a regra aprovada da VMF; sem preenchimento a parada parece erro |
| **Cena real com lugar** (loja, rua, estrada) | Foley › City, Public Places, Roomtones, Wind & Air, Nature | Bem baixo, por baixo de tudo, a cena inteira | Só quando a imagem é real; no estúdio do institucional não entra |
| **Tensão sem música** | Drones | Por baixo, contínuo | A VMF quase sempre tem trilha; drone fica para exceção |
| **Ações físicas na tela** | Foley › Footsteps, Movement, Routine, Cooking, People; Cinematic › Gym, Stone, Water, Fire | No quadro da ação | Só quando a ação aparece |

## 5. Por pasta do Overtone (3.313 sons)
A duração é a mediana do arquivo e **inclui a cauda**. Por isso o ponto que vale é o "impacto em …", não a duração.

| Pasta | Sons | Mediana | O que é | Uso principal na VMF |
|---|---|---|---|---|
| Risers | 219 | 4–9 s | Sobe em altura e intensidade até um pico (tonal, distorcido, épico, sub, curto, longo) | Antes de revelação, drop e volta da música. O riser tonal precisa combinar com o tom da trilha; o de ruído não tem esse problema |
| Hits › Deep Impacts, Epic Hits, Sub | 53 | 6–7 s | Impacto forte com cauda | Logo, valor, chegada |
| Hits › Sweeteners | 17 | 1,9 s | Camada que engrossa outro som | Acento de palavra, reforço de impacto |
| Hits › Crystal | 15 | 3,9 s | Brilho, "gleam" | Brilho em logo, carro, palavra |
| Hits › Downer | 4 | 5,4 s | Descida depois do pico | Depois do impacto |
| Hits › Swell | 3 | 9,8 s | Cresce devagar (pratos/cordas) | Abertura dramática |
| Hits › Clickers | 4 | 4,1 s | Sequência de cliques fortes | Ritmo, contador |
| Whooshes › Whips | 31 | 0,3 s | Chicote de ar curtíssimo | Letreiro, whip pan, corte seco |
| Whooshes › Shorts | 81 | 2,8 s | Whoosh curto (com cauda) | Transição, objeto passando |
| Whooshes › Epics, Windshields | 43 | 4,5–5,6 s | Whoosh grande, com peso | Transição grande, câmera |
| Whooshes › Long, Slow Motion | 23 | 7,7–8,6 s | Whoosh lento | Câmera lenta, revelação longa |
| Whooshes › Shutter | 2 | 2,3 s | Whoosh com obturador | Transição "foto" |
| Fast Cuts | 23 | 7,7 s | Sequências de cortes rápidos | Montagem no ritmo (usar um trecho) |
| Transitions | 10 | 5,5 s | Transições prontas | Troca de bloco |
| Bass Drops | 19 | 3,9 s | Queda grave / impacto sub | Volta da música, pouso, logo |
| Cameras › Shutters, Vintage, Sequences | 165 | 0,4–2,4 s | Obturador | Foto, troca de foto |
| Cameras › Flash, Flashbulb, Flash Loading | 33 | 2,7–3,7 s | Flash (Loading = carga antes do flash) | Branco de flash |
| Cameras › Digital | 22 | 1,0 s | Bipes e cliques de câmera digital | Interface, foto |
| Cameras › Lenses Zoom | 11 | 1,2 s | Motor de zoom | Aproximação, push-in |
| Clicks & Buttons | 87 | 0,5 s (soltos) / 2,0 s (sequências) | Botões, teclas, engrenagens | Interface, contador |
| Retro | 30 | 0,8–2,5 s | Filme, fita, atrito | Retrô, rebobinar |
| Glitches | 159 | 1,2 s | Falha digital | Tecnologia, erro, corte rápido |
| Timelapses | 29 | 14 s | Camas para timelapse | Timelapse, aceleração |
| Breathes | 7 | 3,3 s | Respiração | Tensão humana (raro) |
| Drones | 325 | 11–83 s | Camas contínuas | Tensão sem música (raro) |
| Foley (15 subpastas) | 1.423 | 4–40 s | Lugar e ação reais | Cena real: lugar baixo por baixo; ação no quadro |
| Cinematic Elements › Cars | 89 | 7,8 s | Carros passando, transições de carro | GO-X: passagem, chegada |
| Cinematic Elements › Fire, Water, Stone, Gym | 386 | 4–7 s | Elementos de cinema | Ação ou transição temática |

## 6. O que só o ouvido resolve
- Se o riser **tonal** combina com o tom da trilha (o app mostra o tom da música na Biblioteca).
- Se o som tem **peso demais** para um gesto pequeno, o que dá a impressão de um peso falso.
- Se a **cauda** invade a próxima fala ou batida.
- Se o som "parece barato" no fone ou no celular: agudo que fura no fone, grave embolado no alto-falante do celular.
- Se o som combina com o resto do kit (mesmo espaço, mesma família).

## 7. Como conferir no app (1.20.0)
- As marcações automáticas aparecem como **sugestão** (borda tracejada).
- Ao ouvir um som, clicar no uso **confirma** ("conferido no ouvido", borda cheia). Clicar de novo tira. "Não serve" descarta todas as sugestões daquele som.
- A lateral mostra quantos sons de cada uso já foram conferidos, e o filtro **Só conferidos** deixa só os aprovados. É deles que os kits dos projetos devem sair.
- Cada uso mostra **como usar** (a regra deste guia) no topo da lista.

## Fontes
- [Sonilo · Whoosh sound effect guide](https://sonilo.com/ai-music/whoosh-sound-effect-guide)
- [Pixflow · Cinematic whoosh sound effects](https://pixflow.net/blog/cinematic-whoosh-sound-effects/)
- [Cursa · Audio and final rhythm: using sound to support motion](https://cursa.app/en/page/audio-and-final-rhythm-using-sound-to-support-motion)
- [Film Editing Pro · A video editor's guide to sound design](https://www.filmeditingpro.com/a-video-editors-guide-to-sound-design/)
- [Morphic · Sound effects glossary](https://morphic.com/resources/how-to/sound-effects-glossary)
- [Morphic · Riser](https://morphic.com/ai-glossary/riser)
- [Violet Recording · Sound design for trailers](https://violetrecording.com/sound-design-for-trailers/)
- [Motion Array · Transition sound effects](https://motionarray.com/learn/royalty-free-music/transition-sound-effects/)
- [SFX Engine · Car driving by sound effect](https://sfxengine.com/blog/car-driving-by-sound-effect)
- [Ocular Sounds · What makes interface audio feel modern](https://ocularsounds.com/blogs/sound-design-tips-tricks/what-makes-interface-audio-feel-modern)
- Regras internas: [[modelo-de-trilha-motion-e-conteudo]], [[gox-institucional-16x9-sistema-de-motion]], [[future-sound-efeitos-sonoros]].

Os números de fora (por exemplo, 12 a 18 dB abaixo do diálogo e 400 a 500 ms numa transição de 0,5 s) são referências de guias de mercado, não regra fixa. As regras aprovadas da VMF vencem.
