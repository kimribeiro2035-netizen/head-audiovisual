# Voz clonada do Thiago (GOX)

> 2026-11-02 · Autorizada pelo Thiago, conforme confirmação do VMF.

## Padrão aprovado (Eduardo, 2026-11-09, 18h54): "v4 BR"

> Referência: `copy_thiago_investidor_v4_br.mp3`, no Mac em `CLONE THIAGO/fase1_voz/testes_09-11/`. Na frase do Eduardo: "a versão que eu gostei foi esse".

- **Voz:** Thiago GOX v2 (Magnific › My Voices).
- **Modelo:** Eleven **v4**, estabilidade **0,5**, similaridade **1,0**.
- **Sem pós-processamento:** sem pitch-shift e sem Seed-VC. O arquivo sai direto do v4.
- **Tags em cada bloco:** a de sotaque primeiro, encadeada com uma tag de tom:
  - `[native Brazilian Portuguese accent] [direct, confident voice]`: abertura e gancho;
  - `[native Brazilian Portuguese accent] [conversational]`: explicação;
  - `[native Brazilian Portuguese accent] [confident]`: prova e números;
  - `[native Brazilian Portuguese accent] [firm]`: frase de sustentação;
  - `[native Brazilian Portuguese accent] [direct]`: CTA.
- **Por que a tag de sotaque:** sem ela, o v4 saiu com sotaque inglês (Eduardo, 09/11). A documentação do v4 avisa que, numa língua que não é a da voz, ele usa sotaque nativo, e que dá para direcionar com uma tag de sotaque. O Seed-VC só troca o timbre e herda o sotaque da fonte.
- **Custo:** cerca de 224 créditos para uma copy de 53 s (cerca de 4,2 créditos por segundo).

Modelo de texto (copy do investidor aprovada):

```
[native Brazilian Portuguese accent] [direct, confident voice] Se você tem pelo menos trinta mil reais para investir, deixa eu te perguntar uma coisa.

[native Brazilian Portuguese accent] [conversational] Você já pensou em receber todo mês, como um aluguel, só que sem imóvel, sem inquilino e sem dor de cabeça? Só que aqui, o que está alugado não é um apartamento. É um carro de luxo.

[native Brazilian Portuguese accent] [confident] Quem está por trás disso é a Goéks, pioneira no Brasil em carro de luxo por assinatura. E você pode investir na frota e crescer junto com a operação. Hoje são sessenta e quatro assinaturas ativas e oitenta e cinco clientes na fila, esperando carro. E o primeiro resultado chega em até trinta dias.

[native Brazilian Portuguese accent] [firm] A operação é real. Os carros também. E cada carro, ele roda com contrato assinado. É isso que sustenta o seu investimento.

[native Brazilian Portuguese accent] [direct] Se você tem trinta mil reais ou mais disponíveis hoje, você já pode começar a receber todo mês. Toca em saiba mais, fala com o time comercial e entenda os detalhes.
```

## Regras de texto

- **Pronúncia:** escrever **"Goéks"** no lugar de GOX/GO-X (sai "Go Ex"). O "GO" do CTA vira "Gô". Na legenda e na arte, a grafia continua a oficial.
- **Números por extenso**, com "reais".
- **Só números validados.** Fonte: `claude/gox-numeros-do-site-21-10.md`:
  - 64 assinaturas ativas;
  - 85 na fila;
  - resultado em até 30 dias;
  - planos Scale de 30, 70 e 150 mil;
  - plano Franquia acima de 300 mil.
- **Copy no jeito dele:** primeira pessoa de dono, direta, com exemplo concreto e frase curta de fechamento. O guia `claude/gox-voz-thiago-guia-de-fala.md` foi contestado ("o jeito que ele fala não é assim") e **não deve ser usado**.
- **Conferência de cada take:**
  - transcrever e comparar palavra por palavra;
  - o v4 às vezes acrescenta artigos ("Quer **a** oportunidade", "Comenta **a** Gô", "esperando **o** carro", "com **um** contrato"), então conferir no ouvido;
  - medir a duração, as pausas e o pico.

## Vozes no Magnific (My Voices, ElevenLabs instant clone, PT)

- **Thiago GOX (clone teste)**, a v1. Base: o dashboard V6 editado, com 2min48.
- **Thiago GOX v2**: a voz em uso.
  - Base: 2min51 com 19 trechos de 7 gravações (dashboard C2194/C2192, lições C2167/C2168, perfil C2176, critérios C2170 e Cauã C2172).
  - Arquivos: `VOZ THIAGO (clone)/base_v2/thiago_base_v2.wav` e `base_v2_texto.txt`.

## Medidas da voz real (2026-11-09)

| Fonte | f0 mediana | Faixa (p5–p95) | Centroide | Erro espectral |
|---|---|---|---|---|
| Real, dashboard C2192 | 163 Hz | 11,0 st | 1.766 Hz | — |
| Real, dashboard C2194 | 153 Hz | 9,9 st | 1.834 Hz | — |
| Real, `thiago_referencia_voz.wav` | 154 Hz | 9,8 st | 1.821 Hz | 0 |
| Clone Turbo 2.5 | 155 Hz | 8,9 st | 1.789 Hz | 1,8 dB |
| Clone v4 "direto" (sem tag de sotaque) | 182 Hz | 12,7 st | 2.048 Hz | 2,6 dB |
| v4 + pitch/EQ | 160 Hz | 13,3 st | 1.952 Hz | 1,2 dB |
| v4 + Seed-VC | 158 Hz | 10,9 st | 1.929 Hz | 1,3 dB |
| v4 BR + Seed-VC | 155 Hz | 10,7 st | — | — |

Os números chegaram mais perto do real com o Seed-VC, mas o **ouvido do Eduardo escolheu o v4 BR puro**. Vale o ouvido, não a métrica.

## Histórico de testes

- **02/11:**
  - v3: reprovado ("horrível").
  - COMPARA_02: o VMF confundiu o Turbo com o real.
  - Pronúncia: "Goéks" recomendado.
- **09/11**, copy de franquia e depois copy do investidor:

| Teste | Modelo | Créditos | Resultado |
|---|---|---|---|
| copy_thiago_v2_v4_bem_calmo | v4, padrão e copy do Cauã | 108 | **reprovado:** "o tiago não fala assim" |
| copy_thiago_turbo_jeito_dele | Turbo, copy no jeito dele | 53 | "tá do jeito dele, mas tá sem entonação" |
| copy_thiago_v4_direto / _mais_energia | v4 sem tag de sotaque | 118 + 120 | "percebo o tom dele, mas não chegou na voz real" |
| copy_thiago_v4_*_ajustado | v4 + pitch-shift/EQ | 0 | **reprovado:** "ficou robótico" |
| copy_thiago_v4_seedvc | v4 + Seed-VC | 0 | "senti que ele ficou com um sotaque inglês" (o sotaque veio do v4) |
| copy_thiago_v4_sotaque_br | v4 + tag de sotaque BR | 148 | — |
| copy_thiago_v4_br_seedvc | v4 BR + Seed-VC | 0 | não escolhido |
| **copy_thiago_investidor_v4_br** | **v4 + tag de sotaque BR** | **224** | **APROVADO:** "a versão que eu gostei foi esse" |

## Seed-VC (guardado, não está em uso)

- Instalado no container (`tools/seed-vc`, venv com torch CPU). Detalhes na skill `clone-de-voz`.
- Leva cerca de 19 min para 30 s de áudio em CPU.
- Pode servir para troca de voz com uma gravação humana.

## Outros caminhos

- **Professional Voice Clone da ElevenLabs:** treina um modelo dedicado, pede bem mais áudio, conta paga e verificação. O Magnific só faz o instant clone.

## Material disponível

- Cerca de 63 min de fala no microfone. Dashboard: cerca de 23 min espontâneos (`CLONE THIAGO/fase1_voz/_audio/`).
- `VOZ THIAGO (clone)/thiago_referencia_voz.wav` (2min49, 48 kHz).

## Custo em créditos Magnific

- Clones: 20 cada um.
- Testes até agora: cerca de 1.237.

## Regra

Nunca colocar na boca dele número, preço ou promessa que não tenha sido validado.
