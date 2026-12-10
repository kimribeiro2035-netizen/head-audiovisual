# Motionteca GoX · aba "Coleta da web" (referências coletadas na web)

Criada em 28/10/2026 a pedido do Eduardo: as referências que a rotina "Biblioteca de motion GoX" coleta na web precisam ficar visíveis num lugar só, com favoritar, selecionar e usar na geração de motion.

**Atualização 29/10/2026:** o Eduardo não estava achando a coleta. A aba foi renomeada de "Da web" para **"Coleta da web"** e virou a primeira aba, a que abre quando a página carrega. Mostra a data da última coleta e quando roda a próxima. A biblioteca do Opus/Envato foi reduzida aos 13 favoritos (aba "★ Favoritos"). O texto da tarefa agendada foi atualizado com o nome novo da aba e passou a ler também `favs/main` para seguir o gosto do Eduardo.

**Atualização 30/10/2026, regra 1: só fica referência com vídeo de prévia que toca dentro da Motionteca.** "O que tiver vídeo prévia eu quero poder visualizar na Motionteca, o que não tiver pode excluir." / "Referência sem vídeo não tem como você aprender." Ficaram 18 das 56 coletadas. Saíram 38: 15 que só tinham vídeo no YouTube ou no Vimeo (pedem login e a página do artifact não pode embutir player externo; o Eduardo escolheu excluir), e as que não tinham vídeo nenhum ou estavam bloqueadas (2 do lbbonline, Skillshare etc.).

**Atualização 30/10/2026, regra 2: a referência entra completa.** "A coleta de referências deve aparecer por completo na ferramenta." O projeto de Banking do Behance tinha 14 animações e só aparecia uma. Agora cada referência guarda **todos** os vídeos em `videos`: o card mostra o primeiro em loop com o selo "N vídeos", e ao abrir aparece a galeria com todos tocando; tocar num deles mostra grande. Em 30/10 eram 18 referências e cerca de 120 vídeos (Banking 13, Kinetic Typography 20, 60fps 12, Pinterest 12 e 6, Dribbble 9, Venuex 8, Nu 8, SaaS 7, Guardian 5, Buck 5; as demais têm 1). Vídeos de Vimeo/YouTube dentro dessas páginas continuam de fora; galerias de muitos autores (tag do Dribbble, 60fps, Pinterest) vão até 12.

**Atualização 30/10/2026, regra 3: favoritar vídeo por vídeo.** "Desse jeito eu não consigo favoritar individualmente." Cada vídeo da galeria tem a sua ☆. Os favoritos ficam em `webmarks/{id}.vfav` (lista de `/_blob/<id>`). O card mostra "N vídeos · ★ k", a galeria tem o botão "Só os favoritos", a Memória tem a seção "Vídeos favoritos" (abre a referência já naquele vídeo) e o prompt gerado diz "Vídeos que a equipe favoritou: nº 3, 5 (de 13)". A rotina lê `vfav` como o sinal mais forte do gosto do Eduardo.

**Ferramenta:** https://claude.ai/artifact/DUA34TSmvf7ExCN5r13HbJ, aba **Coleta da web** (complementa o doc `claude/motionteca-gox-biblioteca-opus.md`).

## Como funciona
- **Dados:** coleção `webrefs` do banco da Motionteca, um documento por referência, com os campos titulo, url, fonte, frente (1 a 3 códigos), tipo, resumo, porque, aplicar, nivel (`verificado` ou `so-titulo`), coletado (AAAA-MM-DD), **videos** (lista de `/_blob/<id>`, todos os vídeos da referência) e **video** (o primeiro, capa do card, obrigatório). Os vídeos são mp4 até 480–640 px subidos como asset do artifact. A página lê ao vivo; o selo "nova" dura 7 dias. O arquivo `webrefs.json` publicado junto é só uma cópia de reserva.
- **Filtros:** frente (Transições, Projeção 3D, Elementos, Gamificada, Cenário, Tipografia, Minimalismo, Publicidade, Princípios, Tendências), tipo, só conferidas, só favoritas, ordem (recentes, favoritas primeiro, A a Z). A busca do topo também filtra esta aba.
- **Favoritar e anotar:** a estrela da referência, a nota e as estrelas de cada vídeo ficam em `webmarks/{id}` (`fav`, `note`, `vfav`, `at`, `by`), compartilhadas com a equipe. As favoritas e os vídeos favoritos aparecem na aba Memória.
- **Usar:** "+ Usar na receita" põe a referência na receita (`MIX.web`). "Gerar prompt" acrescenta a seção "Referências da web: o que pegar de cada uma", com os números dos vídeos favoritos.

## Rotina
A tarefa agendada "Biblioteca de motion GoX" (sábado e domingo às 6h53, horário de São Paulo) grava em `webrefs`. Desde 30/10 ela só grava referência depois de conseguir os vídeos e traz **todos** os vídeos/GIFs da página (Behance pelo navegador rolando até o fim; Dribbble pelos `small-*.mp4`), converte com ffmpeg (até 480 px, 24 fps, H.264 crf 30, sem áudio, até 12 s), sobe como asset e grava `videos` e `video`. Sem vídeo, não grava. YouTube e Vimeo não valem. Usa os vídeos favoritos (`vfav`) para guiar a busca e diz na mensagem qual guiou. Nunca escreve em marks, recipes, favs, media nem webmarks, nunca apaga documento nem asset e não republica a página. Limite: 6 referências, 80 vídeos e 60 MB por dia.

## Armazenamento
A cota de arquivos do artifact é de 1 GB. Em 30/10 estava em 82% porque os vídeos dos motions removidos da biblioteca continuam guardados. O botão "Apagar esses vídeos", no fim da aba ★ Favoritos, apaga de uma vez os antigos que não são dos 13 favoritos nem das referências da web (protege `video` e todos os `videos`). Os ~120 vídeos da coleta somam só ~13 MB.

## Detalhe técnico
A estrela das referências usa a classe `wstar` e a dos vídeos `vstar` (com `data-vfav`), e não `star`, porque a página tem um ouvinte de clique para `.star` que favorita estilos. Ao favoritar um vídeo a ficha é redesenhada mantendo o vídeo grande, o ponto do vídeo e a rolagem. Vídeo externo (YouTube, Vimeo, link direto de outro site) não toca na página por causa da política de segurança do artifact: tudo tem que ser asset.
