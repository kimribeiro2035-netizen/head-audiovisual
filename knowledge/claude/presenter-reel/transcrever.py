"""Transcreve um vídeo palavra a palavra -> palavras.json
uso: python3 transcrever.py video.mp4 saida.json [--modelo small] [--idioma pt] [--nomes "VMF, GoX"]
"""
import sys, json, subprocess, argparse
import numpy as np

def audio_16k(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("saida")
    ap.add_argument("--modelo", default="small"); ap.add_argument("--idioma", default="pt")
    ap.add_argument("--nomes", default="", help="marcas e nomes próprios, ex.: 'VMF, GoX, reel'")
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    m = WhisperModel(a.modelo, compute_type="int8")
    segs, info = m.transcribe(audio_16k(a.video), language=a.idioma, word_timestamps=True,
                              vad_filter=True, initial_prompt=a.nomes or None)
    palavras, frases = [], []
    for s in segs:
        frases.append({"de": round(s.start, 2), "ate": round(s.end, 2), "texto": s.text.strip()})
        for w in s.words:
            palavras.append({"p": w.word.strip(), "de": round(w.start, 2), "ate": round(w.end, 2)})
    json.dump({"idioma": info.language, "frases": frases, "palavras": palavras},
              open(a.saida, "w"), ensure_ascii=False, indent=1)
    for f in frases: print(f"{f['de']:6.2f}-{f['ate']:6.2f}  {f['texto']}")

if __name__ == "__main__":
    main()
