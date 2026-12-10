"""Motor Montagem ao Vivo · grava um plano: Playwright quadro a quadro, borrão por subquadros, ffmpeg.
Uso: python3 render.py <plano.json> frames <pasta> 1.0,4.5,7.6
     python3 render.py <plano.json> video saida.mp4 4      (4 subquadros de borrão)
Motor Dor e Solução em Cenas: o kit é "cenas"."""
import sys, os, json, subprocess, io, time, urllib.parse, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
CH = os.environ.get('CHROME', '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
plano, mode, out = sys.argv[1], sys.argv[2], sys.argv[3]
PL = json.load(open(plano)); kit = PL['kit']; W, H = PL['formato']['largura'], PL['formato']['altura']
FPS = 30; SUB = int(sys.argv[4]) if len(sys.argv) > 4 and mode == 'video' else 1
os.chdir(os.path.dirname(os.path.abspath(__file__)))
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CH, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--force-color-profile=srgb'])
    pg = b.new_page(viewport={'width': W, 'height': H})
    pg.on('pageerror', lambda e: print('ERRO', e)); pg.on('console', lambda m: print('[c]', m.text) if m.type == 'error' and '404' not in m.text else None)
    rel = os.path.relpath(os.path.abspath(plano) if os.path.isabs(plano) else os.path.join(os.environ.get('PWD', '.'), plano))
    pg.goto(f'http://127.0.0.1:8765/{kit}.html?plano=' + urllib.parse.quote(rel)); pg.wait_for_function('window.ready'); pg.evaluate('window.ready')
    dur = pg.evaluate('window.DUR')
    json.dump({'dur': dur, 'cues': pg.evaluate('window.CUES')}, open(os.path.splitext(os.path.abspath(out))[0] + '_cues.json' if mode == 'video' else os.path.join(out, 'cues.json') if os.makedirs(out, exist_ok=True) is None else '', 'w'))
    def shot(t):
      pg.evaluate(f'window.seek({t})'); return np.asarray(Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB'), dtype=np.float32)
    if mode == 'frames':
      os.makedirs(out, exist_ok=True)
      for t in [float(x) for x in sys.argv[4].split(',')]:
        Image.fromarray(shot(t).astype('uint8')).save(f'{out}/q_{t:05.2f}.png')
    else:
      enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
      n = int(round(dur * FPS)); t0 = time.time()
      for i in range(n):
        acc = None
        for k in range(SUB):
          t = (i + (k / SUB - 0.25) * 0.5) / FPS if SUB > 1 else i / FPS
          f = shot(max(0, min(dur - 0.001, t))); acc = f if acc is None else acc + f
        enc.stdin.write((acc / SUB).clip(0, 255).astype('uint8').tobytes())
        if i % 60 == 0: print(i, n, round(time.time() - t0), flush=True)
      enc.stdin.close(); enc.wait()
    b.close()
finally: srv.terminate()
