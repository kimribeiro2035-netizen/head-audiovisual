
## Atualização 04/11 (tarde): 1ª demanda real com o v4 · criativos 9:16

**Pedido do VMF:** trilha dos criativos de hook, nas versões longa e curta, com a **Bittersweet Symphony (Damned Anthem, Kat Leon)**, usando o instrumental do FS. São só 2 versões: o editor encaixa nas variações.

**Base:** a edição v7 (BASE 9x16 - HOOK30 LONGA v7, 145,68 s, e CURTA v7, 106,12 s).
- A voz foi montada a partir do FCP XML (`_edit/trilha_v4/voz_da_seq.py`) e transcrita de novo, para ter os tempos certos das palavras.

**Momentos:** do briefing do editor (TRILHAS_BRIEFING.md).
- Os três "cai" (Ou seja · aviso de risco · Tem dúvidas?) viraram **base mínima no volume**, −6 dB, porque o corpo dessa música é um platô só (56–139 s), sem parte calma.

**Plano escolhido** (igual nas duas versões até 19 s):
- **Hook:** a música corre contínua de 33,8 a 51,3 s; o "2,7%" cai na subida de 48,5 s.
- **Parada curta** em 17,40 s: corte no 1º tempo.
- **Volta** em 18,96 s: longa a 20,5 s da música, curta a 31,6 s.
- **Pico do CTA** em 72,4 s da música.
- **Final** na parada própria da música (80,2 s), na última palavra.
- Andamento entre −2,2% e +2,3%. Todas as conferências passaram.

**Entrega:** `conteudos e criativos novos/_edit/trilha_v4/`
- `TRILHA_CRIATIVO_LONGA_Bittersweet_v1.wav` e `..._CURTA_...`, já nivelados, com −16 LU sob a voz;
- prévias com voz;
- LEIA-ME com o ajuste para HOOK70/150 (corte em 17,40 s e deslocar 3 a 5 quadros).

**O que entrou no motor por causa dessa demanda:**
- **Momento `cai`:** a música busca uma queda de energia ≥ 3 dB.
- **`seq.quedas`:** lista de `[início, fim]` que só baixa o volume 6 dB. Garante a base mínima do aviso de risco mesmo sem parte calma.
- **Parada curta em qualquer 1º tempo** depois de um compasso com corpo (corte, custo 1,8), além das paradas naturais e dos golpes.
- **Mais candidatos:** pico é qualquer compasso forte; sobe é qualquer compasso que sobe ≥ 1 dB.
- **Começo calmo pesa mais:** +0,25 por dB acima da textura.
- **Na degradação, o último pico (CTA) é o último a sair.**

**Pendente:** o VMF ouvir. Em vista para a próxima: evitar repetir o mesmo trecho da música logo em seguida (na curta, 31–48 s toca no hook e de novo na volta).
