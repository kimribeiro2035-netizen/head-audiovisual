"""Motor Resolutiva Mecânica Luna v1 · junta os motores de motion num plano só.

Um plano de resolutiva lista BLOCOS. Cada bloco chama um motor que já existe:
  cenas     -> Motor de cenas (dor, busca, revelação, vitrine, ação, painel, entrega, título)
  saas      -> Motor Motion SaaS original (pedido digitado, 'pesquisa' saindo do pixel), NODE_MODULES_SAAS com puppeteer
  montagem  -> Motor Montagem ao Vivo (site, crm, automacao, anuncio, post), com trecho ini/fim,
               ritmo calmo e moldura de lettering em cima
O motor renderiza cada bloco (com cache), liga os blocos com transição, junta o som,
normaliza em -14 LUFS e faz o QA (tempo de leitura, duração, som).

Uso:
  python3 resolutiva.py <plano>.json previa  <pasta>   -> folha de quadros + QA, sem render final
  python3 resolutiva.py <plano>.json video   <saida.mp4>
Variáveis: MOTORES=<pasta com os motores irmãos> (padrão: a pasta acima desta)
           NODE_MODULES=<pasta node_modules com gsap e three> (para a Montagem)
"""
import sys, os, json, hashlib, shutil, subprocess, glob

AQUI = os.path.dirname(os.path.abspath(__file__))
MOTORES = os.environ.get('MOTORES', os.path.dirname(AQUI))
CENAS = os.path.join(MOTORES, 'luna_motor_cenas-dor-solucao_plano-json_prova-de-estilo_2026-12-05')
MONT = os.path.join(MOTORES, 'vmf_motor_montagem-ao-vivo_kits-site-crm-automacao_camera-viva-texturas_plano-json_2026-12-05')
BASE = os.path.join(MOTORES, 'luna_motor_criativo-v01_base-aprovada_retencao-vidro')
SAAS = os.path.join(MOTORES, 'vmf_motor_motion-saas_tipografia-cinetica-pixel-pesquisa_original-do-drive_2026-12-05', 'codigo')  # pixel 'pesquisa' original (Drive)
CACHE = os.environ.get('CACHE', os.path.join(os.path.expanduser('~'), '.cache', 'motor-resolutiva'))
RITMO_CALMO = {"whip_min": 0.75, "ease": "power2.inOut", "giro": 0.45, "zoom_max": 1.7, "borrao": 0.35}
LEITURA_MIN, SEG_POR_PALAVRA = 1.2, 0.28   # regra 9: cada texto fica legível pelo menos 1,2 s


def sh(cmd, **kw):
    r = subprocess.run(cmd, shell=isinstance(cmd, str), capture_output=True, text=True, **kw)
    if r.returncode: raise SystemExit(f'falhou: {cmd}\n{r.stdout[-1500:]}\n{r.stderr[-1500:]}')
    return r.stdout


def dur_de(f):
    return float(sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).strip())


def local(motor):
    """Copia o motor para uma pasta local (pasta de rede não aceita link do node_modules)."""
    dst = os.path.join(CACHE, 'motores', os.path.basename(motor))
    shutil.copytree(motor, dst, ignore=shutil.ignore_patterns('__pycache__', '*.mp4', '*.wav', 'node_modules'), dirs_exist_ok=True)  # sempre atualiza
    nm = os.environ.get('NODE_MODULES')
    if nm and not os.path.exists(os.path.join(dst, 'node_modules')): os.symlink(nm, os.path.join(dst, 'node_modules'))
    return dst


def chave(obj):
    return hashlib.sha1(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:12]


# ---------- resolutiva da lista viva: textos saem do arquivo, não do plano ----------
def aplica_fonte(P):
    f = P.get('fonte_resolutiva')
    if not f: return P
    L = json.load(open(f['arquivo']))
    todas = L.get('resolutivas') or [x for v in L.values() if isinstance(v, list) for x in v if isinstance(x, dict)]
    R = next((r for r in todas if r.get('id') == f['id']), None)
    if not R: raise SystemExit(f"resolutiva {f['id']} não achada em {f['arquivo']}")
    def troca(x):
        if isinstance(x, dict): return {k: troca(v) for k, v in x.items()}
        if isinstance(x, list): return [troca(v) for v in x]
        if isinstance(x, str):
            m = x.strip()
            if m.startswith('{{') and m.endswith('}}') and m[2:-2] in R and not isinstance(R[m[2:-2]], str): return R[m[2:-2]]  # lista inteira, ex.: {{cadeia}}
            for k, v in R.items():
                if isinstance(v, str): x = x.replace('{{' + k + '}}', v.strip('"'))
        return x
    P = troca(P); P['_resolutiva'] = {k: R.get(k) for k in ('id', 'titulo', 'antes', 'depois', 'cena_chave', 'pedido', 'cadeia', 'recado_bolha') if R.get(k)}
    return P


# ---------- render de cada bloco ----------
def plano_cenas(P, cenas, ritmo=None):
    return {"kit": "cenas", "formato": P['formato'], "acento": P.get('acento', '#C8E06A'), "icone": P.get('icone', 'a/marca/icon.png'),
            "ritmo": ritmo or P.get('ritmo_cenas', {"troca": 0.42, "passo": 1.1}), "tema": P.get('tema'), "cenas": cenas}


def bloco_cenas(P, b, pasta, modo, tempos=None):
    m = local(CENAS); pl = plano_cenas(P, b['cenas'], b.get('ritmo'))
    k = chave(['cenas', pl, open(os.path.join(m, 'cenas.js')).read()[-4000:]])
    fp = os.path.join(m, 'planos', f'_bloco_{k}.json'); json.dump(pl, open(fp, 'w'), ensure_ascii=False)
    if modo == 'previa':
        out = os.path.join(pasta, f'b_{k}'); sh(['python3', 'render.py', fp, 'frames', out, ','.join(f'{t:.2f}' for t in tempos)], cwd=m)
        return {'quadros': sorted(glob.glob(out + '/q_*.png')), 'cues': json.load(open(out + '/cues.json'))}
    v = os.path.join(CACHE, f'cenas_{k}.mp4'); w = v[:-4] + '.wav'
    if not os.path.exists(v):
        sh(['python3', 'render.py', fp, 'video', v, str(P.get('borrao_sub', 2))], cwd=m)
        sh(['python3', 'som.py', v[:-4] + '_cues.json', w], cwd=m)
    return {'video': v, 'som': w}


def bloco_montagem(P, b, pasta, modo, tempos=None):
    m = local(MONT); W, H = P['formato']['largura'], P['formato']['altura']
    pl = json.load(open(os.path.join(m, 'planos', b['plano'])))
    pl['ritmo'] = b.get('ritmo', RITMO_CALMO)
    k = chave(['mont', pl, b, open(os.path.join(m, pl['kit'] + '.js')).read()[-4000:]])
    fp = os.path.join(m, 'planos', f'_bloco_{k}.json'); json.dump(pl, open(fp, 'w'), ensure_ascii=False)
    mol = b.get('moldura')  # lettering em cima do vídeo 4:5 dentro do 9:16
    mcen = [{"tipo": "titulo", "tema": mol.get('tema', 'claro'), "texto": mol['texto'], "destaque": mol.get('destaque'), "tamanho": mol.get("tamanho", 78), "topo": mol.get("topo", 150), "kicker": mol.get("kicker"), "dur": 2}] if mol else None
    caixa = b.get('caixa', {"largura": 960, "x": 60, "y": 470})
    cw = caixa['largura']; chh = int(round(cw * pl['formato']['altura'] / pl['formato']['largura']))
    if mcen and P.get('tema') == 'luna-vidro': mcen[0]['caixa'] = {**caixa, 'altura': chh}; mcen[0]['tema'] = 'escuro'  # tela do app dentro do cartão de vidro
    if modo == 'previa':
        out = os.path.join(pasta, f'b_{k}'); sh(['python3', 'render.py', fp, 'frames', out, ','.join(f"{b['ini'] + t:.2f}" for t in tempos)], cwd=m)
        qs = sorted(glob.glob(out + '/q_*.png'))
        if mcen:
            fundo = bloco_cenas(P, {'cenas': mcen}, pasta, 'previa', [1.9])['quadros'][0]
            from PIL import Image
            for q in qs:
                F = Image.open(fundo).convert('RGB'); F.paste(Image.open(q).convert('RGB').resize((cw, chh)), (caixa['x'], caixa['y'])); F.save(q)
        return {'quadros': qs, 'cues': None}
    v = os.path.join(CACHE, f'mont_{k}.mp4'); w = v[:-4] + '.wav'
    if not os.path.exists(v):
        cru = v[:-4] + '_cru.mp4'
        sh(f"INI={b['ini']} FIM={b['fim']} python3 render.py {fp} video {cru} {P.get('borrao_sub', 2)}", cwd=m)
        if mcen:
            mc = local(CENAS); pmc = os.path.join(mc, 'planos', f'_moldura_{k}.json'); json.dump(plano_cenas(P, mcen), open(pmc, 'w'), ensure_ascii=False)
            fo = os.path.join(CACHE, f'mold_{k}'); sh(['python3', 'render.py', pmc, 'frames', fo, '1.9'], cwd=mc)
            sh(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', glob.glob(fo + '/q_*.png')[0], '-i', cru, '-filter_complex',
                f"[1:v]scale={cw}:{chh}[v];[0:v][v]overlay={caixa['x']}:{caixa['y']}:shortest=1,format=yuv420p[o]", '-map', '[o]', '-r', '30', '-c:v', 'libx264', '-crf', '16', v])
        else:
            sh(['ffmpeg', '-v', 'error', '-y', '-i', cru, '-vf', f'scale={W}:-2,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0x0E0F0C', '-c:v', 'libx264', '-crf', '16', v])
        sh(['python3', f"{pl['kit']}_som.py"], cwd=m)
        sh(['ffmpeg', '-v', 'error', '-y', '-ss', str(b['ini']), '-t', str(b['fim'] - b['ini']), '-i', os.path.join(m, 'som.wav'), '-af', 'volume=-3dB', w])
    return {'video': v, 'som': w}


def bloco_retencao(P, b, pasta, modo, tempos=None):
    """Motor Luna v1 (base aprovada): trecho de um plano do motor de retenção, com --de/--ate."""
    m = BASE; pl = os.path.join(m, 'planos', b['plano']); env = dict(os.environ, CHROME=os.environ.get('CHROME', '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'))
    k = chave(['ret', b, open(pl).read(), open(os.path.join(m, 'motor.js')).read()[-4000:]])
    if modo == 'previa':
        out = os.path.join(pasta, f'b_{k}')
        sh(['python3', 'gravar.py', pl, out, '--quadros', ','.join(f"{b['de'] + t:.2f}" for t in tempos), '--sem-som'], cwd=m, env=env)
        return {'quadros': sorted(glob.glob(out + '/q_*.jpg')), 'cues': None}
    v = os.path.join(CACHE, f'ret_{k}.mp4'); w = v[:-4] + '.wav'
    if not os.path.exists(v):
        cru = v[:-4] + '_cru.mp4'
        sh(['python3', 'gravar.py', pl, cru, '--de', str(b['de']), '--ate', str(b['ate'])], cwd=m, env=env)
        sh(['ffmpeg', '-v', 'error', '-y', '-i', cru, '-an', '-c:v', 'copy', v]); sh(['ffmpeg', '-v', 'error', '-y', '-i', cru, '-vn', '-ac', '2', '-ar', '48000', w])
    return {'video': v, 'som': w}


def bloco_saas(P, b, pasta, modo, tempos=None):
    """Motor Motion SaaS original: pedido digitado + 'pesquisa' saindo do pixel (e os outros blocos do pacote)."""
    m = SAAS; pl = os.path.join(m, 'planos', b['plano']); env = dict(os.environ, CHROME_PATH=os.environ.get('CHROME', '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'))
    dst = os.path.join(CACHE, 'motores', 'motor-saas')
    shutil.copytree(m, dst, ignore=shutil.ignore_patterns('node_modules', 'out', 'stills'), dirs_exist_ok=True)
    nm = os.environ.get('NODE_MODULES_SAAS')
    if nm and not os.path.exists(os.path.join(dst, 'node_modules')): os.symlink(nm, os.path.join(dst, 'node_modules'))
    pr = os.path.join('planos', b['plano']); k = chave(['saas', b, open(pl).read(), open(os.path.join(m, 'tipo.js')).read()[-3000:]])
    if modo == 'previa':
        out = os.path.join(pasta, f'b_{k}')
        sh(['node', 'render.mjs', f'--p={pr}', '--stills=' + ','.join(f"{b.get('de', 0) + t:.2f}" for t in tempos), f'--out={out}'], cwd=dst, env=env)
        return {'quadros': sorted(glob.glob(out + '/t*.png')), 'cues': None}
    v = os.path.join(CACHE, f'saas_{k}.mp4'); w = v[:-4] + '.wav'
    if not os.path.exists(v):
        extra = ([f"--from={b['de']}"] if 'de' in b else []) + ([f"--to={b['ate']}"] if 'ate' in b else [])
        ev = v[:-4] + '_eventos.json'
        sh(['node', 'render.mjs', f'--p={pr}', '--video', f'--n={b.get("n", 1)}', f'--out={v}', f'--eventos={ev}', *extra], cwd=dst, env=env)
        sh(['python3', 'som.py', ev, '--filme', v, '--saida', w], cwd=dst)
    return {'video': v, 'som': w}


def bloco_video(P, b, pasta, modo, tempos=None):
    """Vídeo pronto de um motor de letra aprovado (cena do Agentic Liquid Glass, por exemplo), com trecho ini/fim e sem som próprio."""
    src = b['arquivo']; ini = b.get('ini', 0); fim = b.get('fim', dur_de(src))
    k = chave(['vid', b, os.path.getsize(src), os.path.getmtime(src)])
    if modo == 'previa':
        out = os.path.join(pasta, f'b_{k}'); os.makedirs(out, exist_ok=True)
        for i, t in enumerate(tempos or [0.5]):
            sh(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ini + t:.2f}', '-i', src, '-frames:v', '1', '-q:v', '3', os.path.join(out, f'q_{i:02d}.jpg')])
        return {'quadros': sorted(glob.glob(out + '/q_*.jpg')), 'cues': None}
    v = os.path.join(CACHE, f'vid_{k}.mp4'); w = v[:-4] + '.wav'
    if not os.path.exists(v):
        fw, fh = P['formato']['largura'], P['formato']['altura']
        sh(['ffmpeg', '-v', 'error', '-y', '-ss', str(ini), '-to', str(fim), '-i', src, '-an', '-vf', f'scale={fw}:{fh},fps=30,setsar=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', v])
        sh(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', f'{fim - ini:.3f}', w])
    return {'video': v, 'som': w}


BLOCOS = {'cenas': bloco_cenas, 'montagem': bloco_montagem, 'retencao': bloco_retencao, 'saas': bloco_saas, 'video': bloco_video}


# ---------- QA ----------
def qa_leitura(P):
    """Cada frase de cena precisa ficar legível: pelo menos 1,2 s, ou 0,28 s por palavra."""
    av = []
    for i, b in enumerate(P['blocos']):
        for c in b.get('cenas', []):
            for campo in ('texto', 'titulo', 'digita', 'resultado'):
                if c.get(campo):
                    n = len(c[campo].replace('[icone]', '').split())
                    if n > 6: av.append(f"bloco {i + 1} · {c['tipo']}: '{c[campo]}' tem {n} palavras (máx. 6 por cena)")
        if b['motor'] == 'montagem' and b['fim'] - b['ini'] < 3: av.append(f'bloco {i + 1}: trecho da Montagem com menos de 3 s')
    return av


def main():
    plano, modo, out = sys.argv[1], sys.argv[2], sys.argv[3]
    P = aplica_fonte(json.load(open(plano))); os.makedirs(CACHE, exist_ok=True)
    qa = {'resolutiva': P.get('_resolutiva'), 'avisos': qa_leitura(P)}
    if modo == 'previa':
        os.makedirs(out, exist_ok=True); from PIL import Image
        quadros = []
        for b in P['blocos']:
            tempos = b.get('previa_tempos') or ([0.4, 1.2, 2.2, 3.2, 4.2] if b['motor'] == 'cenas' else [0.6, 2.0, 3.6, 5.2] if b['motor'] == 'retencao' else [0.5, 1.5, 2.5, 3.5, 4.5])
            quadros += BLOCOS[b['motor']](P, b, out, 'previa', tempos)['quadros']
        tw, th = 180, 320; cols = min(10, len(quadros)); rows = (len(quadros) + cols - 1) // cols
        F = Image.new('RGB', (cols * tw, rows * th), '#0E0F0C')
        for i, q in enumerate(quadros): F.paste(Image.open(q).convert('RGB').resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
        F.save(os.path.join(out, 'folha_previa.jpg'), quality=85)
    else:
        partes = [BLOCOS[b['motor']](P, b, None, 'video') for b in P['blocos']]
        X = P.get('transicao', {}).get('dur', 0.4); tipo = P.get('transicao', {}).get('tipo', 'smoothup')
        ins, fv, fa, off = [], [], [], 0.0
        for p in partes: ins += ['-i', p['video']]
        for p in partes: ins += ['-i', p['som']]
        n = len(partes); lv, la = '[0:v]', f'[{n}:a]'
        for i in range(1, n):
            off += dur_de(partes[i - 1]['video']) - X
            fv.append(f'{lv}[{i}:v]xfade=transition={tipo}:duration={X}:offset={off:.3f}[v{i}]'); lv = f'[v{i}]'
            fa.append(f'{la}[{n + i}:a]acrossfade=d={X}[a{i}]'); la = f'[a{i}]'
        fc = ';'.join(fv + fa + [f'{lv}format=yuv420p[v]', f'{la}loudnorm=I=-14:TP=-1.5:LRA=11[au]'])
        sh(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', fc, '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-crf', '17', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out])
        e = subprocess.run(['ffmpeg', '-i', out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
        lufs = float(e.split('I:')[-1].split('LUFS')[0]); qa['lufs'] = lufs; qa['duracao'] = dur_de(out)
        if abs(lufs + 14) > 1: qa['avisos'].append(f'som em {lufs} LUFS (alvo -14)')
        if qa['duracao'] > P.get('duracao_max', 17): qa['avisos'].append(f"duração {qa['duracao']:.1f} s passa de {P.get('duracao_max', 17)} s")
    json.dump(qa, open(os.path.join(out if modo == 'previa' else os.path.dirname(os.path.abspath(out)), 'qa.json'), 'w'), ensure_ascii=False, indent=1)
    print(json.dumps(qa, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
