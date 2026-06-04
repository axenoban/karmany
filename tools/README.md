# Herramientas

Este directorio contendra scripts para:

- extraer imagenes del documento;
- recortar hojas PNG en componentes individuales;
- generar metadatos base;
- validar contenido;
- preparar assets para Unity.

## Herramientas actuales

- `validate-content.mjs`: valida referencias internas del contenido sin dependencias externas.

Ejecutar:

```powershell
node tools\validate-content.mjs content\core\core.content.json
```

