# MISSÃO · Future Sound no Premiere: plugin de trilha

> Criada em 04/11/2026 (chat do Future Sound). Dono: VMF. Pedido: "o foco agora é o plugin de trilha"; "então desenvolve o painel".
> Visão: [[future-sound-trilha-no-premiere]] (seção "Visão de 04/11"). Testes de trilha até aqui: [[future-sound-motor-trilha-v2-teste]] e `Downloads/Future Sound/Trilhas montadas/CRIATIVO dashboard V6 (31-10)/LEIA-ME_trilha.md`. Motor novo: [[future-sound-motor-trilha-v4]].

## Situação (04/11/2026, 15:00)
- **Painel 0.1.1 dentro do app Future Sound 1.17.0** (o app se atualizou sozinho às 14:54). Ainda **não instalado no Premiere**: falta o VMF rodar o instalador e abrir um projeto de teste.
- **0.1.1 (pedido das 14:40: "na parte de lê a sequência ela também pode fazer a análise e fazer os marcadores; também pode ser feito o marcador de fim e início de trilha manualmente"):**
  - **Analisar a sequência e marcar:** sugere os momentos pela fala (legenda do VMF Legendas) e pelos cortes, e cria os marcadores na sequência com o comentário "Future Sound · sugestão":
    - início = começo do trecho;
    - pico = começo da frase depois do maior respiro (≥ 1 s) entre 55% e 92% do trecho, encostado no corte mais perto (até 0,6 s);
    - para/volta = o maior respiro de 1,5 a 6 s entre 12% do trecho e 6 s antes do pico;
    - fim = última palavra (sem legenda: fim do trecho).
    Só sugere o tipo que ainda não foi marcado. Analisar de novo troca só as sugestões que não foram mexidas; trocar o tipo de uma sugestão a transforma em momento ("Future Sound · momento").
  - **Na agulha: Início / Pico / Fim:** cria o marcador "♪ início", "♪ pico" ou "♪ fim" onde está a agulha. Início e fim são um só: marcar de novo move.
  - Marcador escrito à mão: a primeira palavra depois do ♪ vale (início/entra/começa, para/pausa, volta, sobe, pico/drop, fim/final/golpe).
  - O × apaga da sequência o marcador criado pelo painel. O marcador do editor só é ignorado.
  - Cores do marcador no Premiere: início azul, para vermelho, volta verde, sobe laranja, pico amarelo, fim roxo.
  - `host.jsx`: `FS_marcar` (cria; com `trocarSugestoes` tira as sugestões antigas) e `FS_momento` (renomeia ou tira só marcador do painel).
  - **Motor de base com início:** o `premiere.py` monta da marca de início em diante e devolve no tempo do trecho, então a trilha nunca entra antes do início. Se o pico pedir, ainda pode entrar depois; a opção avisa.
- Instalar: `Downloads › Future Sound (app) › Painel do Premiere › instalar_mac.command`. Ele:
  - copia para `~/Library/Application Support/Adobe/CEP/extensions/com.vmf.futuresound`;
  - liga o PlayerDebugMode como o VMF Legendas e tira a quarentena;
  - cria a ponte de teste `Downloads/Future Sound (app)/premiere-dev`.
  Depois: Premiere › Janela › Extensões (legado) › Future Sound · Trilha. Uma vez instalado, o painel se atualiza junto com o app.
- **Testado no modo demonstração** (navegador, sequência simulada do V6, Future Sound de verdade):
  - analisar → 5 sugestões; Início na agulha; trocar tipo; tirar; analisar de novo (só 2 trocadas);
  - montar → opções → prévia → aplicar em pedaços e em "Um arquivo só" → desfazer.
  Sem erro de página, sem rolagem lateral em 300, 420 e 980 px.
- **A confirmar no Premiere:**
  - criar a trilha de áudio nova pelo QE (`addTracks`);
  - In/Out da música (`setInPoint`), `overwriteClip` na trilha de áudio e quadros-chave de volume;
  - marcadores: `createMarker`, `deleteMarker`, `setColorByIndex`.
- **Motor v4** (chat da trilha) testado em 330 casos, esperando o ouvido do VMF. Ligar no app é com este chat. O painel ainda precisa tratar `camada` (duas trilhas alternadas) e os cruzamentos embutidos.
- **Apresentação com funções e tutorial** (atualizada para 0.1.1): https://claude.ai/artifact/49iGqaxPpBjEwMToKQo3LP

## Divisão do trabalho (dois chats, um contrato)

| Parte | Quem | O quê |
|---|---|---|
| **Painel no Premiere** (`com.vmf.futuresound`) | chat do Future Sound | Painel CEP com o visual do Future Sound: lê e analisa a sequência (duração, In/Out, agulha, marcadores, cortes, fala), cria os marcadores de momento, escolhe a música (Biblioteca do Future Sound ou arquivo arrastado), pede a montagem, toca a prévia e **aplica na timeline em pedaços editáveis** (faixa nova, pedaços, volume em quadros-chave, marcadores "FS · …"), com Desfazer. Instalação, atualização, conta/plano. |
| **Motor da trilha** (a qualidade da música) | chat da trilha (vmf) | Transformar o processo manual do V6 (paradas, pico, golpe final na última palavra, andamento ±3%, emendas invisíveis, final real, nunca fade, sem voz embaixo da fala) num motor automático que responde ao contrato abaixo. |

Enquanto o motor novo não é ligado, o painel usa o **motor de base** (o de 21/10: `motor_trilha.py` + `montagem.py` + `premiere.py`), dentro do app Future Sound. O motor novo entra no lugar dele sem mudar o painel.

**Regras:** cada chat só mexe na sua parte. O painel não decide nada de música; o motor não mexe no Premiere. Teste no Premiere só numa sequência/projeto de teste aprovado pelo VMF.

## Contrato

### Rota: `POST http://127.0.0.1:8765/api/trilha/plano` (app Future Sound)
Pedido (o painel manda, com `Content-Type: application/json`):
```json
{
  "faixa": "id da Biblioteca", "versao": "instrumental",
  "arquivo": "/caminho/da/musica.wav (opcional: música fora da Biblioteca)",
  "seq": {
    "duracao": 168.52, "inicio": 0.0,
    "chave": 140.6,
    "cortes": [3.2, 7.9],
    "momentos": [{"t": 0.0, "tipo": "entra"}, {"t": 38.28, "tipo": "para", "nome": "dashboard"}, {"t": 41.1, "tipo": "volta"}, {"t": 140.6, "tipo": "pico"}, {"t": 167.0, "tipo": "final"}],
    "palavras": [{"w": "com", "s": 166.6, "e": 166.8}, {"w": "você", "s": 166.8, "e": 167.0}]
  },
  "voz": "/caminho/voz.wav (fala exportada pelo próprio Premiere, só as trilhas de voz)",
  "opcoes": {"comeco": "auto", "abaixar_na_fala": true, "ganho_db": null},
  "n_opcoes": 3
}
```
- Tempos em segundos **do trecho** (0 = In da sequência ou o início).
- `tipo` dos momentos: `entra` (início da trilha), `para`, `volta`, `sobe`, `pico`, `final` (fim da trilha). Vêm dos marcadores do Premiere (os da análise, os da agulha ou os escritos à mão; só "♪" vira `pico`).
- `palavras`: da legenda (VMF Legendas), quando a sequência tem; são os tempos certos da fala (lição de 30/10).

Resposta (o motor devolve):
```json
{
  "faixa": {"id": "...", "titulo": "...", "artista": "...", "versao": "instrumental", "arquivo": "/caminho"},
  "duracao": 168.52,
  "planos": [{
    "id": "a1b2c3", "motivo": "frase curta do porquê", "pontuacao": 1.2,
    "pedacos": [{"musica_ini": 113.7, "musica_fim": 152.6, "seq_ini": 0.0, "seq_fim": 38.27, "andamento": 1.017, "arquivo": "/caminho/pedaco_01.wav"}],
    "volume": {"ganho_db": -11, "pontos": [[0, -11], [38.2, -11]], "motivo": "..."},
    "marcadores": [{"t": 38.28, "nome": "FS · Para"}, {"t": 167.0, "nome": "FS · Final"}],
    "cortes": [{"seq": 38.27, "similaridade": 0.99}],
    "notas": ["texto curto para o editor"]
  }]
}
```
- `andamento` (opcional, 1 = original) e `arquivo` (opcional): quando o motor estica ou encolhe o tempo, ele mesmo grava o pedaço pronto em WAV e manda o caminho; o painel só importa e posiciona. Sem `arquivo`, o painel usa o arquivo da faixa com In/Out = `musica_ini`/`musica_fim`.
- Campos que o painel já lê para os selos (quando existem): `drop_seq` e `erro_drop` (pico no momento: |erro| < 0,15 s), `final` ("natural" ou "fade"), `fim_musical_seq`, `sincronia` (`na_batida` de `cortes`), `volume.confere.mediana_db`, `volume.fala`.
- Campos do v4 a tratar no painel: `camada` (0/1), `cruzamento_ini`/`cruzamento_fim`, `tipo` do pedaço (`musica`, `anel`, `cauda`).
- Também existem `POST /api/trilha/previa` (MP3 do plano para ouvir no painel), `POST /api/trilha/aplicar` (o que vai para a timeline: `modo` "pedacos" ou "arquivo"), `GET /api/trilha/estado` e `GET /api/trilha/mapa/<faixa>/<versao>` (BPM, compassos, drops, fim musical).
- Campos novos podem ser acrescentados; os de cima não mudam de nome.

## Fases do painel
1. **0.1 / 0.1.1 (feito, falta o teste no Premiere):**
   - painel instalado, lê e analisa a sequência, marca os momentos (análise e agulha) e escolhe a música;
   - montar → até 3 opções + prévia;
   - aplicar em pedaços ou num arquivo só, com volume e marcadores; desfazer. Motor de base.
2. **0.2:** ligar o motor v4 (com `camada` e cruzamentos); exportar a voz pelo Premiere para o volume.
3. **0.3:** A/B entre opções no próprio painel; trilha de duas músicas.
4. Depois: stems (bateria/baixo/harmonia) por intensidade, SFX nos cortes (a aba Efeitos já mede o impacto de cada som: [[future-sound-efeitos-sonoros]]), plano Premium, logo nova ([[future-sound-logo-missao]]).

## Texto para colar no chat da trilha
> Leia `claude/future-sound-plugin-trilha-missao.md`. O painel do Premiere está sendo feito no chat do Future Sound. Sua parte é o **motor da trilha**: transformar o processo manual que fizemos no CRIATIVO dashboard V6 (paradas, pico, golpe final na última palavra, andamento ±3%, emendas invisíveis, final real, nunca fade, sem voz embaixo da fala) num motor automático que responde exatamente ao contrato da missão (`/api/trilha/plano`). Não mexa no painel nem no Premiere. Comece me mostrando o V6 refeito pelo motor, sem ajuste manual, comparado com a versão que eu aprovei.
