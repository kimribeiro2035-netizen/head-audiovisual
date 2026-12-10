# Departamento de Motion Design do VMF · registro do CIO

Dono: Kim (G2 direção e time, G5 o que vai ao ar). CIO: chat "CIO de motion design", com a skill `braco-direito-luna`.
Missão: `claude/cio-motion-design-missao.md`. Protocolo: `claude/cios/LEIA-PRIMEIRO.md`.

Este arquivo junta o que o departamento sabe e prova. Cada item tem fonte (peça, caminho, número medido).
**Versão visual para o Kim:** https://claude.ai/artifact/4ZYmSoRcK6YwtLrFEweM5p (painel com cartões coloridos). Atualizar junto com este doc.

---

## 0. Coleta do que existe (05/12, 3h40)
Feita nos docs do projeto. **Não deu para ver:** o Mac, os canais do Luna e a Central por dentro (sem acesso nesta sessão). O que depende disso está nas perguntas (0.6).

### 0.1 Pessoas e agentes de motion
| Agente | Workspace | Modelo agora | Fila na janela do Fable (até sáb 12h) |
| --- | --- | --- | --- |
| VMF Motion e 3D (o nosso) | Videomaker do Futuro | Fable 5.2 Alto, volta a Opus 5.5 Alto às 12h | páginas do VMF em rolagem (entregue, -14,1 LUFS); reel Córtex (em andamento); herói do Future Glass; reel Perspectiva 3D |
| Motion | Agência Luna | Fable 5.2 Alto | Reels 3 "Agora tem."; site da Luna ao vivo; curtos 19 a 24; Reels 5 |
| Motion de criativos | Publicidade | Fable 5.2 Alto | kit do motor; criativos 16 e 17; motion dos agentes e "Como funciona"; insertos 10, 03, 05B. **Dono do Motor Luna de criativos sem apresentador (1ª versão)** |
| Cut Motion | FutureCut | Fable 5.2 Alto | logo animada; promo do app; anúncio 15 s |
| FS Motion | Future Sound | Fable 5.2 Alto | reels fs07, fs10; promo; anúncio 15 s |
| FC Motion | Future Club | Fable 5.2 Alto | anúncio do site grátis ao vivo; demo do Future Motion; anúncios 15 s |
| (ninguém) | Future Glass | | o workspace não tem agente |

Fontes: `fable-janela-motion-2026-12-04.md`, `luna-motor-v1-missao.md`, missão do CIO. Também no domínio VMF: VMF Diretor (líder), VMF Conselheiro (chamado para a reunião do Motor Luna de criativos sem apresentador (1ª versão)), VMF Edição e Pós, VMF Treinador. O Studio Motion Luna tem CEO próprio (chat Studio Motion) e a fila OS-M-001 a 011.

### 0.2 Motores (onde está o código e o exemplo)
| Motor | Código | Exemplo | Estado |
| --- | --- | --- | --- |
| Retention Vertical 01 (motor-retencao) | `claude/motor-retencao/` | peça m106 da Central | **aprovado** pelo Kim; base do Motor Luna |
| Motor Luna de criativos sem apresentador, teste de estilo | `claude/motor-luna-criativo/` | `luna-criativo-v01.mp4` (7,4 s, 9:16) | Kim "gostou muito" (05/12, 1h57); vira Motor Luna de criativos sem apresentador (1ª versão) |
| Córtex | `Luna Projetos/_motores-finais/motor-cortex.zip`, skill `motor-cortex` | `cortex_vmf_v1.mp4` (28 s, 16:9, -14,0 LUFS) | pronto; faltam janela escura, órbita, partículas |
| Perspectiva 3D | `claude/motor-perspectiva-3d/`, skill | exemplo 9,6 s, 9:16 (banco) | pronto; sem borrão; falta bruto real |
| Editorial Future Motion | skill `motor-editorial-future-motion` | demo Luna 16:9 e 9:16 | pronto; pode ir ao produto com ok |
| Motion SaaS (3 pacotes) | Drive `motor-saas-vmf.zip` | 5 testes de 27/11 (-14,2 a -15,7 LUFS) | trilha sintetizada; LUFS fora em 2 testes |
| Palavra-objeto + viral notebook | Drive `motor-tela-vmf.zip`, skill `motor-viral-notebook` | `motion_cofre_pt.mp4` | falta voz real (crédito) |
| Liquid Glass (nosso) | `claude/liquid-glass-motor/`, GitHub privado | `vmf-motor-liquid-glass-demo-v2.mp4` | depende do `lib/` licenciado |
| presenter-reel | `claude/presenter-reel/` | teste 13,3 s, -13,8 LUFS | pronto; falta clipe real |
| Agentes ao Vivo | skill `motor-agentes-ao-vivo` | 16:9 e 9:16 do Future Club (45 s, sem som) | pronto; sem som, sem 3D (seção 4) |
| Luna · anúncio "gatinhos montando o site" 4:5, final limpo com motores (Agentes ao Vivo + Córtex + Retenção) | `claude/motion-vmf/codigo-v2/` (recuperado 05/12) | `motion-vmf/luna-gatinhos-montando-site-v2.mp4` (4:5, 13 s, -13,9 LUFS, pico -2,1 medidos pelo CIO) | revisado pelo Kim; só 4:5; próxima versão com 3 ajustes |
| **Montagem ao Vivo universal** | `claude/motion-vmf/motores/vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_plano-json_2026-12-05/` (kits site, CRM e automação; plano JSON; conversor `kit_para_plano.py`); desenho em `claude/motion-vmf/motor-montagem-ao-vivo_desenho-universal_2026-12-05.md` | padaria, funil Instagram, resposta na hora; teste clínica de estética | 3 de 10 superfícies prontas (05/12) |
| Agentic Motion Designer e Agentic Liquid Glass | Mac (licenciados) | 43 peças laranja na biblioteca | uso interno, nunca no produto |

### 0.3 Biblioteca e entregas
- Biblioteca de Motions: 130 peças até 03/12 (Luna 42, VMF 39, Liquid Glass 25, Future Club 20, Future Sound 4; FutureCut, CRM e Bumma 0).
- Pasta antiga `Desktop/Motion` (GoX, Duque Cont) com `APRENDIZADOS-MOTION.md`, a tabela do que já foi reprovado. **Não está ligada aos agentes do Luna.**

### 0.4 Decisões do Kim que valem para todo motion
- 03/12: todos os quadros mudam.
- 05/12, 1h34: **nunca lote sem estilo aprovado.** Um motor por vez, aprovado antes do próximo.
- Regras da Luna nas notas da Central: gatos só trabalhando numa mecânica; SaaS premium; vidro no fundo sempre; no máximo 2 linhas; letras não tomam a tela.
- 05/12, 1h57: o Motor Luna de criativos sem apresentador (1ª versão) nasce do luna-criativo-v01, depois de reunião com o VMF Conselheiro. **O motor de mecânica/tela do app atual foi achado amador.**

### 0.5 Conflitos e buracos achados
1. **80 versões dos criativos 16 e 17 na Central sem estilo definido.** É o erro principal dos motion designers hoje: volume sem molde aprovado.
2. **Duas peças para a mesma ideia:** a OS-M-011 do Studio Motion (site da Luna ao vivo, motor-agentes-ao-vivo) e o anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12). Juntar: a OS-M-011 deve sair do Montagem ao Vivo (superfície site), não do Agentes ao Vivo puro.
9. **Motor universal pedido pelo Kim (05/12, 3h41) sem dono no Luna.** O desenho existe; falta decidir quem constrói (VMF Motion e 3D é o candidato natural) e ligar com o Motor Luna de criativos sem apresentador (1ª versão), que está com o Motion de criativos. Risco: dois motores da Luna sendo feitos em paralelo por dois agentes.
3. **O efeito dos gatinhos responde à "mecânica/tela do app amadora"** do Motor Luna de criativos sem apresentador (1ª versão): gatos trabalhando numa mecânica é exatamente a exceção da regra. Levar à reunião do Conselheiro.
4. ~~Código dos gatinhos perdido~~: **recuperado em 05/12** como `claude/motion-vmf/codigo-v2/` (código do anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12)). Ainda falta cópia no Mac (`motion/pecas/`) e no repositório privado. Motion SaaS e palavra-objeto só estão no Drive. Os avatares e o ícone dessa versão foram recortados do vídeo da 1ª versão (40 e 150 px): peça maior pede os originais do site.
5. `2 Publicidade/motion/fila-motion.md` nunca foi criada (achado de 04/12).
6. Future Glass sem nenhum agente, mas com o herói na fila do VMF Motion e 3D.
7. Skills de motor (Córtex, Perspectiva 3D, Agentes ao Vivo) copiadas nas pastas, sem confirmação de que foram ligadas nos agentes do Luna.
8. LUFS fora de -14 em testes do Motion SaaS (-15,5 e -15,7).

### 0.6 Perguntas do CIO sobre a operação
Lista única. Cada uma tem a hipótese que o CIO segue se não houver resposta.
1. **O que saiu da janela do Fable até agora** (reel Córtex, herói do Future Glass, Perspectiva 3D e as filas dos outros 5)? Hipótese: vejo no resumo dos líderes das 11h30 e cobro no check-in das 12h.
2. **Quais das 80 versões dos criativos 16 e 17 ficam?** Hipótese: nenhuma até o Motor Luna de criativos sem apresentador (1ª versão) ser aprovado; ninguém faz versão nova.
3. **A reunião do Motor Luna de criativos sem apresentador (1ª versão) com o Conselheiro já aconteceu?** Hipótese: não; levo o anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12) e o desenho do Montagem ao Vivo como candidatos para a mecânica/tela do app.
9. **O Montagem ao Vivo e o Motor Luna de criativos sem apresentador (1ª versão) são um motor só ou dois?** Hipótese: dois que se encaixam. O Motor Luna de criativos sem apresentador (1ª versão) é o estilo (fundo, tipografia, ênfase) e o Montagem ao Vivo é a cena de mecânica dentro dele.
4. **A OS-M-011 (site ao vivo) já começou no Motion?** Hipótese: não; peço que espere o modo cinema para não sair uma terceira versão.
5. **Quem mede LUFS e quadros parados hoje, antes da Central?** Hipótese: cada designer mede o próprio; o QA de Motion do organograma assume.
6. **Posso mandar a primeira mensagem aos agentes de motion no Luna** (VMF Motion e 3D e os 5 clientes) para coletar o que cada um tem? Hipótese: sem OK, faço a coleta só pelos docs e pelos resumos.
7. **O Studio Motion e este departamento se sobrepõem: quem manda nas OS-M da Luna?** Hipótese: o Studio Motion manda na produção da Luna; o departamento VMF manda em motor, padrão e QA.
8. **A Biblioteca de Motions foi atualizada depois de 03/12?** Hipótese: não; as peças de 04 e 05/12 ainda não estão lá.

---

## 1. Diagnóstico (em construção, prazo sábado 05/12, 12h)

### 1.1 O que o grupo já sabe fazer, com prova

#### Prova 01 · Efeito "agentes montando o site" (3D e cinema em código)
Recebido em 05/12, 00h19, a pedido do Kim. Pacote completo: `claude/motion-vmf/efeito-agentes-montando-site.md`.

- **Peça:** `claude/motion-vmf/luna-gatinhos-montando-site.mp4` = anúncio Luna "gatinhos montando o site" 4:5, 1ª versão (27/11). Folha de contato: `claude/motion-vmf/luna-gatinhos-montando-site-folha.jpg`.
- **Medido pelo CIO em 05/12 com ffprobe:** 1080×1350 (4:5), 30 qps, 13,4 s, H.264 com faixa de som AAC.
- **Conferido na folha de contato (16 quadros):** os 7 tempos estão lá. Pedido "A página da padaria", janela puxada pelo canto, montagem com os gatos nomeados (Luna, Pipa, Bento, Mia, Tom) e as alças de seleção, pão 3D no topo, botão testado ("Pedido recebido"), cartão "A Luna quer · Publicar a página nova" com Aprovar, desmontagem e cartela "Peça uma página em palavras e veja os *gatinhos* montarem ao vivo." com "Baixar grátis · lunathecat.com".
- **O que prova que o grupo domina:**
  - **3D em código:** CSS 3D com camadas em translateZ e câmera orbitando; objeto three.js (pão com ruído, cor por vértice, contraluz verde) como herói da cena.
  - **Cinema em código:** profundidade de campo por camada, varredura de luz e flash, tremor de câmera no impacto, grão e vinheta, borrão de movimento por média de quadros (120 qps, média de 3 a cada 4).
  - **Controle de tempo quadro a quadro:** GSAP pausado e avançado por `seek(t)`, render com Playwright e ffmpeg.
  - **UI de SaaS como narrativa:** pedido, montagem, prova do botão, gate humano, "No ar".
  - **Cursor preso à projeção real** do elemento (getBoundingClientRect depois da transformação 3D), então o agente "segura" a peça com a câmera girando.
- **O que ainda não prova:**
  - trilha de verdade (o som é sintetizado, agora na pilha do Córtex);
  - 9:16 e 16:9 (só existe 4:5) e versão clara;
  - legenda na área segura (não há versão 9:16).
- **Anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12), depois da revisão do Kim:** final limpo (ícone com anel e cruzes, lockup "Luna", um botão), os motores Agentes ao Vivo, Córtex e Retenção dentro da montagem. Medido pelo CIO: 1080×1350, 30 qps, 13,0 s, -13,9 LUFS, pico -2,1 dB. QA do autor: 0 quadros parados em 389; 3 saltos de propósito. **Código recuperado** em `claude/motion-vmf/codigo-v2/`: a prova agora é reproduzível.
- **Status:** sem G5. Entra na Biblioteca de Motions como "teste", não como entregue.

### 1.2 O que falta para o nível VMF (o que esta prova já mostra)
| Área | Situação com esta prova | Falta |
| --- | --- | --- |
| Cinema | provado em código (DoF, luz, tremor, grão, borrão) | virar parte de um motor, não peça solta |
| 3D | provado (CSS 3D + three.js) | biblioteca de objetos herói por marca |
| UI de SaaS | provado (montagem com gate humano) | versão clara, 9:16, 16:9 |
| Som | v2 com som por evento a -13,9 LUFS | trilha da sala de som |
| QA | salto de quadro medido (máx. 2,1× os vizinhos) | LUFS e área segura medidos em toda peça |
| Guarda de código | falhou na 1ª versão do anúncio dos gatinhos; o código do final limpo está no projeto | cópia no Mac (`motion/pecas/<OS>/`) e no repositório privado antes de entregar |

### 1.3 Onde os outros motion designers erram ou travam
O que a coleta já mostra: volume sem molde aprovado (80 versões dos criativos 16 e 17), peças duplicadas para a mesma ideia, código que se perde, skills de motor copiadas mas não ligadas e LUFS fora do alvo (seção 0.5). Falta ver os canais do Luna (pergunta 6).

---

## 4. Inventário de motores (em construção)

### Agentes ao Vivo (`motor-agentes-ao-vivo`)
- **Usar em:** lançamento de site, landing ou ferramenta; prova de "o time de IA montou isso"; abertura de case.
- **Exemplos:**
  - do motor: `agentes-ao-vivo-16x9.mp4` e `-9x16.mp4` (Future Club, 45 s, sem som), no Mac em `~/Downloads/Future Club Projetos/3 Site e venda/gratis/agentes-ao-vivo/`;
  - **de referência (proposto):** `luna-gatinhos-montando-site-v2.mp4` = anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12) (13 s). Mostra onde o motor chega combinado com Córtex e Retenção.
- **Limites hoje:**
  - plano, sem 3D, sem câmera orbitando, sem narrativa nem copy na tela;
  - nomes de agentes fixos (Ana, Rui, Bia, Leo, Mia, Teo); a peça da Luna usou os gatos, o que confirma a necessidade de `data-nomes`;
  - sai sem som;
  - duração longa (até 45 s); reels pedem 13 a 30 s;
  - não serve para app atrás de login nem para página que se monta toda por JavaScript.
- **O que falta construir: "modo cinema"** (recomendação, não motor novo). Tirado da peça de 27/11:
  1. pedido em cartão de vidro no começo e cartela de CTA no fim (os 7 tempos como molde fixo);
  2. free transform da janela (entra e sai puxada pelo canto);
  3. camadas explodidas em profundidade com câmera orbitando, e o assentamento com flash e varredura;
  4. slot de objeto herói three.js (troca por marca: pão, produto, logo);
  5. gate humano na tela (cartão "quer publicar", cursor "Você" aprova, pílula "No ar");
  6. desmontagem ao contrário para fechar o loop;
  7. efeitos: DoF por camada, tremor no impacto, grão e vinheta, borrão de movimento por média de quadros;
  8. `data-nomes` para os agentes da marca;
  9. som por evento já ligado à pilha de som, com master -14 LUFS;
  10. saída em 9:16, 4:5 e 16:9 com a mesma linha do tempo.
- **O anúncio Luna "gatinhos montando o site" 4:5, final limpo com motores (05/12) já cobre** os itens 1 a 7 e o 9. **Faltam** o 8 (`data-nomes` no motor; o anúncio dos gatinhos tem os gatos fixos no código) e o 10 (só existe 4:5).
- **Recomendação nova do CIO:** o Agentes ao Vivo fica como está (simples, 45 s, para qualquer site). O modo cinema não entra nele: vira o **Montagem ao Vivo** abaixo, que já combina os motores.

### Montagem ao Vivo · motor universal (proposto, espera G2)
Desenho: `claude/motion-vmf/motor-montagem-ao-vivo-universal.md` (pedido do Kim em 05/12, 3h41).
- **A ideia:** toda dor vira o mesmo filme: pedido em palavras, agentes montam a solução, a solução prova que funciona, a pessoa aprova, vai ao ar. Muda só a "superfície".
- **Gramática:** pedido (Retenção) → superfície entra (Agentes ao Vivo + free transform) → montagem com câmera 3D → herói (Córtex: raios, leque) → ênfase (Retenção: anel, cometa, cruzes) → prova → aprovação (gate humano) → No ar (flash) → assinatura limpa.
- **10 superfícies:** site, CRM, automação, conversa, anúncio, post, design, motion, time de agentes e repositório GitHub. Só a de site existe (a v2).
- **Por dentro:** plano JSON por peça (`superficies[]` com tipo, pedido, peças, prova, herói, ênfase) e um kit HTML por superfície; render do anúncio dos gatinhos; som na pilha do Córtex a -14 LUFS; saídas 4:5, 9:16 e 16:9.
- **Usos além do vídeo:** demo ao vivo no site e no app Luna, onboarding, proposta comercial, aula da escola VMF.
- **Ordem proposta:** 1) extrair o código do anúncio dos gatinhos para plano JSON; 2) kits CRM e automação; 3) anúncio e post; 4) filme "A Luna monta tudo" (20 a 25 s); 5) conversa, design, motion, agentes e GitHub.
- **Visão do CIO:**
  - É o motor certo para a "mecânica/tela do app" que o Kim achou amadora no Motor Luna de criativos sem apresentador (1ª versão). Precisa entrar na reunião com o Conselheiro antes de qualquer um dos dois ser gravado em lote.
  - Respeita "nunca lote sem estilo aprovado" se cada kit for aprovado antes do próximo (um por vez, como na ordem).
  - Dono sugerido: VMF Motion e 3D (função 3D e Cinema em Código do organograma); o Motion de criativos consome.
  - Falta no desenho: critério de QA por superfície (o que conta como "prova" que funciona) e o custo de render (~2,4 s por quadro com 4 subquadros; 25 s levam ~30 min).
- **Gate:** G2 do desenho e da ordem; G5 de cada peça.

### Outros motores
[pendência: Motor Editorial, Córtex, Perspectiva 3D, motor-retencao, presenter-reel, 3D em código, Agentic Motion Designer e Agentic Liquid Glass (licenciados)]

---

## Nomes dos materiais (regra do Kim, 05/12, 4h32)
Nunca "v2" sozinho. O nome diz **projeto · o que é · para que serve · formato · qual versão e o que mudou**. Desde 05/12 os arquivos seguem `motion-vmf/regra-de-nomes.md` (pasta por peça em `motion-vmf/pecas/`). Equivalência com os nomes usados neste doc:
| Arquivo | Nome |
| --- | --- |
| `motion-vmf/pecas/luna_motion_montagem-site-padaria/..._2026-11-27_v1-final-com-3-linhas.mp4` | Luna · anúncio "gatinhos montando o site" · 4:5 · 1ª versão (27/11) |
| `motion-vmf/pecas/luna_motion_montagem-site-padaria/..._2026-12-05_v2-final-limpo.mp4` | Luna · anúncio "gatinhos montando o site" · 4:5 · final limpo com motores (05/12) |
| `motion-vmf/pecas/luna_motion_montagem-site-padaria/codigo_..._v2/` | Código do anúncio "gatinhos montando o site", final limpo com motores |
| `motor-luna-criativo/` e `luna-criativo-v01.mp4` | Luna · Motor de criativos sem apresentador · teste de estilo |
| `motion-vmf/motor-montagem-ao-vivo_desenho-universal_2026-12-05.md` | VMF · Motor Montagem ao Vivo · universal · desenho |
| `motion-vmf/motores/vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_plano-json_2026-12-05/` | VMF · Motor Montagem ao Vivo · kits site, CRM e automação · plano JSON |

## Regras aprendidas (entram na skill `qa-motion-vmf`)
1. Dois movimentos de câmera não se sobrepõem sem curva única: a sobreposição gera tranco. Medir o salto de quadro em toda peça com câmera.
2. Borrão de movimento por média de quadros: a janela de média tem de ser menor que o passo, senão sai imagem dupla.
3. Cursor de agente sempre preso à projeção do elemento, nunca a coordenada fixa.
4. Código de peça não fica só na sessão: salvar na pasta da OS e no repositório privado antes de entregar. (Lição da perda do código de 27/11.)
5. **Assinatura com no máximo 3 textos** (ícone, nome e um botão). Nenhuma frase longa na cartela final. (Revisão do Kim na v2, 05/12.)
6. Salto de quadro acima de 2,1× só de propósito, e anotado no QA (anúncio dos gatinhos, final limpo: quebra de linha do título e leque abrindo).
7. **Nome de material diz projeto, o que é, para que serve, formato e versão.** Nunca "v2" sozinho.
8. **Âncora de cursor nunca em elemento escondido nem em texto que é reescrito.** QA: nenhum cursor em (0,0) em nenhum quadro. (Achado no anúncio dos gatinhos, final limpo: Pipa de 4,25 a 5,85 s e Luna de 8,1 a 9,1 s no canto; de novo no site v3 aos 8,8 s.) Conferir sempre o quadro logo depois de cada texto que muda.

## Fila (OS-M propostas)
- **Anúncio Luna "gatinhos montando o site" 4:5, versão com os 3 ajustes (sem gate, prova técnica):** os 3 ajustes da seção 10 do pacote (rótulo do título encostando em "Texto", cursor da Mia rápido demais em 3,4 s, 0,3 s de tela vazia antes do ícone) e avatares originais do site.
- **OS-M-[nº] · Agentes montando o site · 9:16 Reels (Luna).** Texto pronto na seção 8 do pacote, agora a partir do final limpo com motores. Publicação só com G5.
- **Guardar o código do anúncio dos gatinhos (final limpo)** no Mac (`Luna Projetos/6 Videomaker do Futuro/motion/pecas/`) e no repositório privado. Sem gate.
- ~~Montagem ao Vivo, passo 1~~ **feito em 05/12** pelo CIO: `claude/motion-vmf/motores/vmf_motor_montagem-ao-vivo_superficie-site_plano-json_2026-12-05/`. Conferido contra o código original (6 quadros, diferença só no tremor dos cursores) e com um segundo plano (pilates, herói esfera).
- ~~Montagem ao Vivo, passo 2~~ **feito em 05/12**: kits CRM e automação (do chat da animação) convertidos; o site passou para a versão nova. Motor em `claude/motion-vmf/motores/vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_plano-json_2026-12-05/`. A pasta antiga (`motion-vmf/motores/vmf_motor_montagem-ao-vivo_superficie-site_plano-json_2026-12-05/`) ficou só como histórico.
- **Montagem ao Vivo, próximos kits:** anúncio e post (ordem do desenho). O chat da animação monta a cena; o CIO converte com `kit_para_plano.py`.
- Depois: versão clara; o mesmo molde para Future Club, FutureCut e CRM, trocando pedido, página e objeto 3D.

- ~~Levar os motores para Ferramentas~~ **feito em 05/12, 5h35:** 10 motores copiados para `~/Documents/PROJETOS LUNA/Ferramentas/motores-de-motion/`, com `LEIA-ME.md` (índice: o que é, quando usar, de onde veio). As cópias em Downloads ficaram, porque os agentes do Luna ainda apontam para elas; apagar só depois de religar as skills.

## ADS Radar · resposta do motion para a cúpula (05/12, 5h35)
Missão: `claude/cios/ads-radar-missao-cupula-dos-cios.md`. O motion não vende produto próprio: usa o Radar para **achar a mecânica de motion dos anúncios que vencem** e transformar em motor, kit e referência de OS-M.

1. **Concorrentes (até 5 páginas da Meta).** Marcas de SaaS e IA que anunciam com motion de UI, o mesmo território dos nossos motores. Os links das páginas são conferidos na primeira varredura (não confirmados ainda):
   | Página | Por quê |
   | --- | --- |
   | Canva | UI animada em anúncio curto, muitos formatos, muitas variações |
   | Notion | produto mostrado na tela, tipografia limpa, SaaS premium |
   | CapCut | edição e motion como produto, público de criador |
   | Lovable | "peça em palavras e veja montar", a mesma ideia do Montagem ao Vivo |
   | Framer | site montado na tela, referência do Motion SaaS |
2. **Nichos (até 5 termos).** Um por superfície do Montagem ao Vivo, para cada kit ter o seu mapa de vencedores:
   "criar site com IA" · "CRM para pequenas empresas" · "automação de atendimento WhatsApp" · "agente de IA para empresas" · "edição de vídeo com IA".
3. **Vencedor no motion.** A regra de partida (ativo há 30 dias ou mais, com 3 ou mais variações do mesmo conceito) e mais: é vídeo; o motion carrega a mensagem (UI animada, tipografia, montagem), não é só pessoa falando; 9:16 ou 4:5; até 30 s.
4. **Para que o motion usa.** Achar a mecânica que vence e virar: (a) bloco ou kit novo de motor, a base do "1 motor novo por mês"; (b) referência nas OS-M ("pegar" e "não copiar"); (c) regra no `qa-motion-vmf` quando um padrão se repete. Nunca cópia de texto, imagem ou vídeo de terceiro.
5. **Quem usa e quando.** Cota de 10 por dia, o motion pede 2 manuais por dia:
   | Quem | O quê | Quando |
   | --- | --- | --- |
   | CIO de motion | cura os vencedores e escreve o briefing reverso de motion | toda segunda |
   | VMF Motion e 3D | decupa a mecânica (gancho, movimento, tempo, som) de até 3 vencedores | terça e quinta |
   | Pesquisador de Referências e Motores (proposto no organograma) | vigia os 5 nichos | automático, 1h às 6h |
   | Motion de criativos e Motion da Agência | usam o briefing nas OS-M | sob pedido |

**Entrega do motion para a estratégia reversa:** o "Mapa de vencedores de motion" (página visual, um cartão por anúncio com dias no ar e qual mecânica de motor ele usa) e de 3 a 5 briefings reversos ligados aos kits do Montagem ao Vivo.
**Pedido do motion à ferramenta (para o chat "ads radar"):** baixar o vídeo do vencedor em boa resolução e marcar o tempo de cada corte, para a decupagem quadro a quadro.

## Decisões do Kim (05/12, 5h34)
- **G2 aprovado:** Montagem ao Vivo com as 10 superfícies. Próximos kits: anúncio e post (chat da animação monta a cena, o CIO converte para plano).
- **G5 aprovado:** Luna · anúncio "gatinhos montando o site" · 4:5 · final limpo com motores. Entrou na Biblioteca de Motions como **entregue** (131 peças; Luna 43). Vídeo no Mac em `Luna Projetos/6 Videomaker do Futuro/motion/pecas/luna_motion_montagem-site-padaria/`.
- **OK da primeira mensagem** aos agentes de motion no Luna. Espera a vez na janela do Luna (fila combinada com o Head audiovisual).
- **Achado na biblioteca:** rodar o `gerar.py` hoje derruba de 130 para 87 peças (os caminhos de Future Club e Liquid Glass mudaram). Não regerar pela lista: o índice foi refeito a partir do `biblioteca.json`, com cópia de antes (`biblioteca_antes-2026-12-05.json`). O `gerar.py` ganhou a regra "montagem- = Motor Montagem ao Vivo".

### Câmera viva no motor (05/12, 5h50)
- ✅ Motor novo em uso: `vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_camera-viva-texturas_plano-json_2026-12-05` (projeto e Mac em Ferramentas/motores-de-motion).
- 🎥 A câmera segue cada função. 🧻 Texturas de papel, poeira e luz. 🔊 Whoosh em cada troca de plano.
- 🎛️ O plano JSON aceita um bloco `camera` opcional (lista de planos). Sem o bloco, o kit usa a câmera dele. Testado com câmera própria no botão.
- 📏 A diferença média contra o vídeo da animação é ~2. Ela é maior só no whip, porque o modo frames não tem desfoque.

### Anúncio e post no motor (05/12, 6h15)
- ✅ Montagem ao Vivo agora tem **5 de 10** superfícies: site, CRM, automação, 📣 anúncio A/B e 🖼️ post carrossel.
- 📣 No anúncio, os ganchos A e B vêm do plano (`ganchosA` e `ganchosB`).
- 📏 Conferido contra os vídeos da animação: a diferença média fica entre 2 e 4. Ela é maior só no whip, porque o modo frames não tem desfoque.
- 🗂️ O motor está no Mac em Ferramentas/motores-de-motion. Ficaram duas pastas temporárias, `_x` e `_x2`, que o Kim pode apagar.

### Motor Resolutiva Luna (05/12, 6h35) · 🟣 espera o G2 do Kim
- 💡 A ideia do Kim: não mostrar tudo o que a Luna faz. Cada vídeo escolhe uma resolutiva forte e prova essa resolutiva ao vivo.
- 🗺️ Plano visual: https://claude.ai/artifact/R8aCpnXjSpP3bWNMeuH92C
- ✅ F0 feita: prova do motor de cenas em `motores/luna_motor_cenas-dor-solucao_plano-json_prova-de-estilo_2026-12-05`.
- 🟣 F1: o Kim escolhe a resolutiva (recomendo a A, lead respondido na hora) e aprova a estrutura de 15 s.

### Regra 9 · Comunicar antes de impressionar (retorno do Kim, 05/12, 6h38)
- 🐢 Um whip de câmera dura no mínimo 0,75 s, com ease suave (power2) e pouco giro.
- 👀 A câmera fica na ação importante (agente fazendo, lettering nascendo) até dar para ler.
- 🔤 O lettering tem ênfase. Cada texto fica pelo menos 1,2 s legível.
- ✅ QA: se alguém vê uma vez e não sabe dizer o que foi criado, volta.
- No motor: bloco `ritmo` no plano, e os planos `*_ritmo-calmo.json` são o padrão.

### Vídeo A · lead respondido na hora · v1 (05/12, 7h)
- 🎬 Arquivo: `motion-vmf/pecas/luna_motion_resolutiva-a_lead-respondido-na-hora/` (9:16, 17 s, -14,3 LUFS, pico -2,5).
- 🧩 Montagem: abertura com o motor de cenas (a dor e a busca) → automação ao vivo em ritmo calmo, com o lettering "A Luna monta a resposta. Ao vivo." → painel de leads respondidos "em 3 segundos" → "Nenhum lead esperando."
- 🟣 Espera o G5 do Kim.
- 📌 Para a v2 (vem da lista de resolutivas com o estudo da bolha): esse território está lotado, então mostrar o TIME passando o lead de mão em mão (atende → qualifica → agenda → avisa o dono), e não um chatbot sozinho. Usar também a cena-chave "21h37 → resposta em 3 s".
- 🔓 (05/12, 6h54) O Kim confirmou: a Luna cobra no Pix pelo WhatsApp, dá baixa no estoque e faz assinatura mensal. Estão liberadas para produção D01, D02, D03, D21, R15 e R18. Continuam pendentes D10, D15, R10 e R11. Fonte: resolutivas-luna_lista-viva.json.

### 🧩 Motor Resolutiva Mecânica Luna v1 (05/12, 7h18)
- 🗣️ O Kim, na Central: "seguir as fases antes de gerar qualquer coisa" e garantir que os motores funcionem juntos.
- ✅ F2 feita: `motores/vmf_motor_resolutiva-mecanica-luna_combina-cenas-e-montagem_plano-json_v1_2026-12-05`. Um plano só leva blocos de cenas e de montagem, com transição, som, -14 LUFS, cache e QA. Os textos vêm da lista viva de resolutivas.
- 🖼️ A prévia do modelo R01 saiu sem vídeo. Pedido na Central: `p-motion-resolutiva-modelo-r01-previa`.
- 🍎 No Mac: Ferramentas/motores-de-motion/vmf_motor_resolutiva-mecanica-luna_v1, com os motores irmãos dentro.

### 🎨 Motor Luna v1 junto com o Resolutiva (05/12, 7h25)
- 🗣️ O Kim escolheu na Central (7h16) juntar os dois. A missão está em `luna-motor-v1-missao.md`.
- 🧠 A análise do conselho está em `conselho/motor-luna-v1.md`: gancho, problema, virada e CTA ficam na base. A tela do app é a Montagem calma dentro do vidro. A prova usa as cenas em tema vidro.
- 🗺️ Proposta: https://claude.ai/artifact/Q9tMb4EpGXqbSr5zTLWezr · pedido na Central `p-motion-luna-v1-combinacao`.
- 🐢 Os kits com câmera calma v2 (da conversa da animação) estão no motor Montagem: são os planos `*_camera-calma.json`. O modelo R01 já usa esses planos.
- ✅ (7h33) O Kim aprovou a combinação às 7h29. O L2 está feito: o resolutiva.py tem o bloco `retencao` (base luna-criativo-v01), o tema `luna-vidro` nas cenas e a Montagem dentro do cartão de vidro. A prévia L3 do modelo `modelo_luna-v1_time-monta-o-site.json` (~25 s) foi para a Central: `p-motion-luna-v1-previa-l3`.

### 🫧 Pedido do Kim (05/12, 7h34): pedido em pixel, Montagem melhorada e Bolha de Motion
- ✅ **Pedido em pixel:** cena `pixel` nova no Motor de cenas. O pedido nasce em blocos de pixel, com lupa e selos. Ela entra no Motor Luna v1 antes da Montagem. Foi inspirada no bloco `pixel` do Motion SaaS ("pesquisa" saindo do pixel), que está no Drive (`motor-saas-vmf.zip`). Precisa ir para o Mac para usar o original.
- 🫧 **Bolha de Motion:** catálogo único em `motion-vmf/bolha-de-motion/catalogo.json` (22 itens) e no Mac em Ferramentas/bolha-de-motion. Regra: consultar antes de criar motor novo.
- 🔜 **Montagem melhorada:** cartões em Liquid Glass, leque do Córtex na divisão de tarefas, resultado em pixels (Motion SaaS). O Agentic Motion Designer fica fora de peça pública por causa da licença.
- 🗺️ Página: https://claude.ai/artifact/Q9tMb4EpGXqbSr5zTLWezr
