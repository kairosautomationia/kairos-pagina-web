VEREDICTO: NO LIMPIA

# Revisión independiente de `ia/kairos-pagina-web-fallos` (commit 5d4f1dc contra origin/develop)

No se cambió código. No se envió nada: `window.open` interceptado, peticiones externas bloqueadas y datos inventados.

## Hallazgos

1. **(Objetivo 5, incumplido en parte) El recorte parte emojis compuestos.** `public/diagnostico.js:729-732`.
   `Array.from` corta por punto de código, no por carácter visible. Con 599 letras seguidas de:
   - `🇪🇨` queda `🇪…` (media bandera);
   - `👍🏽` queda `👍…` (pierde el tono);
   - `👨‍👩‍👧` (desde la letra 598) queda `👨‍…` (con un unificador suelto);
   - `é` escrita como `e` + tilde combinada queda `e…`.

   Un emoji simple (`😀`) sí queda entero y `encodeURIComponent` no falla. Posible arreglo: cortar con `Intl.Segmenter`.
2. **(Menor) Un dato dañado pero con JSON válido deja el diagnóstico en blanco, también al recargar.** `public/diagnostico.js:347-355` solo comprueba que existan `step`, `answers` y `context`, no sus tipos.
   - `{"step":"length","answers":{},"context":{}}` (igual con `"__proto__"`): tarjeta vacía, error `reading 'section'`.
   - `{"step":4,...,"context":{"leadName":5}}`: `name.replace is not a function`.
   - `{"step":3,"answers":{"4":5},...}`: `val.replace is not a function`.
   - `{"step":0,"answers":{"4":5},...,"finished":true}`: `trim is not a function`.

   La página solo se recupera cerrando la pestaña o borrando el almacenamiento. La aplicación no escribe estos valores por sí sola: hace falta manipularlos o que cambie el formato en otra versión.
3. **(Menor, objetivo 8) axe `label-content-name-mismatch` sigue fallando** en los 2 logos a 390, 768 y 1440 (pasa a 901). `src/pages/index.astro:124` y `:383`: no hay espacio entre `</strong>` y `<small>`, y axe lee `KAIROSAUTOMATION · IA`. A la vista, el nombre accesible sí contiene el texto. Al insertar ese espacio en el navegador, las violaciones pasan a 0 (probado a 390 y 1440). La regla es experimental; en develop también fallaba.
4. **Observaciones, no bloquean.**
   - Sin JavaScript a 390 y 768 queda un hueco grande entre el menú y el titular (el `hero` sigue reservando sitio para la cabecera fija). El menú se usa bien.
   - Tras recargar en resultados se pierde el paso "Reservar mi cita" hasta pulsar otra vez el botón de WhatsApp.
   - Una respuesta que contenga literalmente `&amp;` o `&lt;` se restaura como `&` o `<` (`public/diagnostico.js:484-485`; ya pasaba al volver atrás, ahora también al recargar).
   - Nombre, correo y respuestas quedan en `sessionStorage` hasta cerrar la pestaña o pulsar "Repetir".
   - Ya existían, no son del cambio: en `diagnostico.html` axe marca `color-contrast #progressText` y `page-has-heading-one` (390 y 1440).

## Probado

Entorno: Linux 6.18.44, Node de `/opt/node24` (`.node-version` = 24), `pnpm install --frozen-lockfile && pnpm run build` correcto en la rama y en develop. `dist/` servido solo en 127.0.0.1. Playwright con Chromium, a 390x844, 768, 901 y 1440 (alto 900), movimiento reducido.

| Punto | Resultado |
| --- | --- |
| 1. Menú sin JS | 7 enlaces visibles sin botón en los 4 anchos; desborde horizontal 0; el enlace a Contacto navega y su título queda visible. Con JS: botón a 390 y 768, abre 7 enlaces y Escape cierra. |
| Aspecto con JS | Portada: 3305 a 3850 píxeles distintos, del mismo orden que comparar una versión consigo misma (3417 a 3950), por el canvas animado. Ocultando el canvas: **0** en los 4 anchos. Diagnóstico (primer paso): **0**. El `<style>` del noscript no se aplica con JS. |
| Botón de enviar | Visible con JS en los 4 anchos; oculto sin JS. |
| 3. Recarga | Recarga en los 21 pasos (selector, opción única, casillas, texto, contacto): 0 diferencias, en los 4 anchos. Resultados idénticos tras 2 recargas. Repetir y recargar: paso 1 vacío. |
| sessionStorage bloqueado | Acceso que lanza error y métodos que lanzan error: se llega a resultados y se repite, sin errores. |
| Datos corruptos | 15 casos: texto no JSON, `null`, número, cadena, `[]`, `{}` y paso fuera de rango arrancan de cero; fallos en el hallazgo 2. |
| 4. Recorte | 600 letras no se recorta; 601 sí, con `…`. 700 emojis: enlace de 19673 caracteres (no se probó en WhatsApp). |
| 5 y 6. Enter y Empresa | Enter y Espacio en Atrás retroceden; Enter en Siguiente y en un campo avanza. Empresa con espacios o vacía: `soy Prueba.`; ` Acme `: `de Acme.` |
| 7 y 8. Nombres | Selector: "¿En qué industria opera tu empresa?". Logos: "KAIROS AUTOMATION · IA — inicio" y "— volver al inicio". |
| Consola | Sin errores en el uso normal (se ignoran los `ERR_FAILED` de lo externo bloqueado). |

(La numeración de "Punto" sigue la del encargo: 1, 3, 4, 5, 6, 7, 8.)

## Solo leído, no probado

`diagnostico.html` sin JavaScript (solo se leyó su aviso en el navegador, sin capturas), el cálculo de puntajes, `wrangler.jsonc`, las fuentes e iconos externos (bloqueados), Safari, Firefox, móviles reales, lectores de pantalla y la publicación.
