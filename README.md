# Karmany Monsta: Forja de Resonancia — Taller Print & Play

Web para acomodar, diseñar e imprimir los componentes **Print & Play (PnP)** del juego de mesa físico **Karmany Monsta: Forja de Resonancia**, con los textos de la **v0.75 (revisión editorial 13)**.

Este repositorio es solo para el juego físico. El antiguo proyecto digital (motor de reglas en C# para Steam) se retiró de aquí.

## Uso

1. Sirve la carpeta en local y abre la web en Chrome o Edge:
   `python3 -m http.server 8000` → `http://localhost:8000`
   (abrir `index.html` directamente también funciona, pero algunas imágenes pueden no cargar).
2. Panel izquierdo:
   - **Componentes**: muestra u oculta secciones (lo oculto no se imprime).
   - **Impresión**: reversos (espejados para dúplex por el borde largo), marcas de corte, separación, IDs.
   - **Formatos**: Bestia como loseta hexagonal (molde) o carta; tamaño del hexágono (95 mm aprobado); tamaño de las losetas de terreno; girar los hexágonos para que quepan 4 por hoja.
   - **Legibilidad**: opacidad del arte, del panel y tamaño del texto.
   - **Fichas de recursos**: cuántas fichas de MN, MR, EK y FA imprimir.
3. **Editar**: pulsa un componente para cambiar su texto, copias, imagen y encuadre (posición y zoom). **Acomodar**: arrastra componentes para reordenarlos. Todo se guarda en el navegador; usa **Exportar/Importar** para pasar tu diseño a otro equipo.
4. **Imprimir / PDF**: A4 vertical, márgenes «Ninguno», con **Gráficos de fondo** activado.

## Componentes

| Sección | Formato | Hojas A4 |
|---|---|---|
| Karmany (28) + Aeterna | cartas 63×88 mm, Aeterna 70×100 mm | 8 + 2 |
| Bestias (24) | loseta hexagonal 95 mm con molde (o carta) | 12 |
| Equipo (37) · Resonancias (41) | cartas 63×88 mm | 10 · 10 |
| Entrenadores (8) | cartas | 2 |
| Objetivos (12) · Misiones (16) | cartas horizontales 88×63 / verticales | 4 · 4 |
| Losetas de terreno (41) | hexágonos 100 mm | 22 |
| Ayudas de juego | matriz elemental, dados, legado e hitos | 4 |
| Fichas, dados y standees | fichas Ø30/35/25 mm, plantillas de dado, peanas | 4 |

Los reversos respetan el manual: sin IDs, N3 y L-01 comparten reverso «NÚCLEO», un reverso común para todas las misiones.

## Diseño: molde + ilustración + texto

Para que el diseño no se desvíe, **nunca se genera una carta o loseta completa con IA**. Se combinan por código tres capas:

1. **Molde** (`moldes/`): el marco vacío en PNG/WebP con la ventana del arte transparente. Sus zonas de texto se definen en `js/moldes.js` como porcentajes del marco (activa «Ver zonas» en el panel para verlas).
2. **Ilustración** (`ilustraciones/<familia>/<id>.png|jpg|webp`): arte sin texto ni marco. Va debajo del molde con los bordes difuminados y se encuadra desde el editor.
3. **Texto**: sale de los datos v0.75 y se ajusta solo a su zona.

Hoy existe el molde de **Bestia hexagonal** (`moldes/bestia-hex.webp`). Las demás familias usan un diseño hecho en CSS hasta tener su molde. Para añadir uno: guarda el PNG en `moldes/` y registra su `src`, `proporcion`, `arte` y `zonas` en `js/moldes.js`.

### Prompts para Gemini

La guía completa del sistema está en [`SISTEMA_MAQUETACION.md`](SISTEMA_MAQUETACION.md).

[`prompts/prompts-gemini.md`](prompts/prompts-gemini.md) tiene prompts listos para pegar en Gemini (Nano Banana): los moldes que faltan y cada ilustración, marcada ✅ (existe) o ⬜ (pendiente), con el archivo de destino. Se regenera con `python3 tools/generar_prompts.py`.

### Dónde buscar cada imagen

La web prueba en orden `ilustraciones/<familia>/<id>` y luego `img/<id>`, con las extensiones `.png .jpg .webp .jpeg`. Una imagen subida desde el editor tiene prioridad (se guarda en el navegador y viaja en el JSON exportado).

| Familia | Nuevo (prioritario) | Heredado |
|---|---|---|
| Karmany | `ilustraciones/karmany/k-01` | `img/k-1` |
| Bestias | `ilustraciones/bestias/b-01` | `img/b-01` |
| Equipo | `ilustraciones/equipo/eq-01` | `img/eq-01` |
| Resonancias | `ilustraciones/resonancias/r-01` | `img/r-01` |
| Entrenadores | `ilustraciones/entrenadores/e-01` | `img/e-01` |
| Losetas | `ilustraciones/losetas/N1-01` | `img/N1-01` |
| Reversos | — | `img/reverso-<familia>` o `img/reverso` |

Los nombres distinguen mayúsculas y minúsculas en servidores web.

### Tamaño del repositorio

Git no es buen sitio para originales pesados. Guarda los originales a máxima resolución en Google Drive y sube aquí solo copias web (≈1400 px, JPG/WebP, 150–300 KB).

## Datos v0.75

`js/datos-v075.js` se genera con:

```
python3 tools/generar_datos_v075.py
```

- El texto visible sale de [`editorial_card_text_v075.md`](docs/rules_v075/editorial_card_text_v075.md). Donde dice «Conservar texto normativo» se usa el texto del [reglamento §16](docs/rules_v075/libro_de_reglas_v075.md), que también aporta stats, costes y recompensas.
- Se eliminan las referencias internas (HU/SIM/SYS/VC…, mapas, iteraciones) y no se imprimen IDs.
- «Retrocede (1 loseta)» pasa a «Huida obligatoria» (§16.10).

No edites `datos-v075.js` a mano: los cambios de diseño se hacen desde el editor de la web y se guardan en el navegador.

## Estructura

```
index.html                 Taller PnP v0.75
css/taller.css             Estilos de pantalla e impresión
js/datos-v075.js           Datos generados desde docs/rules_v075
js/iconos.js               Iconos SVG (elementos, recursos, ventanas…) y emblema de reversos
js/moldes.js               Moldes y sus zonas de texto
js/taller.js               Maquetación, editor, acomodo, exportar/importar
moldes/                    Marcos vacíos (PNG/WebP con transparencia)
ilustraciones/<familia>/   Ilustraciones nuevas sin texto
img/                       Ilustraciones heredadas de la v0.74
prompts/                   Prompts para Gemini (generados)
tools/                     Generadores de datos y prompts
docs/                      Copia de la documentación v0.75
legacy/indextercero-v074.html   Página anterior (v0.74), solo como referencia
```

## Documentación v0.75

`docs/` es una **copia** (no un traslado) de `docs/` del repositorio `axenoban/Karmany-monsta`, rama `main`, commit `cdc30db` (06-12-2026). El original sigue allí sin cambios.

- [Reglamento v0.75](docs/rules_v075/libro_de_reglas_v075.md) y [maestro](docs/rules_v075/master_v075.md).
- [Textos visibles de cartas v0.75](docs/rules_v075/editorial_card_text_v075.md) y [criterio editorial](docs/rules_v075/editorial_policy.md).
- Catálogos: [Karmany/elementales 53](docs/rules_v075/elemental_catalog_53.md), [Equipo 37](docs/rules_v075/equipment_catalog_37.md), [Resonancias 41](docs/rules_v075/resonance_catalog_41.md), [Losetas 41](docs/rules_v075/tile_catalog_41.md), [Entrenadores 8](docs/rules_v075/trainer_catalog_8.md), [Objetivos y misiones](docs/rules_v075/objectives_missions_catalog.md).
- Kits de prototipo: [card_kit.html](docs/rules_v075/prototype_11b/card_kit.html) y [board_kit.html](docs/rules_v075/prototype_11b/board_kit.html) (tableros).
- [Manual de diseño físico v1.0 y Biblia de arte IA v1.0](docs/physical_design/README.md).
