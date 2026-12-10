# B-roll cinematográfico do YouTube · coleta (13/11/2026)

Ideia do Eduardo: buscar takes de cinema no YouTube ("cinematic", 4K, nomes de câmera como FX30/FX3/A7S/C70), baixar só o trecho no Future Sound e guardar o take usado no Drive para reusar.

## Regra de licença
- Entra no vídeo: **Creative Commons (CC BY)**, ou seja, filtro de busca do YouTube `sp=EgIwAQ%3D%3D`, com crédito na descrição. "Declarado livre" (título diz free/no copyright sem a marca CC) só depois de ler a descrição.
- **Conferir dono:** título com "@", "official" ou "copyright". Pode ser reenvio de comercial de marca com CC marcado por quem não é dono (ex.: "BMW M3 G80 / Art Work Edition @BMWM").
- Testes oficiais da Sony/Canon e "shot on FX30" sem CC: só referência (ou base para gerar no Magnific).

## O que roda onde
- **Nuvem:** a busca do YouTube pelo yt-dlp (`--flat-playlist`) e as miniaturas `i.ytimg.com/vi/<id>/hq1|hq2|hq3.jpg` (quadros reais a ~25/50/75% da duração) funcionam. A página do vídeo e o download caem em "confirme que não é robô" (429), por isso licença detalhada e storyboard não saem daqui.
- **Mac (Future Sound 1.22+):** baixa só o trecho (corte no quadro exato; o link com `t=` preenche o início).

## Teste no vídeo 01
- 9 trechos (8 do vídeo 01 + "subir uma colina"), 3 buscas CC + 1 "free stock footage" por trecho, 39–53 candidatos cada. Ranking com open_clip ViT-B-32 nos 3 quadros: combina com a frase (0,5) + cara de cinema (0,3) − cara de vlog/tela de texto/foto de câmera (0,25), mais bônus CC (+0,25) e câmera no título (+0,15). O trecho sugerido fica em volta do quadro que mais combina (8 s).
- Página: https://claude.ai/artifact/Sbgs8QHcTA2DJ7YMgDmBS6. Escolher um take por frase, "Copiar lista para baixar" (link com t=, trecho, crédito), "Copiar linhas da ficha".
- Scripts na nuvem da sessão: `yt_broll/coletar.py`, `ranquear.py`; entrada `buscas.json` (frase, tipo, descrição em inglês, 3 buscas).

## Drive
- Pasta `VMF · B-roll cinematográfico` (1RnHBEZ9yYIpi25DC3h8ZSzVVuqmVDCq3) > `Takes usados` (1VrsoNrm7gkp9XOVFBGr7Uxn0lxQuhBr9).
- Planilha `Ficha dos takes` (1hDERXw_QwlJ8Ciil7XYtqgH48TBzb-IHHPqsZgb7mfA): arquivo, frase, tipo, vídeo, fonte, canal, licença, crédito, início, fim, data.

## Próximos passos
1. Future Sound: botão "Buscar B-roll" que recebe a frase e faz a coleta no Mac, onde o YouTube não bloqueia, conferindo a licença na página e usando o storyboard para achar o segundo exato.
2. Depois de baixar: subir para "Takes usados" e escrever a linha da ficha sozinho; a próxima busca procura primeiro no Drive.
