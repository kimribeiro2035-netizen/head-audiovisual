---
name: "filme-produto-saas"
description: "Usar ao planejar, produzir ou revisar filme de produto ou lançamento de SaaS em motion (estilo charchit.creates): briefing, leis de câmera e UI, arco de 30–60 s, pilha de som por evento e QA."
---

# Filme de produto SaaS

Documento-base: https://claude.ai/artifact/DQz89bozU8hNdpP3ch3Dno (projeto vmf: claude/filme-produto-saas-charchit.md).

## 0. Antes de qualquer quadro: briefing
Não animar sem a pergunta de ouro respondida: qual é o momento mágico do produto em 3 segundos? Ele vira o plano-assinatura.
Fazer as perguntas dos 7 blocos (perguntar ao usuário só o que não estiver em material enviado):
1. Produto e nicho: o que faz em uma frase, categoria, web/celular, lançamento de produto ou de recurso.
2. Público: quem usa e quem paga, o que usa hoje no lugar, onde o vídeo vai passar.
3. Dores: 3 dores nas palavras dos clientes, custo por semana, a cena visual da dor.
4. Funcionalidades: 3 a 5 recursos que vendem; a ação na tela que prova cada um em até 5 s; o que a IA faz visivelmente; telas disponíveis (Figma, prints).
5. Prova: números com fonte, logos autorizados, diferença contra o concorrente principal.
6. Marca: manual, fontes, cores, UI clara ou escura, 3 referências amadas e 1 odiada.
7. Entrega: duração, formatos, narração ou só texto, música ou só som, prazo, aprovação, chamada final.

## 1. Leis do estilo
- Um assunto em foco por vez; o resto a 40–60% de brilho ou desfocado 8–20 px.
- Câmera sempre andando (dolly 2–5% de escala/s, rotação 3D 10–25°); transição é movimento de câmera ou forma que vira forma; corte seco é exceção.
- Interface recriada em vetor (componentes React no Remotion), dados fictícios plausíveis, nunca dado pessoal real.
- Easing: entrada expo-out cubic-bezier(0.16,1,0.3,1), saída expo-in, 12–20 quadros a 24 qps; cascata de 2–3 quadros; mola só em ícone e botão.
- Cada recurso = 1 frase + 1 microinteração (cursor, clique com anel, digitação, contador, carregando → sucesso).
- Tipografia: 2–5 palavras por tela, sans neutra seminegrito, entra por palavra com desfoque 8→0 px e sobe 20 px; 1 palavra de destaque na cor de acento.
- Plano-assinatura: tela inclinada em 3D com o conteúdo do produto saindo em cards de profundidades diferentes; usar uma vez, na revelação.
- Ideias abstratas (dados, IA, conexão) viram formas 3D macias: esferas em degradê, vidro, anéis.
- Textura: motion blur 180°, granulação leve, brilho em borda ativa.

## 2. Arco (45 s; 30 s = 3 recursos; 60 s = 5 recursos + prova)
| Tempo | Bloco |
| --- | --- |
| 0–3 s | Gancho: dor em uma frase ou momento mágico em close |
| 3–8 s | Dor: o jeito antigo, 3–4 eventos curtos |
| 8–10 s | Virada: silêncio de 0,2–0,4 s e o plano-assinatura com o golpe mais forte |
| 10–34 s | Recursos: 4–6 s cada, evento a cada 0,5–0,7 s |
| 34–40 s | Clímax: densidade máxima, segundo silêncio antes do último golpe |
| 40–45 s | Fecho: logo, frase, chamada; cauda de 2–3 s |

Regras: definir o pulso (100–120 BPM) e a grade de golpes antes de animar; contato e clique no quadro do golpe (até 2 quadros); densidade crescente até o clímax; no máximo 3 silêncios.

## 3. Som (medido na referência "Rhythm": o som é o ritmo, sem melodia)
Pilha por evento: (1) sub senoidal 40–80 Hz, 80–150 ms, mono; (2) corpo tonal 150–500 Hz, objeto grande = nota grave; (3) transiente (tique, vidro) 6–10 dB abaixo; (4) whoosh com pico no pico de velocidade, começa 4–8 quadros antes; (5) cama contínua discreta que corta nos silêncios; (6) riser antes do clímax; (7) silêncio 0,1–0,4 s antes das maiores viradas; (8) cauda no fecho.
UI: clique = tique seco + sub leve; hover quase nada; contador = tiques subindo; sucesso = nota limpa.
Mix: passa-baixa 6–8 kHz na maioria das camadas (som macio), pans pequenos seguindo o objeto, música 3–6 dB abaixo dos efeitos, master -14 LUFS e -1 dBTP.
Fontes: efeitos gerados no Magnific (uma camada por prompt), senoide com envelope de pitch em código, bibliotecas licenciadas.

## 4. Copy
Dor → promessa → como → prova → chamada. Fórmulas: "Pare de [dor]." · "Tudo que você [verbo]. Num só lugar." · "[Resultado]. Em um clique." · "[Ação] pelo que tem dentro." Número só com fonte do cliente (CONAR/CDC). Revisar com copy-humanizada.

## 5. Produção aqui (ordem)
1. Briefing → 2. lista de planos (tempo, frase, ação de UI, som) com da-ideia-ao-plano e motionmaxxing → 3. grade de tempo → 4. UI em componentes Remotion (remotion-saas, remotion-markup) → 5. 3–4 quadros de estilo para aprovar → 6. animação (transform 3D ou Three.js para profundidade de campo e vidro; motion blur) → 7. imagens de apoio no Magnific → 8. som e mix → 9. versões 16:9, 4:5, 9:16 recompostas e corte de 15 s → 10. medir com auditar-corte-e-geracao.

## 6. Medir uma referência nova
- ffprobe (formato), ffmpeg select scene (cortes), diferença de quadros (picos de movimento), librosa onset_detect (ataques) e comparar ataques × picos, RMS < -50 dB (silêncios), bandas de energia, ebur128 (LUFS e pico verdadeiro), folha de contato a 2 qps.

## 7. Checklist de entrega
- Um só assunto em foco em todo momento; câmera nunca parada (exceto logo final).
- Frases de até 5 palavras, tempo de ler duas vezes.
- Todo contato e clique com som, até 2 quadros; no máximo 3 silêncios.
- Nenhum dado pessoal real; números com fonte.
- -14 LUFS, -1 dBTP; assistido no celular com e sem som; margens seguras no 9:16.