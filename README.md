# Triage Académico Front

Proyecto Angular para consumir el backend de triage académico.

## Ejecutar

```bash
npm install
npm start
```

Abre:

```text
http://localhost:4200
```

El frontend corre solo en el puerto de Angular. Las llamadas al backend usan la ruta local `/api` y Angular las redirige mediante `proxy.conf.json`.

```text
http://localhost:4200/api
```

## Cuentas demo del perfil `dev`

| Rol | Cédula | Contraseña |
| --- | --- | --- |
| Administrador | `1000000001` | `admin123` |
| Gestor | `1000000002` | `gestor123` |
| Estudiante | `1000000003` | `estudiante123` |

## Estructura

```text
src/
  app/
    app.config.ts
    app.css
    app.html
    app.routes.ts
    app.spec.ts
    app.ts
  index.html
  main.ts
  styles.css
```
