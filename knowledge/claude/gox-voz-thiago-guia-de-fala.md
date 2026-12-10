# Voz do Thiago · dicionário de pronúncia e guia do jeito de falar

> 2026-11-02 · Fase 1 da missão `claude/gox-clone-thiago-missao.md` · Status: **rascunho, aguarda o OK do VMF**.
> Serve para escrever qualquer texto que vá para a voz clonada (Thiago GOX v2, Eleven Turbo 2.5, estabilidade 0,5, similaridade 1,0, velocidade 1,05).

## De onde saiu

- **Fala espontânea:** dashboard C2194 (8,4 min) e C2192 (15 min), transcritos palavra por palavra com tempo de cada palavra (Whisper large-v3-turbo). Somam 3.241 palavras e 23,5 min. Os trechos fora da câmera, com a equipe, ficaram de fora da leitura do estilo.
- **Fala roteirizada:** as transcrições dos conteúdos C2166–C2186 (`conteudos e criativos novos/_edit/transcripts`).
- **Limite:** a transcrição automática tende a engolir "né" e "ó" curtos. Por isso, as contagens de vícios abaixo são um piso, não o número exato. Em outra transcrição do C2192 aparecem "ó" que esta não pegou.

---

## 1. Dicionário de pronúncia

Regra geral: o texto da voz é escrito **como ele fala**, e não como a marca se escreve. Isso vale só para a voz. Em legenda e arte, a grafia continua sendo a oficial.

| Palavra | Escrever no texto da voz | Status | Evidência |
|---|---|---|---|
| GOX | **Goéks** | Recomendado, aguarda o OK do VMF | 15 de 15 certas (3 tomadas × 5 ocorrências): nenhuma sai "Gócs". O espectrograma mostra o "ô" deslizando para o "é", a parada do K e o S, igual ao real. A duração é a mais próxima do real entre as 3 grafias: 0,28–0,36 s no teste isolado e 0,32–0,50 s nas tomadas, contra 0,30–0,40 s do real. "Gô-éks" funciona, mas sai mais longo. "Gô ÉKS" sai arrastado. "Goéx" falhou na v2. |
| GOX Invest | **Goéks Invest** | A confirmar no ouvido | O clone fala "invésti", com a vogal final mais aberta que a do real. Se incomodar, testar "Goéks Invést". |
| GOX Assinaturas | **Goéks Assinaturas** | OK | Sai certo nas 3 tomadas. |
| Cauã Reymond | **Cauã Rêimon** (proposta) | Falta o trecho real para comparar | "Reymond" sai com um R em inglês ("Ray-mond"). "Rêimon" sai com o R forte do português. O real está em C2170 (2:49–3:11) e C2172 (0:00–0:30). |
| Boxster | **Bóxter** (proposta) | A confirmar no ouvido | O real soa como "Bóx-te(r)", com o R fraco no fim (C2194, 1:55). |
| Cayenne / Macan | **Caiêne / Mácan** (proposta) | Sem trecho real | O VMF confirma como o Thiago fala. |
| compliance | **compliance** | A confirmar no ouvido | Duas transcrições independentes ouvem o real como "complice" (4 vezes). Ele fala rápido e engole o "-ance". |
| Valores em reais | **por extenso, com "reais"** ("oitenta mil reais") | Regra | Com "R$ 80 mil", o clone **não fala "reais"**. |
| Porcentagem | **por extenso** ("dois vírgula sete por cento") | Regra | Com "2,7%", a transcrição entendeu "dois metros por cento". |
| Anos | "2018" ou "dois mil e dezoito" | OK | Os dois saem certos. |

Número, preço e rendimento só entram se estiverem na lista de copies validadas. O 2,7% é **só no criativo**.

---

## 2. Guia do jeito de falar

### O ritmo dele em números (fala espontânea)
- **Cerca de 3 palavras por segundo** entre as pausas (mediana de 3,03).
- **11 pausas por minuto**, cada uma de 0,56 s em média. Uma em cada três passa de 0,8 s.
- **86% das pausas caem na pontuação** (fim de frase ou vírgula). Ele pensa em frases curtas e respira entre elas. Quase nunca para no meio de uma ideia.
- **Depois da pausa, ele recomeça com "E"** (33 vezes), "Então" (19), "O…" (12), "Nós" (11), "Depois" (9) e "Não" (10).
- Antes da pausa, a última palavra costuma ser o substantivo-chave: veículo (15), operação (13), contrato (8), captação (6).

### Como ele constrói a frase
1. **Repete o sujeito com pronome**, e é a marca mais forte dele: são cerca de 18 casos em 23 minutos, contando só os verdadeiros. Dá quase um por minuto.
   - "esse recurso, ele vem pela Goéks Invest"
   - "essa captação, ela funciona lá pela…"
   - "a operação, ela começa com…"
   - "o especialista, ele passa pelo compliance"
   - "esse carro, ele é avaliado…"
   - "o investidor, ele vai receber…"
2. **Encadeia com "E"** em vez de abrir uma frase nova: "E agora eu vou mostrar pra vocês…", "E esse recurso…", "E se você tem interesse…".
3. **Usa "nós" para a empresa e "você" para quem assiste.**
   - "nós" aparece 2,1 vezes por minuto, "a gente" 1,0, "você" 2,3 e "vocês" 1,0.
   - "Nós, Goéks, fazemos toda a gestão pra você" é um aposto fixo: ele repete exatamente assim em todas as tomadas do fechamento.
4. **Faz perguntas e responde ele mesmo:** "Ah, mas eu preciso entrar com os trezentos e cinquenta mil todo? Não. Você pode entrar a partir de…". "Ah, o investidor quer sair. Nós devolvemos o valor aportado e pronto."
5. **Enumera sem "e" antes do último item**, depois fecha:
   - "IPVA, seguro, imposto, licenciamento."
   - "Porsche, BMW, Mercedes, Audi, Land Rover."
   - "Passou pelo compliance, tudo aprovado, contrato assinado, nós abrimos a captação."
   - O fecho é uma frase curta ("e pronto", "tudo ok, tudo aprovado") ou o próximo passo.
6. **Narra o que está mostrando:** "aqui" aparece 1 vez por minuto ("Aqui, nós temos esse carro", "aqui nós já captamos…"), sempre apontando para a tela. Fora de demonstração de tela, quase não usa.
7. **Fórmulas que voltam:**
   - "de uma forma simples, rápida e prática"
   - "toda a nossa operação"
   - "o nosso time especialista"
   - "faz todo o acompanhamento"
   - "e você não precisa operar nada"
   - "previsível"
   - "fixado"

### Os vícios: menos do que a gente achava
Medidos por minuto de fala espontânea. É um piso, porque a transcrição engole alguns.

| Marcador | Por minuto | Como ele usa |
|---|---|---|
| "então" | 1,1 | Quase sempre para **concluir** ("Então, é um contrato previsível…"). Raramente para abrir. |
| "aqui" | 1,0 | Dêitico de tela. |
| "tá?" / "tá bom?" | 0,4 | No **fim de uma explicação**, como checagem ("essa operação aqui, tá?"). Muitos "tá" são falas com a equipe, fora da câmera. |
| "e aí" | 0,3 | Para virar de etapa. |
| "pronto" | 0,2 | Só para **fechar uma sequência** ("…devolvemos o valor aportado e pronto"). |
| "vamos lá" | 0,1 | Raro na câmera. |
| "né?" | quase 0 | Raro na transcrição. É possível que a transcrição esteja perdendo alguns. |

**Diagnóstico do texto de teste anterior (COMPARA_03):** ele tinha 4 marcadores em cerca de 18 s, o que dá uns **13 por minuto**. O Thiago real fica em torno de **3 por minuto**. Exagerar nos vícios deixa o clone com cara de imitação. O que dá o jeito dele é a **estrutura** (sujeito repetido, frases curtas encadeadas por "E", pergunta e resposta), e não o "né".

### O que ele não fala
Na fala roteirizada, foram estas frases que exigiram mais tomadas:
- "Disponibilizamos em nosso site…"
- "percentuais e condições previamente estabelecidos em contrato"
- "oferecendo maior previsibilidade ao investidor"
- "sem ter que se descapitalizar"

O padrão é **vocabulário de prospecto**, que ele não usa quando fala solto. No clone, isso soa como alguém lendo. Troque por "tá tudo no contrato" e "é previsível".

---

## 3. Regras para escrever o texto do clone

1. Escreva GOX como **Goéks**, valores **por extenso com "reais"** e porcentagem **por extenso**.
2. Use frases de **8 a 15 palavras**. Cada ponto ou vírgula é uma respiração. Reticências só para hesitação real, no máximo uma a cada 30 s.
3. A cada 30 s de texto (cerca de 90 palavras), use:
   - **1 sujeito repetido** ("o cliente, ele…");
   - **no máximo 2 marcadores** ("então", "tá?", "aqui", "pronto"). Nunca dois na mesma frase.
4. Encadeie com **"E"** e feche ideias com **"Então, …"**.
5. Use "nós" para a GOX e "você" para quem assiste. "Vocês" só quando estiver mostrando algo para a câmera.
6. Enumere sem "e" antes do último item e feche com uma frase curta.
7. Ao abrir, use as entradas reais dele:
   - "Muito prazer, eu sou o Thiago Henrique, fundador e CEO da Goéks."
   - "E agora eu vou mostrar pra vocês…"
   - Evite abrir com "Então, vamos lá", que é raro nele na câmera.
8. Sem vocabulário de prospecto.
9. **Nunca** número, preço, rendimento ou promessa fora da lista de copies validadas.

### Exemplo no jeito dele (cerca de 25 s, só para teste de voz, sem números)
> E agora eu vou mostrar pra vocês como funciona a nossa operação. O cliente, ele entra no nosso site e escolhe o veículo. Depois ele vai pro nosso time especialista. Passou pelo compliance, contrato assinado, nós abrimos a captação. E esse recurso, ele vem pela Goéks Invest. É onde o investidor ganha junto com a gente. Então, você não precisa operar nada. Nós, Goéks, fazemos toda a gestão pra você, tá?

O exemplo tem 2 sujeitos repetidos, 2 marcadores ("Então" e "tá?"), encadeamento por "E", enumeração sem "e" e o aposto "Nós, Goéks".

---

## 4. Arquivos (pasta `CLONE THIAGO/fase1_voz/` no Mac)
- `PRONUNCIA_GOX_02_tres_grafias.m4a`: o real e as grafias A, B e C.
- `DICIONARIO_01_real_x_clone.m4a` e `DICIONARIO_01_indice.txt`: o real e as variantes de cada palavra.
- `espectro_gox.png`: espectrograma da palavra GOX, real × clone.
- As transcrições palavra por palavra do C2192 e do C2194 (JSON).

## 5. Custo desta etapa
- Magnific: 127 créditos (14 rascunhos no Turbo 2.5).
- Os 3 testes de grafia anteriores: 29 créditos.

## 6. Pendente para fechar a fase 1
- OK do VMF nas grafias. As recomendadas são: Goéks, Cauã Rêimon, Bóxter, compliance, e valores e porcentagens por extenso.
- Cortar o trecho real do Cauã Reymond (C2170/C2172) e fechar essa linha.
- Confirmar Cayenne e Macan.
- Testar uma fala com o guia aplicado, ao lado do real.
- Clone profissional:
  - 1 a 2 h de fala espontânea;
  - conta Creator na ElevenLabs;
  - frase de verificação gravada pelo Thiago.
- Teste cego com 10 frases (VMF e mais uma pessoa).
