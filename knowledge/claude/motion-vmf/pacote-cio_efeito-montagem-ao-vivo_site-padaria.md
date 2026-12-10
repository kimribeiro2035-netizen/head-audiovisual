# Efeito "agentes montando o site" · pacote de conhecimento para o CIO de Motion Design (05/12/2026)

De: chat "Animação 3D do site Luna" (head audiovisual), a pedido do Luiz em 05/12, 00h19.
Para: CIO de Motion Design do Videomaker do Futuro (`claude/cio-motion-design-missao.md`), com a skill `braco-direito-luna`.
Uso: entra no diagnóstico (item 1 da missão) como prova de 3D e cinema em código, e no inventário de motores (item 4).

## 1. A peça (fato)
- Arquivo: `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_cena-3d-propria_4x5_13s_2026-11-27_v1-final-com-3-linhas.mp4` (cópia no projeto). Folha de contato: `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_cena-3d-propria_4x5_13s_2026-11-27_v1-final-com-3-linhas_folha.jpg`.
- 1080×1350 (4:5), 13,4 s, 30 qps, H.264 14 Mbps, com som. Feita em 27/11/2026.
- Marca: Luna. Copy final tirada do site ("Peça uma página em palavras e veja os gatinhos montarem ao vivo.", "Baixar grátis · lunathecat.com").
- Status: entregue no chat, **sem G5 do Luiz**. Não está na Biblioteca de Motions (a biblioteca conta 13 do "gatos subindo", que é outra peça). Entra na biblioteca como "teste" até o Aprovar.
- Doc original: `claude/luna-motion-gatinhos-montando-site.md`.

## 2. O que o efeito é, em uma frase
Um pedido em palavras vira uma página real montada na tela por agentes com nome (cursores), com as camadas explodidas em 3D, câmera orbitando, aprovação humana e "No ar", e depois a página se desmonta ao contrário. É o "free transform" dos reels de editor, aplicado a UI de SaaS.

## 3. Estrutura em 7 tempos (o molde)
| Tempo | Segundos | O que acontece | Por que funciona |
| --- | --- | --- | --- |
| 1. Pedido | 0 a 0,9 | Líder aparece ("chamando o time"); cartão de vidro "Você pediu · <o pedido>" se escreve | Gancho: o espectador lê o pedido antes de ver a mágica |
| 2. Janela entra | 0,9 a 2,1 | O líder puxa a janela do navegador pelo canto, em perspectiva (free transform) | Movimento de "mão" reconhecível dos reels de editor |
| 3. Montagem | 2,1 a 5,3 | O time sai do líder em leque; camadas da página explodidas em profundidade; câmera orbita. Cada agente faz uma peça: título letra por letra, texto e topo, botão e objeto 3D que cai do alto, cards puxados pelo canto, rodapé. Alças verdes de seleção com etiqueta (Topo, Título, Texto, Botão, Imagem 3D, Card, Rodapé) | Cada quadro muda; o olho segue nomes e alças |
| 4. Assentamento | 5,3 a 6 | Camadas voltam ao plano com flash e varredura de luz | Respiro e "pronto" visual |
| 5. Prova e aprovação | 6 a 8,6 | O líder testa o botão ("Pedido recebido"); cartão "<Líder> quer · Publicar a página nova"; cursor "Você" aprova; endereço vira o domínio; pílula "No ar" | Mostra controle humano (gate), não só automação |
| 6. Desmontagem | 8,6 a 10 | Tudo sai ao contrário, rápido; janela puxada pelo canto até sumir | Fecho de loop, como a referência |
| 7. Cartela | 10 a 13,4 | Ícone, claim do site com uma palavra em serifa itálica, CTA; agentes em volta, líder clica no CTA | Marca e ação |

## 4. Técnica (como foi feito)
- **Cena:** HTML e CSS 3D (perspective, camadas com translateZ), linha do tempo GSAP pausada e avançada por `seek(t)` quadro a quadro. Os cursores são posicionados pela projeção real dos elementos na tela (getBoundingClientRect depois da transformação 3D), por isso "seguram" a peça mesmo com a câmera girando.
- **Objeto 3D:** pão em three.js: esfera deformada com ruído, corte em cruz com bordas levantadas, cor por vértice, luz quente e contraluz verde da marca. Qualquer produto pode entrar no lugar (o objeto 3D é o "herói" do tempo 3).
- **Efeitos de cinema:**
  - profundidade de campo nos cartões fora de foco (blur por camada conforme Z);
  - varredura de luz e flash no assentamento;
  - tremor de câmera no impacto do objeto 3D;
  - grão de filme e vinheta por cima;
  - borrão de movimento: render a 120 qps e média de 3 quadros para cada quadro de 30 qps (quadros de 4, média de 3, para não duplicar imagem).
- **Render:** `render.py` com Playwright (captura quadro a quadro) e ffmpeg (montagem, H.264).
- **Som:** sintetizado no código (cliques, digitação, whoosh, impacto, sinos, pad leve). É provisório: em anúncio, entra a trilha da sala de som e o master a -14 LUFS.
- **Assets:** tudo do site no ar (avatares dos gatos, ícone, fundo aurora escura, grão, Inter, Fraunces, Newsreader, Plex Mono).

## 5. QA que foi rodado e o que ainda falta
- Feito: folha de contato a 3 qps; saltos entre quadros medidos (nenhum acima de 2,1× os vizinhos depois de corrigir a sobreposição de dois movimentos de câmera em 7,2 s e as imagens duplicadas do borrão).
- **Não medido:** LUFS (o som é provisório), legenda na área segura do 9:16 (não existe versão 9:16), fonte de número (não há número na peça).
- Lições que viram regra do departamento:
  1. Dois movimentos de câmera não podem se sobrepor sem curva única; sobreposição gera tranco. Medir salto de quadro em toda peça com câmera.
  2. Borrão de movimento por média de quadros: a janela de média tem de ser menor que o passo, senão sai imagem dupla.
  3. Cursor de agente sempre preso à projeção do elemento, nunca a coordenada fixa.

## 6. Onde isso entra nos motores (recomendação)
- O tempo 3 a 5 é o mesmo território do **motor-agentes-ao-vivo** (cursores com nome montando um site real; sai em 16:9 e 9:16, sem som). Esta peça acrescenta o que o motor não tem: camadas explodidas em 3D, câmera orbitando, objeto three.js, free transform da janela, desmontagem e os efeitos de cinema.
- **Recomendação:** não criar motor novo. Propor ao Luiz (G2) subir estes itens como "modo cinema" do motor-agentes-ao-vivo, e usar a peça como exemplo de referência do motor na biblioteca.
- Também serve de prova para a função **3D e Cinema em Código** do organograma.

## 7. Limites (fato)
- **Código recuperado em 05/12:** estava anexado ao chat de 27/11. A versão atual (v2) está em `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/codigo_luna_motion_montagem-site-padaria_v2/`, com o LEIA-ME para renderizar.
- Só existe em 4:5 e na versão escura.
- Som provisório.

## 8. Próximas peças possíveis (para a fila do CIO, como OS-M)
```
OS-M-<nº> · Agentes montando o site · 9:16 Reels
Frente: Institucional (Luna)
Para: VMF Motion e 3D
Formato e duração: 9:16 (+ 4:5 já existe) · 13 a 15 s
Copy: a da peça de 27/11 (site lunathecat.com) · deixas: os 7 tempos deste doc
Motor e cena: motor-agentes-ao-vivo + modo cinema (seção 4)
Referência: claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_cena-3d-propria_4x5_13s_2026-11-27_v1-final-com-3-linhas.mp4 · pegar: os 7 tempos, câmera, efeitos · não copiar: proporção 4:5
Som: trilha da sala de som · master -14 LUFS
Entrega: motion/pecas/<OS>/<OS>_9x16_v1.mp4 + capa + plano JSON
Prazo: [pendência]
Antes de devolver: QA (salto de quadro, LUFS, área segura, marca, CTA) com números medidos
Devolver em: canal do VMF Motion e 3D, marcando o CIO
Não fazer: publicar, mudar copy, inventar número
```
Outras: versão clara; o mesmo molde para outras marcas do grupo (Future Club, FutureCut, CRM) trocando o pedido, a página e o objeto 3D.

## 9. O que espera o Luiz
- **G5:** aprovar a peça 4:5 para entrar na biblioteca como "entregue".
- **G2:** o "modo cinema" virar parte do motor-agentes-ao-vivo.
Enquanto isso, o CIO pode usar a peça como prova no diagnóstico e reconstruir o código como prova técnica (não precisa de gate).

## 10. v2 (05/12/2026), depois da revisão do Luiz
Correções pedidas: o final tinha texto demais (3 linhas) e não parecia fim de filme de SaaS; faltavam os nossos motores na montagem.
- Vídeo: `claude/motion-vmf/pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_agentes-cortex-retencao_4x5_13s_2026-12-05_v2-final-limpo.mp4` (4:5, 13 s, -13,9 LUFS, pico -2,1 dB). Folha: `pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_agentes-cortex-retencao_4x5_13s_2026-12-05_v2-final-limpo_folha.jpg`.
- **Final novo (regra que entra no departamento):** assinatura com no máximo 3 textos. Ícone entra com anel desenhado e cruzes, desliza e revela o nome "Luna" (lockup), botão "Baixar grátis · lunathecat.com" e um clique da Luna. Nenhuma frase longa na cartela.
- **Motores dentro da montagem:**
  - Agentes ao Vivo: moldura tracejada com medida ("Moldura 880 × 960") e a pílula "5 gatos · N / 34 camadas · pronto ✓" contando a obra;
  - Córtex: raios coloridos no impacto do pão, cards entrando em leque (empilhados e abrindo pelo canto), caixa do título com rótulo em cima e embaixo, e o som por evento da pilha do Córtex;
  - Retenção: cometa sublinhando "quentinho", anel desenhado à mão no "7h." e cruzes lima, que voltam na assinatura em volta do ícone.
- QA medido: 0 quadros parados em 389; 3 saltos acima de 2,1× (3,53 s é a quebra de linha do título; 3,80 e 4,00 s são o leque abrindo), todos de propósito.
- A melhorar na v3: o rótulo de baixo do título encosta no rótulo "Texto"; o cursor da Mia sobe rápido demais para buscar o pão (borrão forte em 3,4 s); 0,3 s de tela vazia antes do ícone.
- Próximo passo do departamento: `claude/motion-vmf/motor-montagem-ao-vivo_desenho-universal_2026-12-05.md` (o mesmo motor para CRM, automação, conversa, anúncio, post, design, motion, agentes e GitHub).

## 11. v3 do site + primeiras superfícies do Montagem ao Vivo (05/12/2026, 05h)
| Peça | Pasta | QA |
| --- | --- | --- |
| Site da padaria v3 (janela vira o ícone, cursores corrigidos) | `pecas/luna_motion_montagem-site-padaria/` | 13 s · -13,9 LUFS · 0 parados · saltos 3,53/3,80/4,00 s (quebra de linha e leque, de propósito) |
| CRM funil Instagram v1 (colunas, leads em leque, interruptor com raios, lead novo anda até Fechado) | `pecas/luna_motion_montagem-crm-funil-instagram/` | 13 s · -13,9 LUFS · 0 parados · 1 salto 4,50 s (raios) |
| Automação resposta na hora v1 (nós, fios, selo "Fluxo válido" com raios, pulso acende cada passo) | `pecas/luna_motion_montagem-automacao-resposta-na-hora/` | 13 s · -13,9 LUFS · 0 parados · 0 saltos |
- Cada pasta tem o vídeo, a folha e o código. Correção do cursor preso: caret só zera a opacidade e a A() guarda a última posição válida.
- Página visual com os 3 vídeos: https://claude.ai/artifact/W2RKR9FXSk8CCEKUjv8ZCu
