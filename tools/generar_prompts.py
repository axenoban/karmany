#!/usr/bin/env python3
"""Genera prompts/prompts-gemini.md: prompts listos para pegar en Gemini (Nano Banana).

Flujo aprobado: NUNCA se genera una carta o loseta completa. Se generan por separado
  1) el MOLDE (marco vacío, sin texto, con la ventana de arte transparente o de color plano)
  2) la ILUSTRACIÓN de cada componente (sin texto ni marco)
y la web los combina con el texto normativo v0.75.

Uso:  python3 tools/generar_prompts.py
"""
import json, os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, "js", "datos-v075.js")
SALIDA = os.path.join(RAIZ, "prompts", "prompts-gemini.md")

BLOQUE = ("PROYECTO: Karmany Monsta: Forja de Resonancia, Vael en la Era Pre-Guerra. "
          "ESTILO: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo, "
          "coherencia con las referencias aprobadas adjuntas. IDENTIDAD: índigo astral híbrido; índigo "
          "(#161E35) y oro (#D9B875) como acentos de universo, no como filtro obligatorio. "
          "ENTREGA: arte limpio SIN texto, números, letras, marcas de agua, logotipos, marcos, cartas, "
          "HUD ni códigos.")

ELEM = {
    "Ascua": "fuego y brasas, tonos cobre #B9704B",
    "Raíz": "vegetación y raíces vivas, tonos verde musgo #719B56",
    "Mineral": "roca, cristal y metal, tonos gris acero #8996A4",
    "Vendaval": "viento y cielo abierto, tonos aguamarina #79AEB2",
    "Marea": "agua y corrientes, tonos azul profundo #527FAE",
    "Eco": "energía espiritual y ecos resonantes, tonos violeta #9A81B5",
}

VENTANA = {"O": "ofensiva (ataque, impulso)", "R": "reactiva (defensa, respuesta)",
           "U": "utilitaria (recursos, movimiento, información)"}


def cargar():
    txt = open(DATOS, encoding="utf-8").read()
    txt = txt[txt.index("{"): txt.rindex("}") + 1]
    return json.loads(txt)


def existe(ruta_multi):
    """True si alguna de las rutas 'a|b' existe con alguna extensión."""
    for base in ruta_multi.split("|"):
        for ext in (".png", ".jpg", ".webp", ".jpeg"):
            if os.path.exists(os.path.join(RAIZ, base + ext)):
                return True
    return False


def limpio(s):
    return re.sub(r"\s+", " ", (s or "")).strip()


def destino(ruta_multi):
    return ruta_multi.split("|")[0] + ".png"


def main():
    d = cargar()
    o = []
    w = o.append
    w("# Prompts para Gemini (Nano Banana) · Karmany Monsta v0.75\n")
    w("> Generado por `tools/generar_prompts.py`. No editar a mano: regenerar tras cambiar datos.\n")
    w("## Cómo trabajar\n")
    w("1. **Nunca** pedir la carta o loseta completa. Se piden por separado el **molde** (marco) y la **ilustración**.")
    w("2. En cada conversación de Gemini adjunta como referencia una ilustración ya aprobada "
      "(p. ej. `ilustraciones/bestias/b-02.jpg`, Picorroca) para fijar el estilo.")
    w("3. Guarda el resultado con el nombre indicado en **Destino** (png/jpg/webp, ~1400 px de lado "
      "mayor basta para la web; el original a máxima resolución va a Google Drive).")
    w("4. Abre `index.html`: la web toma la imagen sola. Si no, súbela desde el editor (botón ✎ → Imagen) "
      "y ajusta el encuadre con los deslizadores.\n")
    w("### Bloque común (se incluye ya en cada prompt)\n")
    w("> " + BLOQUE + "\n")

    # ---------- Moldes ----------
    w("## 1 · Moldes (marcos vacíos)\n")
    w("Un molde es el marco decorativo **sin ningún texto ni ilustración**. Pide la ventana del arte y las "
      "zonas de texto en un **color plano verde croma (#00FF00)** para poder volverlas transparentes. "
      "El molde de Bestia hexagonal ya existe (`moldes/bestia-hex.webp`): úsalo como referencia de estilo "
      "para que todos los marcos sean de la misma familia.\n")
    moldes = [
        ("karmany-carta", "Carta Karmany vertical 63×88 mm (proporción 5:7)",
         "Marco de carta vertical ornamentado en índigo y oro. Arriba, cartela horizontal para el nombre. "
         "Ventana de ilustración grande en la mitad superior (≈60 % de la altura). Círculo en la esquina "
         "superior izquierda para el elemento y medallones inferiores izquierdo y derecho para Poder y Defensa. "
         "Panel inferior de pergamino marfil (#EDE4D0) para el texto de habilidad."),
        ("equipo-carta", "Carta de Equipo vertical 63×88 mm",
         "Marco de forja: bronce y oro sobre índigo, remaches discretos. Cartela de nombre arriba, "
         "medallón de coste en la esquina superior derecha, ventana de objeto centrada y panel de texto inferior."),
        ("resonancia-carta", "Carta de Resonancia vertical 63×88 mm",
         "Marco etéreo con filigrana de ondas concéntricas en azul etéreo (#93BCD9) y oro. Cartela de nombre, "
         "gema en la esquina superior izquierda para la ventana de juego, ventana de arte ovalada y panel inferior."),
        ("entrenador-carta", "Ficha de Entrenador vertical",
         "Marco heráldico de retrato, índigo y oro, cartela de nombre y subtítulo, ventana de retrato alta "
         "y panel de texto amplio."),
        ("loseta-terreno", "Loseta de terreno hexagonal de punta arriba, 100 mm entre lados planos",
         "Solo el borde: anillo hexagonal fino de piedra y oro desgastado, con tres bandas horizontales "
         "planas (superior, media e inferior) en verde croma. Todo el interior en verde croma."),
        ("reverso", "Reverso común de carta 63×88 mm",
         "Patrón simétrico índigo con constelaciones doradas finas y un emblema circular central vacío "
         "(sin letras). Debe ser idéntico por ambos ejes para impresión a doble cara."),
    ]
    for clave, titulo, desc in moldes:
        w(f"### Molde · {titulo}\n")
        w(f"**Destino:** `moldes/{clave}.png` (PNG con transparencia o croma #00FF00)\n")
        w("```text")
        w(f"{BLOQUE} SUJETO: marco vacío de componente de juego de mesa, {titulo}. {desc} "
          "Vista frontal plana, sin perspectiva, simetría exacta, bordes nítidos, fondo exterior en verde "
          "croma #00FF00. Las zonas de texto quedan vacías: no escribas nada en ellas.")
        w("```\n")

    # ---------- Ilustraciones pendientes ----------
    def bloque(titulo, ruta, sujeto, modificador, composicion):
        estado = "✅ ya existe" if existe(ruta) else "⬜ pendiente"
        w(f"### {titulo} · {estado}\n")
        w(f"**Destino:** `{destino(ruta)}`\n")
        w("```text")
        w(f"{BLOQUE} SUJETO: {sujeto} {modificador} COMPOSICIÓN: {composicion} "
          "Mantén la identidad visual exacta de la referencia adjunta; si falta un rasgo, propón una "
          "alternativa y márcala como no canónica.")
        w("```\n")

    w("## 2 · Ilustraciones\n")
    w("Marcadas ✅ las que ya existen en `ilustraciones/` o `img/`. Las Karmany, Bestias, Entrenadores y "
      "Losetas ya tienen arte en `img/`; regenerarlas es opcional (solo si se quiere unificar estilo).\n")

    w("### 2.1 Equipo\n")
    for e in d["equipo"]:
        bloque(f"{e['nombre']} ({e['nivel']})", e["img"],
               f"{e['nombre']}, objeto de Equipo de Vael. Función visual: {limpio(e['efecto'])}",
               "Objeto único aislado en vista 3/4, textura y silueta reconocibles, fondo índigo neutro "
               "discreto; no añadir accesorios ajenos ni inscripciones legibles.",
               "objeto centrado con margen de recorte, proporción 4:3 horizontal.")

    w("### 2.2 Resonancias\n")
    for r in d["resonancias"]:
        bloque(f"{r['nombre']} (ventana {r['ventana']})", r["img"],
               f"{r['nombre']}, carta de Resonancia de ventana {VENTANA.get(r['ventana'], r['ventana'])}. "
               f"Fenómeno visual que evoca: {limpio(r['efecto'])}",
               "Fenómeno visual legible que corresponda al efecto, sin personajes protagonistas ni números.",
               "composición uniforme y centrada, proporción 4:3 horizontal.")

    w("### 2.3 Karmany\n")
    for k in d["karmany"]:
        bloque(f"{k['nombre']} ({k['elemento']}, {k['nivel']})", k["img"],
               f"{k['nombre']}, Karmany de elemento {k['elemento']} ({ELEM.get(k['elemento'], '')}), nivel {k['nivel']}. "
               f"Habilidad «{k['habilidadNombre']}».",
               "Sujeto completo sin cortar rasgos identificativos, entorno elemental discreto.",
               "sujeto centrado, proporción 4:3 horizontal, margen para recorte vertical.")
    a = d["aeterna"]
    bloque(f"{a['nombre']} (Aeterna)", a.get("img", "ilustraciones/karmany/k-24|img/k-24"),
           f"{a['nombre']}, entidad legendaria del Santuario.",
           "Encuadre monumental, memoria y estasis, santuario helado; no definir anatomía no confirmada.",
           "proporción 7:10 vertical.")

    w("### 2.4 Bestias\n")
    for b in d["bestias"]:
        bloque(f"{b['nombre']} ({b['elemento']})", b["img"],
               f"{b['nombre']}, bestia salvaje de elemento {b['elemento']} ({ELEM.get(b['elemento'], '')}). "
               f"Habilidad «{b['habilidadNombre']}».",
               "Presencia de encuentro, escala sugerida, sin gore.",
               "criatura centrada, proporción 3:2 horizontal (encaja en la ventana del molde hexagonal), "
               "fondo de su hábitat que se funde hacia los bordes.")

    w("### 2.5 Entrenadores\n")
    for e in d["entrenadores"]:
        bloque(f"{e['nombre']} — {e['titulo']}", e["img"],
               f"{e['nombre']}, entrenador/a, «{e['titulo']}».",
               "Retrato 3/4 o cuerpo completo; vestuario y accesorios de la referencia; fondo discreto.",
               "proporción 3:4 vertical.")

    w("### 2.6 Losetas de terreno\n")
    for l in d["losetas"]:
        bloque(f"{l['nombre']} ({l['nivel']})", l["img"],
               f"Territorio de Vael: {l['nombre']}.",
               "Cámara cenital oblicua ligera uniforme con el resto de territorios, centro despejado para "
               "figuras; sin rutas obligatorias, símbolos ni UI.",
               "lienzo cuadrado recortable a hexágono regular.")

    os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
    open(SALIDA, "w", encoding="utf-8").write("\n".join(o) + "\n")
    pend = sum(1 for x in o if "⬜ pendiente" in x)
    print(f"Escrito {os.path.relpath(SALIDA, RAIZ)} · {pend} ilustraciones pendientes")


if __name__ == "__main__":
    main()
