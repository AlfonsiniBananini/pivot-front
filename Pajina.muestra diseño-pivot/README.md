# Portafolio PIVOT

Sitio estático en español para presentar el proyecto PIVOT. Abre `index.html` directamente o publícalo en GitHub Pages. Las rutas locales usan `./` para funcionar en subcarpetas.

## Imágenes persistentes

Guarda los recursos en `assets/branding/`, `assets/equipo/` y `assets/evidencias/` (carpetas `sketch`, `wireframes` y `mockups`). Las fotografías del catálogo están en `assets/negocios/`, separadas por categoría. La compilación estática del prototipo también contiene una copia en `demo-app/assets/negocios/`; actualizar la página principal no elimina esos archivos. Ningún script borra imágenes existentes.

Para regenerar las imágenes del catálogo ejecuta `node scripts/descargar-imagenes-bd.mjs`. El script usa el volcado disponible en `base de datos a usar/ppivot_base_poblada (1).sql`; si se incorpora `pivot_bd.sql`, lo detectará automáticamente. Ejecuta `node scripts/sincronizar-assets.mjs` para reconstruir las rutas configurables después de agregar recursos.

## Cómo guardar cambios reales y unificar avances de otra rama

1. En la página descarga el archivo JSON de cambios y colócalo en `memoria/entrantes/`.
2. Ejecuta `node scripts/unificar-memoria.mjs` para integrar los módulos y guardar un respaldo previo en `memoria/respaldos/`.
3. Revisa los cambios y publícalos con `git add .`, `git commit` y `git push`.
4. Para traer avances de otra rama, usa `git fetch origin`, recupera sus JSON o carpetas `memoria/` y `assets/`, y ejecuta el mismo script de unificación.

Los datos de la demostración interactiva son temporales en la pestaña. El volcado SQL disponible incluye registros privados y no debe publicarse directamente; `data/esquema.sql` contiene únicamente estructura pública.
