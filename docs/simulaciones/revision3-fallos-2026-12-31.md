VEREDICTO: LIMPIA

# Tercera revisión independiente (`git diff a76ab3c..2c32851`)

El hallazgo 2 (datos guardados dañados traban un paso) queda **resuelto**: ningún tipo equivocado traba un paso. No se descartó ningún progreso legítimo en lo probado. No se cambió código ni se envió nada: `window.open` interceptado, peticiones externas bloqueadas y datos inventados.

## Probado

Linux 6.18.44-fc-v5796, Node 22.24.0, `pnpm install --frozen-lockfile && pnpm run build` correcto, `dist/` servido solo en 127.0.0.1, Playwright con Chromium y movimiento reducido.

| Prueba | Cifras |
| --- | --- |
| Datos dañados: casos de la tabla anterior, `step` y contenedores raros, JSON ilegible | 29 casos |
| Datos dañados: 17 respuestas y 5 campos de contexto × 24 valores raros, sin terminar (paso 1) y terminado (paso 21) | 1056 casos |
| Total: recarga y recorrido de los 21 pasos hasta resultados (o resultados directos) | **1085 de 1085 bien**, 0 errores |
| Recarga legítima en los 21 pasos: sin responder, respondido, atrás y adelante, opciones, casillas todas desmarcadas y todas marcadas, texto vacío y solo espacios, contacto a medias; resultados 2 veces; tras Repetir | 184 comparaciones, 0 pérdidas de progreso |
| Repetir | Vuelve al paso 1 sin marcas y el recorrido completo vuelve a llegar a resultados |
| `sessionStorage` bloqueado (acceso que lanza y métodos que lanzan) | 21 pasos, Repetir y recarga: 0 errores |
| Consola en el recorrido legítimo | 0 errores |

Tras Repetir y recargar, lo único que cambia es el enlace oculto de WhatsApp (queda el anterior hasta recargar; no se ve).

## Observaciones (no bloquean)

1. **Valores aceptados que la app no escribe.** En la pregunta 13 pasan `"3"`, `true`, `[1]`, `["1"]`, `[[1]]` y `[3]`, porque `value - 1` los convierte a número. No traban: "Siguiente" queda activo sin ninguna opción marcada. En los campos de contexto pasa cualquier texto, aunque no sea una opción. Arreglo posible: exigir `Number.isInteger(value)` en `scale5`.
2. **Carácter Unicode incompleto.** Con `answers {"4":"\ud800"}` puesto a mano, "Ver mi diagnóstico" falla (`URI malformed`) y recargar no lo arregla; debería salirse volviendo a la pregunta 4 y reescribiendo (deducido del código, no probado). El tipo es correcto, así que la validación no lo cubre. `encodeURIComponent` ya estaba en `develop`.
3. **Entidades HTML escritas literalmente.** Si alguien escribe `&amp;` en una respuesta abierta, al recargar o volver atrás el cuadro muestra `&`. Lo guardado no cambia mientras no se edite. El escape (solo `<`) ya estaba en `develop` y no es parte de este diff.

## Solo leído, no probado

`diagnostico.html`, cálculo de puntajes (solo ejecutado, sin verificar cifras) y las líneas de escape y `encodeURIComponent` de `develop` (por búsqueda de texto, sin ejecutarlo). No se probó Safari, Firefox, móviles reales, lectores de pantalla ni publicación.
