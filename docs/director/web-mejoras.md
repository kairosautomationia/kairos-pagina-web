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

## Datos del caso pendientes

En la página del caso quedan espacios marcados para resultados reales: tiempo de cierre de caja, diferencias de inventario y errores de pedidos a cocina. No se publican cifras, testimonio, nombre ni ciudad sin mediciones y autorización.

Lo único que se afirma del negocio son los hechos confirmados: es una panadería-cafetería con servicio de mesa en Ecuador; usa mesas, impresión en cocina y barra, caja con cierre y reporte por correo, e inventario por receta.

## Nota del caso

El caso permanece anónimo: no añadir nombre, ciudad, cifras ni testimonio sin autorización del cliente.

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

## Tanda 2: que la web venda cada producto sola

Fecha: 2026-12-05 · Rama: `director/web-productos`.

### Hecho

- Hay una ficha propia para cada producto: `/productos/restaurante/`, `/productos/dental/`, `/productos/kamira/` y `/productos/motor-sri/`.
- Cada ficha explica el problema, a quién sirve, el flujo en tres pasos, lo que incluye, preguntas frecuentes y límites explícitos. No se muestran precios.
- Las fichas usan el layout existente, metadatos específicos, canonical/Open Graph heredados del layout, datos estructurados de software y llamadas a WhatsApp con mensaje por producto.
- La portada enlaza cada producto a su ficha. El menú compartido tiene un desplegable con acceso a las cuatro.
- Sitemap actualizado con las cuatro fichas.
- La página de caso usa el término «panadería-cafetería con servicio de mesa en Ecuador». Se añadió `CaseStudy.astro` como plantilla reutilizable. No se muestra nombre, ciudad, cifras ni testimonio del cliente. En el componente hay una nota para completar resultados solo con mediciones reales y autorización.
- Los límites publicados incluyen: Kamira no transmite DAI ni se conecta con ECUAPASS; el Motor SRI no garantiza autorización del SRI; el alcance no confirmado de cada producto se indica como tal.

### Verificación

- Build: `corepack pnpm@12.3.4 run build`, exitoso; Astro generó la portada, el caso y las cuatro fichas. Se conserva el aviso de chunks grandes de Three.js.
- `git diff --check`: sin errores. El sitemap compilado queda sin URLs absolutas mientras no se defina `PUBLIC_SITE_URL`.
- No se hizo despliegue ni push.

### Pendiente

- Confirmar disponibilidad y condiciones comerciales antes de publicar precios o disponibilidad por producto.
- Añadir resultados del caso únicamente cuando existan mediciones reales y autorización del cliente. El nombre y la ciudad se mantienen fuera del caso.
- Verificar las rutas y navegación en un navegador y medir SEO después del despliegue; no se ejecutó esa revisión en esta tanda.

**Notas técnicas**
- El número de WhatsApp y el enlace de Cal.com ahora viven en `src/data/site.js` (antes estaban dentro de `index.astro`).
- `README.md` dice `npm`, pero el repo usa `pnpm`; no lo cambié.
- Los archivos `.astro/` están versionados y cambian solos al correr astro; no los incluí en los commits.
