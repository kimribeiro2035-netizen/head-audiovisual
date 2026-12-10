---
tags: [imobiliario, cliente/gox, projeto-3d, codigo, retomada]
criado: 2026-10-02
atualizado: 2026-10-06
fonte: claude-project-vmf
chat: IMOBILIARIO - VFX
---

# GoX Loja Externa 3D — código-fonte (versão 17)

Esta pasta tem o que é preciso para abrir, remontar, testar e continuar a página **GoX Loja Externa 3D** (https://claude.ai/artifact/FbmoS21X1CMTTtCeo3ZJEg). É a versão 17, publicada em 06/10/2026 às 20h04.

- O que a página mostra, as medidas e as pendências: [[gox-modelo-3d-loja]]
- Como ela é feita e como retomar: [[gox-loja-externa-3d-como-foi-feito]]
- Os carros reais: [[gox-loja-externa-3d-carros]]
- O modo Fotos: [[gox-loja-externa-3d-fotos]]
- O mapa para jogo (GLB): [[gox-loja-externa-3d-mapa-de-jogo]]
- Estado do projeto inteiro: [[gox-loja-ficha-do-projeto]]

Onde a pasta está, nos dois cofres do Obsidian (o conteúdo é o mesmo):

- Cofre VIDEOMAKER DO FUTURO: `08-NUCLEO IMOBILIARIO/02-PROJETOS/GoX — Loja Raja Gabáglia/gox-loja-externa-3d-codigo/`
- Cofre PRIVATE: `16-NUCLEO-IMOBILIARIO/02-PROJETOS/GoX — Loja Raja Gabáglia/gox-loja-externa-3d-codigo/`

**Por que esta pasta importa.** O ambiente de trabalho do chat é apagado quando ele fica parado. Fora dele, o código da página só existe em dois lugares: no próprio artifact (a página montada, num arquivo só) e aqui (as partes, o montador e os testes).

## O que tem aqui

| Item | O que é |
|---|---|
| `gox-loja-externa-3d-codigo.md` | Esta nota |
| `gox-loja-externa-3d.html` | A página como está no ar: documento completo. Abre no navegador, mas sem os arquivos de `modelos/` e `refs/` ao lado os carros aparecem como volumes simples e as referências do modo Fotos ficam sem imagem |
| `gox-loja-externa-3d-fonte.zip` | Esta pasta inteira num arquivo só, mais as notas do projeto (em `notas/`), para mandar a outra IA |
| `fontes/build.py` | O montador: junta as partes e gera a página publicada e a página de teste |
| `fontes/parts/` | As partes da página: `head.html` (marcação e estilos) e os `p_*.js` |
| `fontes/src/v4_full.html` | A loja da versão 4 da página "GOX Loja 3D". O montador tira dela as texturas, a loja e os ambientes |
| `fontes/carro/` | O que o montador embute do 911 do cliente: a versão leve (`modelos/porsche-911-carrera-s-2025-lo.glb`) e o emblema. Mais o conversor usado nele |
| `fontes/frota/tabela.json` | A tabela dos 18 carros da frota (nome, ano, medidas, cor, crédito), que vai dentro da página |
| `fontes/frota/tools/` | As ferramentas de conversão dos carros e as de conferência de GLB (Node) |
| `fontes/refs/t/` | As 41 miniaturas do modo Fotos |
| `fontes/glb/` | O leitor neutro de GLB (`ver.html`) e o teste de alcance (`andar.html`) |
| `fontes/*.py` · `*.sh` | Roteiros de teste, de captura e de exportação |
| `fontes/package.json` | O que instalar para os testes: three.js 0.160 e three-mesh-bvh |
| `fontes/ref/` | Imagens de referência do terreno |
| `imagens/` | Capturas: dez da versão 12 e cinco da versão 17 |

Imagens de `fontes/ref/`: `mapa-satelite-lote-marcado.jpg` (a captura do Eduardo, com o lote em vermelho e roxo), `mapa-com-grade.jpg` (a mesma, com a grade de 5 e 10 m), `mapa-com-vias-do-modelo.jpg` (as vias, o lote e as rotas do modelo desenhados por cima do mapa), `foto-aerea-anotada.jpg` (CHOPUM e POSTO escritos pelo Eduardo), `croqui.jpg` (o croqui à mão), `render-aereo.jpg` e `render-posto.jpg` (renders do projeto, ainda com a marca TH).

## O que não cabe aqui, e onde está

| O que | Tamanho | Onde está |
|---|---|---|
| Os 20 arquivos de `modelos/` (os carros de perto e as versões leves) | 62 MB | Publicados ao lado da página. O Claude baixa pelo link da página, com a ferramenta de artifacts, pedindo o caminho do arquivo (`modelos/ferrari-f40.js`, por exemplo) |
| As 25 fotos de referência do modo Fotos (`refs/`) | 3,6 MB | Publicadas ao lado da página; os originais estão na biblioteca de referências ([[gox-biblioteca-de-poses]]) |
| Os carros convertidos (`frota/saida2`) e os GLB que o Eduardo mandou | 119 MB e 540 MB | Só no ambiente do chat e nos arquivos do Eduardo. Só fazem falta para trocar ou acrescentar um carro |
| Os três GLB do mapa de jogo | 23 MB | No chat, entregues em 06/10. O gerador está aqui: saem de novo |
| `node_modules` | — | Vem com `npm install` |

## Remontar

```
cd fontes
python3 build.py
node --check out/app.mjs
```

Saem dois arquivos:

- `out/gox-loja-externa-3d.html`: o que se publica. Não tem `<html>` nem `<head>`; a ferramenta de publicação põe o esqueleto.
- `test.html`: a mesma página com os ganchos de teste (`parts/p_debug.js`), o gerador do mapa de jogo (`parts/p_glb.js`) e o three.js local.

**Modo leve.** Sem a pasta `frota/saida2`, que não cabe aqui, o montador usa `frota/tabela.json` e não reescreve os arquivos de `modelos/`. Ele avisa isso na saída. A página montada é a mesma.

Conferido em 06/10/2026: montando a partir desta pasta, no modo leve, o resultado é igual, caractere por caractere, ao código que está no ar (722.356 bytes, SHA-256 começando em `e080803a337fad98`).

## Testar

Uma vez só, dentro de `fontes`:

```
npm install
(cd frota/tools && npm install)
pip install playwright pillow
playwright install chromium
mkdir -p logs shots
```

Para os carros e as referências aparecerem na página de teste, pôr em `fontes/modelos/` e `fontes/refs/` os arquivos publicados ao lado da página. Sem eles a página abre com os volumes simples e os testes de carros e de fotos falham.

Depois, com um servidor local na pasta `fontes`:

```
python3 -m http.server 8765 --bind 127.0.0.1 &
./suite.sh v17
python3 foto_ui.py largo
python3 foto_ui.py estreito
```

| Roteiro | O que confere | O que tem de sair |
|---|---|---|
| `suite.sh` | Roda em sequência `chk`, `zf`, `info`, `func`, `pick3`, `ppl` e `pub`, com os resultados em `logs/` | Ver cada um abaixo |
| `chk.py` | Trânsito do ciclo inteiro a cada 0,1 s, com o carro azul no modo normal e no drift | `pairs {}`, `hits {}`, `missed []`, `n 147` |
| `zf.py` | Faces no mesmo plano, que tremem na placa de vídeo | 76 ocorrências: faces de baixo, no chão, e sobras menores que 0,03 m² |
| `func.py` | Chaves, modos, vistas, cartão do ambiente, renomear, linha do tempo | `errs []` |
| `pub.py` | O código publicado, sem os ganchos, em tela de computador e de celular, com os carros de perto e a lista de carros | `RESULTADO: sem erros` |
| `pick3.py` | Clique de verdade nos carros para seguir | `errs []` |
| `ppl.py` · `pshots.py` | A cena da entrega, em números e em quadros | `errs []` |
| `c911.py` · `cfrota.py` · `t16.py` | Capturas de perto: os três 911, os carros da frota e cada carro pela lista de carros | Imagens em `shots/` |
| `foto_ui.py largo` / `estreito` | O modo Fotos inteiro, em 1440 × 900 e em 400 × 800: mapa, pinos, cenas, carros, câmera, formatos, download, prompt | `RESULTADO: sem erros` |
| `foto_cap.py A B C` | O download com um substituto da capacidade: aceito, recusado e ausente | `RESULTADO: sem erros` |
| `foto_lote.py 3` | O lote: zip com as imagens e o `prompts.txt` | Zip conferido |
| `foto_t.py` · `foto_c.py` · `catalogo.py` | Capturas dos pontos e das cenas; a folha dos 17 pontos | Imagens em `shots/` |
| `glb_export.py` e os outros `glb_*.py` | O mapa de jogo: exportar, validar, ver, medir | Ver [[gox-loja-externa-3d-mapa-de-jogo]] |
| `ffollow.py` · `nshot.py` · `harness.py` · `meteor.py` | Capturas livres | Imagem em `shots/` |
| `info.py` | Chamadas de desenho e triângulos | Números abaixo |
| `finals.py` | As capturas de `imagens/` da versão 12 | PNG em `out/imagens/` |
| `overlay.py` | Vias e rotas do modelo sobre o mapa | `ref/mapa-com-vias-do-modelo.jpg` |

O navegador de teste não tem placa de vídeo. Ele desenha um quadro a cada 2 a 10 s e **não mostra** o tremido de faces no mesmo plano: para isso existe o `zf.py`.

Para matar um roteiro em segundo plano, usar `pkill -f "[n]ome.py"`, com o colchete: sem ele o comando mata o próprio terminal.

## Publicar

Com o Claude, pela ferramenta de artifacts:

1. Ler a página pelo link, para o Claude saber qual versão está no ar.
2. Publicar `fontes/out/gox-loja-externa-3d.html` passando o endereço da página (o link acima). Sem o endereço, nasce outra página.
3. Não informar ícone. Se as capacidades não mudam, não informar: a página guarda as que tem, `db` (os nomes dos ambientes) e `downloads` (as imagens do modo Fotos). Para mudar, declarar o conjunto inteiro.
4. Os arquivos ao lado da página (`modelos/`, `refs/`) ficam como estão quando não são citados na publicação. Só se manda o que mudou.

## Números da versão 17

| | |
|---|---|
| Tamanho | 722 KB, 4.235 linhas. Ao lado da página, 86 arquivos: 20 de modelos (62 MB) e 66 imagens de referência (3,9 MB) |
| De dia | 185 chamadas de desenho, 259 mil triângulos, com os 18 carros da frota na versão leve |
| À noite | 198 chamadas de desenho, 265 mil triângulos |
| Sombra | 4096 |
| Trânsito | 20 rotas, 147 carros, ciclo de 120 s |
| Carros reais | 19 parados, mais o 911 da entrega e o da pista. De perto, até 6 ao mesmo tempo na memória (3 no celular) |
| Modo Fotos | 17 pontos, 25 cenas, 9 enquadramentos, 32 poses, 4 formatos, 3 tamanhos |

## Capturas

| Arquivo | O que mostra |
|---|---|
| `imagens/1-posto-visto-de-cima.jpg` | Cobertura em V, quiosque, carregadores, canteiros e a saída única na esquina |
| `imagens/2-posto-da-esquina.jpg` | Pilar em V, portão de saída e a loja ao fundo |
| `imagens/3-circulacao-vista-de-cima.jpg` | O lote inteiro com os rótulos das áreas, as faixas e as setas |
| `imagens/4-entrada-pela-alca.jpg` | O portão largo na reta da alça, as baias de recarga e o showroom da avenida |
| `imagens/5-rotatoria-dando-a-preferencia.jpg` | O carro da recarga parado na linha tracejada enquanto o carro azul passa |
| `imagens/6-entrega-sob-o-conteiner.jpg` | O carro contratado parado embaixo do contêiner amarelo dos fundos e o assinante saindo da loja para a porta do motorista |
| `imagens/7-drift-com-fumaca.jpg` | O carro azul de lado, a 35 km/h, com a fumaça dos pneus de trás |
| `imagens/8-noite-posto.jpg` | Lua, aurora, postes e luz de jardim |
| `imagens/9-noite-terreno.jpg` | O lote e as ruas à noite, com os faróis |
| `imagens/10-sala-de-espera.jpg` | O assinante sentado na sala de espera, atrás do painel da recepção, visto de fora pelo vidro dos fundos |
| `imagens/11-modo-fotos.jpg` | A ferramenta aberta em tela larga: mapa e lista dos 17 pontos à esquerda, o quadro 9:16 no meio, carro, cenas da biblioteca e botões à direita |
| `imagens/12-foto-fachada-de-dia.jpg` | Imagem baixada do modo Fotos: o 911 e o personagem no ponto Fachada principal, na cena R01, em 1080 × 1920 |
| `imagens/13-foto-fachada-de-noite.jpg` | A mesma cena com a noite ligada e o refletor do carro |
| `imagens/14-os-17-pontos-de-foto.jpg` | Cada ponto no enquadramento de saída dele, com o carro e o personagem de saída |
| `imagens/15-mapa-de-jogo.jpg` | Os três arquivos GLB abertos num leitor neutro, fora da página, e o teste de alcance na casca de colisão: a pé e de carro |

## O que entrou desde a versão 12

| Versão | Quando | O que entrou | Partes |
|---|---|---|---|
| 13 e 14 | 03/10 | O 911 Carrera S do cliente, convertido do arquivo do Blender: no tablado da loja, na entrega e na pista, com rodas girando, faróis e o emblema | `p_car911.js` |
| 15 e 16 | 06/10 | Os 18 carros que o Eduardo mandou, com os materiais e as texturas de cada arquivo; a vista Carros, que passa por todos; créditos; refletores nos showrooms | `p_frota.js`, `p_cars.js` |
| 17 | 06/10 | O modo Fotos; refletores dos showrooms sem perda de força com a distância | `p_fig.js`, `p_foto.js` |
| — | 06/10 | O gerador do mapa de jogo, só na página de teste | `p_glb.js` |

## Relacionadas
- [[gox-loja-externa-3d-como-foi-feito]]
- [[gox-loja-externa-3d-carros]]
- [[gox-loja-externa-3d-fotos]]
- [[gox-loja-externa-3d-mapa-de-jogo]]
- [[gox-modelo-3d-loja]]
- [[gox-loja-ficha-do-projeto]]
- [[nucleo-imobiliario]]
