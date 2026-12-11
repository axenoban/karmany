#!/usr/bin/env python3
"""Genera UN recurso (ilustración o molde) con Nano Banana 3 vía Vercel AI Gateway.

Uso:
  AI_GATEWAY_API_KEY=... python3 tools/generar_imagen.py SALIDA PROPORCION TAMAÑO PROMPT.txt [REFERENCIA ...]
  ej.: python3 tools/generar_imagen.py ilustraciones/equipo/eq-02.png 4:3 2K p.txt ilustraciones/bestias/b-02.jpg

PROPORCION: 1:1, 3:2, 4:3, 3:4, 7:10…   TAMAÑO: 1K, 2K o 4K   (2K ≈ 0,05 USD por imagen)
Variable MODELO para cambiar de modelo (por defecto google/gemini-nano-banana-3).
Requiere saldo en AI Gateway: el plan gratuito de Vercel no incluye modelos de imagen.
"""
import base64, json, mimetypes, os, re, sys, urllib.error, urllib.request

if len(sys.argv) < 5:
    sys.exit(__doc__)
salida, proporcion, tam, fprompt, *refs = sys.argv[1:]
clave = os.environ.get("AI_GATEWAY_API_KEY")
if not clave:
    sys.exit("Falta AI_GATEWAY_API_KEY")

contenido = [{"type": "text", "text": open(fprompt, encoding="utf-8").read().strip()}]
for r in refs:
    mt = mimetypes.guess_type(r)[0] or "image/png"
    b64 = base64.b64encode(open(r, "rb").read()).decode()
    contenido.append({"type": "image_url", "image_url": {"url": f"data:{mt};base64,{b64}"}})

cuerpo = {
    "model": os.environ.get("MODELO", "google/gemini-nano-banana-3"),
    "messages": [{"role": "user", "content": contenido}],
    "modalities": ["text", "image"],
    "providerOptions": {"google": {"responseModalities": ["TEXT", "IMAGE"],
                                    "imageConfig": {"aspectRatio": proporcion, "imageSize": tam}}},
}
pet = urllib.request.Request("https://ai-gateway.vercel.sh/v1/chat/completions",
                             data=json.dumps(cuerpo).encode(),
                             headers={"Content-Type": "application/json",
                                      "Authorization": f"Bearer {clave}"})
try:
    resp = json.loads(urllib.request.urlopen(pet, timeout=300).read().decode())
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read().decode()[:600]}")

msg = resp["choices"][0]["message"]
imgs = msg.get("images") or []
if not imgs:
    sys.exit("No llegó imagen: " + re.sub(r"[A-Za-z0-9+/=]{200,}", "<b64>", json.dumps(msg))[:600])
datos = base64.b64decode(imgs[0]["image_url"]["url"].split(",", 1)[1])
os.makedirs(os.path.dirname(salida) or ".", exist_ok=True)
open(salida, "wb").write(datos)
print(f"Guardado {salida} ({len(datos) // 1024} KB). Reduce a ~1400 px antes de subirlo al repo.")
