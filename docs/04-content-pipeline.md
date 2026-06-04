# Pipeline de contenido y assets

## Fuente oficial

La fuente oficial inicial es el documento editable del libro de reglas.

Las imagenes actuales pueden usarse en el prototipo, pero las cartas y componentes siguen sujetos a cambios.

## Objetivo

Separar cada componente agrupado en hojas PNG para que el cliente pueda mostrarlo individualmente:

- losetas;
- cartas de entrenador;
- standees;
- tableros de jugador;
- recursos;
- marcadores;
- cartas de Karmany;
- cartas de Bestia;
- cartas de Equipo.

## Estrategia inicial

1. Guardar hojas originales en `assets/source/`.
2. Crear scripts de recorte en `tools/`.
3. Exportar cada componente a `assets/processed/`.
4. Asignar IDs estables a cada componente.
5. Registrar metadatos en `content/`.
6. Validar que cada ID de contenido tenga imagen asociada.

## Recorte

El primer recorte puede ser semiautomatico:

- detectar grillas por hoja;
- ajustar manualmente margenes por tipo de componente;
- guardar coordenadas por plantilla de hoja;
- repetir recorte con cada nueva version de assets.

## Datos

Cada componente debe tener como minimo:

- `id`;
- `type`;
- `name`;
- `version`;
- `image`;
- `rulesText`;
- propiedades especificas segun tipo.

Ejemplo conceptual:

```json
{
  "id": "tile_refugio_valle_jade",
  "type": "tile",
  "name": "Refugio del Valle Jade",
  "level": "inicio",
  "image": "assets/processed/tiles/tile_refugio_valle_jade.png",
  "effects": ["collect_mn_2"],
  "routeEffects": ["peek_n1_before_explore"]
}
```

## Derechos y marcas

El usuario declara tener derechos sobre los recursos del juego.

Tarea futura: hacer una revision de nombres, iconografia y texto visible para detectar posibles conflictos evidentes con marcas conocidas. Esta revision no reemplaza asesoria legal.

