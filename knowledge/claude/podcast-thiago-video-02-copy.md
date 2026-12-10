# Podcast Thiago · copies motivacionais (13/11/2026)

## Formato aprovado pelo Eduardo
É um corte de podcast. Alguém perguntou algo fora do vídeo, e o vídeo já começa com o Thiago respondendo.
- Ele não pergunta nada e ninguém responde.
- Estrutura: gancho que prende, apresentação, desenvolvimento e fechamento com uma frase de impacto. O fecho não é um CTA de venda.
- De 25 a 35 s, ~3 palavras/s.
- Jeito do Thiago (`claude/gox-voz-thiago-guia-de-fala.md`):
  - frases curtas, encadeadas com "E";
  - fecho com "Então";
  - sujeito repetido ("o cansaço, ele…").
- Sem número, promessa ou história pessoal que ele não tenha confirmado.

**Regra de produção:** a voz é sempre aprovada pelo Eduardo antes de qualquer take.

**Reprovadas:**
- metáforas de carro em monólogo ("Carro parado estraga", "O dia ruim", "Ninguém vai vir");
- versões em diálogo, com perguntas e respostas.

## Vídeo 02 · "Subida cansa" (v3 entregue em 13/11)
> Descida não cansa ninguém. Pensa comigo. Quem tá parado não sente peso nenhum. Quem tá descendo nem percebe que tá descendo. Só quem tá subindo sente a perna queimar. Então quando bate aquela vontade de largar tudo, e vai bater, isso não quer dizer que você tá no caminho errado. Muitas vezes quer dizer o contrário. Olha pra trás, vê o quanto você já subiu. O cansaço não é sinal de fraqueza. É sinal de subida. Se tá cansando, continua.

### Histórico de voz
- v1/v2 usaram a voz A (tom de conversa, comprimida). O Eduardo pediu interpretação motivacional.
- **v3 usa a voz "mot 3" aprovada** (`subida_mot_3_verdade.mp3`): intensidade contida, sem comprimir o tom.

| Voz antiga | Arquivo | Magnific |
|---|---|---|
| A | `v02_voz_A.mp3` | `O6fepTXynm` |
| B | `v02_voz_B.mp3` | `ksD2Zip16B` |

### Como o v3 foi feito
1. A voz mot 3 foi cortada em 4 trechos, nas pausas, a -8 dB.
2. Foram feitos 4 takes Seedance 2.5 em 1080p, com prompt de atuação motivacional:
   - olhar firme;
   - gesto em cada palavra-chave;
   - boca contida;
   - só o áudio do trecho como referência de áudio (sem a referência de tom de conversa).
3. Cada take passou pelo trocador de voz (estabilidade 0,85).
4. Correção de tom do trocador: ele subiu a mediana de 123 para ~141 Hz. O script `a13/shift_med.py` devolve a mediana para 124 Hz e mantém o contorno e o tempo.
5. Corte que respeita o flow:
   - as pausas internas da interpretação foram mantidas;
   - entre os takes, só ficou a pausa original da voz aprovada (0,55, 0,41 e 0,36 s).
   - Resultado: 30,5 s (a voz aprovada tem 28,9 s), maior pausa 0,53 s.
6. Lettering animado (`v02/letras_v3.py`) com blocos de 2 a 4 palavras.
   - B-roll novo em relação ao v2: "olha pra trás" agora fica no Thiago, por causa do gesto.

### Medições
| Take | Sincronia boca × voz | Atraso |
|---|---|---|
| m1 | 0,39 | -42 ms |
| m2 | 0,31 | -42 ms |
| m3 | 0,54 | -83 ms |
| m4 | 0,60 | -167 ms |

O bico/funil da boca ficou entre 0,12 e 0,25.

### Créditos
- Takes: 34.020.
- Vozes TTS: ~400.
- Trocador de voz: 148.

## Outras copies no mesmo formato
### "Me diz com quem você senta" (~30 s)
> Me fala com quem você almoça toda semana que eu te falo onde você vai estar daqui a cinco anos. Parece exagero. Mas a gente vira a média das conversas que tem. Se na sua mesa todo mundo reclama do chefe, do governo, da economia, você vai achar normal reclamar. E o pior é que ninguém ali é má pessoa. Eles só te puxam pro lugar onde eles estão. Sem querer. Então presta atenção na mesa. Quem fala de ideia, de projeto, de coisa que tá construindo, é perto dessa gente que você tem que sentar. Ninguém cresce numa mesa onde todo mundo reclama.

### "O bastidor dos outros" (~30 s)
> O maior ladrão de paz que existe hoje cabe no seu bolso. Você abre o celular e todo mundo tá viajando, comprando carro, abrindo empresa. E você ali, numa terça-feira qualquer, achando que tá atrasado. Só que você tá comparando o seu bastidor com o palco dos outros. Ninguém posta a conta que não fechou. Ninguém posta a noite sem dormir, o não que levou, o medo. Você só vê o final do filme e acha que a vida deles foi só aquilo. Então para de comparar o seu capítulo três com o capítulo vinte de alguém.

### "A promessa pra você mesmo" (~30 s)
> A promessa mais fácil de quebrar é a que você faz pra você mesmo. Pensa. Se você marca com um cliente às oito, você tá lá às oito. Agora, se você promete pra você que vai acordar às seis, é só desligar o despertador. Ninguém cobra. Ninguém fica sabendo. Só que alguém fica sabendo, sim. Você. E cada promessa sua que você quebra te ensina que a sua palavra, ela não vale nada pra você. Aí chega o dia que você precisa confiar em você. E não consegue. Quem não cumpre o que promete pra si mesmo, um dia para de acreditar em si mesmo.

### "Ninguém vai vir te buscar" (~28 s)
> Ninguém vai vir te buscar. Nem o chefe, nem o governo, nem a sorte. A maioria das pessoas passa a vida esperando alguém abrir uma porta pra elas. E enquanto espera, os anos passam. E a porta continua fechada, porque não tem ninguém do outro lado pra abrir. Quem abre é você. Batendo uma vez, duas, dez. A maioria não vai abrir. Uma abre. E uma basta. Então para de esperar ser escolhido. Escolhe você.

### "Motivação vai embora na quarta" (~27 s)
> Motivação é a coisa mais superestimada que existe. Ela aparece na segunda-feira, depois de um vídeo desses, e vai embora na quarta. Quem depende dela só faz as coisas no dia bom. E o dia bom é raro. A vida acontece no dia normal, no dia cansado, no dia que você não quer. Quem chega longe é quem aparece mesmo sem vontade. Todo dia. Sem ninguém olhando. Motivação te faz começar. Só disciplina te faz chegar.

### "Ninguém aplaude tijolo" (~30 s)
> Ninguém aplaude tijolo. Todo mundo para pra olhar o prédio pronto. Ninguém para na frente de uma obra pra ver alguém assentando tijolo. E é aí que a maioria desiste. No tijolo. Porque é repetido, ninguém vê, ninguém comenta. Um hoje, outro amanhã, e parece que não muda nada. Só que um dia você olha e tem uma parede. Depois um andar. E aí todo mundo quer saber como você fez. Então coloca o seu tijolo hoje. Ninguém aplaude tijolo. Mas não existe prédio sem ele.

### "Cinco anos" (~30 s)
> Daqui a cinco anos você vai ter cinco anos a mais. Isso é certo. A única coisa que você decide é o que vai ter feito com eles. Pode ser os mesmos cinco anos de sempre. O mesmo emprego, a mesma reclamação, a mesma desculpa. Ou pode ser cinco anos construindo alguma coisa. Um pouco por dia. Que no começo ninguém vê, e depois ninguém entende como você chegou lá. Os cinco anos vão passar de qualquer jeito. Decide hoje como você quer chegar neles.

### "Vai com medo" (~28 s)
> Se dá medo, geralmente é porque importa. Ninguém sente frio na barriga por uma coisa que não vale nada. O medo aparece justamente quando você tá perto de alguma coisa grande. Uma conversa difícil, uma mudança, um primeiro passo. E a maioria lê o medo como um aviso pra parar. Quando muitas vezes ele é só o sinal de que você tá no lugar certo. Então não espera o medo passar. Ele não vai passar. Vai com ele mesmo.

### Também no mesmo formato, já aprovadas como texto
- "Vergonha passa"
- "O conforto cobra juros"
