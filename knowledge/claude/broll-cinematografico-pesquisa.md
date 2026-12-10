# B-roll mais cinematográfico, grátis: o que existe no GitHub e no Hugging Face (13/11/2026)

Pedido do Eduardo, depois do vídeo 01 do podcast: achar B-roll com mais cara de cinema sem pagar. Complementa [[broll-buscador-gratis]].

## O que foi testado
- **OpenVid-1M** (Hugging Face `nkp37/OpenVid-1M`, artigo ICLR 2025)
  - O que tem: 1 milhão de clipes. Cada clipe vem com uma legenda longa, que descreve luz, enquadramento e assunto. Vem também com nota de estética (LAION), câmera (static, pan, zoom…) e medida de movimento.
  - O que dá para usar:
    - 7.095 clipes do Pexels;
    - 23.369 do Pixabay;
    - 802 do Mixkit.
    - O id de cada um dá para baixar o original com licença livre.
    - O restante vem do YouTube e não pode ser usado: não tem licença.
  - Índice pronto: `deep/openvid/openvid_ids.parquet`.
  - Limitação: é quase tudo paisagem e natureza. Ajuda para nuvens, céu, obra e drone, e pouco para pessoas e objetos.
- **Open-Sora-Plan v1.1.0** (Hugging Face, LanguageBind)
  - Traz os mesmos vídeos do Pexels e do Pixabay já baixados em 1080p, em pacotes grandes.
  - Não vale baixar: os ids já dão o arquivo original.
- **Pexels-400k**: continua sendo a base maior (400 mil títulos, sem chave). É a que usamos.

## Fontes grátis com licença comercial que ainda não usamos
| Fonte | Acesso | O que ganha |
|---|---|---|
| **Pixabay** | API grátis; precisa de uma conta e de uma chave | Milhões de vídeos, muitos em 4K; licença livre, sem atribuição |
| **Coverr** | API e servidor MCP (`mcp.coverr.co/mcp`), com chave grátis | Biblioteca curada, com mais cara de comercial e de cinema |
| **Mitch Martinez** | site, download manual | Mais de 1.500 clipes 4K filmados em RED, grátis para uso comercial |
| Dareful, Mazwai | site | Clipes 4K de natureza e cidade; o Mazwai pede crédito (CC BY) |

## Melhorar a régua de "cara de cinema" (código aberto)
- **Preditor de estética da LAION** (`christophschuhmann/improved-aesthetic-predictor`): uma camada pequena em cima do CLIP ViT-L/14. Roda na CPU e dá uma nota de 1 a 10 para cada miniatura. É a mesma nota que o OpenVid usa.
- **ShotBench / ShotVL** (`Vchitect/ShotBench`): modelo aberto que reconhece tamanho de plano, luz, ângulo e movimento de câmera. Serve para filtrar por tipo de plano, por exemplo "close, contraluz, foco raso". É pesado para a CPU daqui.
- **CinemaCLIP** (OZU): classifica luz, enquadramento e lente, mas a licença é comercial. Fica de fora.

## Proposta
1. Somar o Pixabay à busca, com a chave grátis do Eduardo.
2. Somar o Coverr, também com chave grátis.
3. Trocar a parte "cara de cinema" da nota (hoje feita com 2 frases no CLIP) pelo preditor de estética da LAION.
4. Manter o filtro de luz escura do DeepStory: luminância mediana de 21 a 28 por 255.
5. Cena de filme continua proibida. O que faltar sai em IA (Seedance), que custa crédito.
