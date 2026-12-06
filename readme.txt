RETO API - DEMOBLAZE
====================

Automatización de pruebas de los servicios /signup y /login de la API pública de
Demoblaze (https://api.demoblaze.com), construida con Serenity/JS, Cucumber y el
patrón Screenplay en TypeScript.


TECNOLOGÍAS
-----------

- TypeScript + ts-node: lenguaje y ejecución sin compilar.
- Cucumber.js: escenarios en Gherkin (BDD).
- Serenity/JS (core, rest, assertions): patrón Screenplay, peticiones HTTP y aserciones.
- Serenity BDD: reporte HTML con el request y response de cada petición.
- ESLint + Prettier: calidad y formato del código.


REQUISITOS
----------

- Node.js 20 o superior (probado con Node 24).
- pnpm. Si no lo tienes, instálalo con:
    npm install -g pnpm
- Java 17 o superior: solo para generar el reporte HTML de Serenity BDD.


INSTALACIÓN Y EJECUCIÓN
-----------------------

1. Instala las dependencias:
     pnpm install
   El postinstall descarga el CLI de Serenity BDD que genera el reporte.

2. (Opcional) Copia .env.example a .env para cambiar la URL base o el timeout.
   Sin .env se usan los valores por defecto:
     DEMOBLAZE_API=https://api.demoblaze.com
     TIMEOUT=15000

3. Ejecuta las pruebas y genera el reporte HTML (recomendado):
     pnpm test
   El reporte se genera aunque fallen escenarios. Durante la ejecución npm puede
   mostrar un aviso "npm warn EBADDEVENGINES": es esperado y no afecta el resultado.

4. Para ejecutar solo los escenarios, sin generar el reporte:
     pnpm test:execute

5. Para revisar la calidad del código:
     pnpm lint


REPORTE
-------

- Reporte publicado de la última ejecución exitosa:
    https://elianatorres5772.github.io/Reto-Api-sofka/
- Los archivos publicados están en la rama gh-pages del repositorio.
- Copia del reporte dentro del repositorio: reports/serenity-report.zip
  (descomprímelo y abre index.html).
- Después de ejecutar pnpm test, el reporte local queda en:
    target/site/serenity/index.html


PUBLICAR UN REPORTE NUEVO
-------------------------

  pnpm test
  pnpm report:publish

report:publish sube el contenido de target/site/serenity a la rama gh-pages, que
GitHub Pages sirve en el enlace anterior.


ESCENARIOS CUBIERTOS
--------------------

Signup (features/signup.feature):
- Registrar un usuario nuevo.
- Intentar registrar un usuario que ya existe.

Login (features/login.feature):
- Iniciar sesión con usuario y contraseña correctos.
- Iniciar sesión con contraseña incorrecta.
- Iniciar sesión con un usuario que no existe.
- Iniciar sesión enviando solo la contraseña.
- Iniciar sesión sin credenciales.

Cada escenario crea su propio usuario con un nombre único, así que los escenarios
son independientes entre sí y se pueden repetir sin limpiar datos.


ESTRUCTURA DEL PROYECTO
-----------------------

features/
  signup.feature                      Escenarios de /signup
  login.feature                       Escenarios de /login
  step-definitions/
    common.steps.ts                   Precondiciones y aserciones compartidas
    signup.steps.ts                   Pasos de signup
    login.steps.ts                    Pasos de login
src/
  screenplay/
    models/Credentials.ts             Credenciales y cuerpo de la petición
    notes/AccountNotes.ts             Datos que el actor recuerda entre pasos
    questions/DemoblazeResponse.ts    Lectura de status, cuerpo y mensaje de error
    tasks/                            SignUp y LogIn
  support/
    Actors.ts                         Habilidades del actor (llamar a la API, tomar notas)
    config.ts                         Variables de entorno
    parameters.ts                     Tipos de parámetro de Cucumber ({actor}, {pronoun})
    serenity.config.ts                Reporteros y timeout
postman/
  collections/demoblaze-exploratorias/  Pruebas exploratorias de la API
reports/
  serenity-report.zip                 Copia del último reporte
readme.txt                            Este archivo
conclusiones.txt                      Hallazgos y recomendaciones


DECISIONES DE DISEÑO
--------------------

- Screenplay: el actor ("the user") tiene habilidades (CallAnApi, TakeNotes),
  ejecuta tareas (SignUp, LogIn) y responde preguntas (DemoblazeResponse). Los
  steps solo orquestan; la lógica vive en src/screenplay.
- Contraseña en Base64: la API espera la contraseña codificada en Base64, igual que
  la envía el cliente web de Demoblaze. Esa regla está en un solo lugar:
  Credentials.toRequestBody().
- Validación por el cuerpo: la API responde HTTP 200 también en los errores de
  negocio, por eso los escenarios validan el cuerpo de la respuesta además del
  status.


COLECCIÓN DE POSTMAN
--------------------

La carpeta postman/collections/demoblaze-exploratorias contiene las pruebas
exploratorias hechas con datos vacíos y parámetros faltantes. Cada petición guarda
como example la respuesta real que devolvió la API. Para abrirla, conecta un
workspace de Postman a la carpeta del repositorio (Local View).

Los hallazgos encontrados y las recomendaciones están en conclusiones.txt.
