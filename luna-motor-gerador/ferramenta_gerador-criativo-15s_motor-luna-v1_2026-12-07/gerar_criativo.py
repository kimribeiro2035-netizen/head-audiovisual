#!/usr/bin/env python3
"""Gerador de criativo de 15 s da Luna · motor-luna-v1 (peça L v3, câmera nos blocos) + câmera viva + Som Luna v1.

  python3 gerar_criativo.py planos/meu-plano.json            # 9:16 + 4:5 + capas + folha, com som
  python3 gerar_criativo.py planos/meu-plano.json --so-916   # só 9:16 (mais rápido)
  python3 gerar_criativo.py --modelos                        # lista os 6 modelos

Plano mínimo: {"modelo": "virada", "dor": "Hoje sou eu que faço tudo.", "slug": "faco-tudo"}
Qualquer campo do modelo pode ser trocado: pedido, frase1..4, tarefas, cta, camera (0 = parada, 1 = normal, 1.5 = forte).
"""
import argparse, datetime, json, pathlib, re, shutil, subprocess, sys, tempfile, urllib.parse

AQUI = pathlib.Path(__file__).resolve().parent
PROIBIDO = ["especialista", "24 horas", "24h"]          # regra de copy da Luna: CTA só link da bio

def sh(*cmd, **kw):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, **kw)
    if r.returncode: sys.exit(f"🔴 falhou: {' '.join(map(str, cmd))[:200]}\n{r.stdout[-1500:]}\n{r.stderr[-1500:]}")
    return r.stdout

def fs_palavra(p, teto=112):
    return int(min(teto, 470 / (0.48 * len(p) + 0.42)))

def monta_plano(pl):
    modelos = json.loads((AQUI / "modelos.json").read_text())
    if pl.get("modelo") not in modelos: sys.exit(f"🔴 modelo '{pl.get('modelo')}' não existe. Use: {', '.join(k for k in modelos if k[0] != '_')}")
    m = {**modelos[pl["modelo"]], **{k: v for k, v in pl.items() if v is not None}}
    if pl.get("dor") and not pl.get("pedido"): m["pedido"] = pl["dor"]
    m.setdefault("cta", ["Veja mais no", "link da bio"])
    avisos = []
    texto = json.dumps(m, ensure_ascii=False).lower()
    for w in PROIBIDO:
        if w in texto: sys.exit(f"🔴 o plano tem '{w}'. Regra da Luna: CTA só com o link da bio.")
    if len(m["pedido"]) > 60: avisos.append(f"🟡 pedido com {len(m['pedido'])} letras (ideal ≤ 45): a digitação fica rápida")
    for t in m["tarefas"]:
        if len(t[1]) > 11: avisos.append(f"🟡 tarefa '{t[1]}' longa: a letra diminui no cartão")
    t2 = lambda a, b, ent, rot: {**ent, "peq": a.split(), "pal": b, "fs": fs_palavra(b), "ser": 1, "rot": rot}
    peca = {
        "p": m["pedido"], "pfs": 27 if len(m["pedido"]) > 30 else 30, "ctaW": m["cta"][0].split(), "ctaG": m["cta"][1], "noPill": 1,
        "partes": [["a14v", 0, 2.4], ["t2", 2.4, 5.4], ["l16", 5.4, 9.6, 1.1], ["t2b", 9.6, 12.8], ["cta", 12.8, 15]],
        "t2": [t2(*m["frase1"], {"e": 1.5}, -1.4), t2(*m["frase2"], {"s": 1.46}, 1.2)],
        "t2b": [t2(*m["frase3"], {"e": 1.6}, -1.2), t2(*m["frase4"], {"s": 1.56}, 1.3)],
    }
    SER = '<span style="font-family:FR,serif;font-style:italic;font-weight:600;font-size:1.12em;letter-spacing:-.01em;color:#C8E06A">{}</span>{}'
    bl = []
    for i, (rot, pal) in enumerate(m["tarefas"][:3]):
        tam = 33 if len(pal) <= 8 else int(33 * 8 / len(pal))
        if i == 2:
            pal = SER.format(pal.rstrip("."), "." if pal.endswith(".") else "")
        if tam < 33: pal = f'<span style="font-size:{tam}px">{pal}</span>'
        bl.append({"n": str(i + 1), "x": [-170, 0, 170][i], "h": [190, 250, 310][i], "p": [rot, pal], "tk": 1, **({"hi": 1} if i == 2 else {})})
    js = {"peca": peca, "bl": bl, "camera": float(m.get("camera", 1))}
    som = {"G": {"nome": m["nome"], "duracao": 15, "p": peca["p"], "partes": peca["partes"],
                 "t2": [{k: d[k] for k in ("s", "e", "peq") if k in d} for d in peca["t2"]],
                 "t2b": [{k: d[k] for k in ("s", "e", "peq") if k in d} for d in peca["t2b"]],
                 "l16": {"blocos": 3, "destaque": 2.3}}}
    return m, js, som, avisos

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("plano", nargs="?"); ap.add_argument("--saida", default=str(AQUI / "entregas"))
    ap.add_argument("--so-916", action="store_true"); ap.add_argument("--sem-som", action="store_true")
    ap.add_argument("--modelos", action="store_true")
    a = ap.parse_args()
    if a.modelos or not a.plano:
        for k, v in json.loads((AQUI / "modelos.json").read_text()).items():
            if k[0] != "_": print(f"  {k:14} {v['nome']:16} \"{v['pedido']}\"  →  {' '.join(v['frase1'])} {' '.join(v['frase2'])}")
        return
    pl = json.loads(pathlib.Path(a.plano).read_text())
    m, js, som, avisos = monta_plano(pl)
    for x in avisos: print(x)
    data = pl.get("data") or datetime.date.today().isoformat()
    slug = re.sub(r"[^a-z0-9-]+", "-", (pl.get("slug") or m["pedido"]).lower()).strip("-")[:40]
    versao = pl.get("versao", "v1")
    base = f"luna-criativo-15s_{pl['modelo']}_{slug}"
    out = pathlib.Path(a.saida) / f"{base}_{data}"; out.mkdir(parents=True, exist_ok=True)
    tmp = pathlib.Path(tempfile.mkdtemp(prefix="gerador-luna-"))
    motor = tmp / "motor"; shutil.copytree(AQUI / "motor", motor)
    (motor / "plano.js").write_text("window.PLANO = " + json.dumps(js, ensure_ascii=False) + ";\n")
    (out / "plano-usado.json").write_text(json.dumps({**pl, "_resolvido": m}, ensure_ascii=False, indent=2))
    (tmp / "pecas.json").write_text(json.dumps(som, ensure_ascii=False))
    formatos = [("9x16", 960, "1080:1920")] + ([] if a.so_916 else [("4x5", 675, "1080:1350")])
    feitos = []
    for nome, h, esc in formatos:
        print(f"🎬 gravando {nome} (450 quadros)…")
        q = tmp / f"q{nome}"
        sh("node", AQUI / "gravar.mjs", motor, q, h)
        mudo = tmp / f"{nome}.mp4"
        sh("ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", q / "%04d.jpg", "-vf", f"scale={esc}:flags=lanczos,format=yuv420p",
           "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-movflags", "+faststart", mudo)
        final = out / f"{base}_{nome}_1080p_{'com-som-luna-v1' if not a.sem_som else 'sem-som'}_{versao}_{data}.mp4"
        if a.sem_som: shutil.copy(mudo, final)
        else:
            print("🔊 som Luna v1…")
            sh(sys.executable, AQUI / "som" / "som_luna.py", "G", tmp / f"som-{nome}.wav", "--pecas", tmp / "pecas.json", "--video", mudo, "--mp4", final)
        feitos.append(final)
        if nome == "9x16":
            sh("ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", q / "%04d.jpg", "-vf", "select='not(mod(n\\,30))',scale=216:384,tile=5x3:padding=6:color=0x080B05",
               "-frames:v", "1", out / f"{base}_folha-1-quadro-por-segundo_{versao}_{data}.jpg")
    print("🖼️ capas clara e escura…")
    capa = {"pedido": m["pedido"], "frase1": m["frase1"], "frase2": m["frase2"], "tarefas": m["tarefas"], "kicker": m.get("kicker", "COMO FUNCIONA")}
    for tema in ("clara", "escura"):
        url = f"file://{AQUI}/capa.html#" + urllib.parse.quote(json.dumps({**capa, "tema": tema}, ensure_ascii=False))
        png = tmp / f"capa-{tema}.png"
        sh("node", "-e", f"""const {{chromium}}=require(process.env.PLAYWRIGHT||'/opt/node-tools/node_modules/playwright');(async()=>{{const b=await chromium.launch({{executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--allow-file-access-from-files']}});const p=await b.newPage({{viewport:{{width:540,height:960}},deviceScaleFactor:2}});await p.goto({json.dumps(url)});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({{path:{json.dumps(str(png))}}});await b.close()}})()""")
        sh("ffmpeg", "-y", "-loglevel", "error", "-i", png, "-q:v", "2", out / f"{base}_capa-{tema}_9x16_{versao}_{data}.jpg")
    shutil.rmtree(tmp, ignore_errors=True)
    print(f"🟢 pronto: {out}"); [print("   ", f.name) for f in sorted(out.iterdir())]

if __name__ == "__main__": main()
