# Pruebas

Este directorio contendra pruebas automatizadas para:

- reglas;
- contenido;
- simulaciones de partida;
- bots;
- contratos cliente-servidor.

## Pruebas actuales

`Karmany.Rules.Tests` es una prueba de consola sin dependencias externas. Carga `content/core/core.content.json`, inicia partidas de 4 jugadores, explora, resuelve decisiones de descarte, mueve, compra equipo, combate, valida avance de turno y comprueba victoria por PL.

Ejecutar:

```powershell
dotnet run --project tests\Karmany.Rules.Tests\Karmany.Rules.Tests.csproj
```
