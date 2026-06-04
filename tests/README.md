# Pruebas

Este directorio contendra pruebas automatizadas para:

- reglas;
- contenido;
- simulaciones de partida;
- bots;
- contratos cliente-servidor.

## Pruebas actuales

`Karmany.Rules.Tests` es una prueba de consola sin dependencias externas. Carga `content/core/core.content.json`, inicia una partida de 4 jugadores, explora, mueve, combate y valida avance de turno.

Ejecutar:

```powershell
dotnet run --project tests\Karmany.Rules.Tests\Karmany.Rules.Tests.csproj
```

