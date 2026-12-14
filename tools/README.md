# Herramientas

## `build-canonical.py` (Forja Studio)

Genera `data/v075-canonical.json`, el catálogo de 208 piezas que usa Forja Studio, a partir de las reglas v0.75 de [`axenoban/Karmany-monsta`](https://github.com/axenoban/Karmany-monsta). Solo usa la biblioteca estándar de Python 3.

```bash
python3 tools/build-canonical.py ../Karmany-monsta/docs/rules_v075 data/v075-canonical.json
```

Después, valida el resultado:

```bash
node scripts/validate-canonical.mjs
```

Las fuentes que lee, y su prioridad, se describen al principio del script. Todo dato que no sale literal de las reglas queda anotado en el campo `review` de la pieza.

## `validate-content.mjs` (plan digital descartado)

Valida `content/core/core.content.json`, el formato de datos del prototipo de juego digital, ya descartado. Se conserva solo como referencia y Forja Studio no lo usa.

```bash
node tools/validate-content.mjs content/core/core.content.json
```
