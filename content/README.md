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
- `modes`.

## Archivos actuales

- `schema/content.schema.json`: contrato JSON Schema del formato de contenido.
- `core/core.content.json`: primer set base para probar reglas y flujo de partida.

Validacion rapida:

```powershell
node tools\validate-content.mjs content\core\core.content.json
```
