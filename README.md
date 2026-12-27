# Demographics ATLAS — edición ibérica

Visor cartográfico interactivo de migraciones (2021–2025) de España y Portugal. Edición web 2.0, diciembre de 2026. Se conserva íntegro el análisis detallado de España (incluida población 2021–2026) en espana.html. Proyecto independiente, no afiliado a las instituciones de origen.

## Actualizar el repositorio existente

1. Descomprime Demographics_ATLAS_Iberico_GitHub.zip. Abre la carpeta atlas-demografico-github.
2. En tu repositorio de GitHub Pages ya existente, sube el contenido de esa carpeta a la raíz del repositorio (no el ZIP ni la carpeta contenedora). Conserva la estructura de subcarpetas; reemplaza los archivos que tengan el mismo nombre.
3. Comprueba que existen index.html, espana.html, .nojekyll, assets/, cartografia/, datos/ y documentacion/. Si el gestor de archivos oculta .nojekyll, no elimines el que ya tienes.
4. Confirma los cambios en la rama que publica Pages. No necesitas cambiar la URL, el dominio ni la configuración de GitHub Pages; espera a que termine el despliegue.

La página de inicio es el visor ibérico. El enlace **España · análisis detallado** abre el atlas español original con sus nueve capas, incluidas edad, nacimiento, nacionalidad, capitales, población y porcentajes.

## Novedades de la edición 2.0

- 308 municipios portugueses, 26 NUTS III y nueve NUTS II (NUTS 2024), sin distritos.
- Saldo migratorio total portugués (INE 0013179); agregación municipal para NUTS III y cifra oficial para NUTS II y país.
- Exterior y residual interior regional. En NUTS II, residual incluye el ajuste estadístico que no se conoce por separado; en el ámbito nacional el saldo interior verdadero es cero.
- Desgloses exteriores por sexo, edad o nacionalidad para Portugal en NUTS II y país, sin cruce entre edad y nacionalidad.
- Cartografía CAOP2025 en la misma proyección que la de España. Datos estadísticos originalmente referidos a CAOP2020 y NUTS 2024; se usa CAOP2025 como base fija de representación; todos los códigos municipales coinciden.
- 2024: discrepancia de 522 para Açores entre suma municipal (1.103) y NUTS II oficial (1.625), preservada y señalizada.
- Porcentajes conservados para España, sin nuevos datos de población de Portugal. No se convierte el residual portugués en dato oficial.

Los originales estadísticos portugueses, correspondencias y control de agregaciones están en documentacion/portugal/. Los datos derivados del atlas ibérico están en datos/portugal-migraciones.json y la cartografía en cartografia/portugal.json.

## Publicar gratuitamente en GitHub Pages (repositorio nuevo)

1. Crea un repositorio público si no dispones de uno.
2. Sube el contenido de la carpeta atlas-demografico-github a la raíz del repositorio, conservando las subcarpetas. Cada archivo está por debajo de 25 MiB. Si no aparece .nojekyll, créalo como archivo vacío.
3. En Settings → Pages → Build and deployment selecciona Deploy from a branch, rama main, carpeta /(root). Guarda y consulta la URL publicada.

## Probar la versión web en el ordenador

Abre una terminal en la carpeta atlas-demografico-github y ejecuta:

    python -m http.server 8000

En Windows también puedes usar py -m http.server 8000. Entra en http://localhost:8000/. No abras index.html mediante doble clic; fetch requiere HTTP. Para cerrar el servidor, Ctrl+C.

## Fuentes y estructura

- index.html: visor ibérico.
- espana.html: visor detallado original.
- assets/: código y estilos estáticos, incluidos iberia.js e iberia.css.
- cartografia/: cartografía española original y portugal.json.
- datos/: estadísticas de ambos países.
- documentacion/: metodología, controles, integridad y fuentes portuguesas originales.
- .nojekyll: publicación estática sin Jekyll.

Consulta documentacion/metodologia.md, documentacion/verificacion.md y las notas del visor. Las fuentes y sus condiciones de reutilización se conservan; cartografía IGN/CNIG, MAPA y DGT (CAOP2025), geometrías simplificadas. No se requiere compilación, API externa ni clave. Actualiza las matrices de datos, años, documentación y pruebas conjuntamente si incorporas otra publicación.

No se ha publicado automáticamente ninguna modificación en tu repositorio.
