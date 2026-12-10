# Future Sound · motor v4: lições do 1º trabalho real (04/11)

> ↑ [[future-sound-motor-trilha-v4]] · trilha entregue: [[gox-trilha-criativos-somewhere]]

O teste foi a trilha da Somewhere Only We Know (LeveR Remix) para as 18 versões LONGA e MINI. O VMF aprovou a v3, que já foi exportada.

**O que o ouvido do VMF pegou e a bateria não pegou:**
1. *"O início está ficando sem trilha."*
   - Corrigido no `plano.py`: quando o vídeo abre com música, um começo quase mudo (energia < corpo − 9 dB) não vale, nem com anacruse.
2. *"No segundo 17 a música para num ponto que não combinou."*
   - A parada inventada (golpe no meio da frase) não serve.
   - Criada a parada em fim de frase: a frase de 4 ou 8 compassos termina cheia e a música engasga em 40 ms, antes do 1º tempo da próxima.
   - Anel curto (≤ 0,3 s), com soltura de 120 ms quando a parada não é natural.
3. *"Corte perceptível no segundo 19."*
   - A volta caía num "recomeço de frase" qualquer.
   - Agora há uma opção por momento (`so_evento`) que só aceita recomeço de verdade, como o drop. Ela sobrevive à degradação.
4. *"Tira essa pausa."*
   - No criativo de anúncio, o VMF preferiu a música contínua.
   - A pausa precisa ser escolha do editor, não padrão.
5. **Nível da voz:** o arquivo tratado estava a −22,4 LUFS, mas na A2 o clipe tem +3,7 dB.
   - O volume precisa usar o nível real da voz na mixagem (`opcoes.voz_lufs`).
   - A distância voz/trilha aprovada é 12,9 LU (V7). A regra de 11/15,5 LU deu 16 LU e ficou baixa.
6. **Variações de hook:** o mesmo vídeo vem em 3 hooks de durações diferentes (o corpo começa ±0,1 a 0,2 s deslocado).
   - Foi resolvido rodando o motor por hook, com a voz montada de cada um.
   - Isso vira um recurso: "variações" no pedido.
7. **Aberto:** a "parada natural" que é na verdade a música esvaziando (18 dB em 1,5 s) ainda vale como final e soa quase como fade. Falta uma checagem de "final que esvazia".
8. **Mudanças depois da bateria de 330 casos:** entra, cai, quedas, voz_lufs, so_evento, fim de frase e anel curto.
   - É preciso rodar a bateria de novo (regressão).
   - A cópia no Mac está desatualizada.

## Validação de ouvido (04/11, noite)

A página de validação ficou em https://claude.ai/artifact/2cJkqWSbE2mXTdkMxkav5t, com as respostas no banco da página (`respostas`). Retornos do VMF pelo chat:

9. **Biblioteca de teste só com instrumental:** "c ta usando musica com voz".
   - Os testes passaram a usar os instrumentais do Remover voz do Future Sound (Separações).
   - Speranza, MAD, praesens e Nanda Devi foram mandadas para separar (Máxima) e entram quando chegarem.
10. **Sem pausa é o padrão** (21:18).
    - Para e volta só entram com `opcoes.pausa = true`.
    - Quando a pausa entra, a música para no fim da frase e volta exatamente de onde parou. Voltar num começo de frase qualquer, longe da parada, não soa bem (Sweet Disposition v1).
11. **Final seco não pode** (21:19, 21:25, 21:27).
    - O final seco (golpe do 1º tempo + engasgo) foi recusado na Sweet Disposition, no Imperius, na Somewhere e na Numina: "nem pode ser final seco".
    - O final é sempre um fim da própria música: parada natural que **fica parada ≥ 1 s**, acorde final ("fim") ou o arquivo acabando.
    - Um respiro de 0,37 s (Imperius, 101,5 s) não é final.
    - Uma cauda cortada pelo fim do vídeo vale quando há ≥ 1 s de anel depois do golpe.
12. **Começo cheio de verdade:** um compasso forte seguido de 50 s quase mudos (What a Wonderful World) não serve.
    - O "entra" agora olha os primeiros 8 s.
    - Há uma checagem nova, `sem_buraco` (6 s a 15 dB abaixo do corpo), e o motor avisa quando ela falha.
13. **Volume:** o motor calibra a trilha inteira a 12,9 LU da voz (`DIST_VOZ`), a distância da V7 aprovada.
14. **Bateria v8** (15 músicas instrumentais × 17 situações = 255 casos, 0 erros):
    - segurança 100%;
    - andamento 91,3%, golpe no quadro 97,2%, final forte 99,2%;
    - começo audível 98,2%, parada no lugar 98,8%, volta em recomeço 95,3%, sem buraco 96,0%;
    - **final sem esvaziar 84,2%**: é o maior ponto aberto e depende do ouvido. A "parada" da Somewhere esvazia 15 dB e foi aprovada na v3.

## Ligação com o painel (05/11)

- **Validação final do VMF (10:51–10:55):** as 7 prévias passaram, 5 como aceitáveis, Numina "tudo certo" e Born for This LONGA "funciona". As regras viraram o cerne do motor ([[editor-vmf-aula-trilha]]).
- **Pacote `trilha_v4` (4.1.0) + `aplicar_patch.py`:**
  - o `premiere.py` passa a usar o v4 nas rotas `/api/trilha/plano` e `/previa`, e o motor de base fica de reserva (`VMF_TRILHA_MOTOR=base`);
  - cada plano vai como **um WAV só**, com emendas e cruzamentos prontos, então o painel 0.1.x aplica certo sem mexer nele; os pedaços soltos vão em `pedacos_detalhe`.
- **Testado na nuvem** (Flask com o `premiere.py` de base): o plano 200, a prévia 200, e o MP3 sai.
- **Grade de batidas:** usa o Beat This quando instalado e o librosa como reserva (pior: Born for This com o final ~1 s fora).
- **Instalar o Beat This no app** precisa do ok do VMF.
- **Falta:**
  - a ligação com o Mac para gravar na cópia-mestra;
  - o ok para o Beat This;
  - o teste no Premiere, só no projeto de teste.
