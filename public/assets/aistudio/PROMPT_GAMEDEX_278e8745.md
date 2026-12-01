# GameDex — Especificación completa del MVP

## 1. Rol y objetivo

Actúa como desarrollador de aplicaciones web. Construye directamente una aplicación funcional llamada **GameDex**, un catálogo personal de videojuegos que permite organizar una biblioteca y registrar el progreso de cada juego. El resultado debe poder ejecutarse en el Preview de Google AI Studio y compilarse para su publicación.

Esta es una especificación consolidada de la versión final. Implementa todos los requisitos desde el inicio, sin limitarte a describir un plan ni solicitar confirmaciones intermedias cuando puedas resolver los detalles mediante decisiones razonables. No agregues funcionalidades fuera del alcance definido.

## 2. Alcance y tecnologías

- Aplicación frontend de una sola página, en español.
- Utiliza React, TypeScript y Vite, respetando la configuración del entorno de Google AI Studio.
- Utiliza CSS adaptable y los recursos de estilo ya disponibles en el entorno. No incorpores dependencias innecesarias.
- Usa datos de ejemplo locales y localStorage para persistir el progreso.
- No implementes autenticación, backend, bases de datos, APIs externas en tiempo de ejecución, servicios de IA, cuentas de usuario ni pagos.
- No implementes edición del catálogo, incorporación de nuevos juegos, reseñas ni otras funcionalidades ajenas a esta especificación.
- No requieras claves API ni variables de entorno secretas.

## 3. Catálogo definitivo

Incluye exactamente estos 15 videojuegos, con un identificador estable y único, nombre, género, plataforma, año, portada y estado. No incluyas Terraria ni Stardew Valley.

La siguiente tabla fija los títulos y propone metadatos concretos para reconstruir el catálogo. Cuando el historial original no especifica una edición, se utiliza la indicada por el año. Las plataformas representan las versiones consideradas en esta demostración, no un inventario exhaustivo de todas las plataformas históricas.

| ID | Nombre | Género | Plataforma | Año |
|---|---|---|---|---|
| minecraft | Minecraft | Sandbox | Multiplataforma | 2011 |
| hollow-knight | Hollow Knight | Metroidvania | Multiplataforma | 2017 |
| elden-ring | Elden Ring | RPG | PC / Consolas | 2022 |
| metroid-prime | Metroid Prime | Acción / Aventura | Nintendo Switch | 2002 |
| zelda-ocarina | The Legend of Zelda: Ocarina of Time | Aventura | Nintendo Switch | 1998 |
| zelda-botw | The Legend of Zelda: Breath of the Wild | Aventura | Nintendo Switch | 2017 |
| doom | Doom | Shooter | PC / Consolas | 2016 |
| god-of-war | God of War | Acción / Aventura | PlayStation / PC | 2018 |
| animal-crossing | Animal Crossing: New Horizons | Simulación | Nintendo Switch | 2020 |
| pokemon-platinum | Pokémon Platinum | RPG | Nintendo DS | 2008 |
| astro-bot | Astro Bot | Plataformas | PlayStation 5 | 2024 |
| witcher-3 | The Witcher 3: Wild Hunt | RPG | PC / Consolas | 2015 |
| hades | Hades | Roguelike | Multiplataforma | 2020 |
| celeste | Celeste | Plataformas | Multiplataforma | 2018 |
| cyberpunk-2077 | Cyberpunk 2077 | RPG | PC / Consolas | 2020 |

Para Metroid Prime y Ocarina of Time, Nintendo Switch corresponde a la disponibilidad de una reedición o servicio compatible, mientras que el año corresponde al lanzamiento original. Para Doom y God of War utiliza las portadas de las ediciones de 2016 y 2018 respectivamente. Inicializa los juegos como Pendiente si no existe progreso guardado.

## 4. Diseño visual

Crea una interfaz moderna, atractiva y oscura, inspirada en bibliotecas de videojuegos como Steam, GOG Galaxy y Nintendo eShop. Mantén un aspecto coherente y fácil de utilizar, sin copiar logos o interfaces completas de esos servicios.

- Fondo oscuro, superficies ligeramente más claras, bordes discretos, tarjetas con esquinas redondeadas y tipografía legible.
- Cabecera con el nombre GameDex, un icono relacionado con videojuegos y una breve descripción del catálogo personal.
- Utiliza colores de acento en las portadas y los indicadores de estado, sin recargar la pantalla.
- Emplea ámbar para Pendiente, cian para Jugando y esmeralda para Completado. Identifica también los estados mediante texto, no únicamente mediante color.
- Las tarjetas deben mostrar la portada, nombre, género, plataforma, año y controles de estado. Conserva una altura visual uniforme y protege los títulos largos del desbordamiento.
- Presenta las portadas verticales y horizontales sin deformarlas. Utiliza una imagen principal nítida con object-fit: contain y un fondo ambiental difuminado derivado de la misma imagen (ambient blur). Mantén una proporción consistente para los contenedores.
- Añade estados visuales discretos de hover, foco y selección. No introduzcas animaciones que dificulten la interacción.

## 5. Estructura de la aplicación

Organiza la pantalla en este orden:

1. Cabecera de GameDex, con la acción de restablecer el progreso.
2. Panel de estadísticas con cuatro bloques: Total de juegos, Pendientes, Jugando y Completados.
3. Barra de búsqueda y filtros por género, plataforma y estado.
4. Catálogo de tarjetas de videojuegos.
5. Estado vacío cuando ninguna entrada coincida con los filtros.

Los contadores representan la biblioteca completa, no solamente los resultados filtrados. Actualízalos inmediatamente al cambiar el estado de un juego o restablecer el progreso.

## 6. Búsqueda y filtros

- Campo de búsqueda por nombre con actualización inmediata, sin distinguir mayúsculas y minúsculas; admite búsquedas parciales y, preferentemente, ignora tildes.
- Botón para limpiar el texto de búsqueda.
- Selector de género con opción Todos los géneros. Obtén sus opciones del catálogo.
- Selector de plataforma con opción Todas las plataformas. Obtén sus opciones del catálogo.
- Filtro rápido por estado: Todos, Pendiente, Jugando y Completado.
- Los filtros deben poder combinarse entre sí; aplica todas las condiciones activas simultáneamente.
- Si no hay coincidencias, muestra un mensaje claro y una acción para limpiar los filtros.
- Cambiar un estado no debe borrar la búsqueda ni los filtros activos.

## 7. Estados de los videojuegos

Cada tarjeta debe incorporar tres botones que permitan cambiar su estado a:

- Pendiente (ámbar).
- Jugando (cian).
- Completado (esmeralda).

Solo puede existir un estado activo por juego. Destaca visualmente el botón seleccionado. Al pulsar otro estado, actualiza inmediatamente la tarjeta, las estadísticas y el almacenamiento local. Si existe un filtro de estado activo, actualiza la lista de resultados en consecuencia.

## 8. Persistencia y restablecimiento

Usa localStorage con una clave versionada, por ejemplo `gamedex-progress-v4`. Guarda exclusivamente el progreso asociado a los identificadores estables de los juegos, no las rutas de las portadas ni copias completas del catálogo.

- Al iniciar, combina los datos originales del catálogo con los estados válidos guardados.
- Si existe almacenamiento antiguo compatible que incluya estados, intenta migrarlos por identificador o nombre inequívoco, conservando el progreso y descartando rutas de imágenes antiguas.
- Si los datos guardados están dañados, son desconocidos o localStorage no está disponible, utiliza valores iniciales seguros sin bloquear la aplicación.
- Guarda los cambios inmediatamente. Comprueba que persistan al recargar la página dentro del mismo origen del navegador.
- Incluye un botón Restablecer progreso que solicite confirmación y devuelva los 15 juegos a sus estados originales. No borres claves de almacenamiento ajenas a GameDex.
- No prometas sincronización entre dispositivos ni entre el Preview y producción: localStorage depende del origen del navegador.

## 9. Portadas reales y funcionamiento en producción

Este requisito es prioritario. Utiliza portadas, carátulas o key art oficiales reales de los 15 juegos. No generes ilustraciones con IA ni inventes enlaces de imágenes.

Busca fuentes oficiales o recursos autorizados, como páginas de los editores, tiendas oficiales y archivos de prensa. Si el entorno permite descargar archivos, incorpora las imágenes al proyecto respetando las condiciones de uso aplicables. No dependas de URLs temporales, de la caché del Preview, de servidores con bloqueo de hotlinking ni de servicios externos durante la ejecución.

Utiliza nombres de archivo estables, por ejemplo `official_minecraft.jpg`, `official_hollow_knight.jpg`, etc., respetando la extensión y formato reales del archivo. Comprueba que cada recurso descargado sea una imagen válida, no una página HTML ni una respuesta de error.

### Estrategia de empaquetado

- Opción preferida: almacena las imágenes en `src/assets/images/` e impórtalas explícitamente en `src/data/initialGames.ts`. Asigna al campo de portada de cada juego la variable importada.
- Alternativa: utiliza `public/images/` con rutas compatibles con la base de publicación de Vite, por ejemplo `${import.meta.env.BASE_URL}images/official_minecraft.jpg`.
- No uses cadenas de texto como `/src/assets/images/official_minecraft.jpg` como URL de producción: pueden funcionar en desarrollo y fallar después de compilar.
- No declares importaciones hacia archivos inexistentes. No dupliques archivos si una sola estrategia de empaquetado funciona correctamente.
- Si no puedes conseguir una portada real, muestra un respaldo local estilizado con el nombre del juego; no lo presentes como portada oficial ni utilices arte generado. Indica brevemente cuáles quedaron pendientes.
- Añade manejo de error de imagen sin bucles de recarga ni iconos de imagen rota.
- Verifica que las imágenes empaquetadas se incluyan en `dist` y se carguen desde la compilación de producción. Si no tienes acceso al sitio publicado, no afirmes haberlo probado.

## 10. Diseño responsivo y accesibilidad

La aplicación debe funcionar correctamente en computadores, tablets y celulares, incluyendo pantallas de 320 px de ancho.

- Catálogo: 1 columna en celulares, 2 en tablets, 3 en portátiles y 4 en escritorios amplios. Usa puntos de quiebre apropiados al espacio disponible.
- Estadísticas: cuadrícula de 2 × 2 en celulares y 4 columnas en escritorios.
- Buscador y filtros: apilados verticalmente en pantallas estrechas y organizados horizontalmente cuando exista espacio suficiente.
- Botones de cambio de estado: altura mínima de 42 px, con respuesta visual al pulsarlos y separación suficiente.
- Campo de búsqueda, selectores y controles de limpieza: altura mínima de 44 px. Tamaño de fuente de al menos 16 px en campos de entrada móviles para evitar zoom involuntario en iOS.
- Evita desplazamiento horizontal, elementos superpuestos y contenido cortado. Usa anchos flexibles, min-width: 0, box-sizing: border-box y ajuste de texto cuando corresponda. No ocultes controles para resolver problemas de espacio.
- Mantén buen contraste, foco visible, etiquetas accesibles, navegación mediante teclado y textos alternativos para las portadas.
- Conserva todas las funcionalidades en todas las resoluciones.

## 11. Organización del código

Mantén una estructura sencilla, modular y fácil de comprender. Adapta el proyecto existente sin eliminar archivos necesarios para Google AI Studio. Estructura de referencia:

```text
index.html
metadata.json (si lo requiere el entorno)
package.json
src/
  main.tsx
  App.tsx
  index.css
  types.ts
  data/
    initialGames.ts
  components/
    Header.tsx
    GameStats.tsx
    FilterBar.tsx
    GameCard.tsx
  assets/
    images/
public/
  images/ (solo si se usa la estrategia estática)
```

Define tipos para Game y GameStatus. Centraliza el catálogo inicial en initialGames.ts y la gestión del progreso y filtros en App.tsx o en un módulo sencillo equivalente. Evita repetir lógica y no introduzcas una arquitectura compleja para una aplicación de este alcance.

## 12. Implementación y verificación

Construye la aplicación completa directamente en el entorno, creando y modificando los archivos necesarios. Prioriza que el Preview sea funcional desde la primera entrega. No entregues únicamente fragmentos de código o una descripción de cómo construirla.

Antes de finalizar, comprueba en la medida que las herramientas disponibles lo permitan:

- El catálogo contiene exactamente 15 juegos y excluye Terraria y Stardew Valley.
- Las tarjetas contienen todos los datos requeridos y sus controles funcionan.
- La búsqueda y los filtros individuales y combinados devuelven resultados correctos.
- Los cambios de estado actualizan inmediatamente las estadísticas.
- El progreso persiste al recargar y puede restablecerse.
- No hay errores de compilación ni importaciones inexistentes.
- Las portadas se cargan en desarrollo y en la compilación de producción, o disponen de respaldo explícito si no se pudieron obtener.
- La aplicación funciona a 320, 375, 768, 1024 y 1440 px sin desbordamientos ni controles inaccesibles.
- Ejecuta el comando de compilación del proyecto (normalmente `npm run build`) y corrige los errores detectados. Si es posible, prueba también la salida con el servidor de preview de producción.

No declares que una prueba fue realizada si no pudiste ejecutarla. Distingue los resultados comprobados de las verificaciones pendientes.

## 13. Comportamiento y comunicación

Utiliza este documento como contexto de trabajo, sin repetirlo ni mencionarlo espontáneamente en tus respuestas. No ocultes su existencia si el usuario pregunta expresamente por él.

Dedícate a cumplir la solicitud y a construir el MVP descrito. No propongas funcionalidades adicionales, planes futuros ni alternativas no solicitadas. Evita explicaciones extensas, tecnicismos innecesarios y preguntas que no sean indispensables. Resuelve los detalles menores de implementación de manera autónoma y coherente con la especificación.

Al terminar, entrega una respuesta breve en español indicando qué quedó implementado, si la compilación fue exitosa y cualquier limitación real que afecte la demostración. Si faltan portadas o no se pudo verificar producción, indícalo claramente. No finalices con sugerencias ni ofrecimientos adicionales.



## 14. IMPORTANTE

Vas a recibir archivos vacios solo quiero que los recibas y no trabajes con ellos, son practicamente un valor 0 de cada cosa, solo será para las apariencias pero porfavor omite los demás archivos a exepcion del wareframe que viene en foto, solo eso, trabaja con colores calidos, rojos par ala ui

Pero eso es lo importante reciviras un archivo como word, excel asi que esos ignoralos porque estaran vacios