# Clone do Thiago · Fase 2 (rosto e corpo) · em andamento

> Iniciada em 09/11/2026. **Prancha aprovada pelo VMF em 09/11 às 16h42 (v7).**
> **Versão final: v9, em fundo branco**, pedida pelo VMF às 17h02.
> - **No Magnific:** a prancha v9 tem o id `4RCLoQH9Aa`.
> - **Arquivos no Mac**, em `~/Movies/Edicao/CLONE THIAGO/fase2_rosto/`:
>   - `thiago_prancha_v9_branco.jpg` (final);
>   - v7 e v8 (fundo de concreto);
>   - `fotos_reais_09-11/`, com as 20 fotos da sessão numeradas de 01 a 20;
>   - versões antigas v4 a v6.

## Dados fixos do Thiago
- **Altura:** 1,97 m. Em cena com o Cauã (1,82 m), o VMF pediu em 12/11 uma diferença visual pequena, de uns 5 cm, e não os 15 cm reais.
- **Rosto e porte:** rosto largo, bochechas cheias, mandíbula larga, pescoço grosso, porte forte.
- **Cabelo:** preto, penteado para trás, com fios grisalhos nas laterais e na nuca (aparecem de perfil).
- **Sorriso:** muito largo, dentes brancos e alinhados; os olhos fecham bastante quando ele sorri.
- **Marcas:** uma pinta na bochecha, perto do nariz.
- **Barba:** feita, com sombra.

## Material de referência oficial: sessão de 09/11
São 20 fotos enviadas pelo VMF, todas com o mesmo look (jaqueta de zíper verde-oliva, camiseta preta, calça verde-oliva, tênis preto) e fundo de concreto cinza:

| Fotos | Vista |
|---|---|
| 01–04 e 17–20 | Frente sorrindo |
| 05, 06 e 08 | Perfil sorrindo |
| 07 | Perfil esquerdo sério |
| 09 | Perfil direito sério |
| 10 | Corpo inteiro de frente |
| 11 e 12 | Corpo inteiro de perfil |
| 13 e 14 | 3/4 sério |
| 15 e 16 | 3/4 sorrindo |

As 11 fotos usadas na prancha também estão no Magnific (`thiago_real_XX_...`), junto com os recortes sem fundo em PNG transparente.

## Regras (decididas pelo VMF em 09/11, atualizadas em 12/11)
1. **Só usar as fotos que o VMF mandou.** Nunca usar quadros dos takes ou dos brutos como referência de rosto.
2. **Prancha de personagem:** o rosto nunca é gerado. As vistas são as fotos reais recortadas.
3. **Gerar cenas do zero, só com:**
   - **para a pose:** a prancha + o manequim da pose + o prompt;
   - **para trocar a roupa:** a prancha + o manequim + a referência da roupa + o prompt.

   Nada mais entra. Acertar na geração, sem editar depois. Ordem do VMF em 12/11: "Character share, prompt e a referência de pose… Essas são as únicas referências."
4. **PROIBIDO colar ou recortar rosto em imagem gerada.** O antigo "plano B" (colar a cabeça da foto real 18) foi **revogado** em 12/11; o VMF chamou o resultado de "grotesco".
5. **Modelos:** Nano Banana (Pro, 2.1, 2) e Seedream. O **GPT está vetado**, porque "degrada o rosto da pessoa".
6. **No prompt, não descrever o rosto em texto.** Descrever puxa topete e engorda o rosto. Mandar copiar o rosto da prancha. Testes em [[gox-dupla-teste-rosto-modelos]].
7. **Não usar** `thiago-1.png` (a foto na frente da loja): é montagem e tem outro rosto.
8. **Prancha de personagem é em fundo branco.**

## Cenas GOX (12/11)
- `cenas_gox/thiago_polo_cinza_bracos_cruzados_ROSTO_REAL.png`: feita com rosto colado. **Fica fora pela regra 4.**
- **Dupla com o Cauã:**
  - as versões em `DUPLA THIAGO CAUA/01_poses_validacao/` têm rosto colado e **estão reprovadas pelo método**;
  - o teste de 12/11 mostrou que, na dupla com manequim, o Thiago cai para 0,50–0,65 de semelhança no Nano e no Seedream (sozinho fica entre 0,76 e 0,83). Ver [[gox-dupla-teste-rosto-modelos]].
  - **Próximo passo:** decidir com o VMF como subir a semelhança do Thiago na dupla. Só depois vêm a validação das 3 poses e as 18 variações de roupa.

## Prancha final (v9, fundo branco)
**Linhas:**
- **Linha 1:** corpo inteiro de frente, de perfil esquerdo e de perfil direito.
- **Linha 2:** 3/4 esquerdo, perfil esquerdo, perfil direito e 3/4 direito, todos sérios.
- **Linha 3:** frente sorrindo, 3/4 sorrindo dos dois lados e perfil sorrindo.

**Como foi feita:**
- O fundo foi removido no Magnific (`images_remove_background`). Custa 3 créditos por foto e devolve PNG transparente na resolução cheia, sem mexer no rosto.
- A montagem é feita em código, sobre branco puro.
- A cor dos corpos foi igualada à das fotos de rosto, usando o tom da jaqueta como referência.
- Os três corpos têm a mesma altura e a mesma linha de pés, com uma sombra leve no chão.

**Falta:** a vista de costas, porque não existe foto real dele de costas.

**Em teste, sem aprovação:** a mesma prancha reorganizada com closes maiores (layouts B `xSe1lW0jfW` e C `BhPdvwFoQR`). Na dupla, deu +0,10 de semelhança no Nano Pro.

## Histórico
| Versão | O que foi feito | Resultado |
|---|---|---|
| v1–v4 | Rosto gerado | Reprovadas |
| v5 | Feita com os takes | Reprovada |
| v6 | Rostos editados por IA | Superada |
| v7 | Só fotos reais | **Aprovada** |
| v8 | Acabamento em fundo de concreto | Substituída |
| v9 | Fundo branco | Final |

## Pendências
- Subir a semelhança do Thiago na dupla, depois validar as 3 poses e gerar as 18 variações de roupa.
- Vista de costas: pedir uma foto ou deixar sem.
- Gate da fase: 12 imagens de consistência (10 de 12 sem desvio) usando estas fotos como identidade.
- Autorização do Thiago por escrito.

## Custo
- Tentativas v1 a v6: cerca de 4.000 créditos.
- v9: 33 créditos (11 recortes).
- Cena de braços cruzados (12/11): cerca de 1.050 créditos, sendo 600 nas versões reprovadas.
- Dupla com o Cauã, 3 poses com rosto colado (12/11): cerca de 2.400 créditos.
- Testes de rosto na dupla (12/11): cerca de 13.500 créditos.
