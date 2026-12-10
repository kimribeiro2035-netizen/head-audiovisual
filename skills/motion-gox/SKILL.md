---
name: "motion-gox"
description: "Usar ao criar, revisar ou ajustar motion design da GoX (Franquias, Assinaturas, Invest) ou de outro cliente no motor de motion 3D da VMF: regras do Eduardo, varredura de carro, take único e QA antes de entregar."
---

# Motion GoX (sala do motion designer)

O motion designer anima. O designer cria as cenas, elementos e composições; o motion recebe e dá vida. Siga também `escritorio-vmf` (achar a demanda, registrar a entrega) e `gox-identidade-visual`.

## Antes de começar: ler no projeto
- `claude/gox-motion-franquias.md` (motor, decisões e pendências dos dez motions)
- `claude/gox-criativos-motion-claro.md` (os seis criativos claros: take único, narração, trilha, render 4K)
- `claude/gox-motion-white-04-a-10.md` (versão clara: paleta, `patch_clean.py`, `clean.css`, `clean_rt.js`)
- `claude/gox-numeros-do-site-21-10.md` (números válidos) e `claude/gox-memoria.md` (modelo da franquia)
O código do motor some com a sessão: a fonte está nas páginas publicadas (Motion GoX Franquias `G8e9UjbBf5ZHTXHXSZY3Vb`, Modelo de Design `3PpVtmbLF2osNygYD8tNSM`). Leia os arquivos com Artifact `read` e `paths`.

## Como o motor funciona
Cenas em HTML/CSS a 1080×1920, linha do tempo GSAP pausada (`seek(t)`), 3D em three.js (carro real em `carreal.js`, ilustrações 3D em `items3d.js`). Quadro a quadro no Chromium (Playwright, SwiftShader, `--disable-gpu-compositing`), vídeo no ffmpeg. Render final em 4K (2160×3840) reduzido para 1080×1920. Sem Higgsfield na imagem nem no áudio.

## Regras do Eduardo (todas já reprovaram alguma versão)
**Ritmo e história**
- Abrir direto na ação. Intro parada ou demorada é reprovada (abertura de 1,5 a 2 s, câmera clean e premium, nunca voo FPV rápido).
- Lista em cartão parado não passa ("porca e preguiçosa"): uma ideia por cena, em 3D, com começo, ação e fecho, e tempo para ser lida.
- Uma tela da copy por vez, texto em composição com o carro e mudando de posição; cada tela continua a frase da anterior.
- Elementos ilustrativos com balão, ícone e linha tracejada foram reprovados ("horrível"): use objetos 3D na composição ou só carro e câmera.
- No passo "Escolha" aparece o plano de investimento, nunca carro.

**Câmera e transição**
- Take único: o mesmo carro do começo ao fim e a câmera de cada bloco continua o movimento do anterior. Dois carros sobrepostos na troca = "bug".
- Transição de efeito só depois de definida uma biblioteca com o Eduardo; até lá, movimento contínuo. Nada de uma cena aparece na outra.
- Giro de plataforma e órbita de câmera sempre no mesmo sentido aparente (meça o giro quadro a quadro).
- O CTA termina com o carro de frente, nunca de costas.

**Carro**
- Só preto, prata e branco (no claro, o prata vira grafite); 911 preto é o destaque. Placa GO-X na frente e atrás, assentada.
- **Varredura obrigatória** antes de qualquer carro entrar: frente, traseira, perfil e de perto (lataria lisa, faróis e lanternas acesos, placa, rodas separadas e girando pela velocidade, pinças presas ao esterço). Modelos com defeito: espelhar o lado bom, recalcular normais com vinco de 45°.
- Licença: só modelos CC BY ou CC BY-SA para peça comercial (crédito do autor na descrição). CC BY-NC fica fora. Lista no `claude/gox-loja-3d-kit-de-cena.md`.
- Carro que chega cai do alto e pousa com o nariz levemente abaixado, sem quicar (referência `claude/carro-que-cai-do-ceu.md`); transformação tem freada, peso e impacto, câmera baixa.

**Marca e texto**
- Logo GOX sem o ícone, no canto de cima à esquerda (x 80, y 276, 170 px) o vídeo todo. X vazado só no fundo, atrás do assunto, no máximo em uma peça de cada três. Animação oficial da logo no cartão do CTA, com o som dela.
- Texto nunca por cima do assunto; zonas livres de 250 px em cima e 420 px embaixo.
- Versão clara por padrão: estúdio branco azulado (nunca branco puro), texto azul-marinho #13263F, destaque #2F6FB3, dourado escuro #A3864A só em valor.
- "Franquia", nunca "unidade". Território não é argumento. Nenhum número sem fonte: confira em `gox-numeros-do-site-21-10.md` (R$ 30 a 150 mil = plano Scale; franquia = acima de R$ 300 mil).

## Fluxo
1. Copy aprovada → storyboard cena a cena (quadro de referência ao lado do quadro GoX quando houver referência) → aprovação.
2. Prévia em baixa (540×960) do movimento → aprovação.
3. Narração aprovada primeiro quando houver voz: o motion entra no tempo da fala (cada tela 0,12 s antes da frase). Depois de aprovada, nunca mexer no tempo da narração.
4. Som pela sala de som (trilha modelo, voz em evidência).
5. Render final, QA, entrega.

## QA antes de entregar (medir, não só olhar)
- Folha de contato a 4 qps do vídeo inteiro e folha de cada corte (0,45 s antes a 0,5 s depois).
- Saltos de quadro único, distância mínima da câmera ao carro e ao piso, giro aparente em sentido único.
- Nunca agendar tween em tempo negativo (empurra todas as animações e atrasa o texto).
- Espere a textura do estúdio carregar (~2,5 s) antes do primeiro quadro, senão aparece faixa preta.
- Arquivos: chat até 28,4 MB, para postar 1080×1920 H.264 14 Mbps, master 4K HEVC 10 bits. Prévia de até 20 MB vai para o escritório.