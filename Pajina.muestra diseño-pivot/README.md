# Portafolio de evidencias PIVOT

Sitio estático de PIVOT, desarrollado por Piblestech, hecho con HTML, CSS y JavaScript modular. No requiere instalación ni proceso de compilación y puede publicarse en GitHub Pages.

## Estructura

```text
index.html                 Página y secciones del portafolio
css/styles.css             Estilos adaptables
js/main.js                 Interacciones, prototipo y herramientas de edición
js/config.js               Enlaces, integrantes, recursos y evidencias editables
js/catalog.js              Catálogo inicial público del prototipo
js/schema.js               Diccionario del esquema SQL
js/sql.js                  Estructura SQL para visor y descarga
data/schema.json           Esquema en formato JSON para edición
data/esquema.sql           CREATE TABLE del dump; sin registros INSERT
assets/logo-pivot.png      Logotipo PIVOT
assets/logo-piblestech.png Ruta reservada para el logotipo final
assets/evidencias/         Imágenes definitivas para Sketch, Wireframes y Mockups
```

## Abrir en local

Abre `index.html` con doble clic en un navegador actualizado. Los datos y scripts se cargan como JavaScript clásico en orden, sin módulos ES ni solicitudes locales, por lo que la página funciona también bajo `file:///`. Las rutas son relativas para publicarla en GitHub Pages.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la rama del repositorio que quieras publicar.
2. En GitHub abre **Settings → Pages**.
3. En la sección de compilación, selecciona **Deploy from a branch**, elige la rama y la carpeta raíz (`/`).
4. Guarda la configuración y abre la dirección que GitHub Pages muestre.
5. Mantén las rutas `./assets/`, `./css/` y `./js/` relativas para que funcione también en repositorios con subruta.

## Completar los materiales

### Logotipo de Piblestech

Coloca el PNG definitivo en `assets/logo-piblestech.png`. Mientras tanto, la tarjeta de identidad permite cargar una imagen desde el equipo o pegar una URL para vista previa; esa vista previa es temporal.

### Sketch, Wireframes y Mockups

Guarda las imágenes definitivas en `assets/evidencias/sketch/`, `assets/evidencias/wireframes/` y `assets/evidencias/mockups/`. Para fijarlas en el sitio publicado, agrega sus rutas y textos a `evidence` en `js/config.js`. Las láminas añadidas desde la interfaz se guardan temporalmente en `sessionStorage` para pruebas.

### Repositorio SQL y servidor

Edita `resources` en `js/config.js`: cambia `url` y `description` en las tarjetas de base de datos y servidor. Pon `visible: false` para ocultar cualquiera que no aplique. El enlace del frontend ya está configurado.

### Fijar los siete integrantes

Completa los espacios desde la página. **Exportar JSON del equipo** descarga los datos y **Copiar JSON** los copia al portapapeles. Pega el arreglo resultante en `team` dentro de `js/config.js` para publicar los nombres como contenido fijo. El navegador conserva los borradores de equipo en `localStorage`; ese almacenamiento solo existe en el equipo y navegador donde se capturó.

### Actualizar el diccionario

El dump localizado en la carpeta destino se llama `base de datos a usar/ppivot_base_poblada (1).sql`; no encontramos allí un archivo llamado `pivot_bd.sql`. El esquema publicado se generó con sus 14 declaraciones `CREATE TABLE`, sin datos. Si recibes el dump actualizado, extrae únicamente las declaraciones `CREATE TABLE` y `CREATE TRIGGER`, revisa que no se añadan datos de usuarios o auditoría y actualiza `data/esquema.sql`, `js/sql.js`, `data/schema.json` y `js/schema.js`. Corrige luego las descripciones de relaciones en el apartado de diccionario de `index.html` si cambia el modelo.

En el dump disponible no hay declaraciones `CREATE TRIGGER`. Existe una tabla `auditoria_logs` con campos para acción y valores anteriores/nuevos, pero no se publican registros ni se afirma que los triggers estén en este volcado. Añade sus definiciones al recibir el archivo que las contenga.

## Persistencia de la demostración

- `sessionStorage`: sesión ficticia, perfil y fotografía, favoritos, reseñas, negocios de prueba y evidencias agregadas. Se conserva durante la pestaña y desaparece al cerrar la sesión de navegación. **Reiniciar datos de prueba** la limpia inmediatamente.
- `localStorage`: borradores de los siete integrantes en el navegador local. Se puede exportar a JSON para trasladarlos a `js/config.js` antes de publicar.
- `js/config.js`: fuente de los datos que se desean publicar de manera fija en GitHub Pages.

## Privacidad antes de publicar

El archivo SQL original encontrado contiene inserciones de varias tablas, incluidas tablas con información de usuarios y auditoría. No se copió ese dump a los archivos públicos del portafolio. Conviene revisar y limpiar los `INSERT` de `usuarios` y `auditoria_logs` (y cualquier otro dato personal) antes de subir el SQL original a un repositorio público. El diccionario y el visor de esta página incluyen solo estructura, y el prototipo acepta credenciales ficticias temporales sin conectarse a un servidor.

## Aplicaci?n PIVOT integrada

`demo-app/` contiene la compilaci?n est?tica del frontend real, generada desde una copia temporal del c?digo fuente. El portafolio la muestra mediante un `iframe`: el modo escritorio conserva un viewport de 1280 px escalado al contenedor y el modo celular usa 390 ? 844 px. El tercer modo muestra el prototipo Figma. El build usa rutas relativas y un paquete JavaScript IIFE cl?sico para permitir abrir `demo-app/index.html` con doble clic y publicarlo en GitHub Pages.

La copia usa `HashRouter` y `src/mockBackend.js`, que simula las rutas API con datos temporales en `sessionStorage` (respaldo en memoria si el navegador lo bloquea). El mensaje `PIVOT_DEMO_RESET` reinicia la sesi?n. El cat?logo est? embebido en la copia y contiene ?nicamente los 19 negocios aprobados y sus im?genes de galer?a del dump localizado; no incluye datos de usuarios. La capa de mapa principal conserva el mapa de la aplicaci?n cuando hay configuraci?n disponible y presenta marcadores con las coordenadas del cat?logo cuando no la hay.

La carpeta `.tmp-pivot-demo/` se usa solo durante la compilaci?n y debe borrarse despu?s; el resultado publicable vive en `demo-app/`.

## Uso del prototipo

El selector cambia entre escritorio, celular y el prototipo Figma. La prueba acepta cualquier correo con formato válido y contraseña de cuatro caracteres o más. Las imágenes de perfil y negocio se pueden cargar desde el equipo o indicar mediante URL. Los cambios del catálogo y las reseñas están aislados de cualquier backend.
