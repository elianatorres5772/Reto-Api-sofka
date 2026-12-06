# Reto API – Demoblaze

Automatización de pruebas de los servicios **`/signup`** y **`/login`** de la API pública de [Demoblaze](https://www.demoblaze.com), construida con **Serenity/JS**, **Cucumber** y el patrón **Screenplay** en TypeScript.

## Tecnologías

| Herramienta                                | Uso                                             |
| ------------------------------------------ | ----------------------------------------------- |
| TypeScript + ts-node                       | Lenguaje y ejecución sin compilar               |
| Cucumber.js                                | Escenarios en Gherkin (BDD)                     |
| Serenity/JS (`core`, `rest`, `assertions`) | Patrón Screenplay, peticiones HTTP y aserciones |
| Serenity BDD                               | Reporte HTML con evidencia de cada petición     |
| ESLint + Prettier                          | Calidad y formato del código                    |

## Requisitos

- **Node.js** 20 o superior (probado con Node 24)
- **pnpm** (el proyecto declara su versión en `packageManager`)
- **Java 17** o superior: solo para generar el reporte HTML de Serenity BDD

## Instalación

```bash
pnpm install
```

El `postinstall` descarga el CLI de Serenity BDD que genera el reporte.

Opcionalmente, copia `.env.example` a `.env` para cambiar la URL base o el timeout:

```bash
DEMOBLAZE_API=https://api.demoblaze.com
TIMEOUT=15000
```

Sin `.env`, se usan esos mismos valores por defecto.

## Ejecución

| Comando             | Qué hace                                                       |
| ------------------- | -------------------------------------------------------------- |
| `pnpm test`         | Ejecuta los escenarios y genera el reporte HTML (recomendado)  |
| `pnpm test:execute` | Solo ejecuta los escenarios (limpia `target/` antes)           |
| `pnpm test:report`  | Genera el reporte HTML a partir de la última ejecución         |
| `pnpm report:publish` | Publica el último reporte en GitHub Pages (rama `gh-pages`)  |
| `pnpm lint`         | Analiza el código con ESLint                                   |
| `pnpm format`       | Formatea el código con Prettier                                |
| `pnpm format:check` | Verifica que el código cumpla el formato de Prettier           |

`pnpm test` genera el reporte aunque fallen escenarios, y termina con el código de error de los escenarios para que un pipeline de CI marque la falla.

### Reporte

El último reporte publicado está en **https://elianatorres5772.github.io/Reto-Api-sofka/**

Para verlo en local, después de `pnpm test` abre:

```bash
start target/site/serenity/index.html   # Windows
open target/site/serenity/index.html    # macOS
```

Para publicar un reporte nuevo:

```bash
pnpm test
pnpm report:publish
```

`report:publish` reemplaza el contenido de la rama `gh-pages` por el reporte de `target/site/serenity`. Esa rama solo contiene el reporte, sin el código del proyecto.

## Escenarios cubiertos

**Signup (`features/signup.feature`)**

- Registrar un usuario nuevo
- Intentar registrar un usuario que ya existe

**Login (`features/login.feature`)**

- Iniciar sesión con usuario y contraseña correctos
- Iniciar sesión con contraseña incorrecta
- Iniciar sesión con un usuario que no existe
- Iniciar sesión enviando solo la contraseña
- Iniciar sesión sin credenciales

Cada escenario crea su propio usuario con un nombre único, así que los escenarios son independientes entre sí y se pueden repetir sin limpiar datos.

## Estructura del proyecto

```
features/
├── signup.feature                 # Escenarios de /signup
├── login.feature                  # Escenarios de /login
└── step-definitions/
    ├── common.steps.ts            # Precondiciones y aserciones compartidas
    ├── signup.steps.ts
    └── login.steps.ts
src/
├── screenplay/
│   ├── models/Credentials.ts      # Credenciales y cuerpo de la petición
│   ├── notes/AccountNotes.ts      # Datos que el actor recuerda entre pasos
│   ├── questions/DemoblazeResponse.ts  # Lectura de status, cuerpo y mensaje de error
│   └── tasks/                     # SignUp y LogIn
└── support/
    ├── Actors.ts                  # Habilidades del actor (llamar a la API, tomar notas)
    ├── config.ts                  # Variables de entorno
    ├── httpClient.ts              # Cliente HTTP con reintentos ante fallas de red
    ├── parameters.ts             # Tipos de parámetro de Cucumber ({actor}, {pronoun})
    └── serenity.config.ts         # Reporteros y timeout
scripts/
├── test.mjs                       # Ejecuta los escenarios y siempre genera el reporte
└── publish-report.mjs             # Publica el reporte en GitHub Pages
postman/
└── collections/demoblaze-exploratorias/  # Pruebas exploratorias con la evidencia de los hallazgos
```

### Decisiones de diseño

- **Screenplay**: el actor (`the user`) tiene habilidades (`CallAnApi`, `TakeNotes`), ejecuta tareas (`SignUp`, `LogIn`) y responde preguntas (`DemoblazeResponse`). Los steps solo orquestan; la lógica vive en `src/screenplay`.
- **Contraseña en Base64**: la API espera la contraseña codificada en Base64, igual que la envía el cliente web de Demoblaze. Esa regla está en un solo lugar: `Credentials.toRequestBody()`.
- **Validación por el cuerpo**: la API responde HTTP 200 también en los errores de negocio, por eso los escenarios validan el cuerpo de la respuesta además del status.
- **Reintentos solo ante fallas de red**: si una petición no llega al servidor (DNS, conexión cortada, timeout), el cliente HTTP la reintenta hasta 2 veces. Cualquier respuesta HTTP, sea cual sea su status, se reporta tal cual, así que un defecto real de la API sigue haciendo fallar el escenario.

## Hallazgos sobre la API

Durante pruebas exploratorias se encontraron estos comportamientos. No están automatizados como "esperados" para no convertir defectos en criterios de aceptación:

1. **Errores de negocio con HTTP 200.** Usuario duplicado, contraseña incorrecta o usuario inexistente responden 200 con `{ "errorMessage": ... }`, en lugar de un 400.
2. **Se acepta una contraseña vacía.** `/signup` registra un usuario con contraseña vacía y `/login` le devuelve un token.
3. **Un usuario vacío produce un error 500.** Enviar `"username": ""` a `/signup` o `/login` devuelve una página HTML de _Internal Server Error_ en lugar de un error de validación.
4. **Mensaje incorrecto en login sin contraseña.** Si se envía solo el usuario, `/login` responde `"Bad parameter, missing username"`, cuando lo que falta es la contraseña.

La evidencia de cada hallazgo está en la colección de Postman (ver la siguiente sección).

## Colección de Postman (pruebas exploratorias)

La carpeta `postman/collections/demoblaze-exploratorias/` contiene las peticiones con las que se encontraron los hallazgos. Cada petición guarda como _example_ la respuesta real que devolvió la API, así que se puede revisar la evidencia sin volver a ejecutarla.

| Orden | Petición                     | Cuerpo enviado                         | Respuesta obtenida                     | Hallazgo |
| ----- | ---------------------------- | -------------------------------------- | -------------------------------------- | -------- |
| 1     | `signup - usuario vacio`     | `username` vacío                       | 500, página HTML de error              | 3        |
| 2     | `login - usuario vacio`      | `username` vacío                       | 500, página HTML de error              | 3        |
| 3     | `signup - contrasena vacia`  | `password` vacío                       | 200, usuario creado                    | 2        |
| 4     | `login - contrasena vacia`   | `password` vacío                       | 200, `Auth_token: ...`                 | 2        |
| 5     | `login - sin contrasena`     | solo `username`                        | 200, `"Bad parameter, missing username"` | 4        |

### Cómo abrirla

La colección está guardada en el formato de archivos de Postman, que se versiona junto con el código:

1. En Postman, abre el workspace y conéctalo a la carpeta del repositorio (_Local View_). Postman registra automáticamente todo lo que está en `postman/`.
2. Abre la colección `demoblaze-exploratorias` y ejecuta las peticiones en el orden de la tabla, o revisa directamente los _examples_ guardados.

Notas:

- Las peticiones 3, 4 y 5 usan el usuario fijo `qa_empty_pass_1`. Ese usuario ya existe, así que si vuelves a ejecutar la petición 3 la API responde `"This user already exist."`. Para repetir la prueba desde cero, cambia el `username` en las peticiones 3, 4 y 5.
- La contraseña va en Base64, igual que en los escenarios automatizados (`dGVzdA==` es `test`).
