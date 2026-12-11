# Karmany Monsta: Forja de Resonancia — Taller Print & Play

Web para acomodar, diseñar e imprimir los componentes **Print & Play (PnP)** del juego de mesa físico **Karmany Monsta: Forja de Resonancia**.

Este repositorio es solo para el juego físico. El antiguo proyecto digital (motor de reglas en C# para Steam) se retiró de aquí.

## Uso

1. Abre `index.html` en el navegador (Chrome o Edge recomendados).
   - Si las ilustraciones no cargan al abrir el archivo directamente, sirve la carpeta en local:
     `npx serve .` o `python -m http.server` y entra en `http://localhost:8000`.
2. En el panel superior:
   - muestra u oculta secciones de componentes (lo oculto tampoco se imprime);
   - ajusta la opacidad de ilustraciones y cuadros de texto de cartas, losetas y Bestias.
3. Pulsa **Generar PDF / Imprimir**:
   - papel A4, orientación vertical, márgenes «Ninguno»;
   - activa **Gráficos de fondo** en «Más opciones».

## Componentes que genera la página

| Sección | Formato | Ilustración |
|---|---|---|
| Karmany (K-01…K-28) | cartas 3×3 por hoja, con reversos | `img/k-N.png` |
| Equipo (EQ-01…EQ-36) | cartas | `img/eq-NN.png` (pendiente) |
| Resonancias (R-01…R-40) | cartas | `img/r-NN.png` (pendiente) |
| Losetas (I, L, N1, N2, N3) | hexágonos 6 por hoja | `img/I-NN.png`, `img/L-01.png`, `img/N1-NN.png`… |
| Bestias (B-01…B-24) | hexágonos | `img/b-NN.png` |
| Entrenadores (E-01…E-08) | cartas, tableros de jugador y standees | `img/e-NN.png` |
| Objetivos, Misiones, Hitos, ayudas | cartas de información | sin ilustración |
| Tablero central, dados, recursos y marcadores | hojas propias | sin ilustración |

## Estructura

```
index.html   Página del taller PnP (datos de componentes + maquetación + impresión)
img/         Ilustraciones de los componentes
```

## Convención de nombres de imágenes

Los nombres deben coincidir **exactamente** (mayúsculas, minúsculas y extensión `.png` en minúscula) con las rutas de `index.html`; en servidores web como GitHub Pages `B-01.png` y `b-01.png` son archivos distintos.

- Karmany: `k-1.png` … `k-28.png` (sin cero a la izquierda)
- Bestias: `b-01.png` … `b-24.png`
- Entrenadores: `e-01.png` … `e-08.png`
- Equipo: `eq-01.png` … `eq-36.png`
- Resonancias: `r-01.png` … `r-40.png`
- Losetas: `I-01.png` … `I-04.png`, `L-01.png`, `N1-01.png` … `N1-18.png`, `N2-01.png` … `N2-12.png`, `N3-01.png` … `N3-06.png`
