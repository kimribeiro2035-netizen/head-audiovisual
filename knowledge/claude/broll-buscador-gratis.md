# Buscador de B-roll grátis (sem Magnific, sem crédito) — 13/11/2026

O Eduardo pediu para não depender do Magnific. Fontes grátis que funcionam a partir do terminal do Claude:

| Fonte | Como | Chave? | Licença |
|---|---|---|---|
| **Pexels (catálogo aberto)** | dataset `jovianzm/Pexels-400k` no Hugging Face: 400.476 vídeos com título, miniatura e link | não | Pexels: uso comercial livre, sem atribuição |
| **Mixkit** | página de busca `mixkit.co/free-stock-video/discover/<termo>/` | não | Mixkit: uso comercial livre |
| Pixabay | API | sim (grátis) | Pixabay: uso comercial livre |
| Magnific/Freepik | assinatura; baixar pelo site não gasta crédito, pela API gasta | — | assinatura |

O site e a API do Pexels bloqueiam o terminal, mas o catálogo do Hugging Face dá o título e o link de cada vídeo, e o download funciona:
- miniatura `https://images.pexels.com/videos/<id>/free-video-<id>.jpg?w=480`
- prévia 640×360 `https://www.pexels.com/download/video/<id>/?h=360&w=640`
- arquivo final `https://www.pexels.com/download/video/<id>/` (Full HD/4K)

Repositórios no GitHub que fazem a mesma coisa (todos usam Pexels/Pixabay): MoneyPrinterTurbo, StockFinder AI (birol-dev/Pexels), sasoder/stockpile, broll-finder; lista de bancos grátis em neutraltone/awesome-stock-resources. O nosso usa o catálogo inteiro sem chave e ordena pelo estilo do DeepStory, o que esses não fazem.

## Resultado do teste (30 tipos aprovados)
Biblioteca: https://claude.ai/artifact/U52v2HhiQz7VyEGTgjs3sT — 263 clipes: 103 Pexels + 57 Mixkit (grátis) + 103 Magnific. Medidos na mesma régua, o primeiro colocado é grátis em 29 dos 30 tipos (Pexels em 24, Mixkit em 5, Magnific em 1).

## Script (rodar em `pexels/`, com `cat.parquet` gerado do parquet: colunas id, t = título sem " · Free Stock Video", duration, view_count, thumbnail)
Entrada: JSON `{"B01": ["descrição em inglês da cena", ["regex", "de", "palavras"]], ...}`. Saída: top 6 por tipo.
Cuidados: máquina com 2 CPUs e 7 GB — texto em lotes de 128, imagem em lotes de 16; não codificar os 400 mil títulos (horas). Conferir a duração das prévias (há vídeo de 0,7 s).

```python
import pandas as pd, numpy as np, torch, open_clip, json, re, sys, os, glob, subprocess, concurrent.futures as cf
from PIL import Image
torch.set_num_threads(2)
m,_,prep=open_clip.create_model_and_transforms('ViT-B-32',pretrained='laion2b_s34b_b79k'); m.eval(); tok=open_clip.get_tokenizer('ViT-B-32')
def et(t):
    out=[]
    with torch.no_grad():
        for i in range(0,len(t),128):
            e=m.encode_text(tok(t[i:i+128])); out.append((e/e.norm(dim=-1,keepdim=True)).numpy())
    return np.concatenate(out)
def ei(ims):
    out=[]
    with torch.no_grad():
        for i in range(0,len(ims),16):
            e=m.encode_image(torch.stack([prep(x) for x in ims[i:i+16]])); out.append((e/e.norm(dim=-1,keepdim=True)).numpy())
    return np.concatenate(out)
cat=pd.read_parquet('cat.parquet')
ref=ei([Image.open(f).convert('RGB') for f in glob.glob('../pack/broll/*.jpg')]).mean(0); ref/=np.linalg.norm(ref)  # quadros de B-roll do DeepStory
cine=et(['a cinematic film still, shallow depth of field, moody dramatic lighting, anamorphic, film grain','a cheap corporate stock video, flat lighting, bright, generic'])
os.makedirs('th',exist_ok=True)
def thumb(i,url):
    f=f'th/{i}.jpg'
    if not os.path.exists(f): subprocess.run(['curl','-sfL','-m','30','-o',f,url+'?auto=compress&cs=tinysrgb&w=480'])
    return f
def busca(desc,kw,n_txt=60,top=6):
    rx=re.compile('|'.join(kw),re.I); sub=cat[cat.t.str.contains(rx)]
    if len(sub)==0: return []
    sub=sub.sort_values('view_count',ascending=False).head(1500)
    q=et([desc])[0]; s=et(sub.t.tolist())@q; sub=sub.assign(st=s).sort_values('st',ascending=False).head(n_txt)
    with cf.ThreadPoolExecutor(12) as ex: fs=list(ex.map(lambda r:thumb(r.id,r.thumbnail),sub.itertuples()))
    ok=[(r,f) for r,f in zip(sub.itertuples(),fs) if os.path.exists(f) and os.path.getsize(f)>2000]
    E=ei([Image.open(f).convert('RGB') for _,f in ok]); rel=et([f'a cinematic film still: {desc}'])[0]
    st,rl,cn=E@ref,E@rel,(E@cine.T)[:,0]-(E@cine.T)[:,1]
    z=lambda a:(a-a.mean())/(a.std()+1e-9); sc=0.4*z(st)+0.35*z(rl)+0.25*z(cn)
    res=[dict(id=int(r.id),titulo_en=r.t,dur=int(r.duration),nota=round(float(x),2)) for (r,_),x in zip(ok,sc)]
    return sorted(res,key=lambda r:-r['nota'])[:top]
if __name__=='__main__':
    Q=json.load(open(sys.argv[1])); out={t:busca(d,k) for t,(d,k) in Q.items()}
    json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
```
