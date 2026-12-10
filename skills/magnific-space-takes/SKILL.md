---
name: "magnific-space-takes"
description: "Usar para gerar imagem ou takes de vídeo no Magnific: referências + prompt + Seedance no Space (template Genjutsu), imagens de referência, quadro inicial e upscale, com custo simulado antes de rodar."
---

# Magnific: imagem e takes no Space

Divisão da VMF (21/10/2026): **Magnific** fica com a imagem e com a geração de takes no Space (referências + prompt + Seedance). **Higgsfield** fica com Genjutsu (trocar objeto, copiar movimento) e narração. Trilha, efeitos e render de motion não usam nenhum dos dois. Doc: `claude/vmf-ferramentas-ia-higgsfield-e-magnific.md`. Siga também `escritorio-vmf` e a regra obrigatória de vídeo IA.

## Conexão
MCP oficial: `https://mcp.magnific.com` (OAuth com a conta Magnific, sem chave). Se as ferramentas do Magnific não estiverem na sessão, diga ao Eduardo que o conector personalizado precisa ser adicionado (Personalizar → Conectores → Adicionar conector personalizado) e pare. A chave da API REST nunca aparece em chat, nota ou página.

Ferramentas (pela documentação; confira os nomes na sessão): `images_generate`, `images_upscale`, `video_generate`, `video_models_list`, `spaces_create`, `spaces_run`, `flows_run`, `simulate_cost`. Na primeira vez, rode `video_models_list` e confirme que o Seedance está lá.

## Antes de gastar crédito
1. O take tem que ter storyboard e animático aprovados (regra do projeto). Imagem de referência e quadro inicial podem vir antes, para o storyboard.
2. `simulate_cost` com os mesmos parâmetros.
3. Dizer ao Eduardo: o que vai gerar, modelo, quantas gerações, duração, resolução e o custo simulado. Esperar o sim. Vale só para aquela ação.
4. Rascunho em 720p primeiro; 1080p só no take aprovado.

## O Space de takes (template Genjutsu no Magnific)
Método completo em `claude/magnific-genjutsu-workflow.md`. Resumo:
- **Nós:** vídeo BASE (`@Video1`: câmera, enquadramento, lente, tempo e coreografia), imagem SUJEITO (`@Image1`: carro ou pessoa, 3/4, inteiro, fundo limpo), imagem CENÁRIO (`@Image2`: lugar e luz, fotografado de ângulo parecido), texto PROMPT, gerador Seedance 2.5 (duração = do vídeo base), KEYFRAME opcional no start frame (modo forte).
- A ordem das portas é posicional: a primeira porta de imagem é `@Image1`.
- **Prompt:** o do doc, trocando só `[SUJEITO]`, `[DETALHE QUE NÃO PODE MUDAR]` e a linha de movimento (rodas girando / gestos). Modos: só o sujeito, só o cenário, tudo.
- Salve o Space como template e rode com `spaces_run` trocando as entradas.

## Lições que valem aqui
- Vídeo base com câmera parada gera take com câmera parada. Para a câmera andar: use como base o animático aprovado (Estúdio de Takes ou motor 3D) ou só imagens.
- Pessoa do vídeo vazando para o resultado: modo forte (keyframe) e descrição maior da pessoa nova.
- Cenário ignorado: a foto do cenário está num ângulo diferente do vídeo.
- Fundo pixel-idêntico (replace object de verdade) não sai daqui: é Genjutsu no Higgsfield (sala de VFX).
- Linha `Physics:` em cena com queda ou impacto (ver `claude/carro-que-cai-do-ceu.md`); pouso com a frente tocando uma fração antes, sem quicar.

## Imagem
- Referência de carro: editar um quadro limpo do próprio vídeo (mesmo lugar, perfil, proporções reais) em vez de gerar do zero.
- Peça da GoX: seguir `gox-identidade-visual` (nunca fundo branco puro; carros preto, prata e branco; placa GO-X).
- Upscale só na imagem aprovada.

## Entrega
Prévia de até 20 MB no escritório, custo real no campo `creditos` da demanda, e no `feito`: modelo, parâmetros, entradas do Space e quantas gerações foram feitas.