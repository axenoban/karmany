# Herramientas

## `build-canonical.py` (Forja Studio)

Genera `data/v075-canonical.json`, el catálogo de 208 cartas y losetas que usa Forja Studio, a partir de las reglas v0.75 de [`axenoban/Karmany-monsta`](https://github.com/axenoban/Karmany-monsta). Solo usa la biblioteca estándar de Python 3.

```bash
python3 tools/build-canonical.py ../Karmany-monsta/docs/rules_v075 data/v075-canonical.json
```

Después, valida el resultado junto con los componentes de mesa:

```bash
node scripts/validate-canonical.mjs
```

Las fuentes que lee, y su prioridad, se describen al principio del script. Todo dato que no sale literal de las reglas queda anotado en el campo `review` de la pieza.

Los componentes de mesa (`data/v075-table-components.json`) se editan a mano: cada pieza indica su componente, medida de corte (`trimMm`), cantidad, caras y los datos que pinta su plantilla. El validador comprueba la forma de cada componente y que no se impriman códigos internos.
