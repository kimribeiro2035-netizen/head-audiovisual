"""Máscara da pessoa em cada quadro (para o cartão de vidro e os textos ficarem ATRÁS dela).

uso: python3 recorte.py pasta_de_quadros   (lê f_00001.jpg… e grava m_00001.png… com transparência)

MediaPipe selfie_multiclass (256×256) a 540×960, média com o quadro anterior (65/35) contra tremida,
borda guiada pelos pixels do quadro (guided filter) e limiar suave. PNG 540×960 branco com alfa = pessoa.
"""
import sys, pathlib, numpy as np, cv2

AQUI = pathlib.Path(__file__).resolve().parent
MODELO = AQUI / "assets" / "models" / "selfie_multiclass_256x256.tflite"

def main(pasta):
    pasta = pathlib.Path(pasta)
    quadros = sorted(pasta.glob("f_*.jpg"))
    marca = pasta / ".mascaras"
    if marca.exists() and marca.read_text() == str(len(quadros)):
        return len(quadros)
    import mediapipe as mp
    from mediapipe.tasks.python import vision, BaseOptions
    seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
        base_options=BaseOptions(model_asset_path=str(MODELO)),
        running_mode=vision.RunningMode.VIDEO, output_confidence_masks=True))
    prev = None
    for i, q in enumerate(quadros):
        f = cv2.imread(str(q)); f = cv2.resize(f, (540, 960), interpolation=cv2.INTER_AREA)
        rgb = cv2.cvtColor(f, cv2.COLOR_BGR2RGB)
        r = seg.segment_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb), int(i * 1000 / 30))
        m = 1 - r.confidence_masks[0].numpy_view().squeeze()
        m = m if prev is None else 0.65 * m + 0.35 * prev
        prev = m
        try:
            m2 = cv2.ximgproc.guidedFilter(f.astype(np.float32) / 255, m.astype(np.float32), 6, 1e-3)
        except Exception:
            m2 = m
        a = np.clip((m2 - 0.3) / 0.4, 0, 1)
        out = np.dstack([np.full_like(f, 255), (a * 255).astype(np.uint8)])
        cv2.imwrite(str(pasta / q.name.replace("f_", "m_").replace(".jpg", ".png")), out)
    seg.close()
    marca.write_text(str(len(quadros)))
    return len(quadros)

if __name__ == "__main__":
    print(main(sys.argv[1]), "máscaras")
