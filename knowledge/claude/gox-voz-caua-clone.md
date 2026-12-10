# Voz clonada do Cauã (GOX)

> 2026-11-09 · Pedido do Eduardo: "crie essa voz para ser usada em geração de conteúdo da gox". O Eduardo confirmou que o uso é autorizado.

## Padrão aprovado: "v4 bem calmo"

> Escolhido pelo Eduardo em 2026-11-09, às 16h18.

- **Voz:** Cauã GOX v2 (Magnific › My Voices).
- **Modelo:** Eleven v4.
- **Ajustes:** estabilidade 0,6 e similaridade 1,0. No v4 a velocidade não tem ajuste: o ritmo vem da pontuação.
- **Direção:** só duas tags.
  - `[calm, confident voice]` na primeira frase.
  - `[warm]` na abertura do CTA.
  - O miolo vai sem tag.
- **Não usar** `[excited]`, `[enthusiastic]` nem `[energetic]`: deixam a fala animada demais e sobem o tom (193 Hz contra os 138 Hz da base).
- **Referência:** `copy_C3_v4_bem_calmo`, com 31,0 s, f0 de 153 Hz, faixa de 15,0 semitons e 108 créditos para cerca de 30 s.

Modelo de texto (copy de franquia aprovada no teste):

```
[calm, confident voice] Quer oportunidade de verdade?

O jeito de ter carro mudou. Mais pessoas escolhem assinatura em vez de compra, e cada assinatura é receita, todo mês.
Com a Goéks, você entra nesse mercado como franqueado. Sem precisar entender de carro, montar equipe ou abrir loja.
A Goéks cuida dos clientes, do seguro, do marketing e do dia a dia. Seu dinheiro entra na operação. A Goéks faz ela rodar.

[warm] A chance de melhorar de vida chegou. Descubra o modelo de franquias Goéks. Comente Gô, ou fale com o time comercial.
```

## Regras de texto para a voz

- **Pronúncia:** escrever **"Goéks"** no lugar de GOX/GO-X. "GO" do CTA vira "Gô". Na legenda e na arte, a grafia continua a oficial.
- **Primeira pessoa:** o Cauã é garoto-propaganda, não sócio. Trocar o "nós" da operação ("nós colocamos mais carro na frota") por "a Goéks" quando uma copy do Thiago for para a voz dele.
- **Pontuação:** colar o "E…" do começo de frase na frase anterior com vírgula. Nada de caixa alta, nada de exclamação depois de palavra curta. Seguir a skill direcao-de-voz-e-narracao.
- Valores e porcentagens vão por extenso, com "reais".
- **Conferência de cada take:**
  - transcrever e comparar palavra por palavra com a copy;
  - medir a duração, as pausas internas acima de 0,3 s e o pico/RMS.

## Criativos de investidor (2026-11-09, as mesmas copies do Thiago)

| Take | Copy | Dur. | f0 | Créditos | Conferir no ouvido |
|---|---|---|---|---|---|
| crt1_caua_v4 | Investidor "Se você tem pelo menos trinta mil reais para investir…" | 51,1 s | 161 Hz | 178 | "deixa eu te perguntar" foi transcrito "deixe-te perguntar"; "esperando **o** carro" e "com **um** contrato" |
| crt2_caua_v4 | "Você tem trinta mil reais para investir…", com repasse a partir de R$ 665,50 (Scale 30 mil, site de 21/10) | 58,6 s | 161 Hz | 208 | "com **um** retorno" |
| crt3_caua_v4 | "Se você tem pelo menos trinta mil reais parados…" | 44,2 s | 167 Hz | 156 | "Goéks" foi transcrito "GO-AX"; "esperando **o** carro" |

- Nos três, o CTA "Toca" saiu como "Toque".
- Aguardando o ouvido do Eduardo.

## Vozes (Magnific › My Voices, ElevenLabs instant clone, PT)

- **Cauã GOX v2: a voz que deve ser usada.**
  - Base: 2min10 com 25 frases fluentes da entrevista.
  - Para montar a base, a entrevista foi transcrita palavra por palavra (Whisper small, com word timestamps e um prompt com hesitações). Ficaram de fora as frases com:
    - palavra repetida;
    - vícios (é, hum, tipo, entendeu, sacou);
    - reticências;
    - palavra com confiança abaixo de 0,5;
    - pausa interna acima de 0,35 s;
    - velocidade fora de 2,2–4,6 palavras/s.
  - Também ficaram de fora os temas pessoais e sensíveis: filhos, doença na família, sexualidade e religião.
  - Cada frase foi normalizada a −18 LUFS, com 0,35 s de silêncio entre uma e outra.
- **Cauã GOX (v1): descartada.** O Eduardo ouviu gaguejadas na base, um trecho corrido de 11:40–14:10. Deve ser apagada no Magnific.
- O Higgsfield recusou o clone porque a conta estava no limite de vozes (CORINGA V3, CORINGA e JON VLOGS).
- Fonte: `voz_gox.mp3`, 26min50 de entrevista do Cauã sobre a série "Jogada de Risco" (Globoplay).
- Créditos: 20 por clone.

## Histórico de testes (copy de franquia)

Faixa de entonação = f0 do percentil 5 ao 95, em semitons (librosa pyin).

| Take | Modelo e ajustes | Dur. | f0 mediana | Faixa | Créditos | Resultado |
|---|---|---|---|---|---|---|
| copy_franquia_caua_v2 | Turbo 2.5, estab. 0,5 | 31,7 s | 126 Hz | 13,6 st | 51 | "muito natural, sem entonação" |
| copy_A_turbo_expressivo | Turbo 2.5, estab. 0,3 | 32,9 s | 124 Hz | 11,0 st | 51 | não ganhou faixa |
| copy_B_v3_com_direcao | v3 + tags, estab. 0,3 | 32,5 s | 119 Hz | 10,7 st | 116 | não ganhou faixa; "Quer" saiu "Que é" |
| copy_C_v4_com_direcao | v4 + tags animadas, estab. 0,3 | 30,6 s | 193 Hz | 14,0 st | 126 | melhor modelo, mas animado demais |
| copy_C2_v4_menos_animado | v4 + tags confiantes, estab. 0,5 | 31,0 s | 166 Hz | 16,2 st | 118 | — |
| **copy_C3_v4_bem_calmo** | v4, 2 tags calmas, estab. 0,6 | 31,0 s | 153 Hz | 15,0 st | 108 | **aprovado** |
| (base v2) | — | 129,8 s | 138 Hz | 14,2 st | — | — |

Achados:

- Baixar a estabilidade no Turbo e no v3 não aumenta a entonação. O clone repete o jeito calmo da base.
- O v4 é o modelo que dá interpretação.
- Diferente do clone do Thiago, o Cauã não pediu a tag de sotaque brasileiro até agora. Se aparecer sotaque estrangeiro, usar `[native Brazilian Portuguese accent]` encadeada com a tag de tom (ver `claude/gox-voz-thiago-clone.md`).

## Atenção: contrato do Aceleraí

O doc `claude/acelerai-caua-negociacao-e-organizacao.md` registra estes pontos:

- **Voz sintética, lip-sync e vídeo com IA ficaram "fora da mesa"** (previstos para a fase 2).
- O direito de voz vale só nos materiais entregues (cláusulas 2.1 e 3.5.1).
- Cada peça passa pela dupla aprovação, do Aceleraí e do Cauã (3.4).
- A multa é de R$ 9.525 por evento (Seção 6).

Antes de qualquer peça com esta voz ir ao ar, confirmar que a autorização para a voz sintética está **por escrito, no aditivo**. Depois, passar a peça pela aprovação normal. Os criativos de investidor têm números e repasse na boca dele, então precisam dessa aprovação peça a peça.

## Regra

Nunca colocar na boca dele número, preço, promessa ou opinião que não tenha sido validado pela GOX e aprovado pelo Aceleraí e pelo Cauã.
