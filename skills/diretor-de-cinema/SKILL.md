---
name: "diretor-de-cinema"
description: "Dirigir propaganda feita por IA (Seedance 2.5 / Magnific) para parecer filmada de verdade: bíblia do projeto, stills fotográficas aprovadas antes do vídeo, prompts por cena com papel de cada referência, QA anti-CGI."
---

# Diretor de cinema para propaganda feita por IA

Use quando o pedido for gerar cenas de propaganda por IA (loja, carro, cliente, produto, fundador) e o resultado tiver de passar por **filmado**, não por game, render 3D ou "cara de IA". Também quando o VMF disser "ficou estilo game", "não ficou realista", "parece IA".

Base: adaptado de três repositórios abertos, com crédito:
- `smixs/visual-skills` (Serge Shima, CC BY 4.0): Details Law, regras universais, papel das referências, de-slop.
- `dunkeyyfong/ai-film-director` (MIT): fases com portão, bíblia do projeto, QA de stills PASS/FIX/REDO.
- `OSideMedia/higgsfield-ai-prompt-skill` (MIT): modos do Seedance 2.5, catálogo de falhas.

## Princípio
O vídeo amplifica o que está na referência. **Referência de render 3D gera vídeo com cara de game.** Por isso nenhuma cena vai para o vídeo sem uma still fotográfica aprovada antes (é barata: ~150 créditos contra ~4.000–7.000 de um take).

## Fases (cada uma termina com OK do VMF)

### 0. Briefing
Qual cena, quanto tempo no áudio, o que precisa aparecer, o que não pode aparecer. Ler o roteiro e o doc do criativo no projeto.

### 1. Bíblia do projeto (uma vez por cliente, atualizar quando mudar)
- **Bloco do lugar:** descrição física e medível do lugar real (GOX: fachada de container amarelo com ripas verticais, letreiro GOX branco em 3D, torre preta com o X, volume preto com vidro, showroom de vidro, piso de madeira no térreo). Fonte: renders do projeto 3D, usados só para **arquitetura**.
- **Bloco de cada carro:** modelo, ano, cor, rodas, placa (GOX: Cayenne preto fosco, Range Rover Sport preto e branco, Panamera 4 branco, Commander Overland branco, Corolla XEi branco).
- **Bloco de pessoas:** Thiago (prancha v9, ver `lipsync-realista`), cliente (sem rosto ou de costas), equipe.
- **Bloco de look:** câmera, lente, luz, grão e cor do filme inteiro. Repetir igual em todo prompt.
- **Proibido:** o que nunca entra (cenário de gravação do Thiago com microfone; Thiago assinando no lugar do cliente; página de jornal gerada; logo de marca em destaque).

### 2. Stills fotográficas (location plates e keyframes)
- Transformar cada render 3D numa **foto real** do lugar antes de animar: "a real photograph of this building, taken on [câmera/lente], [hora do dia]", com o render como referência só de forma e layout.
- Pedir o **processo de captura**, não adjetivo: "frame grab from ARRI Alexa 35 footage, 35mm lens, natural late-afternoon light", "35mm film scan with fine grain and soft halation".
- **Imperfeições com lugar** (no mínimo três por still): poeira no para-choque, marcas de pneu no asfalto, poça perto do meio-fio, reflexo irregular no vidro, letreiro com leve sujeira, folhas no chão, fita de vedação no container.
- **Vida no quadro:** uma pessoa ao fundo fora de foco, vento em árvore, carro passando na rua.
- Tirar do render o que é "de game": zebra vermelha e branca de pista, asfalto chapado, céu azul perfeito, sombra dura e limpa, superfícies sem uso.
- Palavras proibidas no prompt (empurram para o look de IA): cinematic, photorealistic, ultra-realistic, 4K, 8K, hyper-detailed, masterpiece, stunning, epic, sharp focus, flawless.

### 3. QA das stills (antes de gastar vídeo)
Nota 0–2 em: identidade, figurino e objetos, anatomia (mãos, dedos), estilo igual à bíblia, luz e cor, composição para o movimento planejado, lugar igual ao bloco, quadro limpo (sem texto, logo, objeto duplicado), animabilidade. Tabela do que mudou (OK, MUDOU, DERIVOU, FALTA, SOBRA). Veredito **PASS / FIX / REDO**; FIX muda uma coisa só; depois de dois FIX falhos, REDO com outra abordagem.

### 4. Prompt de vídeo por cena (Seedance 2.5)
- **Ordem:** sujeito e ação primeiro; câmera, luz e lugar no meio; look no fim.
- **Papel de cada referência, por escrito:** "@Image 1 define só a arquitetura da loja; não use a textura, o asfalto nem os carros do render", "@Image 2 define só o formato e a cor do Range Rover branco; ignore o fundo branco do catálogo". Referência sem papel vaza no quadro.
- **Details Law:** todo plano leva uma pressão do ambiente (luz baixa de fim de tarde, poeira no ar, asfalto úmido), uma micro-ação física (pneu deformando ao virar, suspensão assentando, mão apertando a chave) e um motivo visual (reflexo do letreiro na lataria).
- **Física e consequência:** descrever o efeito, não só a ação ("o pneu dianteiro esterça e a carroceria inclina levemente na saída da rampa").
- **Um movimento de câmera por plano**, feito por operador humano: gimbal com leve balanço, steadicam, câmera na mão contida. Grua perfeita e travelling robótico parecem game.
- **Lente sempre dita** (24, 35, 50, 85 mm) e **imagem final dita** ("termina com o letreiro GOX refletido no capô").
- Duração 4–9 s por plano; até 2 planos por geração com corte.

### 5. QA do vídeo
Reprova se: carro deforma ou funde com outro; placa ou letreiro muda de letra; movimento de câmera sem peso; superfícies sem textura; texto inventado na tela; mão com dedo a mais; luz muda de direção no meio. Conferir a frota e o letreiro quadro a quadro.

### 6. Pós
Correção de cor igual em todos os planos, grão leve no filme inteiro, textos e números só na edição, selo de IA na publicação.

## Custos (Magnific)
Still Nano Banana Pro 4K ~150 · Seedance 2.5 1080p ~790/s, 720p ~440/s. Sempre `simulate_cost` antes e pedir OK.

## Regras GOX que já valem
- Loja = projeto 3D (R. Musas com Raja Gabáglia), não o galpão dos takes de respiro.
- Quem assina o contrato é o cliente. O cenário de gravação do Thiago não entra nas cenas de apoio.
- Tablet do Valor não é gerado por IA.
- Placa: confirmar "GOX" × "GO-X" antes de gerar.