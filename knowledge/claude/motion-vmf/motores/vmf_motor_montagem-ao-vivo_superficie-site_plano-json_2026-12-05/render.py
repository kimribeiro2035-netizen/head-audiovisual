"""Grava a cena do Motor Montagem ao Vivo: Playwright quadro a quadro, borrão por subquadros, ffmpeg.
Uso: PLANO=planos/<plano>.json python3 render.py frames <pasta> 1.0,4.5  |  python3 render.py video saida.mp4 4"""
import sys, os, subprocess, io, time, urllib.parse, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
CH=os.environ.get('CHROME','/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
mode=sys.argv[1]; out=sys.argv[2]
FPS=30; SUB=int(sys.argv[3]) if len(sys.argv)>3 and mode=='video' else 1
srv=subprocess.Popen([sys.executable,'-m','http.server','8765'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--force-color-profile=srgb'])
    pg=b.new_page(viewport={'width':1080,'height':1350})
    pg.on('pageerror',lambda e:print('ERRO',e)); pg.on('console',lambda m:print('[c]',m.text) if m.type=='error' else None)
    pg.goto('http://127.0.0.1:8765/index.html?plano='+urllib.parse.quote(os.environ.get('PLANO','planos/luna_site_padaria.json'))); pg.wait_for_function('window.ready'); pg.evaluate('window.ready')
    dur=pg.evaluate('window.DUR')
    def shot(t):
      pg.evaluate(f'window.seek({t})'); return np.asarray(Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB'),dtype=np.float32)
    if mode=='frames':
      for t in [float(x) for x in sys.argv[3].split(',')]:
        Image.fromarray(shot(t).astype('uint8')).save(f'{out}/q_{t:05.2f}.png')
    else:
      enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1350','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
      n=int(round(dur*FPS)); t0=time.time()
      for i in range(n):
        acc=None
        for k in range(SUB):
          t=(i+(k/SUB-0.25)*0.5)/FPS if SUB>1 else i/FPS
          f=shot(max(0,min(dur-0.001,t))); acc=f if acc is None else acc+f
        enc.stdin.write((acc/SUB).clip(0,255).astype('uint8').tobytes())
        if i%60==0: print(i,n,round(time.time()-t0),flush=True)
      enc.stdin.close(); enc.wait()
    b.close()
finally: srv.terminate()
