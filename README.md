# Scoreplay Portrait Crop

Plugin de Figma sin dependencias ni build step: solo `manifest.json`, `code.js` y `ui.html`.

## Instalación en otro ordenador

1. Copia la **carpeta entera** (`manifest.json`, `code.js`, `ui.html` juntos, en el mismo directorio). Figma busca `code.js` y `ui.html` en rutas relativas al `manifest.json`, así que si separas los archivos dejará de funcionar.
2. Abre la app de escritorio de Figma (no funciona desde el navegador).
3. Menú **Plugins → Development → Import plugin from manifest…**
4. Selecciona el archivo `manifest.json` dentro de la carpeta copiada.
5. El plugin queda disponible en **Plugins → Development → Scoreplay Portrait Crop**.

No requiere `npm install`, build ni configuración adicional — es JavaScript plano.

## Uso

1. Selecciona en el canvas una o varias imágenes a encuadrar.
2. Abre el plugin y pulsa **Aplicar crop**.
3. Por cada imagen seleccionada, el plugin crea un frame de 1064×1506 (con recorte activado), escala la imagen a 1629×2296 y la alinea centrada horizontalmente / arriba. Los elementos no redimensionables de la selección se ignoran y se avisa por notificación.
