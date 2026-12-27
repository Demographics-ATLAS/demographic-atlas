# Verificación de la edición web

Controles realizados al separar el HTML INE_COMPLETO:

- Comparación estructural de los doce bloques JSON del HTML original con los reconstruidos a partir de los 18 JSON nuevos: igualdad completa, incluyendo valores ausentes, códigos, límites y adscripciones.
- Comprobación de sintaxis JavaScript con Node.js.
- Prueba del cargador y del motor en Chromium con respuestas JSON locales simuladas, debido a bloqueo de la navegación HTTP en el entorno de ejecución.
- Inicialización de 52 provincias; visualización de los nueve modos, 19 CCAA, 340 comarcas, 8.132 municipios en el modo de población; filtro Burgos con 10 comarcas y 371 municipios.
- Filtros de año, sexo, nacionalidad, edad y unidad; selección territorial y exportación CSV.
- Comparación de filas, valores y población de referencia del atlas web y HTML original en Burgos, año 2025, modo absoluto: resultados iguales en las nueve capas.
- No se detectaron errores de JavaScript en las pruebas funcionales.
- Todos los archivos están por debajo de 25 MiB. El mayor es `cartografia/municipios.json` (13.113.219 bytes).
- `integridad.json` contiene el tamaño y hash SHA-256 de los 18 archivos JSON.

Pendiente: comprobar la publicación real en GitHub Pages y la velocidad de carga en redes y dispositivos de terceros. La prueba simulada no equivale a una navegación real en GitHub. No se ha realizado una auditoría independiente de los CSV originales, sino una comprobación de conservación de los datos y resultados del atlas anterior.

## Controles de la edición ibérica 2.0

- 1.540 observaciones municipales portuguesas, 308 códigos × 5 años, todas numéricas.
- Correspondencia exacta de códigos de municipio y NUTS III/II entre CSV del INE, tabla CAOP y geometrías. 308 polígonos municipales (agrupaciones multipolígono), 26 NUTS III y nueve NUTS II. Azores occidental y central/oriental unidas en sendas NUTS II/III.
- Sumas municipales contrastadas con todos los totales NUTS III, NUTS II y nacional. Única discrepancia: Açores, 2024 (522); se conserva y registra explícitamente.
- Flujos exteriores: 11 territorios (Portugal, Continente y nueve NUTS II), 5 años, edad/sexo o nacionalidad/sexo. Las sumas de NUTS II coinciden con Portugal para todas las categorías; se conserva el desglose sin cruces.
- Comprobación programática del motor JavaScript con DOM simulado: 78 unidades provincia/NUTS III, 8.440 unidades municipales, 26 NUTS III, nueve NUTS II, 340 comarcas españolas, selección de año/sexo/edad/nacionalidad, Portugal sin datos exteriores municipales, totales y residual, porcentajes españoles, contraste de Azores y ajuste nacional. Sin errores en estas pruebas.
- Se rasterizó e inspeccionó el SVG del mapa conjunto, incluidas Canarias, Madeira y Azores. No pudo realizarse la prueba interactiva de extremo a extremo en navegador: ejecutable local no disponible y navegador remoto no accede al servidor local. Se recomienda probar tras subir a GitHub Pages.


## Controles de la edición ibérica 2.1

- 2020: 308 códigos municipales de cuatro dígitos distintos, todos coincidentes con los de NUTS 2024. Tres nombres de islas cambian el sufijo territorial, pero sus códigos son iguales (Calheta de Azores, Lagoa de Azores, Calheta de Madeira).
- Población nacional portuguesa de 2020: 10.394.297 (4.942.871 hombres, 5.451.426 mujeres). Coincidencia exacta con las sumas de los municipios. Poblaciones 2021–2025: cada total territorial publicado coincide con la suma municipal en los tres sexos.
- 1.720 valores de población inicial (344 unidades de los cuatro niveles × 5 años). Todos positivos; ninguna ausencia. Todas las agregaciones territoriales coinciden con sumas municipales.
- `datos/portugal-migraciones.json` ya no contiene ni saldos exteriores ni residuales. Los saldos totales, códigos, nombres, geometrías, control de discrepancias y archivos españoles se conservan. Se conserva el CSV exterior de la edición anterior como origen sin consumo por la web.
- Pruebas JavaScript con DOM simulado: carga de los diez archivos, mapa conjunto 78 provincias/NUTS III y 8.440 municipios; 308 municipios, 26 NUTS III, nueve NUTS II y país para Portugal; filtros regional/subregional; 340 comarcas españolas; cambio de país, año, unidad y tipo de saldo. Porcentajes portugueses comprobados para todos los años y acumulado nacional con denominadores oficiales. Exportación CSV probada (población, saldos absolutos, porcentajes y campos no disponibles en blanco). No hubo errores del motor en estas pruebas.
- Se regeneró y se inspeccionó el mapa conjunto porcentual 2025 en SVG rasterizado. No se pudo hacer una prueba en un navegador real local (ejecutable Chromium no instalado). El despliegue en GitHub Pages debe comprobarse después de subir los archivos.
