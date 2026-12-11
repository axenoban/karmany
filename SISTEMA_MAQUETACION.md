# Sistema de maquetación PnP · Karmany Monsta v0.75

Este documento explica la idea y el método del taller de impresión de componentes. Sirve para trabajar con cualquier persona o IA, por ejemplo con Gemini para generar los recursos visuales que faltan.

> **Regla de oro:** **nunca** se genera una carta o loseta completa en una sola imagen. Cada componente se arma por código a partir de tres capas independientes. Así el diseño no deriva entre generaciones: el marco es siempre idéntico y el texto siempre es el normativo.

---

## 1. Las tres capas

```
┌──────────────────────────────┐
│  3. TEXTO (código)           │  Nombre, stats y efectos v0.75 → se ajustan solos a su zona
│  ┌────────────────────────┐  │
│  │ 2. MOLDE (PNG)         │  │  Marco decorativo vacío; la ventana del arte es transparente
│  │   ┌────────────────┐   │  │
│  │   │ 1. ILUSTRACIÓN │   │  │  Arte sin texto ni marco, debajo del molde, bordes difuminados
│  │   └────────────────┘   │  │
│  └────────────────────────┘  │
└──────────────────────────────┘
```

| Capa | Quién la produce | Dónde vive | Cambia por componente |
|---|---|---|---|
| 1 · Ilustración | IA (Gemini / Nano Banana) | `ilustraciones/<familia>/<id>.png` | Sí, una por componente |
| 2 · Molde | IA una sola vez por familia, después se congela | `moldes/<familia>.png` | No, uno por familia |
| 3 · Texto | Código, desde los datos v0.75 | `js/datos-v075.js` | Sí, automático |

El orden de apilado es: relleno difuminado de la ilustración → ilustración encuadrada → molde → zonas de texto.

---

## 2. Cómo está construida la web

```
index.html                 Taller (abrir con un servidor local: python3 -m http.server)
css/taller.css             Estilos de pantalla e impresión (mm reales, A4)
js/datos-v075.js           Textos normativos (generado; no editar a mano)
js/iconos.js               Iconos SVG de elementos, recursos y ventanas, y emblema de reversos
js/moldes.js               Registro de moldes y sus zonas de texto  ← aquí se conectan los moldes nuevos
js/taller.js               Motor: renderizado, paginación, editor, acomodo, exportar/importar
moldes/                    Marcos vacíos (PNG/WebP con transparencia)
ilustraciones/<familia>/   Ilustraciones nuevas
img/                       Ilustraciones heredadas (v0.74), usadas como respaldo
prompts/prompts-gemini.md  Un prompt por cada recurso, con estado ✅/⬜ y archivo destino
tools/                     Generadores (datos, prompts, imágenes por API)
```

### 2.1 Datos
`tools/generar_datos_v075.py` lee `docs/rules_v075/editorial_card_text_v075.md` (texto visible) y el §16 del reglamento (stats, costes y recompensas). Con eso genera `js/datos-v075.js`. Al generarlo, elimina los códigos internos, no imprime IDs y cambia «Retrocede» por «Huida obligatoria».

### 2.2 Resolución de imágenes
Para cada componente, la web prueba en orden:
1. una imagen subida desde el editor (se guarda en el navegador y viaja en el JSON exportado);
2. `ilustraciones/<familia>/<id>` con las extensiones `.png .jpg .webp .jpeg`;
3. `img/<id>` (respaldo heredado).

Basta con dejar un archivo con el nombre correcto para que aparezca. No hay que tocar código.

### 2.3 Molde → zonas
Cada molde se registra en `js/moldes.js` con coordenadas en **% del molde recortado** (`l` izquierda, `t` arriba, `w` ancho, `h` alto). El CSS usa unidades de contenedor (`cqw`), así que el texto escala con el tamaño impreso. Ejemplo real, ya en uso:

```js
'bestia-hex': {
  src: 'moldes/bestia-hex.webp',
  forma: 'hex-plano',            // recorte del componente completo
  proporcion: 1984 / 1718,       // ancho / alto del PNG recortado
  arte: { l: 0, t: 3, w: 100, h: 66 },   // ventana donde va la ilustración
  zonas: {
    defensa:  { l: 24.6, t: 3.2,  w: 11.4, h: 15.4 },
    nombre:   { l: 37.6, t: 5.9,  w: 32.4, h: 5.4 },
    sub:      { l: 36.6, t: 12.0, w: 27.0, h: 3.6 },
    efecto:   { l: 21.5, t: 68.6, w: 57.0, h: 12.6 },
    victoria: { l: 25.2, t: 81.8, w: 23.4, h: 3.3 },
    derrota:  { l: 51.3, t: 81.8, w: 23.3, h: 3.3 },
    victoriaTxt: { l: 24.2, t: 85.4, w: 25.4, h: 8.6 },
    derrotaTxt:  { l: 50.3, t: 85.4, w: 25.3, h: 8.6 },
  },
}
```

En el panel, la casilla **«Ver zonas de texto de los moldes»** dibuja las zonas en magenta para calibrarlas a ojo. Después hay que añadir en `js/taller.js` un `frente<Familia>Molde()` que use esas zonas: `frenteBestiaHex()` sirve de plantilla.

### 2.4 Texto que se ajusta solo
Las zonas con la clase `ajustable` reducen la letra hasta que el texto cabe (mínimo 60 %, o 45 % en valores pequeños). Por eso las zonas deben ser **generosas** y **rectangulares**, sin adornos dentro.

### 2.5 Impresión
- Hojas A4 con área útil de 194×281 mm (202×289 mm para hexágonos).
- Reversos en la hoja siguiente, espejados por fila, para imprimir a doble cara por el borde largo.
- `print-color-adjust: exact`. Al imprimir: márgenes «Ninguno» y «Gráficos de fondo» activado.
- Las losetas hexagonales se giran 90° para que entren 4 por hoja.

---

## 3. Especificaciones para producir recursos

### 3.1 Paleta (biblia de arte)
| Uso | Color |
|---|---|
| Índigo (fondo) | `#161E35` |
| Pizarra | `#28334F` |
| Marfil (paneles de texto) | `#EDE4D0` |
| Petróleo | `#263B3B` |
| Oro (filigrana) | `#D9B875` |
| Etéreo | `#93BCD9` |

| Elemento | Color |
|---|---|
| Ascua | `#B9704B` |
| Raíz | `#719B56` |
| Mineral | `#8996A4` |
| Vendaval | `#79AEB2` |
| Marea | `#527FAE` |
| Eco | `#9A81B5` |

Tipografías: el código usa **Cinzel** (títulos) y **Source Sans 3** (texto). Los moldes **no llevan texto**.

### 3.2 Formatos físicos y píxeles objetivo
Se calcula a 300 ppp (px = mm × 300 / 25,4). Conviene generar al doble y reducir.

| Componente | Tamaño | Px mínimos | Molde |
|---|---|---|---|
| Carta (Karmany, Equipo, Resonancia, Entrenador, Misión) | 63×88 mm vertical | 744×1039 | ⬜ pendiente (hoy CSS) |
| Aeterna | 70×100 mm vertical | 827×1181 | ⬜ pendiente (hoy CSS) |
| Objetivo | 88×63 mm horizontal | 1039×744 | ⬜ pendiente (hoy CSS) |
| Loseta de terreno | hexágono **punta arriba**, 100 mm entre lados planos (≈100×115,5 mm) | 1181×1364 | ⬜ pendiente (hoy CSS) |
| Bestia | hexágono **lados planos arriba y abajo**, 95 mm entre lados planos (≈109,7×95 mm) | 1296×1122 | ✅ `moldes/bestia-hex.webp` |
| Reversos | igual que su frente | igual | ⬜ pendiente (hoy emblema SVG) |

### 3.3 Requisitos de un MOLDE
1. **Vacío:** sin texto, letras, números, iconos funcionales ni ilustración.
2. **Ventana de arte** transparente, o en verde croma `#00FF00` puro para volverla transparente por código.
3. **Zonas de texto** como áreas lisas y rectangulares (pergamino marfil `#EDE4D0` o cartelas oscuras), sin textura fuerte que estorbe la lectura.
4. **Exterior** transparente o croma. El borde exterior es la línea de corte.
5. Vista frontal plana, simétrica y sin perspectiva.
6. Estilo de la misma familia que `moldes/bestia-hex.webp`: índigo, filigrana de oro y gemas pequeñas.
7. Se entrega **una vez**. Si hay variantes por elemento, hay que pedirlas cambiando solo el color de la gema o banda, con el mismo marco de base.

Zonas que necesita cada molde (los campos salen de los datos):

| Familia | Zonas obligatorias |
|---|---|
| Karmany | elemento (círculo), nombre, nivel, arte, poder (medallón), defensa (medallón), pago, habilidad (panel), pasiva |
| Equipo | nombre, coste (medallón), nivel, arte, efecto (panel) |
| Resonancia | ventana O/R/U (gema), nombre, valor impreso, arte, efecto (panel) |
| Entrenador | nombre, título, retrato, pasivas, activa, preparación |
| Objetivo | familia, nombre, condición (panel), PL (medallón) |
| Misión | entrenador, nombre, condición, premio |
| Loseta de terreno | nivel (insignia), nombre (banda superior), arte (interior), explorar / uso / entrada (tres bandas) |

### 3.4 Requisitos de una ILUSTRACIÓN
1. Sin texto, números, marcos, cartas, UI ni marcas de agua.
2. Sujeto completo, centrado, con margen: los bordes se difuminan y recortan.
3. Proporción recomendada: Karmany, Equipo y Resonancia **4:3** horizontal; Bestia **3:2** horizontal; Entrenador **3:4** vertical; Aeterna **7:10** vertical; Loseta **1:1** (centro despejado, se recorta a hexágono).
4. Adjunta siempre una ilustración aprobada como referencia de estilo (p. ej. `ilustraciones/bestias/b-02.jpg`, Picorroca).
5. Prompt base y modificadores por familia: [`docs/physical_design/biblia_de_arte_ia_v1_0.md`](docs/physical_design/biblia_de_arte_ia_v1_0.md) §16–17. Hay prompts ya escritos para cada recurso en [`prompts/prompts-gemini.md`](prompts/prompts-gemini.md).

### 3.5 Nombres de archivo
| Familia | Archivo |
|---|---|
| Karmany | `ilustraciones/karmany/k-01.png` … `k-29.png` |
| Aeterna | `ilustraciones/karmany/k-24.png` |
| Bestias | `ilustraciones/bestias/b-01.png` … `b-24.png` |
| Equipo | `ilustraciones/equipo/eq-01.png` … `eq-37.png` |
| Resonancias | `ilustraciones/resonancias/r-01.png` … `r-41.png` |
| Entrenadores | `ilustraciones/entrenadores/e-01.png` … `e-08.png` |
| Losetas | `ilustraciones/losetas/I-01.png`, `L-01.png`, `N1-01.png`, `N2-01.png`, `N3-01.png`… |
| Moldes | `moldes/karmany-carta.png`, `equipo-carta.png`, `resonancia-carta.png`, `entrenador-carta.png`, `objetivo-carta.png`, `mision-carta.png`, `aeterna-carta.png`, `loseta-terreno.png`, `reverso-<familia>.png` |

Usa minúsculas tal cual (los servidores web distinguen mayúsculas). Formatos aceptados: `.png .jpg .webp .jpeg`.

### 3.6 Peso
Sube al repositorio solo **copias web**: unos 1400 px por el lado mayor, JPG/WebP de 150–300 KB, o PNG si hay transparencia. Los originales a máxima resolución van a **Google Drive**, con la misma estructura de carpetas.

---

## 4. Flujo de trabajo

1. **Elegir recurso:** abre `prompts/prompts-gemini.md` y toma uno marcado ⬜.
2. **Generar en Gemini:** adjunta la referencia de estilo y pega el prompt. Pide solo ese recurso; si sale texto dentro de la imagen, pide repetirla «sin texto».
3. **Revisar** con el checklist de abajo.
4. **Guardar** con el nombre exacto de §3.5 (copia web en el repo y original en Drive).
5. **Ver en la web:** recarga el taller. Ajusta el encuadre desde el editor (✎ → posición y zoom) si hace falta; el ajuste se guarda en el navegador y se exporta en JSON.
6. **Si es un molde nuevo:** regístralo en `js/moldes.js`, calibra las zonas con «Ver zonas» y conéctalo en `js/taller.js`.
7. **Actualizar el estado de los prompts:** `python3 tools/generar_prompts.py` (marca ✅ lo que ya existe).

### Checklist de aceptación
- [ ] Sin texto, cifras, logos ni marcas de agua.
- [ ] El estilo coincide con la referencia aprobada.
- [ ] Elemento y color correctos.
- [ ] El sujeto no queda cortado y no tapa zonas de texto.
- [ ] Se lee bien a tamaño real (imprime una hoja de prueba).
- [ ] Moldes: ventana y exterior transparentes o croma, simetría y zonas lisas.
- [ ] Los reversos no revelan información (N3 y L-01 iguales; un único reverso de misión).

---

## 5. Estado actual (v0.75)

| Recurso | Estado |
|---|---|
| Textos v0.75 de todas las familias | ✅ |
| Molde Bestia hexagonal | ✅ |
| Ilustraciones de Karmany, Bestias, Entrenadores y Losetas | ✅ heredadas en `img/` (regenerarlas es opcional, para unificar estilo) |
| Picorroca (b-02) nueva · Brújula Espiritual (r-27) | ✅ en `ilustraciones/` |
| Equipo (37) | ⬜ |
| Resonancias (40 restantes) | ⬜ |
| Thalvyr (K-29) · Aeterna | ⬜ |
| Moldes: carta Karmany, Equipo, Resonancia, Entrenador, Objetivo, Misión, Aeterna, loseta de terreno, reversos | ⬜ |

---

## 6. Brief para pegar en Gemini

> Trabajo en los componentes Print & Play del juego de mesa *Karmany Monsta: Forja de Resonancia*. Las cartas y losetas se arman por código en tres capas: **molde** (marco vacío), **ilustración** (arte sin texto) y **texto** (lo pone el código). Por eso necesito que generes **solo el recurso que te pida cada vez**, nunca una carta completa, y **nunca con texto, números, letras, logos ni marcos** dentro de la ilustración.
>
> Estilo: ilustración digital 2D estilizada pictórica, silueta clara, detalle selectivo. Universo índigo astral: índigo `#161E35` y oro `#D9B875` como acentos. Usa la imagen adjunta (Picorroca) como referencia de estilo, paleta y acabado, sin copiar su criatura.
>
> Para **moldes**: marco frontal plano y simétrico, sin texto, con la ventana del arte, el exterior y las zonas a vaciar en verde croma `#00FF00` puro; zonas de texto lisas y rectangulares (pergamino marfil `#EDE4D0`); misma familia visual que el molde de Bestia adjunto.
>
> Para **ilustraciones**: sujeto completo, centrado y con margen, en la proporción indicada, con un fondo que se funda hacia los bordes.
>
> Te iré pasando un prompt por recurso.

---

## 7. Generación automática (opcional, de pago)

`tools/generar_imagen.py` genera un recurso por API con Nano Banana 3 a través de Vercel AI Gateway o de la API de Gemini. Necesita una clave con saldo (el plan gratuito de Vercel no incluye modelos de imagen) en la variable `AI_GATEWAY_API_KEY`. Coste aproximado en 2K: 0,05 USD por imagen.

```
python3 tools/generar_imagen.py ilustraciones/equipo/eq-02.png 4:3 2K prompt.txt ilustraciones/bestias/b-02.jpg
```
