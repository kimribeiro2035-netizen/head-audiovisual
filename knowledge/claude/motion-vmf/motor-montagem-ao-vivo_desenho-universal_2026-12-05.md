# Motor Montagem ao Vivo · desenho do motor universal (05/12/2026, rascunho para G2)

Pedido do Luiz em 05/12, 03h41: o motor de montagem de site, combinado com os outros motores, deve compor animações mais profissionais e dinâmicas, e montar qualquer coisa que resolve uma dor: operações, CRM, automações, sites, agência, marketing, anúncios, redes sociais, design, criativos, motion, agentes e repositórios no GitHub.

Base que já existe: a v2 de "gatinhos montando o site" (`claude/motion-vmf/`), o `motor-agentes-ao-vivo`, o Córtex, o motor de retenção e o Perspectiva 3D.

## 1. A ideia em uma frase
Toda dor vira o mesmo filme: **alguém pede em palavras, os agentes montam a solução na tela, a solução prova que funciona, a pessoa aprova e vai ao ar.** O que muda é a "superfície" que se monta: página, quadro de CRM, fluxo de automação, conversa, anúncio, post, arquivo de design, linha do tempo de motion, time de agentes ou repositório.

## 2. A gramática (vale para toda superfície)
| Tempo | O que acontece | Motor que dá o acabamento |
| --- | --- | --- |
| Pedido | cartão de vidro "Você pediu · …" se escreve | Retenção (vidro, digitação) |
| Superfície entra | a janela entra arrastada pelo canto, em perspectiva, com moldura e medida | Agentes ao Vivo (moldura) + free transform |
| Montagem | cursores com nome montam peça por peça; camadas explodidas em 3D; câmera orbita | Agentes ao Vivo (cursores, pílula de camadas) + câmera 3D |
| Herói | um objeto 3D cai e explode em raios; cards abrem em leque | Córtex (raios, leque, peças 3D, caixa com rótulos) |
| Ênfase | anel desenhado à mão, cometa sublinhando, cruzes lima | Retenção |
| Prova | a solução funciona: botão clicado, mensagem respondida, card que anda no funil, PR que passa nos testes | específico da superfície |
| Aprovação | "A Luna quer · …" e o cursor "Você" aprova | Luna (gate humano) |
| No ar | flash, varredura de luz, pílula "No ar" | Córtex (flash) |
| Assinatura | ícone, nome e um botão | cartela limpa (no máximo 3 textos) |

## 3. Superfícies (o catálogo do motor)
| Superfície | Pedido de exemplo | O que os agentes montam | A prova | Para quem vende |
| --- | --- | --- | --- | --- |
| Site / landing | "a página da padaria" | topo, título, botão, imagem 3D, cards | clique em "Fazer pedido" | agências, negócio local |
| CRM | "um funil para meus leads do Instagram" | colunas do funil, cards de lead, campos, etiquetas | um lead novo entra e anda até "Fechado" | operações, vendas, advocacia |
| Automação / trilha | "responder todo lead em 1 minuto" | nós do fluxo (gatilho, condição, ação), conectores ligando | o fluxo roda e cada nó acende em verde | operações, CRM |
| Conversa | "atender no WhatsApp" | balões, respostas rápidas, botão, agenda | o cliente pergunta e a resposta chega | atendimento, vendas |
| Anúncio / criativo | "um anúncio para o Black Friday" | quadro 9:16, gancho, oferta, CTA, variações A/B | o painel mostra as 3 variações rodando | ads, publicidade |
| Post / carrossel | "um carrossel sobre preço" | 5 lâminas lado a lado, capa, texto, marca | o carrossel desliza e entra na grade do feed | redes sociais, agência |
| Design | "a marca da cafeteria" | prancha: logo, paleta, tipos, aplicações | a marca aplicada no copo e na fachada | design |
| Motion | "um reel do produto" | linha do tempo com clipes, legendas, keyframes | o reel toca no celular | motion, VMF |
| Time de agentes | "um time para minha loja" | cards dos agentes com cargo, canais, rotinas | o primeiro resumo do dia chega | Luna |
| Repositório GitHub | "corrigir o login" | árvore de arquivos, diff linha a linha, PR | os testes ficam verdes e o PR é aprovado | dev |

## 4. O filme combinado (proposta de peça)
"A Luna monta tudo", 20 a 25 s, 9:16 e 4:5:
1. 0 a 2 s: pedido em vidro.
2. 2 a 16 s: quatro montagens de 3 a 4 s, cortadas no ritmo do Córtex (corte seco, cada uma com um herói): site, CRM, automação e anúncio. A câmera de uma termina no ponto onde a próxima começa (emenda com velocidade casada).
3. 16 a 19 s: as quatro superfícies voltam juntas em perspectiva, como camadas de um só sistema (Perspectiva 3D).
4. 19 a 22 s: assinatura limpa.

## 5. Como o motor fica por dentro
- **Um plano JSON por peça:** `superficies[]`, cada uma com `tipo`, `pedido`, `pecas[]` (o que é montado, por qual agente, em que ordem), `prova`, `heroi` (bloco do Córtex) e `enfase` (bloco do Retenção).
- **Um "kit" por superfície:** HTML e CSS da superfície vazia + a lista de peças. O motor faz o resto (cursores presos à projeção, camadas, câmera, raios, anel, pílula, som por evento).
- **Render:** o mesmo da v2 (Playwright quadro a quadro, borrão por subquadros, ffmpeg) e o som pela pilha do Córtex, em -14 LUFS.
- **Saídas:** 4:5, 9:16 e 16:9 do mesmo plano.

## 6. Onde mais o motor serve além de vídeo
O mesmo plano roda ao vivo no navegador. Isso abre usos fora do anúncio:
- demonstração dentro do site e do app Luna (a montagem toca na página de cada função);
- onboarding: o usuário vê o próprio pedido sendo montado;
- prova em proposta comercial: a solução do cliente montada na frente dele;
- aula da escola VMF: cada superfície vira uma aula de "como o agente pensa".

## 7. Ordem de construção (proposta)
1. Extrair o motor da v2 para planos JSON (superfície "site").
2. Kits CRM e automação (mais pedidos do grupo hoje: CRM VMF, Ribeiro Advocacia).
3. Kits anúncio e post (Publicidade e Instagram da Luna).
4. Filme combinado "A Luna monta tudo".
5. Kits conversa, design, motion, agentes e GitHub.

## 8. O que espera o Luiz
- **G2:** aprovar o desenho e a ordem acima.
- **G5:** cada peça antes de ir ao ar.
