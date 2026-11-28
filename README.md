# Portal educativo con Angular Router

Práctica de rutas en Angular: rutas básicas, redirecciones, rutas hijas, parámetros de ruta y de consulta, y lazy loading con `loadComponent` y `loadChildren`.

Desplegado en Vercel: https://angular-routing-navy.vercel.app/inicio

## Cómo arrancarlo

```bash
npm install
npm start   # http://localhost:4200
```

## Estructura

```
src/app/
├── app.config.ts            # provideRouter(routes)
├── app.routes.ts            # rutas de primer nivel
├── app.html                 # menú principal + router-outlet
└── pages/
    ├── inicio/
    ├── ayuda/               # se carga con loadComponent
    ├── no-encontrado/       # ruta comodín **
    └── aula/
        ├── aula.routes.ts   # AULA_ROUTES (se carga con loadChildren)
        ├── aula.component.* # menú del aula + segundo router-outlet
        ├── materiales/
        ├── detalle-material/
        └── avisos/          # se carga con loadComponent dentro de aula
docs/
└── rutas.svg                # esquema de las rutas hecho en Excalidraw
vercel.json                  # rewrite para que al recargar una ruta no dé 404
```

## Esquema de las rutas

![Esquema de rutas](docs/rutas.svg)

## Respuestas

**¿Qué diferencia hay entre `routerLink="materiales"` y `routerLink="/materiales"`?**
Sin la barra el enlace es relativo a la ruta donde está el componente. Como el menú está en Aula, `materiales` acaba en `/aula/materiales`. Con la barra es absoluto y empieza desde la raíz, así que `/materiales` no existe y sale la página de no encontrada. Por lo mismo, `../ayuda` sube un nivel desde `/aula` y llega a `/ayuda`.

**¿Qué diferencia hay entre `snapshot.paramMap` y `paramMap`?**
`snapshot` es una foto del momento en el que se crea el componente: lee el `id` una vez y ya no se entera de nada más. `paramMap` es un observable y emite cada vez que cambia el parámetro. Se nota en el detalle: si estás en el material 7 y pulsas el 12, Angular reutiliza el mismo componente, así que lo que viene de `paramMap` cambia a 12 pero lo del `snapshot` se queda en 7.

**Sustituir, combinar y conservar query params**
- Sin `queryParamsHandling` (sustituir): la URL se queda solo con los parámetros del enlace. Desde `?orden=desc`, el enlace PDF deja `?tipo=pdf` y se pierde el orden.
- `merge` (combinar): junta los que ya había con los nuevos. Desde `?orden=desc`, "Solo PDF" deja `?orden=desc&tipo=pdf`.
- `preserve` (conservar): se lleva tal cual los que hay ahora e ignora los del enlace. Lo uso en "Material 7 conservando los filtros".

**¿Qué devuelve `import()` y en qué se diferencia de una importación estática?**
`import()` devuelve una promesa que se resuelve con el módulo cuando se ha descargado. Por eso se usa `.then(m => m.AyudaComponent)`. Un `import` normal arriba del archivo mete el código en el bundle principal y se descarga nada más abrir la web. Con `import()` el compilador lo separa en otro archivo (un chunk) que solo se pide cuando hace falta.

**¿Qué diferencia hay entre `component` y `loadComponent`?**
Con `component` el componente ya está cargado desde el principio. Con `loadComponent` se le pasa una función que lo importa, y Angular no la ejecuta hasta que alguien entra en la ruta por primera vez.

**Lo que se ve en Network (filtro JS y Disable cache)**
Al entrar en `/inicio` solo se carga el `main`. La primera vez que entras en Ayuda aparece un chunk nuevo con `AyudaComponent`. Al entrar en Aula se descarga otro chunk con `AULA_ROUTES` y sus componentes (Materiales y Detalle), y al pulsar Avisos por primera vez llega otro solo para Avisos. Si luego vuelves a esas páginas ya no se pide nada, porque están cargadas.

En el build se ve igual:

```
Lazy chunk files    | Names
chunk-...js         | aula-routes
chunk-...js         | avisos-component
chunk-...js         | ayuda-component
```

**¿Qué archivo define cada nivel de rutas?**
- `app.routes.ts`: primer nivel (`''`, `inicio`, `aula`, `ayuda`, redirecciones y `**`). Aula aparece solo como `loadChildren`.
- `pages/aula/aula.routes.ts`: todo lo de dentro del aula. La raíz es `path: ''` con `AulaComponent` porque `/aula` ya lo pone el archivo de arriba, y dentro van los `children` (redirección a materiales, `materiales`, `materiales/:id` y `avisos`).

## Comprobación

| URL | Resultado |
| --- | --- |
| `/` | Redirige a `/inicio` |
| `/inicio` | Inicio |
| `/portal` | Redirige a `/aula` y de ahí a `/aula/materiales` |
| `/aula` | Redirige a `/aula/materiales` |
| `/aula/materiales` | Lista de materiales |
| `/aula/materiales/7` | Identificador 7 |
| `/aula/materiales/12` | Identificador 12 |
| `/aula/materiales?orden=desc` | Orden desc |
| `/aula/materiales?orden=asc&tipo=pdf` | Orden asc y tipo pdf |
| `/aula/materiales/12?origen=destacados` | Identificador 12 y origen destacados |
| `/antiguo-material/7` | Redirige a `/aula/materiales/7` |
| `/ayuda` | Ayuda (con loadComponent) |
| `/no-existe` | Página no encontrada |

Los botones de atrás y adelante del navegador y escribir la URL a mano también funcionan. En Vercel, recargar en una ruta interna funciona gracias al `vercel.json`.
