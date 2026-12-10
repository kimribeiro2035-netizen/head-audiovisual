# Regra de nomes das peças de motion (pedido do Kim, 05/12/2026)

Nenhum arquivo se chama só "v2". O nome diz o que é, para quem e com quê, para achar e replicar.

```
<marca>_<tipo>_<assunto>_<motores>_<formato>_<duração>_<data>_v<n>-<o-que-mudou>.<ext>
```

| Parte | Exemplo | Para quê |
| --- | --- | --- |
| marca | luna, vmf, gox, future-club | de quem é |
| tipo | motion, reel, anuncio, post, institucional | que peça é |
| assunto | montagem-site-padaria | o que mostra |
| motores | agentes-cortex-retencao | com o que foi feito (para replicar) |
| formato | 4x5, 9x16, 16x9 | onde roda |
| duração | 13s | tamanho |
| data | 2026-12-05 | quando |
| versão | v2-final-limpo | qual versão e o que mudou nela |

- Pasta por peça: `claude/motion-vmf/pecas/<marca>_<tipo>_<assunto>/`, com o vídeo, a folha de contato (`_folha.jpg`) e o código (`codigo_<...>_v<n>/`).
- Docs: `<o-que-é>_<assunto>[_data].md` (ex.: `pacote-cio_efeito-montagem-ao-vivo_site-padaria.md`).
- Exemplo real: `pecas/luna_motion_montagem-site-padaria/luna_motion_montagem-site-padaria_agentes-cortex-retencao_4x5_13s_2026-12-05_v2-final-limpo.mp4`
