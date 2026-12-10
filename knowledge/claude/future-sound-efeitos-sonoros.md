---
tags: [future-sound, sfx, efeitos-sonoros, overtone, biblioteca, som, editor, onda, api, kits, usos]
criado: 2026-11-04
fonte: chat do Future Sound
---
# Future Sound 1.16.0 · aba Efeitos (SFX)

> Pedido do Eduardo (04/11/2026, 12:36): baixar o pack Overtone (área de membros do Leo Silvestre), subir no Drive e organizar no Future Sound "esses SFX reproduzíveis".

## O que foi feito
- **Download:** Biblioteca completa do Overtone (2,77 GB, 3.313 MP3, 15 categorias) em `~/Downloads/biblioteca-completa.zip`.
- **No Mac:** extraído em `~/Downloads/Future Sound/Efeitos sonoros/Overtone/<categoria>/<subcategoria>/` (estrutura original do pack). Conferido arquivo a arquivo contra o zip.
- **No app (1.16.0):** aba nova **Efeitos** (6ª aba, grátis como a Biblioteca). Lista por pack › categoria › subcategoria com contagem, Favoritos, busca por nome, filtro de duração (≤ 2 s, 2–10 s, 10 s +), ordenar por categoria, nome ou duração. Clicar toca na hora; ↑ ↓ passa e toca o próximo, Espaço pausa, F favorita. Botões: favoritar, Mostrar no Finder (para arrastar ao Premiere) e baixar.
- **Drive:** pasta "Overtone SFX" criada (https://drive.google.com/drive/folders/12qUVcA_jbBdH5XahqW3cJbPbh3zFT13o). O Mac não tem o Google Drive para desktop e o envio pelo navegador por Claude é limitado a 10 MB por vez, então a subida dos 2,6 GB é arrastando a pasta `Overtone` para a pasta do Drive.

## Técnico
- `efeitos.py` (blueprint Flask): `GET /api/efeitos`, `GET /efeito/<id>` (tocar), `GET /baixar/efeito/<id>`, `POST /api/efeito/<id>/favorito`. Registrado no `servidor.py` antes do premiere.
- Índice com a duração: `Efeitos sonoros/.indice.json` (tamanho + data + duração por arquivo); som novo é medido em segundo plano pelo ffmpeg. Favoritos em `Efeitos sonoros/.favoritos.json`.
- Nomes bonitos: tira o número da categoria e o prefixo `OVERTONE_` (ex.: `OVERTONE_EPIC_RISER_2` → "Epic Riser 2").
- **Pack novo:** descompactar dentro de `Efeitos sonoros` (uma pasta por pack, categorias dentro). Entra sozinho na aba.
- Backups: `servidor.py.bak-1.15.0`, `web/index.html.bak-1.15.0`.
- Licença: o Overtone é pack comprado pelo Eduardo; vale para uso nos vídeos dele. Para o Future Sound vendido, os SFX não vão junto (cada usuário põe os próprios packs).

## 1.17.0 · o gráfico do efeito (04/11, 14:44, chat do Future Sound)
> Pedido: "na hora que eu reproduzo, ver o gráficozinho ali na barra de reprodução, o gráfico do efeito […] tanto para eu visualizar como para o editor VMF poder usar para introduzir nos vídeos […] de taxa de áudio e afins".

**Na aba:**
- A linha que toca abre o **gráfico do som** (a onda): a parte tocada fica em limão e a agulha anda. Clique ou arraste no gráfico para ir a um ponto. O gráfico fica na última linha tocada até outro som tocar.
- O **traço branco com triângulo** marca o **impacto**, o trecho de 50 ms mais forte: é o ponto que cai no corte.
- A linha de dados mostra:
  - tempo (atual / total), taxa (ex.: 48 kHz) e canais, formato e kbps;
  - **pico** em dBFS (acima de 0 dB é MP3 que passa do máximo e pode distorcer);
  - **impacto em …** e **começa em …** (silêncio antes do som, só quando passa de 0,02 s).
- **Copiar dados** copia um texto para colar no Editor VMF: nome, categoria, caminho, duração, taxa, formato, pico, impacto, começo, fim da cauda e nível.
- A medição acontece na 1ª vez que o som toca (ffmpeg, ~0,1 s num SFX curto) e fica guardada em `Efeitos sonoros/.ondas/`.

**Para o Editor VMF (app aberto, http://127.0.0.1:8765):**
- `GET /api/efeito/<id>/onda` devolve:
  - `dur`, `taxa_hz`, `canais`, `formato`, `kbps` e `bits`;
  - `pico_db`, `pico_t` e `nivel_db` (RMS do trecho com som);
  - **`impacto_t`** (onde bate mais forte);
  - `comeca_t` (1º ponto acima de −45 dBFS) e `termina_t` (fim da cauda, último ponto acima de −60 dBFS);
  - `picos` e `rms` (480 valores de 0 a 1) e `caminho` (o arquivo no Mac, para importar).
- `POST /api/efeitos/dados` com `{"ids": [...], "onda": false}` devolve os mesmos dados de até 200 efeitos, sem a onda (padrão).
- **Encaixe:** para o impacto cair no corte em `T`, o clipe do efeito começa em `T − impacto_t`. Num riser, o impacto é o fim da subida.
- Exemplo medido (Bass Drops · Impact Micro Meteor):
  - 4,34 s, 48 kHz estéreo, MP3 320 kbps;
  - pico +2,1 dB em 0,63 s;
  - impacto em 0,65 s, começa em 0,03 s, cauda até 3,50 s.

**Teste:**
- 5 sons do Overtone, com os dados batendo com o arquivo e o gráfico desenhado.
- Clique em 50% vai a 2,30 s de 4,34 s; ↓ leva o gráfico para o próximo som.
- Sem erro de página e sem rolagem lateral em 1280 e 760 px.

## 1.18.0 · gestão de SFX por projeto (04/11, 16:19, chat do Future Sound)
> Pedido: "adicionamos sfx no future sound, precisamos ter essa gestão de sfx para os projetos, sfx para intro de letreiros, transições de motion, movimentação de câmera, cliques. agora temos uma biblioteca completa".

**Para que serve (usos):** cada som ganha os usos sozinho, pela pasta do pack, pelo nome e pela duração. Um som pode ter mais de um uso. As regras foram revistas na 1.20.0 pelo [[future-sound-sfx-guia-de-uso]]. Contagem no Overtone (1.20.0):

| Uso | Sons | O que entra (regra) |
|---|---|---|
| Intro de letreiros | 95 | Whips, whoosh curto (≤ 1,0 s), Crystal, Sweeteners, glitch bem curto (≤ 0,6 s), clique solto curto |
| Transições de motion | 540 | Whooshes (Shorts, Epics, Windshields, Whips, Shutter), Transitions, Fast Cuts, Downer, Shutter Sequences, glitch ≤ 1,5 s, Film/Tapes, riser curto, nome com whoosh/swoosh |
| Movimento de câmera | 212 | Whoosh longo (Shorts > 2 s, Epics, Windshields, Long, Slow Motion), Lenses Zoom, carro passando |
| Cliques e interface | 274 | Clicks & Buttons, Clickers, câmera digital, UI glitch, nome com click/button/keyboard/mouse |
| Números e contadores | 88 | Clicks & Buttons › Sequence, engrenagens, Clickers |
| Impactos e logo | 204 | Hits (Deep, Epic, Sub, Swell, Sweeteners, Downer), Bass Drops, nome com impact/hit/slam |
| Subidas | 227 | Risers, Hit Swell, Flash Loading |
| Foto e flash | 233 | Cameras (obturador, flash, flashbulb, sequência, digital, vintage, zoom) |
| Glitch e digital | 189 | Glitches, Retro (VHS, fita, filme) |
| Carros | 156 | Cinematic › Cars, interior de carro, nome com car/engine/motor/tire/drift |
| Ambiente e textura | 931 | Drones, Timelapses, Foley de lugar (natureza, cidade, chuva, vento, mar, roomtones) |
| Foley | 1.239 | Passos, cozinha, movimento, rotina, pessoas, shows, Cinematic curto (fogo, água, pedra, academia), respiração |

- Na aba, a lateral tem **Para que serve** com a contagem, e cada linha mostra até 3 usos (clicar filtra).
- Ao tocar um som, embaixo do gráfico aparecem **Para que serve** e **Nos kits** (clique põe ou tira do kit).
- A mudança feita à mão fica em `Efeitos sonoros/.usos.json`, só como diferença do automático, então uma regra nova continua valendo para o resto.

**Kits dos projetos:**
- Um kit junta os sons de um projeto (ex.: "GO-X Institucional 16:9"), separados por uso. Para criar: lateral › **+ Novo kit**.
- O som entra no kit com o uso do filtro aberto (ex.: escolhido em "Intro de letreiros"). Sem filtro, entra com o primeiro uso dele. No kit, "Neste kit como" muda o uso.
- Na tela do kit:
  - os sons aparecem agrupados por uso;
  - **Exportar pasta** copia para `Downloads/Future Sound/Kits de SFX/<kit>/<NN uso>/` e abre no Finder, para arrastar ao Premiere ou levar ao render de motion;
  - **Copiar lista** copia uso, nome, duração, impacto e caminho de cada som, para o Editor VMF;
  - **Renomear** e **Apagar** (com confirmação; apagar o kit não apaga os sons).
- Dados em `Efeitos sonoros/.kits.json`.

**Para o Editor VMF e as salas de motion (app aberto):**
- `GET /api/efeitos`: cada item tem `usos` e `conferidos`. A resposta também traz `usos` (lista com `n`, `nc` = conferidos e `como` = como usar) e `kits`.
- `GET /api/efeitos/kit/<id>`: os sons do kit por uso, com `caminho` e, se já medidos, `impacto_t`, `comeca_t` e `pico_db`.
- `POST /api/efeito/<id>/usos` com `{"usos": [...], "conferidos": [...]}`.
- `POST /api/efeitos/kits` com `{"nome"}`.
- `POST /api/efeitos/kit/<id>` com `{"item", "uso", "tirar"}`, `{"nome"}` ou `{"apagar": true}`.
- `POST /api/efeitos/kit/<id>/exportar`.
- **Para escolher som num vídeo, use só os `conferidos`.** O resto é sugestão da regra.

**Teste:**
- 13 sons do Overtone no app de teste. Usos conferidos (whip → letreiro + transição; zoom de lente → câmera + foto; carro passando → transição + câmera + carros).
- Criar kit, pôr por uso, marcar um uso à mão, kit agrupado, copiar lista, exportar pasta (4 arquivos em 3 pastas de uso), renomear, apagar.
- Sem erro de página e sem rolagem lateral em 1280 e 760 px. A classificação dos 3.313 sons leva 38 ms.

## 1.20.0 · sugestão × conferido no ouvido (04/11, 20:00, chat do Future Sound)
> Pedido: "esses pins aí não podem ser utilizados como padrão […] tem que ver a usabilidade de cada um deles […] uma pesquisa para entender para que serve cada tipo de efeito dentro do que a gente está executando agora". A pesquisa virou o [[future-sound-sfx-guia-de-uso]].

- As marcações automáticas aparecem como **sugestão** (borda tracejada limão). Ouvindo, o Eduardo confirma (vira "conferido", limão cheio): clique no uso, **Servem (C)** confirma todas as sugestões do som, **Não servem (N)** descarta as que não foram conferidas.
- A lateral mostra quantos sons de cada uso já foram conferidos ("12 ✓"). **Só conferidos** (lembrado entre aberturas) deixa só os aprovados.
- Ao filtrar um uso, o topo da lista mostra **como usar** (a regra do guia) e quantos já foram conferidos.
- Uso novo: **Números e contadores** (odômetro, dashboard).
- Regras revistas pelo guia:
  - sai letreiro de Fast Cuts, Clickers e obturadores;
  - Shorts acima de 2 s vira câmera;
  - Shutter Sequences vira transição;
  - Flash Loading vira subida;
  - câmera digital vira clique.
- Corrigido: abrir o app já na aba Efeitos deixava a lista vazia. O início da página rodava antes da aba existir.
- Teste no app de teste: 13 sons, C/N, só conferidos, recarregar mantendo o estado, kits e gráfico. Sem erro de página e sem rolagem lateral.

Relacionado: [[vmf-ferramentas-remover-voz-e-baixar-video]], [[future-sound-trilha-no-premiere]], [[future-sound-plugin-trilha-missao]], [[gox-institucional-16x9-sistema-de-motion]], [[future-sound-sfx-guia-de-uso]].
