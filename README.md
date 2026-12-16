# Nerea Marcos Ajanguiz · Portfolio

Portfolio bilingüe de diseño industrial y experiencia de usuario. Incluye los proyectos Aeropuerto de Bilbao, Rentify, Sonora, Mobiliario infantil y Casa del Libro.

## Ver la web en local

Descarga o clona este repositorio. Abre una terminal en la carpeta `Portfolio` y, con Python 3 instalado, ejecuta:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

En Windows puedes usar `py` en lugar de `python3`. Abre [la versión en castellano](http://127.0.0.1:8000/) o [la versión en inglés](http://127.0.0.1:8000/en/). Para apagar el servidor, pulsa Ctrl+C.

La web se sirve desde la raíz de `dist/`. Abrir el HTML con doble clic no permite cargar correctamente las rutas absolutas.

## Editar el portfolio

| Archivo | Contenido |
| --- | --- |
| `build.py` | Plantillas, presentación, navegación, logotipo y composición de las páginas. |
| `cases.py` | Textos de los cinco proyectos en los dos idiomas. |
| `content.json` | Contenido de referencia y relación de imágenes. |
| `dist/assets/` | Imágenes WebP, favicon y fuentes locales Anton e Inter. |
| `dist/styles.css` | Tipografía, estilos, animaciones y adaptación a móvil. |
| `dist/main.js` y `dist/orbit.js` | Interacciones, navegación, visor y galería de proyectos. |

Para regenerar las 12 páginas HTML después de editar el contenido o las plantillas, ejecuta desde la raíz del repositorio:

```sh
python3 -m pip install -r requirements.txt
python3 -B build.py
```

Los HTML de `dist/` son generados. Edita las plantillas o los datos en vez de modificarlos a mano. Conserva los estilos, los scripts y los recursos de `dist/`: son archivos fuente, no se regeneran.

## Publicación

La carpeta `dist/` incluye la versión estática lista para servir en la raíz de un dominio. Guardar cambios en este repositorio no actualiza automáticamente la web de Sites.
