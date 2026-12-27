# Integración a main, 27 de diciembre de 2026

Se pasó a `main` la rama `ia/web-simulaciones`, así que se publica en la web real.

## Qué cambia para el visitante
- **Diagnóstico:** ya no promete un correo ni dice "enviado". El resultado sale en pantalla y la persona puede mandarlo por WhatsApp (ella pulsa enviar). Si WhatsApp no se abre, hay un enlace de respaldo y el correo.
- **Contacto:** WhatsApp en el inicio y en el menú; número y correo escritos en la sección Contacto. El formulario abre WhatsApp con el mensaje listo.
- **Cifras quitadas:** 6 países, 14 procesos, "<48 h", el panel con datos de ejemplo (128, 3, 21, "Factura 1042"), el chat de ejemplo y los "20+ / 24/7 / 100%" de "Lo que buscamos".
- **Diseño:** más sobrio. Se quitaron el globo y casi todas las animaciones; queda el logo 3D del inicio.
- **Textos:** trato de "tú" y lista de tareas que un cliente puede traer.
- **Celular:** arreglos en menú, teclado y formularios.

## Qué falta de tu parte
**Urgente. Esto sigue publicado y no lo pude verificar:**
1. Caso Cake Art: "20+ horas recuperadas cada semana". Está en el sitio desde su primera versión, pero no hay prueba guardada.
2. La imagen del caso muestra un testimonio con nombre y foto, 5 estrellas, "+1", "100% finanzas automatizadas", "Tiempo real" y "Cliente verificado". Confirma que Cake Art lo autorizó y que es cierto.
   Si algo no se puede demostrar, pide que se quite (está en `src/pages/index.astro`, sección `caso`).

**Además:**
3. Revisa si alguien esperaba un diagnóstico "enviado" que nunca llegó (la web anterior lo decía sin enviar nada).
4. Comprueba que respondan el WhatsApp +593 99 873 0180, el correo, el enlace de reservas (cal.com) y las redes. No se probaron.
5. ¿Es cierto "trabajamos con equipos en Ecuador y Latinoamérica"?
6. Precio o "desde", y si el diagnóstico es gratis.
7. Quiénes están detrás de KAIROS, qué son KÁMIRA e IONDU, y una política de privacidad revisada.
8. El dominio definitivo, para Google y las vistas al compartir.

## Qué se comprobó
- Instala y compila.
- En un navegador automático: portada a 320, 375, 667, 901, 1024 y 1440 px de ancho, menú en celular, formulario de contacto y diagnóstico completo, sin errores de JavaScript. No se envió ningún mensaje.
- Otra IA revisó la rama por separado. Encontró las cifras de ejemplo y varios fallos menores, que se corrigieron.
- No se probó en un teléfono real, ni con lector de pantalla, ni la publicación en Cloudflare.

Pendiente menor: con respuestas muy largas, el enlace de WhatsApp del diagnóstico queda muy largo y no se sabe si WhatsApp lo acepta entero.

## Ramas
Las ramas `director/*` no se tocaron. También cambian la portada y **van a chocar** con esta versión si se quieren mezclar después.

La carpeta `docs/simulaciones/` es el registro anterior. Donde dice que ya no había cifras de ejemplo, todavía quedaban; se quitaron en esta integración.

## Cómo volver atrás
Lo más rápido: en Cloudflare, en el Worker `kairos-pagina-web`, volver a la versión anterior desde "Deployments".

Para deshacerlo en el código:
```sh
git checkout main
git pull
git log --merges -1        # copia el código de la mezcla "Integra ia/web-simulaciones"
git revert -m 1 CODIGO
git push
```
La versión anterior de `main` es el commit `616eda3`.
