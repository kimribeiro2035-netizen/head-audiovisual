# Thiago · Prancha com blazer navy (troca de roupa) · 13/11/2026

> **Prancha v1:** `thiago_prancha_blazer_navy_v1.jpg`, 5200×3889, fundo branco. No Magnific: `VXUq0j3MMU` (pasta GoX).
> **Roupa:** blazer navy aberto, suéter navy de gola careca, calça preta e tênis branco. Referência `JNaM8YIOq4`; recorte só do busto `rge28YAxtc`.
> **Space:** [Prancha Thiago · blazer navy](https://www.magnific.com/app/spaces/a337c97b-67d7-44c5-adb7-c63b348f8085).
> Fluxo geral em [[fluxo-personagem-roupas-e-poses]]. Prancha original: [[gox-clone-thiago-fase-2]] (v9).

## Composição (escolhida pelo Eduardo)
**Linha 1, corpo inteiro:**

| Vista | Imagem |
|---|---|
| frente, sério, mãos no bolso | `0egFwZKTfW` |
| 3/4, olhando de lado | `Bh4x6WLoQR` |
| frente, sorrindo | `lJ8YmKtgv9` |

**Linha 2:**

| Tipo | Vista | Imagem | Semelhança |
|---|---|---|---|
| cintura para cima | frente | `dty1zaMXSL` | 0,86 |
| cintura para cima | 3/4 direita | `rge2CJ1xtc` | 0,73 |
| rosto | frente sorrindo | `fHA7tB5CDY` | 0,90 |
| rosto | sorriso 3/4 / perfil | `MBwbZ5fDCm` | 0,74 |
| rosto | sério, perfil esq. | `1lpZf4Yr4r` | 0,70 |

**Como foi montada:**
- O fundo foi removido no Magnific: 3 créditos por foto, 8 fotos.
- A montagem foi feita em código (`/home/claude/scripts/montar_prancha.py`):
  - os corpos têm a mesma altura e a mesma linha de pés, com sombra leve;
  - os closes estão centralizados pela cabeça.

## Método que funcionou
- **Image 1 = o quadro real daquela vista**, recortado da v9 ou tirado das fotos reais 18, 16 e 15 para a cintura.
- **Image 2 = a roupa.** Prompt: "recriar a Image 1 exatamente, trocando só a roupa". Modelo: Seedream 4.5, com 2 imagens por quadro.
- Um prompt para cada tipo de enquadramento (corpo, cintura, close).

## Lições
1. **A referência da roupa em corpo inteiro faz o close sair de corpo inteiro.** O Seedream copia o enquadramento de todas as imagens. Para close e cintura, use a roupa recortada só no busto e diga "ignore o enquadramento da Image 2".
2. **Teto de semelhança por vista:** compare com a nota da própria foto real daquela vista. Perfil real tira de 0,60 a 0,75; frente sorrindo, 0,95. Os gerados ficaram, em geral, até 0,07 abaixo do real.
3. **O Seedream tende a virar o rosto para a câmera e a inclinar a cabeça.** O 3/4 sério da esquerda saiu de frente nas 2 tentativas, e o sorriso de frente saiu inclinado em 3 de 4. Prompt: "mesmo espaço acima da cabeça, cabeça reta". Próximo passo: ângulo da cabeça escrito por quadro.
4. **Corte da cabeça:** o prompt precisa garantir o espaço acima do cabelo, senão o topo da cabeça sai cortado.
5. **Corpo inteiro tem rosto pequeno:** 0,65 contra 0,78 da foto real na mesma escala.

## Custo
- Gerações: cerca de 1.500 créditos (piloto 200 + Q08 100 + lote de 10 quadros 1.000 + Q08 100 + refações).
- Remoção de fundo: 24 créditos.
