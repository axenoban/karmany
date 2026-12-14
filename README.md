# Karmany Monsta: Forja de Resonancia

Repositorio de las ilustraciones del juego de mesa y de **Forja Studio**, la aplicación web de preprensa que monta las cartas y losetas de la edición **v0.75** para imprimirlas bajo demanda o en fábrica (MakePlayingCards, The Game Crafter, Panda) a **300 DPI con 3 mm de sangrado**.

- **Forja Studio (en línea):** https://axenoban.github.io/karmany/
- **Print & Play anterior (v0.74):** https://axenoban.github.io/karmany/index-legacy.html
- **Fuente oficial de las reglas v0.75:** [`axenoban/Karmany-monsta`](https://github.com/axenoban/Karmany-monsta)

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Forja Studio v2 (Códice de Vael). Un solo archivo, sin compilación. |
| `index-legacy.html` | Versión anterior del Print & Play (v0.74), conservada como respaldo. |
| `img-karmany/` | Ilustraciones de Karmany, Bestias y Jefes, Entrenadores, losetas iniciales y Santuario. |
| `img-losetas/` | Ilustraciones de losetas de terreno N1, N2 y N3. |
| `data/v075-canonical.json` | Catálogo completo v0.75: 208 piezas. Es la fuente de datos de Forja Studio. |
| `data/v075-table-components.json` | Datos de los 7 componentes de mesa (tableros, fichas, dados…). Aún sin plantilla visual. |
| `data/art-overrides.json` | *Opcional.* Ajustes de encuadre y calibración exportados desde la web. |
| `scripts/scan-assets.mjs` | Genera `assets-manifest.json` vinculando cada imagen con su código de pieza. |
| `scripts/validate-canonical.mjs` | Valida el catálogo: esquema por familia, conteos, reversos y códigos internos. |
| `tools/build-canonical.py` | Regenera `data/v075-canonical.json` desde las reglas de `Karmany-monsta`. |
| `.github/workflows/deploy-forja-studio.yml` | Valida, escanea y publica el sitio en GitHub Pages. |
| `content/`, `docs/`, `tools/validate-content.mjs` | Material del plan de juego digital descartado. Solo referencia. |

## Publicación automática

Cada `push` a `main` ejecuta el workflow **Deploy Forja Studio**:

1. Valida el catálogo con `scripts/validate-canonical.mjs`. Si hay errores, no se publica.
2. Escanea las ilustraciones con `scripts/scan-assets.mjs` y genera `assets-manifest.json`.
3. Copia la web, los datos y las carpetas de ilustraciones a `_site/` y la publica en GitHub Pages.

Al abrirse, la web carga el catálogo, el manifiesto de ilustraciones y, si existe, `data/art-overrides.json`. No hace falta subir imágenes a mano.

## Ilustraciones: convención de nombres

El escáner reconoce la imagen por el **código de pieza al inicio del nombre**, sin distinguir mayúsculas y minúsculas:

- `K-01`, `B-15`, `E-04`, `EQ-07`, `R-31`, `I-01`, `N1-03`, `N2-12`, `N3-06`, `L-01`, `OP-E03`, `ME-A1`.
- El cero inicial es opcional: `k-1.png` se lee como `K-01`.
- Formatos: `.png`, `.jpg`, `.jpeg` y `.webp`.
- Lo que siga al código se ignora (`B-02 picorroca v2.png` → `B-02`).
- Los marcos PNG personalizados se reconocen por llevar `marco` o `frame` en la ruta.
- Busca en `img-karmany/`, `img-losetas/` y `assets/`.

Si dos archivos tienen el mismo código, gana el último y el workflow lo avisa en su registro. También avisa de los archivos sin código reconocible, como `img-karmany/k-200.png`, que hoy se ignora.

## Trabajar en local

La web necesita servirse por HTTP para leer el catálogo y el manifiesto. Abierta como archivo (`file://`), solo muestra las 29 piezas piloto y sin ilustraciones del repo.

```bash
node scripts/scan-assets.mjs
```

```bash
python3 -m http.server 8000
```

Después, abre http://localhost:8000/. `assets-manifest.json` se genera en cada despliegue y está en `.gitignore`.

Para validar el catálogo antes de subir cambios:

```bash
node scripts/validate-canonical.mjs
```

Para regenerar el catálogo desde las reglas (con una copia de `Karmany-monsta` junto a este repo):

```bash
python3 tools/build-canonical.py ../Karmany-monsta/docs/rules_v075 data/v075-canonical.json
```

Lo que no sale literal de las reglas queda anotado en el campo `review` de cada pieza. El validador lo lista como aviso.

## Exportación

Desde el **Inspector de Pieza**:

- **PNG 300 DPI** de la pieza completa. Incluye la ilustración y las fuentes, y declara 300 DPI en el archivo.
- **SVG vectorial** autónomo, con la ilustración y las fuentes dentro.
- **Capas aisladas** (`ART_ONLY`, `FRAME_ONLY`, `TEXT_ONLY`) y **máscaras técnicas** (`FOIL_BRONZE`, `FOIL_SILVER`, `SPOT_UV`, `DIELINE`).

Desde la **Matriz de Lote**:

- **ZIP a 300 DPI** de la familia elegida o de todo el catálogo, con `manifest.csv`. Si algo no se pudo incrustar, el ZIP añade `avisos.txt`.

Tamaño de cada PNG en píxeles, según el perfil de imprenta:

| Perfil | Carta 63 × 88 mm | Objetivo 88 × 63 mm | Aeterna 70 × 100 mm | Loseta 91 × 79 mm |
|---|---|---|---|---|
| MPC | 822 × 1122 | 1122 × 822 | 898 × 1252 | 1146 × 1004 |
| TGC | 825 × 1125 | 1125 × 825 | 900 × 1275 | 1114 × 975 |
| PANDA | 815 × 1110 | 1110 × 815 | 898 × 1252 | 1146 × 1004 |

Los ajustes de encuadre y calibración se guardan con **Exportar art-overrides.json** (pestaña *GitHub Actions & Repo*). Sube ese archivo a `data/art-overrides.json` para que la web publicada los cargue sola.

## Historial

El prototipo de juego digital en C#/.NET para Steam (`src/`, `tests/`, `Karmany.sln`) se descartó y se eliminó de `main`. Se conserva completo en la rama [`archive/descartado-steam-csharp`](https://github.com/axenoban/karmany/tree/archive/descartado-steam-csharp).
