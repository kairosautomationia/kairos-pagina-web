# Resumen (27 de diciembre de 2026)

## Qué hice
- 11 personas **simuladas** (subagentes de IA, no clientes reales) revisaron la web.
- Guardé lo que encontraron en `personas.md`, `hallazgos.md` y `backlog.md`.
- Construí las mejoras en la rama `ia/web-simulaciones`. **No la mezclé a `main`**, así que la web publicada sigue igual.

## Lo más urgente (hoy está así en la web publicada)
1. Se muestran "6 países con clientes, 14 procesos, <48 h" con la etiqueta "Datos de ejemplo".
2. El diagnóstico promete enviar el reporte por correo y no envía nada.
3. El diagnóstico dice "Diagnóstico enviado" aunque la persona no haya enviado nada. **Ojo: pueden estar esperando diagnósticos que nunca llegaron.**

Los tres están corregidos en la rama.

## Qué más cambió
- Diseño más sobrio: quité casi todas las animaciones y el globo (aquí se veía negro; no lo probé en un equipo real). Dejé el logo 3D del inicio. **Es un cambio grande: míralo antes de aprobar.**
- Trato de "tú" en la portada, textos más simples y una lista de tareas que un visitante puede traer.
- WhatsApp en el inicio y en el menú; número y correo escritos en Contacto.
- Arreglos en celular, teclado, formulario y carga del diagnóstico.

## Qué comprobé
- La web compila.
- 17 pruebas en un navegador automático pasaron, sin errores de JavaScript. No se envió ningún mensaje ni formulario real.
- La portada es más corta: de 14.205 a 10.847 píxeles en escritorio, y de 15.693 a 12.775 en celular.
- Lo que se descarga al entrar casi no bajó (281 a 268 KB en una prueba con red lenta, sobre una versión intermedia). Lo que más pesa es el logo 3D.

**No probé** en un teléfono real, con lector de pantalla ni con Lighthouse. No revisé los enlaces a redes sociales.

## Lo que necesito de ti
1. ¿Cuánto cuesta, o desde cuánto? ¿El diagnóstico es gratis?
2. ¿Quién está detrás de KAIROS? (nombres, fotos, RUC)
3. ¿Puedes demostrar las "20+ horas" de Cake Art? ¿Autorizó la frase, la foto y el sello "Cliente verificado"?
4. ¿Es cierto "trabajamos con equipos en Ecuador y Latinoamérica"? ¿Y la respuesta "24/7"?
5. Qué son KÁMIRA e IONDU, en una línea.
6. Una política de privacidad revisada por alguien de leyes.
7. La dirección web definitiva (para que Google y las vistas al compartir funcionen bien).

## Antes de mezclar
Hay dos ramas anteriores sin mezclar, `director/web-mejoras` y `director/web-productos`, que también cambian la portada (productos, caso de restaurante, SEO). **Van a chocar con esta.** Decide cuál es la base antes de mezclar. No usé nada de ellas.

## Cómo verla
```sh
git checkout ia/web-simulaciones
pnpm install
pnpm run dev
```
