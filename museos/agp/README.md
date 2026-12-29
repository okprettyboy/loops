# a great perhaps — sala 3D

Sala circular tipo museo para el álbum *a great perhaps* de Ok Pretty Boy.

## Archivos

```
index.html   la sala (no hace falta tocarlo)
config.js    TODO lo editable: textos EN/ES, géneros, mp3, imagen, clip y links de cada canción
cover.jpg    portada completa (va en la losa de vidrio del centro)
piece-01.jpg … piece-08.jpg   la portada partida en 8, un pedazo por canción
01.mp3 … 08.mp3               un mp3 por canción
```

## Cambios comunes

- **Cambiar el audio de una canción:** sube el nuevo mp3 con el mismo nombre (por ejemplo `07.mp3`).
- **Poner un clip en un cuadro:** sube el video (por ejemplo `clip-01.mp4`) y en `config.js` cambia
  `clip:''` por `clip:'clip-01.mp4'`. Empieza solo después de `CLIP_DELAY` segundos frente al cuadro.
  Mejor vertical (9:16), corto (5–15 s), sin sonido y liviano (menos de ~5 MB).
- **Poner el link de Spotify de un track:** en `config.js`, dentro de la canción, llena
  `spotify:'https://open.spotify.com/track/...'`. Lo mismo con `apple` y `youtube`.
  Si lo dejas vacío (`''`), el botón abre la búsqueda de Ok Pretty Boy.
- **Cambiar un texto:** edita `en:` (inglés) o `es:` (español) de esa canción en `config.js`.
- **Cambiar la portada:** reemplaza `cover.jpg` (cuadrada, ~1024×1024).

Cuida las comillas simples `'...'` y las comas al editar `config.js`. Si la sala se queda en blanco,
casi siempre es una coma o comilla que falta.

## Publicar en GitHub Pages (gratis)

1. Crea una cuenta en github.com y un repositorio nuevo **público**, por ejemplo `agp`.
2. En el repo: **Add file → Upload files**, arrastra todo el contenido de esta carpeta
   (index.html, config.js, cover.jpg, los piece-0X.jpg, los mp3 y README.md) y da **Commit changes**.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y guarda.
4. En uno o dos minutos tu sala queda en `https://TU-USUARIO.github.io/agp/`.

Para actualizar después: entra al archivo en GitHub, edítalo con el lápiz (o súbelo de nuevo) y haz commit.
La página se actualiza sola en uno o dos minutos.
