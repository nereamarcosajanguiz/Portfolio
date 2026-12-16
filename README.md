# Nerea Marcos Ajanguiz · Portfolio

Portfolio bilingüe de diseño industrial y experiencia de usuario. Incluye los proyectos Aeropuerto de Bilbao, Rentify, Sonora, Mobiliario infantil y Casa del Libro.

[Ver el portfolio en GitHub Pages](https://nereamarcosajanguiz.github.io/Portfolio/) · [English](https://nereamarcosajanguiz.github.io/Portfolio/en/)

## Ver la web en local

Descarga o clona este repositorio. Abre una terminal en la carpeta `Portfolio` y, con Python 3 instalado, ejecuta:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows puedes usar `py` en lugar de `python3`. Abre [la versión en castellano](http://127.0.0.1:8000/) o [la versión en inglés](http://127.0.0.1:8000/en/). Para apagar el servidor, pulsa Ctrl+C.

Usa el servidor local para que funcionen las rutas de los proyectos y el selector de idioma.

## Editar el portfolio

| Archivo | Contenido |
| --- | --- |
| `build.py` | Plantillas, presentación, navegación, logotipo y composición de las páginas. |
| `cases.py` | Textos de los cinco proyectos en los dos idiomas. |
| `content.json` | Contenido de referencia y relación de imágenes. |
| `assets/` | Imágenes WebP, favicon y fuentes locales Anton e Inter. |
| `styles.css` | Tipografía, estilos, animaciones y adaptación a móvil. |
| `main.js` y `orbit.js` | Interacciones, navegación, visor y galería de proyectos. |

Para regenerar las 12 páginas HTML después de editar el contenido o las plantillas, ejecuta desde la raíz del repositorio:

```sh
python3 -m pip install -r requirements.txt
python3 -B build.py
```

Las 12 páginas HTML se generan con el script. Edita las plantillas o los datos en vez de modificar el HTML a mano. Conserva los estilos, los scripts y las imágenes: son archivos fuente, no se regeneran.

## Publicación

GitHub Pages sirve la raíz de la rama `main` (Settings → Pages → Deploy from a branch → main → / (root)). El archivo `.nojekyll` permite publicar el sitio estático tal cual. Las rutas relativas mantienen los recursos y enlaces bajo `/Portfolio/` sin depender del dominio.

Si modificas los textos o las plantillas, ejecuta `python3 -B build.py` y guarda también los HTML resultantes en el mismo commit. La publicación de GitHub Pages es independiente de la versión privada de Sites.
