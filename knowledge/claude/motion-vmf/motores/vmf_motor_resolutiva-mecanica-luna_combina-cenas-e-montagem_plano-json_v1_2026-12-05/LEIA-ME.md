# 🧩 Motor Resolutiva Mecânica Luna · v1

> **Uma dor. Uma solução. Mostrada ao vivo.** É um plano só, que junta os motores de motion que já existem.

## 🗺️ Como funciona

```
lista viva de resolutivas (R01, D06…)  ──►  plano do vídeo (blocos)
                                              │
   ┌──────────────┬───────────────────────────┼──────────────────────┐
   ▼              ▼                           ▼                      ▼
 🖤 cenas       🐱 montagem                🖤 cenas              (próximos motores)
 gancho e       prova ao vivo, ritmo       resultado e
 virada         calmo + lettering          entrega
   └──────────────┴──────── transição + som + -14 LUFS + QA ───────────┘
```

| Peça | O que faz |
| --- | --- |
| `fonte_resolutiva` | Puxa os textos da lista viva: `{{titulo}}`, `{{pedido}}` e `{{cadeia}}`, que é a lista inteira. A lista é a fonte única. |
| Bloco `cenas` | Usa o Motor de cenas: pergunta, busca, revelação, vitrine, ação, painel, entrega e título. |
| Bloco `retencao` | Usa o **Motor Luna v1 (base aprovada, luna-criativo-v01)**: trecho `de`/`ate` de um plano do motor de retenção (vidro, holofote, trio tipográfico, palavra cromada). |
| `tema: luna-vidro` | Cenas no vidro escuro com destaque em Fraunces itálica lima. A Montagem entra dentro de um cartão de vidro. |
| Bloco `montagem` | Usa a Montagem ao Vivo: kit, trecho `ini`/`fim`, ritmo calmo de padrão e `moldura` com o lettering em cima. |
| Cache | Um bloco que não mudou não é renderizado de novo. |
| QA | Até 6 palavras por cena e trecho de prova de pelo menos 3 s. Som em -14 LUFS ±1. Avisa se passar da duração máxima. Grava `qa.json`. |

## ▶️ Uso

```
python3 resolutiva.py planos/modelo_r01_lead-respondido-na-hora.json previa pasta/   # folha + QA, sem gerar vídeo
python3 resolutiva.py planos/modelo_r01_lead-respondido-na-hora.json video saida.mp4  # vídeo final
```
- `MOTORES` aponta a pasta com os motores irmãos (padrão: a pasta acima desta).
- `NODE_MODULES` aponta uma pasta com gsap e three (`npm i gsap three`), que a Montagem usa.

## 🚦 Regra do Kim (05/12)
Segue as fases. Primeiro sai a **prévia** (folha) e ela é aprovada. Só depois sai o vídeo.

## 🎨 Modelo Motor Luna v1 (aprovado o encaixe em 05/12)
`planos/modelo_luna-v1_time-monta-o-site.json`: base (gancho, problema, virada) → o time monta o site ao vivo no vidro → cada agente faz a sua parte → vitrine → CTA da base. São uns 25 s.
