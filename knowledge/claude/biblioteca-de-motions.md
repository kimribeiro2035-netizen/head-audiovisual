# Biblioteca de Motions (03/12/2026, atualizada em 04/12, 11h30)

Pedido do Luiz em 03/12, às 22h43: uma biblioteca dos motions de Luna, VMF, Future Sound, Liquid Glass, FutureCut, CRM e Bumma. É a base da biblioteca de estilos do FM Diretor Criativo (`claude/future-motion-ads-produto-missao.md`).

## Onde está
`~/Downloads/Biblioteca de Motions/` no Mac.
- `index.html`: galeria por marca. Abrir no navegador; passar o mouse toca, clicar liga o som. Os vídeos não foram copiados: a página aponta para o arquivo original (`../<pasta do projeto>/...`).
- `biblioteca.json`: um item por motion com marca, motor, status (entregue ou teste), formato, resolução, duração, som, caminho e cópias repetidas.
- `posters/`: um quadro de cada vídeo.
- `gerar.py` + `lista.txt`: para atualizar, refazer a lista com o `find` e rodar `python3 gerar.py lista.txt` na pasta. As saídas de teste do app FutureCut (`saida-CUT-*`) ficam fora: não são motion.

## O que entrou (130 motions, sem repetição por conteúdo; versões -mute, -leve e -draft ficaram fora)
| Marca | Motions | De onde |
| --- | --- | --- |
| Luna | 42 | Testes dos estilos do Agentic Motion Designer na marca (27), o site "gatos subindo" (13) e a demo do Motor Editorial em 16:9 e 9:16 (2, em 03/12) |
| VMF | 39 | Vídeos de sites em rolagem, 16:9 e stories (34), os moldes da edição automática (3), o exemplo do Motor Córtex (28 s, 16:9, marca VMF) e o do Motor Perspectiva 3D (9,6 s, 9:16, vídeo de banco), os dois de 04/12 |
| Future Sound | 4 | Logo animada v7 e o fundo de cetim (o mesmo cetim está no FutureCut) |
| Liquid Glass | 25 | Future Glass: botões, ícones, navegação, fluxos e herói |
| Future Club | 20 | Anúncios do motion designer (16), Agentes ao Vivo (3) e o BF Future Club |
| FutureCut | 0 próprios | Só usa o cetim do Future Sound |
| CRM | 0 | Nenhum motion ainda |
| Bumma | 0 | Só o ícone |

## Regras
- **Laranja na galeria:** motion feito com o Agentic Motion Designer (43 peças). Serve de referência de estilo interno; não entra no Future Motion Ads nem sai para fora.
- Motores nossos que podem entrar no produto: Editorial, Córtex, Perspectiva 3D, Agentes ao Vivo, motor-retencao e presenter-reel.
- Referências de terceiros (`motion-referencias/`, `referencias/`, pins) ficaram fora: são coleção, não produção nossa. A exceção são os `exemplo-motor-v1.mp4`, que estão na pasta `referencias/` dos motores mas são renders nossos.
- Próximas peças a pedir ao Future Motion: CRM, Bumma e FutureCut (motion próprio).
