# Metodología y procedencia

Edición web 1.0 · diciembre de 2026. Migraciones 2021–2025; población 2021–2026. Se conserva el contenido estadístico y cartográfico del atlas autónomo INE_COMPLETO. No es una publicación oficial del INE ni un servicio avalado por las instituciones de origen.

## Datos estadísticos

Fuente: Instituto Nacional de Estadística (INE), Estadística de Migraciones y Cambios de Residencia y Censo Anual de Población. Los datos se han extraído de los CSV de la edición facilitada para el atlas en diciembre de 2026. Los ficheros JSON son una transformación de formato de esos datos y, cuando procede, de cálculos directos (entradas menos salidas, agregaciones y cocientes). No incluyen modelos de migración.

| Tabla INE | Contenido | Archivo del visor |
|---|---|---|
| [69767](https://www.ine.es/jaxiT3/Tabla.htm?t=69767) | Saldos total, interior, exterior por municipio, provincia y sexo | saldos-69767.json |
| [68065](https://www.ine.es/jaxiT3/Tabla.htm?t=68065) | Población de referencia anual | poblacion-68065.json |
| [68536](https://www.ine.es/jaxiT3/Tabla.htm?t=68536) | Población por sexo, edad y país de nacimiento | poblacion-edad-nacimiento-68536.json |
| [69744](https://www.ine.es/jaxiT3/Tabla.htm?t=69744), [69746](https://www.ine.es/jaxiT3/Tabla.htm?t=69746) | Entradas y salidas interiores por nacimiento | interior-nacimiento.json |
| [69743](https://www.ine.es/jaxiT3/Tabla.htm?t=69743), [69745](https://www.ine.es/jaxiT3/Tabla.htm?t=69745) | Entradas y salidas interiores por nacionalidad | interior-nacionalidad.json |
| [69765](https://www.ine.es/jaxiT3/Tabla.htm?t=69765) | Saldos provinciales por edad y nacimiento | provincias-edad-nacimiento-69765.json |
| [69764](https://www.ine.es/jaxiT3/Tabla.htm?t=69764) | Saldos provinciales por edad y nacionalidad | provincias-edad-nacionalidad-69764.json |
| [69698](https://www.ine.es/jaxiT3/Tabla.htm?t=69698), [69713](https://www.ine.es/jaxiT3/Tabla.htm?t=69713) | Capitales: entradas y salidas exteriores por nacimiento y nacionalidad | capitales-exterior-nacimiento-nacionalidad.json |
| [69747](https://www.ine.es/jaxiT3/Tabla.htm?t=69747), [69750](https://www.ine.es/jaxiT3/Tabla.htm?t=69750) | Capitales: entradas y salidas interiores por edad | capitales-interior-edad.json |
| [69697](https://www.ine.es/jaxiT3/Tabla.htm?t=69697), [69712](https://www.ine.es/jaxiT3/Tabla.htm?t=69712) | Capitales: entradas y salidas exteriores por edad | capitales-exterior-edad.json |

Los grupos de edad se recogen en `grupos-edad-quinquenales.json` y `grupos-edad-exterior-capitales.json`. Las edades de la migración interior y exterior de capitales no se interpolan para obtener un total común. Los filtros de nacimiento y nacionalidad se mantienen independientes salvo en la tabla de capitales que publica el cruce. Las capitales son las 50 capitales provinciales de las tablas específicas; no Ceuta ni Melilla.

## Definiciones y porcentajes

- Saldo migratorio = inmigraciones − emigraciones. No incluye nacimientos ni defunciones. Un saldo de cero no implica ausencia de movimientos.
- Migración interior: cambio residencial dentro de España. En saldos provinciales se cancelan los movimientos entre municipios de la misma provincia; el saldo interprovincial corresponde a los movimientos entre provincias. Las entradas y salidas municipales agregadas sí incluyen los desplazamientos internos al ámbito agrupado.
- Los totales comarcales se obtienen por suma municipal y los autonómicos por agregación provincial o municipal, según la capa. No se cruzan variables de tablas marginales independientes.
- Tasa anual (%) = saldo / población a 1 de enero del año × 100. Por defecto, la población de referencia es la total del territorio (ambos sexos). La opción de porcentaje del grupo en migración interior por nacimiento utiliza la población del sexo y nacimiento seleccionados. Los porcentajes agregados usan sumas de numerador y denominador, no promedios de tasas municipales.
- Acumulado 2021–2025: suma de flujos o saldos dividida por la población media del periodo disponible. No se anualiza. Las ausencias no se sustituyen por ceros. Usansolo no tiene registros anteriores a 2024; la cobertura temporal incompleta se identifica en el visor.
- El indicador de población por edad es un stock a 1 de enero, no una migración. No hay estimaciones por cohortes.

## Cartografía y comarcas

Obra derivada de los recintos administrativos del Instituto Geográfico Nacional / Centro Nacional de Información Geográfica (IGN/CNIG), geometrías de agosto de 2026. [Fuente de recintos](https://centrodedescargas.cnig.es/CentroDescargas/limites-municipales-provinciales-autonomicos). Licencia de uso compatible con [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Las geometrías originales fueron simplificadas para pantalla (35–75 m) y agrupadas mediante unión de municipios; se emplean los límites actuales en todos los años. 81 recintos comunales sin código estadístico se representan en gris; otros siete especiales sin adscripción provincial no se dibujan.

Comarcas: obra derivada de la cartografía de [comarcas agrarias del Ministerio de Agricultura, Pesca y Alimentación (MAPA)](https://www.mapa.gob.es/es/cartografia-y-sig/ide/descargas/agricultura/comarcas_agrarias), enero de 2026, CC BY 4.0. Clasificación de trabajo, no división administrativa homogénea. Se mantienen las diez comarcas propias de Burgos (incluidas La Bureba, Ebro y Riojilla Burgalesa) y el tratamiento propio de las ciudades autónomas. No se han aplicado otras delimitaciones autonómicas ni veguerías. La asignación municipal completa está disponible en `adscripcion_comarcal_Espana.csv`. Cádiz se asignó a la única comarca agraria intersectada, con 70,3 % de solape, conforme al atlas de partida.

## Reutilización y límites

- INE: [aviso legal y condiciones de reutilización](https://www.ine.es/aviso_legal/). Mantener la referencia a la fuente, fecha de consulta y naturaleza de los datos. No presentar el atlas como producto oficial ni atribuir al INE las agrupaciones propias del visor.
- IGN/CNIG: reconocer el origen de la cartografía y su modificación por simplificación y agregación. [Centro de Descargas](https://centrodedescargas.cnig.es/). MAPA: reconocer la procedencia agraria y los cambios de adscripción. Ambas fuentes se identifican en el propio visor.
- La edición web conserva el motor y los valores del atlas anterior; no constituye una nueva auditoría de la construcción estadística original. Los controles de esta migración de formato constan en `verificacion.md`.

## Ampliación ibérica 2.1 — Portugal

- Saldo total anual: INE Portugal, indicador [0013179](https://www.ine.pt/xurl/indx/0013179), revisión 22/06/2026; archivo aportado por el usuario el 27/12/2026. El original indica expresamente que incluye ajuste estadístico. Se mantiene la cifra oficial NUTS II y nacional, y se calcula NUTS III por suma municipal.
- Portugal solo muestra el saldo migratorio total para ambos sexos. Se retiran del visor los saldos exteriores y los interiores residuales. El ajuste estadístico no desagregado impide identificar el saldo interior restando el exterior al total. Se conserva el CSV exterior de la edición previa como archivo histórico (no consumido por el visor); no se estiman valores ni se fuerzan sumas a cero.
- Población residente: INE Portugal, [0008272](https://www.ine.pt/xurl/indx/0008272) a 31/12/2020 (NUTS 2013; actualización 17/07/2026) y [0012918](https://www.ine.pt/xurl/indx/0012918) a 31/12/2021–2025 (NUTS 2024; actualización 22/06/2026); CSV originales en `documentacion/portugal/`. Para 2020 se reasignan los 308 municipios por su código administrativo de cuatro dígitos, estable y único, y se agregan en las NUTS 2024. Las sumas nacionales de 2020 concuerdan con las oficiales para total, hombres y mujeres. Las poblaciones municipales de 2021–2025 reproducen exactamente cada cifra regional y nacional publicada, para ambos sexos y por sexo.
- Denominador: población total al comienzo del año, igual para España (1 de enero, tabla 68065) y Portugal (31 de diciembre del año anterior). Saldo (%) = 100 × saldo / población inicial. Se suma la población antes de dividir en agregaciones. El acumulado 2021–2025 divide la suma de saldos por la media de las poblaciones iniciales de los años disponibles; no es la suma de porcentajes anuales. Cuando se filtra por sexo en España se mantiene la población total como denominador. No se imputan denominadores ni se calcula una tasa cuando falta la población de referencia. Los porcentajes miden saldo migratorio, no crecimiento demográfico total.
- El INE portugués advierte de una ruptura de metodología de estimación de población entre 2020 (censal) y 2021 (administrativa). Debe interpretarse con cautela la tasa del año 2021. No se homogeneizan dichas bases mediante estimaciones propias. La población de cierre de 2025 está en el CSV original; no se usa como denominador de migraciones de 2025.
- Portugal: 308 municipios; correspondencia NUTS 2024 comprobada contra la tabla de la CAOP2025; geometría original DGT simplificada 50 m, reproyectada a EPSG:3035. Los datos estadísticos se refieren a CAOP2020; los códigos coinciden y la edición usa CAOP2025 como geometría fija.
- 2024: el agregado de municipios de Açores es 1.103, la cifra oficial de NUTS II es 1.625. Diferencia 522 que se refleja también en el agregado nacional. Se conserva la suma para NUTS III y la publicada NUTS II/nacional. No se redistribuye ni modifica la información original.
- Los flujos cruzados entre España y Portugal son exteriores a cada país; no se reinterpretan como interiores ibéricos.
- El visor original de España sigue disponible desde espana.html, preservando todos sus filtros, referencia poblacional y fuentes.
