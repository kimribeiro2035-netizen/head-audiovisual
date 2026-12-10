---
tags: [premiere, plugin, trilha, future-sound, montagem, escritorio, som, editor]
criado: 2026-10-21
atualizado: 2026-11-04
fonte: claude-project-vmf
---
# 🎚️ Future Sound no Premiere: montagem automática da trilha (pausado)

> Pedido do Eduardo (21/10/2026, 16:27): "um plugin pra Premiere onde eu escolho a trilha e é feita a montagem dela no vídeo… usa a timeline do Premiere automaticamente adicionando a trilha e trabalhando ela de forma dinâmica e assertiva", e que o funcionário de **som** e o **editor** do Escritório VMF também consigam fazer isso no Premiere. **Pausado às 16:45 a pedido dele** ("pausa essa execução por enquanto, a gente volta com isso depois").

## Visão de 04/11/2026: o plugin completo do Future Sound (para o futuro)

> Eduardo (04/11, 11:25): "NO FUTURO EU QUERO DESENVOLVER UM PLUGIN PRO PREMIERE DO FUTURE SOUND COM TODAS AS FERRAMENTAS E COM UMA NOVA FUNÇÃO DE CRIAÇÃO DE TRILHA. POR EXEMPLO EU ARRASTO A MÚSICA QUE EU QUERO OU SELECIONO A SEQUÊNCIA E AÍ O PLUGIN AJUSTA A TRILHA E REMIXA ELA PRO PROJETO."

- **Escopo:** um painel no Premiere com tudo do Future Sound (remover voz, melhorar voz, baixar vídeo e música, Biblioteca) + **criação de trilha**: arrastar a música escolhida (ou escolher na Biblioteca) ou só selecionar a sequência; o plugin ajusta e remixa a trilha no tamanho e na dinâmica do projeto e põe na timeline.
- **Ainda não começar:** é plano para depois (o painel de trilha continua pausado).
- **O que já existe para isso:** este doc (motor de mapa e montagem, rotas, medições no Premiere), o motor v3 e a 1ª demanda real ([[future-sound-motor-trilha-v2-teste]]), as peças prontas pesquisadas ([[editor-vmf-plano-de-fases-e-trilha-v2]]) e a base técnica do painel do [[vmf-legendas-plugin-premiere]]. O app Future Sound (1.14, com conta local) é o "servidor" que o painel chamaria.
- **Lições que já valem para a criação de trilha** (reprovação de 30/10): a trilha tem que seguir os cues da fala (entra, sobe, para, pico, resolve), não só caber; só faixas instrumentais de origem (sobra de voz da separação reprova); tempos da fala vêm da legenda, não da transcrição.
- **Para vender o plugin:** cabe no plano Premium; depende das mesmas pendências da venda ([[future-sound-venda]]: servidor público, licenças dos modelos). Ao retomar, conferir o formato de plugin atual do Premiere (CEP × UXP).

## O que já existe (não ligado ao app)

Código em `~/Downloads/Future Sound (app)/em-andamento/trilha-no-premiere/` no Mac, fora do app (o Future Sound 1.3.0 não usa ainda):

- **`motor_trilha.py`:** mapa da trilha medido no áudio, com cache. Lê M4A pelo ffmpeg, porque o librosa sozinho não abre M4A. Tempo: 1,6 a 5 s por música.
  - Mede BPM, batidas e o 1º tempo do compasso: fase com mais bumbo e mais troca de acorde, em 4/4.
  - Calcula energia e croma por compasso.
  - Acha os drops: a energia sobe ≥ 3 dB e fica no corpo da música.
  - Marca frases de 4 compassos a partir do drop principal.
  - Acha o fim musical (último compasso cheio) e a cauda.

  | Música | BPM | Drop principal | Fim musical | Cauda |
  |---|---|---|---|---|
  | "07 - trilha" | 123 | 69,9 s | 224,7 s | 16 s |
  | Numina | 144 (pode ser 72) | 107 s | — | — |
  | Nanda Devi | 136 | 26,6 s (compasso incerto) | — | — |

- **`montagem.py`:** escolhe os pedaços da música para o trecho da sequência.
  - Põe o drop principal no momento-chave, que pode ser um marcador ou a agulha.
  - Põe o fim musical no fim do vídeo, ou termina em fade se o editor pedir.
  - Corta só no 1º tempo de compasso, com prioridade para blocos de 4 e harmonia parecida (similaridade de croma e de energia).
  - Repete um trecho quando o vídeo é mais longo que a música.
  - Desliza a música até ½ batida para mais cortes do vídeo caírem na batida: na sequência real, de 6 para 8 a 11 dos 22 cortes.
  - Devolve até 3 opções, cada uma com o motivo.
  - Volume:
    - abaixa 6,5 dB só onde há fala, com rampa de 0,4 s; junta respiros de até 0,9 s, abre 0,25 s antes e segura 0,45 s depois;
    - nível com a trilha 13 dB abaixo da voz (P90 contra a mediana, de 250 Hz a 5 kHz) e até 5 dB abaixo fora da fala;
    - sem fala, o alvo é −20 dBFS RMS;
    - a conferência voz × trilha em janelas de 0,4 s deu mediana de 15 a 20 dB e pior caso de 9 a 12 dB no teste.
- **`premiere.py`:** rotas do Future Sound.
  - `/api/trilha/mapa`.
  - `/api/trilha/plano`: 1,2 s para 52 s de sequência.
  - `/api/trilha/previa`: MP3 só da trilha montada.
  - Fila do escritório: `/api/premiere/pedido` cria o pedido e `/api/premiere/pedido/<id>` devolve o andamento. O painel bate em `/api/premiere/painel` a cada ~1,5 s, pega o próximo pedido e responde em `/api/premiere/resposta/<id>`. É assim que as salas de som e de edição usam o Premiere pelo navegador (Claude no Chrome em 127.0.0.1:8765).

## Medido no Premiere 2026 (26.5.2) do Mac, só lendo

- Volume do clipe (componente "Volume", propriedade "Nível"): valor = 10^((dB − 15)/20). Assim, 0 dB = 0,17782794.
- Transição de áudio pelo QE no Premiere em português: `qe.project.getAudioTransitionByName('Potência constante')`. O nome em inglês ("Constant Power") devolve um objeto vazio.
- A ponte de desenvolvimento do VMF Legendas está ativa: arquivos `*.cmd.json` em `~/Downloads/VMF Legendas/dev` rodam ExtendScript no Premiere aberto e devolvem `*.out.json`. Serve para testar as funções novas sem mexer no painel do Legendas.
- Sequência aberta no teste: "Sequência aninhada 19" (projeto th, 52,6 s, fala em A1 e A2 da IMG_9090, sem trilha e sem marcadores).

## Plano para retomar

1. **Painel CEP `com.vmf.futuresound`** (mesma base do VMF Legendas: CEP + ExtendScript, Node para falar com o Future Sound sem CORS).
   - Lista a biblioteca, com o instrumental como padrão, e toca a prévia.
   - Opções:
     - trecho: sequência inteira ou In/Out;
     - momento-chave: nenhum, agulha ou marcador;
     - começo: automático, do começo da música ou já no drop;
     - final: com a música ou em fade;
     - abaixar na fala: as trilhas de voz são exportadas pelo próprio Premiere em WAV, como no Legendas;
     - volume, marcadores (drop e cortes; compassos opcional) e trilha de destino.
   - Mostra as 3 opções com veredito: erro do drop, similaridade do corte, cortes na batida, voz × trilha.
   - Botões **Aplicar na timeline**, **Outra opção** e **Desfazer** (pela pilha de desfazer, como no Legendas).
2. **ExtendScript**:
   - importar no bin "Future Sound";
   - criar a trilha de áudio pelo QE `addTracks`, ainda não testado para áudio;
   - pôr cada pedaço com `setInPoint`/`setOutPoint` e `overwriteClip`, e dar nome "FS · …" aos clipes;
   - transição "Potência constante" nos cortes;
   - quadros-chave de volume em tempo de mídia (inPoint + tempo da sequência − start);
   - marcadores "FS · Drop", "FS · Corte" e "FS · Fim";
   - aplicar de novo substitui o que o plugin pôs antes.
3. **Escritório:** criar a skill `design-de-som`, que está "a fazer" no escritório, para as salas de som e de edição usarem a fila do Premiere. Atualizar o quadro de ferramentas no [[00-escritorio-vmf]].
4. **Teste no Premiere real:** precisa do ok do Eduardo para criar uma cópia da sequência ("FS teste (pode apagar)"). Ele pausou antes de responder.

## Relacionadas
- [[vmf-ferramentas-remover-voz-e-baixar-video]] (Future Sound)
- [[future-sound-venda]] (planos, conta e o que falta para vender)
- [[future-sound-motor-trilha-v2-teste]] (motor v3 e a 1ª demanda real)
- [[editor-vmf-plano-de-fases-e-trilha-v2]] (peças prontas para o motor de trilha)
- [[vmf-legendas-plugin-premiere]] (base técnica do painel)
- [[modelo-de-trilha-motion-e-conteudo]] (regras de montagem e mixagem aprovadas)
- [[00-escritorio-vmf]]
