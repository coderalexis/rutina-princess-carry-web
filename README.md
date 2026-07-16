# Rutina Torso / Pierna — Princess Carry

Publicado en: https://coderalexis.github.io/rutina-princess-carry-web/

Sitio estático y responsivo para GitHub Pages. No usa frameworks ni requiere compilación.

## Incluye

- Rutina de lunes, martes, jueves y viernes.
- Selector entre gimnasio y casa.
- Botón de técnica en cada ejercicio, enlazado a su animación; sigue la variante de gimnasio o casa que esté activa.
- Progreso semanal guardado en `localStorage`.
- Temporizador de 60, 90, 120 y 180 segundos.
- Plan progresivo de 8 semanas para practicar el princess carry.
- Guía visual con los 34 GIF enlazados por los códigos QR del PDF.
- Botones de YouTube para los 6 QR que apuntaban a búsquedas de video.
- PDF original accesible desde la web.
- `noindex`, `nofollow` y `robots.txt` para reducir la indexación voluntaria.

## Publicar en GitHub Pages

1. Crea un repositorio y sube **todo el contenido de esta carpeta** a la raíz.
2. En GitHub abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Guarda y espera a que GitHub muestre la URL publicada.

## Importante sobre privacidad

Un repositorio privado no vuelve privado automáticamente al sitio de GitHub Pages. Las etiquetas `noindex` y `robots.txt` ayudan a que no aparezca en buscadores, pero cualquier persona que conozca la URL podría abrirlo.

## Archivos principales

- `index.html`: estructura y contenido.
- `styles.css`: diseño responsivo.
- `app.js`: rutina, progreso, filtros, modales y temporizador.
- `assets/`: PDF original.
- `.nojekyll`: evita el procesamiento de Jekyll.
