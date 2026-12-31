VEREDICTO: NO LIMPIA

# Segunda revisión independiente (`git diff d96d9c8..3bb0981`)

No se cambió código. No se envió nada: `window.open` interceptado, peticiones externas bloqueadas y datos inventados.

| Hallazgo | Estado |
| --- | --- |
| 1. Recorte por carácter visible | **Resuelto** (ver observación de tamaño). |
| 2. Datos guardados dañados | **Resuelto solo en parte.** |
| 3. axe `label-content-name-mismatch` en los logos | **Resuelto**, sin cambio visual. |

## Lo que falta: hallazgo 2

El `try` de `init` (`public/diagnostico.js:927-933`) solo cubre el paso que se pinta al cargar. Si el valor dañado es de un paso posterior, la carga funciona y el error salta al llegar allí: el usuario queda atascado y **recargar no lo arregla**. Son los mismos tipos de dato del hallazgo original, guardados con `step: 0` y sin terminar:

| Dato guardado | Se atasca en | Error |
| --- | --- | --- |
| `answers {"4":5}` | paso 3 | `val.replace is not a function` |
| `context {"leadName":5}` o `{"leadEmail":5}` | paso 4 | `name.replace` / `email.replace` |
| `answers {"7":5}` | paso 7 | `savedArr.indexOf is not a function` |
| `answers {"11":{}}` | paso 11 | `val.replace is not a function` |
| `answers "x"` | paso 4 | `Cannot create property '4' on string` |
| `context "x"` | paso 1 | `Cannot create property 'relacion' on string` |

Además, `{"step":20,"answers":{"4":{}}}` falla al pulsar "Ver mi diagnóstico" (`trim is not a function`); ese caso sí se recupera al recargar.

Gravedad baja: la aplicación no escribe estos valores sola; hace falta manipularlos o cambiar el formato en otra versión. Posible arreglo: validar en `loadProgress` que `answers` y `context` sean objetos y que cada valor tenga el tipo esperado; si no, descartar todo.

Sí quedaron bien (9 casos): `step "length"` y `"__proto__"`, `leadName 5` en el paso 4, `answers {"4":5}` en el paso 3 y terminado, `answers {"7":5}` y `leadName 5` terminados, y los dos de `step` no entero vuelven al paso 1 y llegan a resultados.

## Observación (no bloquea): tamaño del enlace

El límite es ahora de 600 caracteres visibles, no de bytes. Enlace de WhatsApp medido: 600 banderas, 19 734; 700 familias, 37 743; una `e` con 5000 tildes combinadas no se recorta (35 335). No se probó en WhatsApp.

## Probado

Linux 6.18.44-fc-v5796, Node 24.24.0, `pnpm install --frozen-lockfile && pnpm run build` correcto en la rama y en `origin/develop` (6ab40c1). `dist/` servido solo en 127.0.0.1. Playwright con Chromium, movimiento reducido.

| Prueba | Cifras |
| --- | --- |
| Recorte con `Intl.Segmenter` | 15 casos, 0 diferencias: bandera, tono, familia, tilde combinada y emoji en las posiciones 599 y 600; 600 exactas no se recorta, 601 sí. |
| Recorte sin `Intl.Segmenter` | No falla; corta por punto de código como antes (parte banderas y familias, esperado). |
| Recarga | 390, 768, 901 y 1440: 21 pasos, 0 diferencias; resultados idénticos tras 2 recargas; 0 errores. |
| Repetir y recargar | Paso 1 sin marcas, en los 4 anchos. |
| `sessionStorage` bloqueado | Acceso que lanza y métodos que lanzan: resultados, Repetir y resultados otra vez; 0 errores. |
| Menú sin JS | 4 anchos: 7 enlaces visibles, sin botón, desborde 0, enlace a Contacto navega, botón de enviar oculto. |
| Menú con JS | 390 y 768: abre 7 enlaces y Escape cierra. |
| Píxeles contra develop (con JS, canvas oculto) | Página completa: **0** distintos en los 4 anchos; capturas de los 2 logos idénticas. |
| axe `label-content-name-mismatch` | 0 violaciones y 2 elementos que pasan, en los 4 anchos. |
| Consola en la portada | 0 errores. |

## Solo leído, no probado

Cálculo de puntajes, `diagnostico.html` sin JavaScript, fuentes e iconos externos (bloqueados), Safari, Firefox, móviles reales, lectores de pantalla y publicación. No se repitió el resto de reglas de axe.
