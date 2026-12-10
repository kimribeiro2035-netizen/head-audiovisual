# Future Sound · motor de trilha v4 (motor do plugin de trilha)

> Feito em 04/11/2026 no chat da trilha (vmf). Responde ao contrato de [[future-sound-plugin-trilha-missao]] (`POST /api/trilha/plano`).
> Código no Mac: `Downloads/Future Sound (app)/em-andamento/trilha-no-premiere/v4/`. Prévias para o VMF: `Downloads/Future Sound/Trilhas montadas/Motor v4 - para ouvir (04-11)/`.
> **Status:** testado pela bateria automática e aguardando o ouvido do VMF. Ainda não foi ligado no app.

## O que faz

A trilha segue os momentos do vídeo (`entra`, `para`, `volta`, `sobe`, `pico`, `final`), em vez de só tocar o fim de uma música que cabe (a lição de 30/10).

- **Análise da música** (`analise.py`, com cache por arquivo; a grade do Beat This fica em cache separado):
  - compassos, seções próprias (sem All-In-One) e energia, harmonia e timbre por compasso;
  - eventos:
    - paradas naturais (o golpe some ≥ 15 dB em até 1 s);
    - recomeços, subidas e picos;
    - finais de verdade, de três tipos: parada, acorde final ou "seco no arquivo";
  - emendas aprovadas pela régua do ouvido: harmonia ≥ 0,96; a 1ª e a última batida em volta do corte ≥ 0,85, com croma mais fina; timbre ≥ 0,30; ataques ≤ 40 ms; energia ≤ 2,5 dB; e só em fronteira de seção ou no mesmo ponto de seções iguais;
  - tipo da música: com batida ou cinematográfica (razão do ataque na batida < 1,35).
- **Plano** (`plano.py`):
  - escolhe, para cada momento, um evento da música e liga os momentos por compassos inteiros, com até 2 emendas por trecho e andamento ±3% (busca vetorizada + Viterbi);
  - o ataque de verdade é alinhado ao momento, compensando o desvio da grade;
  - tentativas em ordem:
    1. exato com ±3%;
    2. deslocar pico, sobe ou volta em até 1 batida (vai para as notas);
    3. ±5% (vai para as notas);
    4. pontos de passagem a cada ~25 s, que deixam a música repetir partes em vídeo longo;
    5. tirar o momento menos importante (sobe → pico → para/volta) e avisar.
  - Nunca inventa final (fade não é saída). O final automático adianta para a cauda caber no vídeo.
  - O mesmo golpe usado em dois momentos é evitado quando há alternativa.
  - Entrega até 3 opções diferentes.
- **Saída** (`motor.py`):
  - pedaços em WAV 32-bit float, 48 kHz estéreo, com o andamento já aplicado (rubberband pelo ffmpeg);
  - volume em quadros-chave: trilha 11 LU abaixo da voz nas pausas e 15,5 LU abaixo na fala, pelas palavras da legenda ou pela voz exportada;
  - marcadores "FS · …" e "FS · Emenda";
  - notas para o editor;
  - prévia em MP3 com a voz.
- **Ligação com o app** (`servico.py`): `api_plano(pedido)`, `api_previa({'id'})` e `api_mapa(arquivo)`.

## Campos novos no contrato (acrescentados; nenhum mudou de nome)

Em cada pedaço:
- `camada` (0/1): pedaços colados se alternam entre duas trilhas de áudio no Premiere.
- `cruzamento_ini` e `cruzamento_fim` (s): o pedaço já traz o cruzamento embutido, e `seq_ini`/`seq_fim` incluem essa sobra. O painel só importa e posiciona, sem efeito de transição no Premiere.
  - Música com batida: 12 ms.
  - Música cinematográfica: 1,5 s (régua de 30/10).
- `tipo`: `musica`, `anel` (o som da parada antes do silêncio) ou `cauda` (o golpe final soando).

Na resposta, `notas` de cada plano avisam sobre: andamento acima de 3%, momento deslocado, momento tirado e cauda cortada pelo fim do vídeo.

## Bateria de testes (04/11)

O teste cobriu 22 músicas em 15 situações, num total de **330 casos**, sem nenhum erro de execução. A média foi de 5,4 s por caso na nuvem e o máximo, 100 s (Sweet Disposition com 5 momentos).

As situações testadas:
- vídeo curto: 6 s, 15 s e 30 s sem momentos;
- 30 s com pico, 30 s com palavras e 45 s com "entra";
- 60 s com para/volta/pico e voz, e 90 s com todos os momentos;
- a V6 do dashboard;
- momentos colados e final antes do fim do vídeo;
- vídeo de 300 s, maior que a música;
- para sem volta, volta sem para e dois "entra".

**100% nas conferências de segurança:**
- contrato e pedaços em ordem, com sobreposição só no cruzamento declarado;
- duração dos arquivos e momentos nas bordas;
- silêncio onde para;
- sem estalo, sem clipar e sem fade no final;
- final que chega forte;
- volume e determinismo (mesma entrada, mesma saída: 44/44).

**Pendências medidas:**
- Sem plano em 2 de 330 casos (vídeo de 300 s com músicas curtas).
- Momento tirado para caber em 35 casos, quase todos em situações exigentes com músicas lentas ou com poucas partes (In This Shirt, New Worlds, Chasing Cars).
- Andamento entre 3% e 5% em 25 casos, sempre com aviso.
- Golpe fora do quadro em 3 casos (Imperius e Praesens).
- Harmonia de emenda abaixo de 0,85 em 2 casos (vídeo de 300 s com 7 a 10 emendas).

**Caso-ouro V6:** o motor, sem ajuste, usou as duas paradas da própria In This Shirt (267,0 e 216,3 s), com recomeço em 219,2 s, os mesmos pontos escolhidos à mão. Não fez nenhuma emenda e o andamento ficou em ±2,3%.

## Falta

1. **O VMF ouvir as 8 prévias** e responder: a parada inventada (golpe + corte) vale? Alguma emenda aparece?
2. **No Mac:**
   - conferir se o ffmpeg do app tem o filtro `rubberband`. O do imageio provavelmente não tem; sem ele o motor cai para o librosa, com qualidade pior;
   - medir o tempo do Beat This no M-series (na 1ª vez, por música).
3. **Ligar `servico.py` nas rotas do app.** É trabalho do chat do Future Sound, que também precisa tratar `camada` e os cruzamentos no painel.
4. **Depois:** trilha de duas músicas (como a V6 aprovada, Violin + In This Shirt); stems por intensidade.
