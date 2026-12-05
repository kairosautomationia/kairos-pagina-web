# Mejoras de la web: qué cambió

Rama: `director/web-mejoras` (creada desde `main`; no existe `develop`). Fecha: 2026-12-05.
Análisis que lo originó: [`analisis-web.md`](./analisis-web.md). Aquí se construyeron las mejoras 1, 2 y 3.

## Qué cambió (en palabras simples)

1. **Portada que habla de restaurantes.** El titular sigue siendo el de siempre, ahora con el rubro: «Deja de apagar incendios en tu restaurante a las 11 de la noche.» Debajo dice qué hace (mesas, cocina y barra, caja, inventario por receta) y que ya funciona en un restaurante de Ecuador. El botón principal es **«Pide una demo por WhatsApp»** con el mensaje ya escrito. En un móvil de 390×844 el botón se ve sin hacer scroll (medido en una captura: queda a 544 px de 844).
2. **Sección «Productos»** justo después de la portada, con una tarjeta por producto y su botón de WhatsApp (cada uno con un mensaje distinto):
   - **KAIROS Restaurante** (En producción) — demo + enlace al caso.
   - **KAIROS Dental** (Próximamente) — «Avísame cuando esté listo».
   - **KÁMIRA** (aduanas, «En construcción», como ya decía la web) — demo.
   - **Motor SRI** — demo. Su estado queda como «[por completar]».
   - Debajo, una línea para consultoría a medida (el diagnóstico por Cal.com, que ya existía).
3. **Casos de éxito.** Tarjeta del caso **«Restaurante en Ecuador (piloto en producción)»** en la portada y una **página propia** `/casos/restaurante/` (datos del caso, qué hace el sistema, cómo recorre un pedido, resultados, llamado a la acción). El caso anterior de Cake Art se conservó debajo como «Otro cliente».
4. **Móvil y SEO básicos** (detalle abajo).

## Lo que NO se inventó (marcadores «[por completar]»)

Se muestran en amarillo en la web para que se vean:
- Precio mensual de KAIROS Restaurante.
- Funciones y precio de Dental; estado de Motor SRI.
- Resultados del caso: tiempo de cierre de caja, diferencias de inventario, errores de pedidos a cocina (antes → después).
- Testimonio y firma; ciudad y fecha de inicio; foto o captura real del sistema.

Lo único que se afirma del restaurante son los hechos que dio el equipo: mesas, cocina y barra con impresión, caja con cierre y reporte por correo, inventario por receta, en producción.

## NOTA PARA GUSTAVO: el nombre del restaurante

La web **no usa el nombre real**. Cuando el cliente lo autorice **por escrito**:
1. Abre `src/data/site.js`.
2. En `restaurantCase`, cambia `clientName: null` por `clientName: 'Nombre del restaurante'`.
3. La portada, la página `/casos/restaurante/`, el título de la pestaña y la dirección de la vista previa usarán el nombre solos.

Hay un comentario con esta misma nota en `src/data/site.js`, `src/pages/casos/restaurante.astro` y en la portada. No es visible para el público.

## Móvil, SEO y accesibilidad

| Arreglo | Dónde |
|---|---|
| Título y descripción con rubro y país («Software para restaurantes en Ecuador») | `src/pages/index.astro` |
| Open Graph, Twitter card, `lang`, `canonical`, datos estructurados `Organization` (JSON-LD) | `src/layouts/Base.astro` |
| `robots.txt` y `sitemap.xml` generados en el build | `src/pages/robots.txt.js`, `src/pages/sitemap.xml.js` |
| Botón flotante «Pide una demo» (solo ≤900 px); se esconde cuando ya hay otro botón de demo a la vista | `Base.astro`, `global.css` |
| El bloque fijado «Cómo lo hacemos» pasa de 440 vh a 260 vh en teléfono | `global.css` |
| El titular de la portada ya no se oculta y reaparece con JavaScript (se quitó `data-reveal` del hero) | `index.astro` |
| Logo 3D más tenue en teléfono para que no tape el texto | `global.css` |
| Contraste del texto tenue de 4,39:1 a 5,6:1 (WCAG AA pide 4,5:1) | `global.css` |
| Texto «AUTOMATION · IA» de 8 px a 10 px; etiquetas de 11 px a 12 px; enlaces del pie con 44 px de alto en móvil | `global.css` |
| Los botones que abren otra pestaña avisan a los lectores de pantalla | `index.astro`, `Base.astro` |
| Encabezado, pie y menú compartidos por todas las páginas (antes estaban dentro de la portada) | `Base.astro` |

## Archivos

Nuevos: `src/data/site.js`, `src/layouts/Base.astro`, `src/pages/casos/restaurante.astro`, `src/pages/robots.txt.js`, `src/pages/sitemap.xml.js`, `docs/director/analisis-web.md`, este archivo.
Modificados: `src/pages/index.astro` (hero, productos, casos, orden de secciones, uso del layout), `src/styles/global.css` (estilos añadidos al final del archivo).
No se tocó: scripts 3D, `public/diagnostico.*`, `wrangler.jsonc`, `package.json`.

## Cómo verlo

```sh
pnpm install
pnpm run dev        # http://localhost:4321/  y  /casos/restaurante/
```

Para ver el SEO completo (canonical, og:url, og:image, sitemap con URLs) hay que dar el dominio en el build:

```sh
PUBLIC_SITE_URL=https://tu-dominio.com pnpm run build
```

En Cloudflare Workers Builds, agregar la variable `PUBLIC_SITE_URL` en las variables de build. **Sin ella, esas etiquetas no se generan** (el sitemap sale vacío); se hizo así a propósito para no publicar un dominio inventado.

## Resultado del build

- Comando: `pnpm install --frozen-lockfile` y luego `pnpm run build` (`astro build`), **una sola vez**.
- Resultado: **exitoso** (código 0). 2 páginas (`/` y `/casos/restaurante/`) + `robots.txt` + `sitemap.xml`, en ~0,9 s.
- Aviso del build (ya existía por three.js, no es un error): algunos chunks pasan de 500 kB (`tubes1.min` 761 kB, `three.module` 743 kB sin comprimir). Ambos se cargan bajo demanda; no se modificaron los scripts 3D.
- **Honestidad sobre el orden:** después de ese build corregí tres detalles visuales vistos en las capturas (margen de los `h4`, logo 3D que tapaba el texto en teléfono, botón flotante que tapaba otros botones). Son cambios solo de CSS y de un script pequeño en `Base.astro`. Los revisé con el servidor de desarrollo (sin errores de consola y con el comportamiento esperado), pero **no volví a correr el build**, siguiendo la regla de correrlo una sola vez. El siguiente build (el de Cloudflare) los valida.
- Capturas hechas con Chromium a 390×844 y 1366×800: sin desbordamiento horizontal en la portada ni en la página del caso.
- No se midió Lighthouse ni tiempos reales de carga (pendiente).

## Pendiente

**Datos que solo Gustavo puede dar**
1. Dominio público para `PUBLIC_SITE_URL` (activa canonical, vista previa, sitemap).
2. Autorización del restaurante para usar su nombre; cifras reales antes/después y un testimonio; una foto o captura real.
3. Precio mensual de Restaurante; funciones y precio de Dental; estado real de KÁMIRA y de Motor SRI.
4. URLs de Fogón, Nora y SmartMenú para completar la comparación (no se pudieron encontrar ni abrir).

**Decisiones**
5. La portada aún tiene cifras que **no están respaldadas**: «20+ horas recuperadas cada semana» (caso Cake Art) y el bloque «6 países / 14 procesos / <48 h» marcado «Datos de ejemplo». No las toqué porque son contenido del dueño; recomiendo reemplazarlas por datos reales o quitarlas (mejora 5 del análisis).
6. «IONDU» quedó como una línea de texto («En construcción: IONDU»); antes era una tarjeta con candado 3D.

**Siguientes mejoras (del análisis)**
7. Página `/restaurante/` con precio «desde» y preguntas frecuentes (mejora 4).
8. Analítica sin cookies con eventos «clic en WhatsApp» (mejora 5).
9. Imagen de vista previa 1200×630 propia: hoy se usa `Logo principal.png`, que tiene fondo transparente y puede verse mal al compartir.
10. Medir con Lighthouse móvil en el sitio desplegado.

**Notas técnicas**
- El número de WhatsApp y el enlace de Cal.com ahora viven en `src/data/site.js` (antes estaban dentro de `index.astro`).
- `README.md` dice `npm`, pero el repo usa `pnpm`; no lo cambié.
- Los archivos `.astro/` están versionados y cambian solos al correr astro; no los incluí en los commits.
