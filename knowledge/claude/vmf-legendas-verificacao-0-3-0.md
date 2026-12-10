# VMF Legendas · verificação da 0.3.0 (fase 1)

> Complementa `claude/vmf-legendas-missao-melhorias.md`.
## Verificação independente da 0.3.0 (03/11, 18:50, pelo chat da edição)

**Conferido:**
- O painel instalado carrega a versão "0.3.0 · 03/11/2026". O CHANGELOG está ok, e há backup da 0.2.x.
- O projeto de teste `_TESTES_VMF_LEGENDAS.prproj` tem 7 sequências: T1 16x9, T2 9x16, T3 1x1, T4 fala A1-A2, T5 música, T6 gráfico em cima e "Cópia de T1 16x9".
  - As mídias são cópias feitas com ffmpeg a partir do C2186 (20–80 s), e o original não foi tocado.
  - O arquivo do projeto ficou em `~/Movies/Edicao/`, e não dentro da pasta `_TESTES_VMF_LEGENDAS/`. Na próxima vez, mover para dentro.
- O `teste.prproj` (trabalho) não tem nenhum vestígio de teste. Foram procuradas as mídias de teste e as sequências T1–T6.
- Os scripts do chat do plugin têm uma trava (recusam rodar fora do projeto de teste), e ela funcionou.
- A prancha antes/depois (`_demo/antes_depois_trecho.jpg`) mostra que aplicar só em 20–30 s mudou só aquele trecho, e que 35 s e 50 s ficaram idênticos.
- O trecho de 0 a 18 s do T1 ficou sem legenda, e está certo: o Whisper independente também não acha fala do Thiago ali.

**Não terminado:** o teste independente de In/Out, de um cartão só e da duplicada parou no meio. O VMF abriu o `teste.prproj` no Premiere, e com 3 projetos abertos (teste, _TESTES e th) o painel age na sequência ativa de qualquer um deles. Nada rodou no projeto de trabalho, porque a trava abortou.

**Achados para o chat do plugin:**
1. **Risco com vários projetos abertos.** O painel segue a sequência ativa de qualquer projeto aberto.
   - Mostrar no cabeçalho do painel o nome do **projeto + sequência**.
   - Pedir confirmação ao aplicar numa sequência de um projeto diferente daquele em que foi transcrita.
   - Sugestão para a fase 1.1.
2. **Linhas encostando no Motivacional 1, em 16:9** (prancha, 50 s: "eu avalio / três pilares / inegociáveis"). A 2ª linha toca a 1ª. Entra na fase 3: entrelinha mínima sem colisão entre o descendente de uma linha e a altura de maiúscula da linha seguinte.
