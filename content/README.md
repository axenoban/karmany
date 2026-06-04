# Contenido

Este directorio guardara los datos estructurados del juego.

Los datos deben ser editables, versionables y validados automaticamente antes de entrar al cliente o al servidor.

Categorias previstas:

- `tiles`;
- `trainers`;
- `karmany`;
- `beasts`;
- `equipment`;
- `resources`;
- `effects`;
- `cards`;
- `decks`;
- `modes`.

## Archivos actuales

- `schema/content.schema.json`: contrato JSON Schema del formato de contenido.
- `core/core.content.json`: primer set base para probar reglas y flujo de partida.

El contenido base actual ya incluye recursos, efectos, losetas, entrenadores, Karmany, Bestias, Equipo, cartas de Resonancia y mazos.

Validacion rapida:

```powershell
node tools\validate-content.mjs content\core\core.content.json
```
