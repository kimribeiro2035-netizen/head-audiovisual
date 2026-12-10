---
name: motor-cortex
description: "Fazer filme de produto ou lançamento SaaS no estilo Córtex: baralho de cartões 3D, explosão de raios com peças 3D, texto cinético com caixa de seleção, degradês vivos, objeto 3D com chuva de moedas, toros 3D, leque de cards de produto, interruptor e cartela final, em 16:9 ou 9:16. O motor vem dentro da skill (pasta motor/)."
---

# Motor Córtex (criativo, v1 03/12/2026)

Um plano JSON de blocos vira um filme de motion de produto (1920×1080 ou 1080×1920, 30 qps) com borrão de movimento real e som por evento. Tudo está em `motor/`. Leia `motor/LEIA-ME.md` (todos os campos de cada bloco) antes de começar.

## Blocos
- **baralho:** pilha de cartões 3D (título com ponto vermelho, fichas de ícone, objeto 3D saindo) que sobe e explode;
- **raios + peca:** explosão de raios coloridos e peças 3D em diamante com rótulo e adesivo, com cursor clicando;
- **texto:** entrada `letras`, `blur`, `sobe`, `digitar`; `esticar` ("maaaais"); `caixa` de seleção estilo editor com rótulos;
- **objeto + chuva:** objeto 3D (emoji 3D ou PNG próprio) com chuva de moedas/objetos;
- **toro:** "0" 3D grande, para "Zero taxa", "0 mensalidade";
- **leque:** cards de produto (painel pastel, objeto, título, texto, botão "Incluído →") entrando um a um em leque;
- **toggle, botao, cursor**; **fundos:** branco, preto, degradê vivo que anda, azul; câmera com zoom por cena.

## 1. Preparar (uma vez por máquina)
`bash motor/preparar.sh`. Fumaça: `cd motor && python3 gravar.py planos/teste-vmf.json teste.mp4 --previa`.

## 2. Fazer um filme
1. **Roteiro em batidas de 2–5 s** seguindo o arco da referência: dor (baralho de problemas, explode) → marca (raios + peças + clique) → promessa (texto com caixa) → oferta (objeto + chuva, "Zero" com toro) → o que vem no pacote (leque) → virada (toggle "virar a chave") → cartela.
2. Copie `planos/teste-vmf.json`, troque textos, cores das peças, emojis/objetos e as cores do degradê pela marca do cliente. Para trocar só textos, use `{chave}` no plano e `--textos`.
3. **Prévia:** `--quadros t1,t2,…` (imagens) e `--previa` (vídeo rápido). Confira: cada bloco tem um herói, nada encostando na borda, texto legível no celular, última imagem de cada cena limpa.
4. **Final:** sem `--previa` (~1 s por quadro). Som: `ffmpeg -i saida.mp4 -af ebur128=peak=true -f null -` → −14 LUFS.

## Regras
- Preço, quantidade e prazo só com o valor real do cliente. Nada de número inventado.
- A marca e os textos do vídeo de referência (Cortex, Essential, R$297) não entram em peça de cliente.
- Objeto herói grande: prefira um render próprio em PNG (`imagem`) ao emoji 3D de 256 px.
- Nada vai ao ar sem o Aprovar do Luiz.

## Limites
- Ainda sem os blocos "janela de UI escura" e "partículas no preto" da referência.
- Emojis 3D da Microsoft (Fluent, MIT) como objetos padrão.
