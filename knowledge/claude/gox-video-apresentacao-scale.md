# GoX · vídeo da apresentação GO-X Scale: estado (26/10, 18h40)

## Prévia animada v1 entregue (2:49, trilha provisória, sem narração)
- **Arquivo:** `gox-scale-previa-animada-v1.mp4`, enviado no chat. Ficou grande demais para copiar ao Mac pela ponte, que aceita até 30 MB.
- **Ordem e tempos:**
  - abertura (lâminas + wordmark + frase): 0:00
  - Cauã: 0:05
  - Thiago: 0:13
  - mercado (pilares +100%): 0:25
  - quem assina (cubos): 0:33
  - loja GOX à noite: 0:47
  - take "mundo" (frota, gargalo, BMW em etapas, moedas, holograma, ciclo, projeção; 82 s de cena a 1,3x = 63 s): 0:53
  - globo: 1:56
  - tablet do Valor (aprovado): 2:06
  - lastro: 2:13
  - planos: 2:24
  - Cauã "Você decide." + CTA: 2:39
  - final: 2:44
- **Montagem:** `w/pv/film.py` (segmentos + letreiros com janela de tempo).
  - Os letreiros vêm de `w/pv/blocks.py`: PNGs transparentes com a tipografia dos quadros v5.
  - Entrada: sobe e acende. Saída: fade.
- **Cenas novas ou animadas no `scale3d.html`:**
  - `mercado`;
  - `globo` com `anim=1` (rotas acendendo BH → SP → Rio → Miami → Dubai);
  - `loja` com `mv` (câmera andando) e `open=1`, que tira o disco preto do estúdio no céu.
- **Render:**
  - **Cena `mundo`:** pesada, entre 10 e 30 s por quadro no container (BMW completa + frota). Foi renderizada a 12 fps e interpolada para 24 fps (minterpolate).
  - **`bmw3_lo`:** é mais rápido, mas a lataria fica facetada. Não usar.
  - **Rodar em paralelo:** dividir o tempo em trechos e juntar depois.
- **Valor:** voltou o tablet escuro aprovado (`valor_tablet.jpg`). O tablet 3D da cena `valor_lastro` foi a "mudança na cena do jornal" que ele reprovou. Usar só a parte do lastro dessa cena (a partir de 7,6 s).

## Pendências conhecidas
- **Duração:** 2:49, contra o alvo de cerca de 2:15. O corte final segue a narração.
- **Fechamento:** o CTA do Cauã usa o último quadro do take, com aproximação. O take de fechamento (6 s, 8.400 créditos em 4K) não foi gerado.
- **Planos:** "R$ 30 mil" encosta na borda esquerda no meio da cena. Ajustar a câmera.
- **Legibilidade:** "1 carro assinado" e o "R$ 30 mil" do holograma ficam sobre fundo carregado.

## Takes de abertura (26/10, tarde)
- **Arquivos:** `gox-take-caua.mp4` e `gox-take-thiago.mp4`, gerados no Seedance 2.0 4K por 25.200 créditos.
- **Cauã:** do escuro para o spot, cruza os braços e sorri.
- **Thiago:** entra andando do fundo ajustando o blazer, para e sorri, com a pele retocada.
- **Método:**
  1. Quadros-chave no Nano Banana Pro com a foto real.
  2. Seedance com quadro inicial e final limpos.
  3. X vazado composto na pós (`takes/postx.py`).
- **Prompt base do Cauã:** em `claude/gox-personagem-base-cauan.md`.

## Regras do Eduardo: não repetir os erros
- **Motion institucional:** letreiros compondo a cena, grandes, legíveis e em posições variadas. Nunca fixos à esquerda nem texto pequeno de detalhe.
- **Não mudar cenas aprovadas** (ex.: tablet escuro do Valor).
- **"Clean"** = menos poluição, e não estúdio branco.
- **Cenas contínuas** com movimento de câmera.
- **Gráficos:**
  - em sequência, os anteriores ficam na tela;
  - em "quem assina", tudo aparece junto.
- **Fatiar o carro:** holograma do próprio carro.
- **Mapa:** globo 3D.
- **Loja:** modelo 3D do kit V24.
- **X vazado:** na parede atrás das pessoas, sem tocar no chão, sempre composto.
- **Logo:** wordmark GOX sem o ícone.
- **Abertura e final:** vídeo das lâminas metálicas (`background_gox.mp4`).
- **Gancho final:** os planos um a um e, depois, a frase de impacto.

## Ferramentas
- **Magnific (MCP):**
  - Nano Banana Pro 4K: 150 créditos por imagem.
  - Seedance 2.0 4K: 1.400 créditos por segundo.
  - Sempre informar o custo e pedir o OK antes de gerar vídeo.

## Decisões que seguem valendo
- **Números:**
  - R$ 30 mil → R$ 630/mês (2,1%);
  - R$ 50 mil → R$ 1.150 (2,3%);
  - R$ 100 mil → R$ 2.500 (2,5%).
- **Rodapé jurídico** nos quadros com rentabilidade. 2028 entra como estimativa. O Valor é sinalizado como conteúdo de marca.
- **Comparativo com CDB:** pendente.
- **Voz:** Ines (ElevenLabs v4).

## Próximos passos
1. Aprovação da prévia v1.
2. Narração (Ines), com o custo antes de gerar.
3. Cortar o filme no tempo da narração (alvo de cerca de 2:15).
4. Trilha final.
5. Render final em 1080p.
6. Versão curta.
