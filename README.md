# Karmany Monsta: Forja de Resonancia

Repositorio de las ilustraciones del juego de mesa y de **Forja Studio**, la aplicación web de preprensa que monta las cartas, losetas y componentes de mesa de la edición **v0.75** para imprimirlos bajo demanda o en fábrica (MakePlayingCards, The Game Crafter, Panda) a **300 DPI con 3 mm de sangrado**.

- **Forja Studio (en línea):** https://axenoban.github.io/karmany/
- **Print & Play anterior (v0.74):** https://axenoban.github.io/karmany/index-legacy.html
- **Fuente oficial de las reglas v0.75:** [`axenoban/Karmany-monsta`](https://github.com/axenoban/Karmany-monsta)

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Forja Studio v2 (Códice de Vael). Un solo archivo, sin compilación. |
| `index-legacy.html` | Versión anterior del Print & Play (v0.74), conservada como respaldo. |
| `img-karmany/` | Ilustraciones de Karmany, Bestias y Jefes, Entrenadores, losetas iniciales y Santuario. |
| `img-karmany/iconos/` | Paquete de iconos (Capa 4): `iconos.json`, los sellos SVG de elemento y de ventana y los emblemas PNG de recurso y de marcador que Forja Studio aplica en lugar de los iconos nativos. |
| `img-losetas/` | Ilustraciones de losetas de terreno N1, N2 y N3. |
| `data/v075-canonical.json` | Catálogo de cartas y losetas v0.75: 208 piezas en 9 familias. |
| `data/v075-table-components.json` | Los 7 componentes de mesa: 28 piezas (tableros, standees, fichas, marcadores, dados y ayuda rápida). |
| `data/art-overrides.json` | Trabajo guardado desde la web: encuadres, marcos, calibración, texto y perfil POD. Lo escribe **Guardar en la nube**. |
| `scripts/validate-canonical.mjs` | Valida el catálogo y los componentes de mesa: esquema, conteos, reversos, medidas y códigos internos. |
| `scripts/check-embedded-templates.mjs` | Comprueba que las plantillas que muestra la web coinciden con el workflow y los scripts reales. |
| `scripts/scan-assets.mjs` | Genera `assets-manifest.json` vinculando cada imagen con su código de pieza. |
| `scripts/build-previews.mjs` | Crea las vistas previas WebP ligeras de las ilustraciones (necesita `sharp`). |
| `tools/build-canonical.py` | Regenera `data/v075-canonical.json` desde las reglas de `Karmany-monsta`. |
| `docs/compendio_ilustracion.md` | Compendio de ilustración: datos de juego y descripción visual de cada pieza, más la plantilla de encargo para rediseñar el arte con IA. |
| `docs/compendio_iconos.md` | Compendio de iconos: lore, motivo, silueta y formato de entrega de los 31 iconos del juego (Capa 4). |
| `docs/prompts_iconos_gemini.md` | Prompts para producir el paquete de iconos con Gemini y entregarlo listo para Forja Studio. |
| `.github/workflows/deploy-forja-studio.yml` | Valida, escanea, genera las vistas previas y publica el sitio en GitHub Pages. |

## Publicación automática

Cada `push` a `main` ejecuta el workflow **Deploy Forja Studio**:

1. Instala las dependencias con `npm ci` (solo `sharp`).
2. Valida el catálogo y los componentes de mesa. Si hay errores, no se publica.
3. Comprueba que las plantillas embebidas en `index.html` coinciden con los ficheros reales.
4. Escanea las ilustraciones y genera `assets-manifest.json`.
5. Genera las vistas previas WebP de 900 px en `previews/` (unos 16 MB frente a 284 MB de originales) y las añade al manifiesto.
6. Copia la web, los datos, las ilustraciones y las vistas previas a `_site/` y la publica en GitHub Pages.

Al abrirse, la web carga el catálogo, los componentes de mesa, el manifiesto de ilustraciones y la última versión guardada del trabajo (ver *Guardado del trabajo*). En pantalla usa las vistas previas; al exportar, siempre los originales.

## Tipografía

| Uso | Fuente |
|---|---|
| Títulos y nombres | Cinzel 600/700 |
| Reglas y textos de carta | Source Sans 3 (400/600/700) |
| Losetas hexagonales, cifras y rótulos | Barlow Semi Condensed (500/600/700) |
| Micro-lore | Spectral cursiva |

Cada texto se mide con la fuente real y se ajusta a su caja: si sobra espacio crece hasta un 30 % (casilla **Crecer hasta llenar el espacio**) y si falta se reduce hasta un mínimo legible. Lo que no cabe ni al mínimo aparece como aviso en la **Auditoría Normativa** y en `avisos.txt` del ZIP.

## Calibración fina (Capa 3)

Cada tipo de componente (familia de cartas, cara y componente de mesa) tiene sus propios bloques: nombre, reglas, escudo, poder, elemento, etc. Todos se mueven en **X/Y** (±12 mm) y cada uno muestra solo los controles que le afectan:

| Clase de bloque | Ejemplos | Controles |
|---|---|---|
| Párrafo en caja | Habilidad, efecto, condición, victoria/derrota | Tamaño de letra, ancho y alto de caja |
| Línea | Nombre, rótulos, requisitos | Tamaño de letra y ancho máximo |
| Franja | Nivel y vínculo de Karmany | Tamaño de letras e iconos y ancho de la franja (acerca o separa los tres tramos) |
| Icono con cifra | Poder y elemento de Karmany, escudo de Bestias, costes, puntos PL | Tamaño del conjunto (cifra, rótulo e icono escalan juntos sobre su centro) |

- **Todo el tipo** (por defecto): el ajuste se aplica a todas las piezas de ese tipo y esa cara. Nunca afecta a otro tipo: calibrar una loseta no cambia una carta.
- **Solo esta pieza**: un ajuste propio que se suma al del tipo.
- **↺** junto a cada bloque lo devuelve a cero en el ámbito activo.

### Pasar la configuración a toda la familia

Arriba del gestor de capas, **Pasar esta configuración a toda la familia** copia lo que marques de la pieza abierta a las demás de su familia. En la mesa se copia a las del mismo componente: marcadores con marcadores, fichas con fichas.

| Casilla | Qué copia |
|---|---|
| Capa 1 · encuadre | Escala, posición X/Y, bruma, volteo y fusión de bordes. Cada pieza conserva su propia ilustración. |
| Capa 2 · marco | El marco, con su encaje, escala y posición. Si la pieza usa el marco nativo, las demás vuelven al nativo. |
| Capa 3 · ajustes propios | Los ajustes «Solo esta pieza» de anverso y reverso. Los de «Todo el tipo» ya son comunes. |

**Deshacer** devuelve las piezas afectadas a como estaban antes de la última aplicación. Lo aplicado se autoguarda como cualquier otro cambio y sube a la nube con **Guardar en la nube**.

En Karmany, **Poder** y **Elemento** son bloques separados para encajarlos en el hexágono y el círculo de cada marco. Un `art-overrides.json` antiguo con el bloque conjunto «Poder y elemento» se reparte solo entre los dos al importarlo.

Las piezas no imprimen pie («KARMANY MONSTA: …»). Para recuperarlo, `SHOW_FOOTER = true` en `index.html`; vuelve también su bloque de calibración.

## Marcos externos

En **Capa 2** se puede cargar un marco propio en PNG, JPG o WebP para cualquier familia. La web quita el fondo blanco exterior y perfora la ventana de arte. **Aplicar este marco a todo el tipo** lo copia a todas las piezas del mismo tipo. Para encajar los textos en el nuevo marco se usa la calibración del tipo.

**Encaje del marco**

| Opción | Qué hace | Cuándo usarla |
|---|---|---|
| Recortar al borde visible (Auto-trim) | Recorta el aire transparente o blanco y lleva el borde visible al corte | Marcos con borde exterior sólido que no vienen en la proporción de la pieza; hexágonos |
| Respetar lienzo original (Full Art sin borde) | Dibuja el lienzo completo sobre el área de corte, con su margen exterior | Marcos que ya vienen en proporción de carta (3:4 o 63 × 88 mm) |

Al cargar un marco se elige sola: si su proporción coincide con la de la pieza (corte, sangrado o 3:4), se respeta el lienzo. Dos versiones de un mismo diseño (con borde y Full Art sin borde) dibujadas en el mismo lienzo dejan así el filete, el medallón, el círculo elemental y la barra de nombre en los mismos milímetros, y la calibración de Capa 3 vale para las dos. **Escala de marco** (85–115 %) y Off X/Y quedan para el ajuste fino.

- **Marco abierto (Full Art):** si el marco es transparente por fuera del filete, la ilustración va a sangre completa (todo el lienzo, «cover») y se ve por detrás del filete, del panel de reglas y del pie. El fondo `#181B20` queda debajo de la ilustración.
- **Marco con borde:** la ilustración llena la ventana perforada y los 3 mm de sangrado se rellenan con el color medio del borde exterior del marco.
- **Fondo blanco sin alfa:** se vuelve transparente desde todo el borde y en la ventana central, solo a través de píxeles casi idénticos al blanco de las esquinas. El papel mineral (`#FAF7F2`) y los interiores oscuros (`#162033`) quedan intactos. Un PNG con alfa real se usa tal cual.

Cada marco debe seguir la distribución de su familia: un marco de Karmany (hexágono de poder, círculo de elemento, banda de nivel y papel de reglas) no sirve para Entrenadores o Misiones, cuyo nombre y textos van en otras zonas. El texto de reglas es oscuro: si cae sobre el borde oscuro del marco no se lee, así que su caja tiene que quedar dentro del papel claro (normalmente con **Ancho de caja** en torno al 90 %).

## Componentes de mesa

| Componente | Medida de corte | Piezas | Caras |
|---|---|---|---|
| Tablero personal de Entrenador | 360 × 270 mm | 1 diseño × 4 | anverso |
| Tablero central | 480 × 320 mm | 1 | anverso |
| Standees de Entrenador | 32 × 50 mm | 8 | anverso y reverso reflejado |
| Fichas de recurso MN, MR, EK, FA | Ø 18, 20 y 22 mm | 7 diseños | anverso y reverso |
| Marcadores (primer jugador, ronda, Santuario, PvP, PL) | Ø 10 a 35 mm | 8 diseños | según marcador |
| Hojas de caras de dado (Instinto y Riesgo 2.0) | caras de 22 mm | 2 | anverso |
| Ayuda rápida A5 plegada a A6 | 210 × 148 mm | 1 diseño × 4 | anverso y reverso |

Las decisiones que conviene confirmar (medidas del manual físico frente al traspaso, recuentos de fichas, textos pendientes en el reglamento) están en el campo `review` de cada pieza y salen en la auditoría de la web.

## Ilustraciones: convención de nombres

El escáner reconoce la imagen por el **código de pieza al inicio del nombre**, sin distinguir mayúsculas y minúsculas:

- `K-01`, `B-15`, `E-04`, `EQ-07`, `R-31`, `I-01`, `N1-03`, `N2-12`, `N3-06`, `L-01`, `OP-E03`, `ME-A1`.
- El cero inicial es opcional: `k-1.png` se lee como `K-01`.
- Formatos: `.png`, `.jpg`, `.jpeg` y `.webp`.
- Lo que siga al código se ignora (`B-02 picorroca v2.png` → `B-02`).
- Las imágenes con `marco` o `frame` en la ruta se listan aparte como marcos.
- Busca en `img-karmany/` e `img-losetas/`. Los standees usan la ilustración de su Entrenador.

Si dos archivos tienen el mismo código, gana el último y el workflow lo avisa en su registro. También avisa de los archivos sin código reconocible, que se ignoran.

Para redibujar o encargar ilustraciones, usa `docs/compendio_ilustracion.md`: describe la esencia de cada pieza que hay que conservar y señala las incidencias del arte actual. Para los iconos, usa `docs/compendio_iconos.md` y los prompts de `docs/prompts_iconos_gemini.md`.

## Paquete de iconos (Capa 4)

Forja Studio lee `img-karmany/iconos/iconos.json` al abrir y sustituye cada icono nativo por el de su ranura en **todas** las piezas que lo usan. El interruptor **Capa 4 — Paquete de iconos** del panel lateral muestra cuántos iconos se han cargado y permite comparar con los nativos.

| Ranura | Iconos | Versión | Dónde aparece |
|---|---|---|---|
| Elemento | Raíz, Marea, Ascua, Mineral, Vendaval y Eco | Sello SVG (`sello/`) | Círculo elemental y franja de nivel de los Karmany, cabecera de Bestias, Jefes y Aeterna y reverso de la Ayuda rápida |
| Ventana de Resonancia | Ordinaria, Reacción y Utilidad | Sello SVG (`sello/`) | Las dos esquinas de Poder de las 41 Resonancias, a 4,8 mm |
| Recurso | MN, MR, EK y FA | Emblema PNG (`emblema/`) | Fichas de recurso, recursos del tablero personal y reserva del tablero central, costes de los Equipos y, dentro del texto de cartas y componentes, cada código MN, MR, EK o FA |
| Marcador | Primer jugador, Ronda, Santuario (Sintonía y Desactivado), Protección PvP y las 4 gemas de PL (círculo, triángulo, cuadrado y rombo) | Emblema PNG (`emblema/`) | Cara de los marcadores de 18 a 35 mm y de los cuatro marcadores de PL de 10 mm |

- **Sellos:** un solo color (`viewBox` 0 0 24 24, un trazado `evenodd`). Forja Studio los pinta con el color de su elemento o ventana, o en negro y blanco en las máscaras de foil y Spot UV (las ventanas llevan Spot UV, como el icono nativo). Los PNG de 1024 px que los acompañan son solo de referencia.
- **Emblemas:** ilustraciones a color sin fondo (PNG 768 × 768 con alfa). La exportación los incrusta como el resto del arte. En las máscaras de foil y Spot UV no se imprimen. En las fichas, el emblema ocupa el centro y la cifra va en un medallón que lo solapa por abajo. En los marcadores, el emblema ocupa la mitad superior y el título y el texto bajan a la inferior (en el de Ronda, que solo lleva título, el emblema ocupa casi toda la cara). El bloque de calibración **Emblema (Capa 4)** de fichas y marcadores ajusta su posición y tamaño. Su resplandor turquesa queda traslúcido para que luzca sobre el fondo oscuro. En los marcadores de PL, la gema va sobre el color del jugador, y cada silueta tiene su propio tamaño para caber en el círculo de corte con 0,5 mm de margen.
- **Recursos en las cartas:** los costes de los Equipos muestran el emblema con la cantidad en un medallón. En reglas, recompensas, efectos de loseta y Victoria/Derrota, cada código MN, MR, EK o FA se sustituye por su emblema, de 1,2 em de alto y con el ancho visible de cada uno. El texto se ajusta contando ese ancho, y en las máscaras el hueco se conserva sin imprimir el emblema. La casilla **Recursos como emblema dentro del texto** de la Capa 4 vuelve a las letras. PL sigue en texto hasta que haya cifra.
- Si falta `iconos.json`, si un archivo no se puede leer o si un trazado contiene algo que no sea geometría, ese icono vuelve al nativo.
- Para añadir un icono: deja su archivo en `img-karmany/iconos/sello/` o `emblema/` y su entrada en `iconos.json`, con el esquema de `docs/compendio_iconos.md`.

## Trabajar en local

La web necesita servirse por HTTP para leer el catálogo y el manifiesto. Abierta como archivo (`file://`), solo muestra las 29 piezas piloto y sin ilustraciones del repo.

```bash
npm ci
```

```bash
npm run build
```

```bash
python3 -m http.server 8000
```

Después, abre http://localhost:8000/. `npm run build` valida los datos, comprueba las plantillas, genera `assets-manifest.json` y las vistas previas; ambos se generan en cada despliegue y están en `.gitignore`.

Para regenerar el catálogo desde las reglas (con una copia de `Karmany-monsta` junto a este repo):

```bash
python3 tools/build-canonical.py ../Karmany-monsta/docs/rules_v075 data/v075-canonical.json
```

Lo que no sale literal de las reglas queda anotado en el campo `review` de cada pieza. El validador lo cuenta como aviso; con `SHOW_REVIEW=1` los lista.

## Exportación

Desde el **Inspector de Pieza**:

- **PNG 300 DPI** de la pieza completa. Incluye la ilustración original y las fuentes, y declara 300 DPI en el archivo.
- **SVG vectorial** autónomo, con la ilustración y las fuentes dentro.
- **Capas aisladas** (`ART_ONLY`, `FRAME_ONLY`, `TEXT_ONLY`) y **máscaras técnicas** (`FOIL_BRONZE`, `FOIL_SILVER`, `SPOT_UV`, `DIELINE`) para todas las familias y componentes.

Desde la **Matriz de Lote**:

- **ZIP a 300 DPI** de la familia elegida (o «Mesa») o de todo el catálogo, con `manifest.csv` (incluye la cantidad por copia del juego). Las piezas sin la cara elegida se omiten. Si algo no se pudo incrustar o algún texto no cabe, el ZIP añade `avisos.txt`.

Tamaño de cada PNG de carta o loseta en píxeles, según el perfil de imprenta:

| Perfil | Carta 63 × 88 mm | Objetivo 88 × 63 mm | Aeterna 70 × 100 mm | Loseta 91 × 79 mm |
|---|---|---|---|---|
| MPC | 822 × 1122 | 1122 × 822 | 898 × 1252 | 1146 × 1004 |
| TGC | 825 × 1125 | 1125 × 825 | 900 × 1275 | 1114 × 975 |
| PANDA | 815 × 1110 | 1110 × 815 | 898 × 1252 | 1146 × 1004 |

Los componentes de mesa se exportan a 300 DPI exactos de su medida con sangrado (por ejemplo, el tablero personal a 4323 × 3260 px y la ayuda rápida a 2551 × 1819 px).

### Calidad de las imágenes

Subir una imagen no le quita calidad: se guarda el archivo original tal cual, en el autoguardado local y en el guardado en la nube. Un JPG ya trae su propia compresión, así que es mejor subir PNG.

Al exportar a PNG, cada imagen que hay que reducir (ilustración, marco externo, emblema de la Capa 4) se reduce con un filtro Lanczos-3 a los píxeles exactos que ocupa a 300 DPI, alineada con la rejilla de píxeles. El navegador la pinta después 1:1, sin volver a filtrarla. Así se conserva el detalle fino (escamas, plumas, pelo) y no aparece moiré. Las imágenes más pequeñas que su hueco se dejan como están: ampliarlas no añade detalle. El SVG vectorial sigue llevando los originales.

La lista de comprobación del Inspector muestra la **resolución efectiva del arte**: los DPI reales con que se imprimirá la ilustración en el hueco que ocupa de verdad. Ese hueco puede ser la ventana de la plantilla, la de un marco externo o la carta entera a sangre (Full Art), con la escala de la Capa 1. Por debajo de 280 DPI la pieza pasa a **WARN** e indica cuántos píxeles hacen falta para llegar a 300 DPI. El tamaño de cada ilustración se lee de los primeros bytes del archivo, sin descargarlo entero.

## Guardado del trabajo

Lo que se ajusta en la web se guarda en dos niveles:

1. **En el navegador, al momento.** Cada cambio (encuadres de la Capa 1, marcos de la Capa 2, calibración por tipo y por pieza de la Capa 3, tamaño de texto y perfil POD) y cada imagen cargada desde el equipo se guardan en el almacenamiento del navegador (IndexedDB). Si cierras la pestaña, al volver sigue todo como estaba.
2. **En la nube, al pulsar *Guardar en la nube*** (botón de la cabecera o <kbd>Ctrl</kbd>+<kbd>S</kbd>). Se crea un único commit en `main` con:
   - cada ilustración nueva en `img-karmany/` (o `img-losetas/`) como `<código>-<hash>.<ext>`, por ejemplo `k-05-e3c9d163.png`. La ilustración anterior de ese código se retira del árbol, aunque el historial de git la conserva;
   - cada marco distinto en `img-karmany/marcos/marco-<hash>.<ext>`, una sola vez aunque lo usen muchas piezas;
   - los ajustes en `data/art-overrides.json`, con las imágenes por su ruta, nunca incrustadas.

El commit dispara el despliegue (1–2 minutos). Mientras termina, las imágenes nuevas se leen de `raw.githubusercontent.com`.

Al abrir la web en cualquier equipo se carga la última versión de la nube, leída de la API de GitHub para que esté al día. Si ese navegador tiene cambios sin subir y la nube tiene una versión más reciente, la web pregunta con cuál seguir. Al guardar, también avisa antes de sustituir una versión guardada desde otro equipo. *Cargar versión de la nube* descarta lo no subido.

Para guardar en la nube hace falta, una vez por navegador, un token de GitHub de grano fino:

1. Abre [GitHub → Fine-grained tokens → Generate new token](https://github.com/settings/personal-access-tokens/new).
2. En *Repository access* elige *Only select repositories* y marca `axenoban/karmany`.
3. En *Permissions → Repository permissions*, pon *Contents* en *Read and write*.
4. Elige una caducidad, genera el token y pégalo en la pestaña *GitHub Actions & Repo*.

El token se guarda solo en ese navegador y puede borrarse con *Desconectar este navegador*.

*Exportar art-overrides.json* descarga una copia de seguridad completa, con los marcos y las imágenes aún no subidas dentro del archivo. *Importar* la recupera.

## Historial

- El prototipo de juego digital en C#/.NET para Steam (`src/`, `tests/`, `Karmany.sln`) se descartó y se eliminó de `main`. Se conserva completo en la rama [`archive/descartado-steam-csharp`](https://github.com/axenoban/karmany/tree/archive/descartado-steam-csharp).
- El material de ese plan digital (`content/`, `docs/`, `tools/validate-content.mjs`) se eliminó de `main`; sigue en esa misma rama de archivo.
- El primer Print & Play de componentes (rama `claude/zen-hawking-mh145g`) se conserva en [`archive/zen-hawking-print-and-play`](https://github.com/axenoban/karmany/tree/archive/zen-hawking-print-and-play).
