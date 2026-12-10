# Motor Córtex · criativo (03/12/2026, 23h33 → 01h20)

Pedido do Luiz (23h33): "Motor Córtex - Criativo", com a referência de um filme de lançamento SaaS (Cortex + Essential, Black Friday), 44 s em 16:9, gravado da tela em 9:16 (conteúdo em y 656–1263).

## Decupagem da referência
Cortes: 5,5 (explosão do baralho) · 6,7 · 8,9 · 16,6 · 18,3 · 20,3 · 37,7 · 39,4 · 41,5 · 43,8 s.
1. 0–5,5: baralho de cartões 3D inclinados ("Motion do zero", "Apps separados", "Fluxo travado", "Cor sem vida", "Som no fim"), cada um com fichas de ícone e objeto 3D (cadeado, cofrinho, engrenagem, fone). A pilha sobe e explode com borrão.
2. 6–9: partículas no preto, raios coloridos, peça "Cortex" azul em diamante com estrela, peça "Essential" laranja entrando, mão clicando.
3. 9–11,5: degradê vivo, "Black Friday" com letras em blur, caixa de seleção azul em "Cortex" com "do" e "começa".
4. 11,5–14,5: "bem aqui" com alfinete; "Você paga só 1 vez" com cofrinho 3D e moedas e notas caindo; pilha de notificações.
5. 14,5–16,5: "Seu combo" com as peças em órbita e botão vermelho "Tudo por R$297".
6. 17–18,3: janela escura "Mais tempo livre" com checks e memojis.
7. 18,5–20: "Zero taxa mensal" com dois "0" 3D (laranja e azul).
8. 20–22,5: "Mas cal…" digitado, "tem maaaais" esticado com borrão, pasta com cursor.
9. 22,5–38: leque de 7 cards de produto (painel pastel com gema 3D, título, texto, "Incluído →").
10. 38–39,5: "Você está pronto para virar a chave" com as peças e o interruptor.
11. 39,5–43,8: raios no preto com as peças, "Junte as sete por R$297", interruptor verde, cartela azul final.

## Motor
- `motor.js` (three.js), com borrão por acumulação de 4 subquadros sem atravessar corte.
- Blocos:
  - **Prontos:** fundo (branco, preto, cor, degradê que anda, azul), câmera por cena, baralho, raios, peca (ExtrudeGeometry com rótulo e adesivo), texto (letras, blur, sobe, digitar, esticar, caixa de seleção, degradê), objeto, chuva, toro, leque, toggle, botao e cursor.
  - **Ainda faltam:** a janela de UI escura, as partículas no preto e a órbita do combo.
- Objetos 3D: Fluent Emoji 3D da Microsoft (MIT), 256 px.
- Som: efeito por evento e cama em acordes, mixado a −14,0 LUFS com pico em −1,5.
- Velocidade: ~1 s por quadro com borrão; 28 s levam ~14 min. `--previa` sai sem borrão e em meia resolução.
- Teste: `planos/teste-vmf.json`, 28 s em marca VMF, com a estrutura da referência e sem números inventados.

## Onde está
- **Skill:** `motor-cortex`, com o motor dentro, entregue como `motor-cortex.skill` no chat "head audiovisual".
- **No Mac:** `Luna Projetos/_motores-finais/motor-cortex.zip`. A skill foi copiada para as pastas de skills do Motion da Agência Luna, do Motion de criativos da Publicidade, do VMF Edição e Pós e do VMF Motion e 3D.
- **Entregas:** `cortex_vmf_v1.mp4` e `ref_x_motor_cortex.jpg`.

## O que ainda difere da referência (para a v2)
- A referência enquadra mais perto: peças, toros, cards e o "Zero" ocupam mais o quadro. No motor ficaram menores e mais distantes. O ajuste é de plano (tamanho, z e zoom de câmera).
- Cofrinho e gemas: o emoji 3D é mais simples que o render da referência. Para peça de cliente, usar um PNG próprio.
- Faltam os blocos de janela escura, órbita do combo, partículas no preto e a pilha de notificações (que existe no motor de perspectiva).
- As peças no fim da referência aparecem dentro da frase ("pronto [peças] para virar"). No motor, texto e peça ainda não se encaixam na mesma linha.
