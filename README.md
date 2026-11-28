# Mapa Interactivo con Datos Abiertos

Proyecto desarrollado para la materia **Interacción de Servicios Digitales** (Ingeniería en Sistemas Computacionales - ITSSLP Capital)[cite: 7].

## Descripción
Aplicación web interactiva que combina límites geoespaciales en formato **GeoJSON** de las entidades federativas de México con indicadores tabulares de población, escolaridad y pobreza, además de una capa de marcadores agrupados de universidades y hospitales[cite: 7].

## Mapa publicado
Puedes ver el mapa funcionando en GitHub Pages aquí:
https://lupitayennioliva-sketch.github.io/mapa-estados/

## Características principales
- **Capas base y GeoJSON:** Visualización con Leaflet, OpenStreetMap y polígonos estatales (`mexicoHigh.json`)[cite: 7].
- **Indicadores y escalas de color:** Coloreo dinámico por rangos para población, escolaridad y pobreza (2020 y 2024)[cite: 7].
- **Interactividad:** Tooltip al pasar el cursor, panel de detalle al hacer clic, leyenda dinámica y selectores de indicador y año[cite: 7].
- **Agrupamiento de puntos:** Capa de universidades y hospitales con `Leaflet.markercluster` y control para activar o desactivar[cite: 7].

## Estructura del repositorio
- `index.html`: Estructura principal de la interfaz y carga de librerías.
- `styles.css`: Estilos del mapa, leyenda y panel lateral[cite: 10].
- `app.js`: Lógica de unión de datos, coloreo, eventos y clústeres de marcadores[cite: 10].

## Integrantes
- Yasmin Alejandra Martínez Torres[cite: 8]
- Yennifer Guadalupe Oliva Oñate[cite: 8]
