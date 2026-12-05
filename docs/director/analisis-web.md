# Análisis de la web de Kairos (kairos-pagina-web)

Fecha del análisis: 2026-12-05 · Rama: `director/web-mejoras` (desde `main`; no existe `develop`).

**Cómo leer las marcas**
- **[V] = verificado**: lo comprobé leyendo el código del repo o con un cálculo propio.
- **[S] = supuesto o dato de segunda mano**: simulación mía, o dato que viene de un buscador y no de la página del proveedor.

> **Límite importante.** Desde este entorno no se pudo abrir ninguna web de la competencia (el DNS de sesión las bloquea: `getaddrinfo ENOTFOUND` en olaclick.com, neolo.com, siigo.com, capterra.*). Por eso la sección 3 se apoya en resúmenes del buscador y **todo lo que dice es [S]**. Tampoco corrí Lighthouse ni medí con un navegador real: la regla del día prohíbe correr pruebas mientras se trabaja, así que la sección 4 sale de leer el código. Todo lo que requiera medir queda marcado como pendiente.

---

## 1. Qué comunica hoy la web y a quién

**Qué dice** (portada `src/pages/index.astro`):

| Zona | Texto actual | Lectura |
|---|---|---|
| Título de pestaña | «KAIROS \| Lab de IA» [V] | No dice qué se vende ni para quién ni dónde. |
| H1 | «Deja de apagar incendios a las 11 de la noche.» [V] | Emocional y bueno como gancho, pero no nombra ningún negocio, producto ni resultado. |
| Subtítulo | «KAIROS es un lab de IA que convierte problemas de tu operación en soluciones.» [V] | Genérico: sirve igual para un banco o una panadería. |
| Etiqueta del hero | «Agencia de software · Consultoría · Laboratorio de IA» [V] | Tres etiquetas distintas: la web no decide qué es Kairos. |
| Botón principal | «Agendar un diagnóstico» → Cal.com (pestaña externa) [V] | Pide una reunión antes de que el visitante sepa qué es. |
| Sección «Soluciones» | «KAIROS Solution» (consultoría) + **KÁMIRA** e **IONDU** «En construcción» [V] | **Los productos que sí existen o están cerca (Kairos Restaurante en producción, Dental, Motor SRI) no aparecen en ninguna parte.** [V] |
| Caso de éxito | Cake Art (pastelería): «20+ horas recuperadas cada semana» [V que el texto existe] | La imagen del caso no respalda esa cifra: dice «+1 canal digital», «100% finanzas automatizadas», «+Eficiencia», «Tiempo real» y un testimonio [V]. De dónde sale «20+» no se ve en el repo. [S] |
| «Alcance» | «6 países con clientes · 14 procesos automatizados · <48 h primera respuesta» con etiqueta «Datos de ejemplo» [V] | Cifras de relleno. Un visitante que las lea sin la etiqueta creerá que son reales; con la etiqueta, desconfía de todo lo demás. [S] |
| Panel «Una sola pantalla» | Cifras como «128 tareas automáticas» con etiqueta «Datos de ejemplo» [V] | Ídem. |
| Precios | Ninguno [V] | |

**A quién le habla:** a «empresas» en general [V] (descripción meta: «ayuda a empresas a identificar y resolver procesos…»). Tono de agencia/consultoría que vende un diagnóstico a medida. [S]

**Desfase central.** [S] La estrategia declarada es vender micro-apps de cobro mensual (software genérico) sin depender de Gustavo; la web vende **servicios a medida** y esconde los productos. El activo más fuerte de Kairos hoy —un sistema que **ya funciona en un restaurante de Ecuador**— no se menciona. [V: ninguna aparición de «restaurante», «mesas», «caja» o «inventario» en `index.astro`]

---

## 2. Simulación: dueño de restaurante ecuatoriano que llega desde Google o Instagram

Todo este apartado es **[S]** (simulación mía, no una prueba con personas).

**Cómo llega.**
- *Instagram* (el perfil enlaza a la web, `@kairos.automation.lab` [V]): entra desde el móvil, con datos móviles, con paciencia de unos pocos segundos. Si la vista previa del enlace en WhatsApp o Instagram no tiene imagen ni título claro, ya partió con desventaja: **no hay `og:image`, ni `og:title`** [V].
- *Google*: busca algo como «sistema para restaurantes Ecuador» o «software de mesas y cocina». La web **no tiene ninguna página ni texto** que responda a eso [V], así que no es probable que aparezca. [S]

**Qué entiende en 10 segundos (móvil, 390 px).**
1. Ve el logo, un fondo oscuro y el titular «Deja de apagar incendios a las 11 de la noche». Se identifica con la frase (el dolor es real), **pero no sabe de qué negocio habla Kairos**.
2. Lee «lab de IA… problemas de tu operación». Piensa: «¿esto es para mí o para una empresa grande?». «IA» le suena a algo caro y lejano.
3. El único botón dice «Agendar un diagnóstico». No sabe qué es un diagnóstico ni si le va a costar.

**Dónde se pierde (en orden).**
1. **Segundo 3–5:** no aparece la palabra *restaurante* en ningún lado. No se reconoce. [V que no aparece]
2. **Primer scroll:** la sección «Qué es KAIROS» repite la promesa genérica y muestra cuatro capacidades de agencia (código, consultoría, IA, automatización). [V]
3. **Scroll largo:** hay una sección «Cómo lo hacemos» de **440 vh** (cuatro pantallas de scroll fijado para cuatro frases) [V: `.scrub { height: 440vh }`]. En móvil es un tramo largo sin nada que hacer.
4. **Si llega a «Soluciones»:** ve candados amarillos y «En construcción». Concluye que no hay nada que pueda usar hoy. [S]
5. **Si llega a «Caso de éxito»:** ve una pastelería. No es su rubro. [V]
6. **Contacto:** el formulario sí abre WhatsApp con el mensaje armado [V], que es lo correcto para Ecuador, pero está casi al final de una página muy larga. Un solo botón flotante de WhatsApp no existe [V].

**Qué debería poder responder en 10 segundos:** «Es un sistema para mi restaurante (mesas, cocina, caja, inventario), ya lo usa otro restaurante de Ecuador y puedo pedir una demo por WhatsApp.»

---

## 3. Comparación con la competencia

Fecha de consulta: **2026-12-05**. Método: búsqueda web. **Ninguna página fue abierta directamente** (bloqueo de red del entorno). Todo es **[S]**: son resúmenes del buscador de listados de terceros. Antes de citar cualquier cifra en público, abrir la URL y confirmar.

| Competidor | URL consultada (2026-12-05) | Lo que se pudo ver [S] | Lección para Kairos [S] |
|---|---|---|---|
| **OlaClick** (menú digital, chatbot, POS) | https://www.capterra.es/software/214306/olaclick · https://www.pickerexpress.com/en/partners-ecommerce/olaclick | Un revendedor lo lista a **US$19/mes** con Ecuador entre los países; Capterra marca «prueba gratuita»; 5,0/5 con solo 5 reseñas. | Precio visible y prueba gratis bajan la fricción. Kairos no muestra precio. |
| **Neolo — Menú QR Ecuador** | https://www.neolo.com/ecuador/menu-qr/ | Convierte la foto de un menú en menú digital con IA; QR permanente; cambios en tiempo real, sin app para el cliente. | Página **por país y por producto**: una sola promesa concreta. Kairos tiene una sola página genérica. |
| **Siigo POS Ecuador** | https://www.siigo.com/ec/sistema-punto-de-venta/ | POS para restaurantes con toma de pedidos, propinas y facturación automática; planes desde **US$292,80/año** (facturación electrónica con POS), sin IVA, según el buscador. | La facturación electrónica del SRI es argumento de venta principal. Kairos tiene Motor SRI y no lo muestra. |
| **SMILE** (software dental, LATAM) | https://www.capterra.es/software/1112409/SMILE | Nube; agenda, odontograma, cobros y facturación electrónica con SRI; **US$19 y US$23 al mes**. | Para Dental, el estándar de precio de entrada es ~US$20/mes y trae SRI incluido. Hay que posicionar Dental «próximamente» con esa vara. |
| **Aduanas (cotejo de expedientes)** | Contexto: https://www.gob.ec/senae/tramites/registro-declaracion-aduanera-importacion | La búsqueda **no encontró un software comparable** de gestión de expedientes. Solo aparece el proceso oficial (DAI transmitida por el agente de aduana en Ecuapass; el portal exige el navegador oficial SENAE Browser). | Posible nicho sin competidor visible; también advierte que Kamira debe convivir con Ecuapass, no reemplazarlo. |
| **Fogón, Nora, SmartMenú** | — | **No pude encontrarlos ni verificar que existan** como software para restaurantes en Ecuador (tres búsquedas). No invento datos. | **Pendiente de Gustavo:** pasar las URLs exactas para compararlos. |

**Patrones comunes que sí se repiten en lo que se pudo ver [S]:**
1. Una promesa por producto y por sector, no una promesa «de agencia».
2. Precio o «desde» visible, o prueba gratuita.
3. Facturación electrónica SRI mencionada como característica de primera línea.
4. Reseñas o cifras de terceros (Capterra, etc.).

**Qué tiene Kairos que ellos no muestran en lo visto [S]:** operación real con **impresión en cocina y barra** y **cierre de caja con reporte por correo**, e **inventario por receta**, ya funcionando en un restaurante. Eso es prueba, no promesa.

---

## 4. Fallas de velocidad, SEO, móvil y accesibilidad

### Velocidad (por lectura de código; sin medición real)
- **[V]** La portada importa 14 scripts en un solo bloque (`hero-3d`, `three-scenes`, `tubes-cursor`, `ripples`, `ascii-cube`, `liquid-glass`, `globe`, … ) y trae `three` + `cobe` + `threejs-components` como dependencias. La página puede tener más de una docena de canvas WebGL/2D (hero, orbe, morph, dos candados, barras, cubo ASCII, ondas, globo, cubo Rubik, teseracto, neón, tubos, ondas de cierre). [V que existen; el peso real en KB = **pendiente de medir** con el build final]
- **[V]** Ya hay mitigaciones: liberan contextos WebGL fuera de pantalla, desactivan 3D en pantallas ≤700 px, con `pointer: coarse` o con ≤4 núcleos (`hero-3d.js:18`, `three-scenes.js:12`), fuentes no bloqueantes y `webp` en la imagen del caso. Esto es trabajo bueno que se conserva.
- **[V]** `three` y el cursor de tubos se cargan con `import()` dinámico (`hero-3d.js`, `tubes-cursor.js`), no bloquean el primer pintado; el cursor solo corre con puntero fino. Corrección a mi sospecha inicial: no hay evidencia de que el móvil descargue three.js de más. Cuánto pesa el JS total en un teléfono = **pendiente de medir** con el `dist/` final.
- **[S]** El contenido del hero (`data-reveal`) se oculta con JS después de pintarse (la clase `motion-ready` se agrega al cargar el script), lo que puede producir un parpadeo del titular y retrasar el LCP.
- **[V]** `diagnostico.html` carga Font Awesome desde `cdnjs.cloudflare.com` y Google Fonts como hojas de estilo que bloquean el render.
- **[V]** No hay analítica de ningún tipo (`grep -r` de gtag/analytics/plausible/umami/fbq/clarity sin resultados en `src/` y `public/`): no se puede saber cuántos visitantes llegan ni cuántos tocan WhatsApp.

### SEO
- **[V]** `<title>` = «KAIROS | Lab de IA»: sin palabra clave, sin rubro, sin ubicación.
- **[V]** Faltan: `link rel="canonical"`, Open Graph y Twitter cards (`og:title/description/image`), `robots.txt`, `sitemap.xml`, datos estructurados (JSON-LD `Organization`/`SoftwareApplication`).
- **[V]** Es una sola URL con anclas (`#soluciones`, `#caso`…): Google no tiene páginas que posicionar para «software restaurante Ecuador».
- **[V]** La imagen social/logo principal no está enlazada como imagen de vista previa. Hay `Logo principal.png` (1536×1024, 41 KB) en `public/Documentos/` que se puede aprovechar.
- **[V]** `lang="es"` está bien; la descripción tiene longitud correcta pero es genérica.

### Móvil
- **[V]** Bloque de scroll fijado de 440 vh en `.scrub` (largo para una pantalla de teléfono).
- **[V]** `.brand-copy small` mide 8 px; `.sample-tag` 11 px; los textos de pie usan `--text-faint`.
- **[S]** Enlaces del pie de página de 14 px de alto sin relleno: objetivo táctil menor a 44 px (recomendación WCAG 2.5.5/AAA, 24 px en 2.5.8 AA).
- **[V]** No hay botón fijo de WhatsApp: en móvil, el contacto está al final. (Gran parte del tráfico viene de Instagram en celular. [S])
- **[V]** El menú móvil funciona (`aria-expanded`, cierra con Escape y al tocar un enlace).

### Accesibilidad
- **[V]** Bien: enlace «Saltar al contenido», `:focus-visible`, `lang`, etiquetas de formulario, mensajes de error con `role="alert"`, `prefers-reduced-motion` respetado, canvas decorativos con `aria-hidden`.
- **[V, calculado]** Contraste de `--text-faint` (#6f778b) sobre `--ink-950` (#090b12) = **4,39:1** (< 4,5:1 de WCAG AA para texto normal). Se usa en `.footer-legal` (12 px). El resto de colores calculados pasa: `--text-muted` 7,69:1; `--paper-muted` 6,72:1; texto oscuro sobre el botón degradado 5,47:1.
- **[V]** Los enlaces `target="_blank"` no avisan que abren en otra pestaña.
- **[S]** El panel y el chat de ejemplo usan `role="img"` con `aria-label`: un lector de pantalla no accede a su contenido (aceptable porque es decorativo y está marcado como ejemplo).

---

## 5. Las 5 mejoras principales (con «hecho =»)

Orden por impacto en «vender solo». Las tres primeras se construyen hoy (ver `web-mejoras.md`).

**1. Hero y sección de productos orientados al dueño de restaurante, con «Pide una demo» por WhatsApp.**
Reemplazar el mensaje genérico por: qué es (software para tu restaurante), qué hace (mesas, cocina y barra con impresión, caja con cierre, inventario por receta) y qué hacer (demo por WhatsApp). Una sección por producto: Restaurante (en producción), Dental (próximamente), Kamira, Motor SRI.
- **Hecho =** (a) en un móvil de 390×844, titular + una línea de qué hace + botón «Pide una demo» se ven **sin hacer scroll**; (b) hay cuatro tarjetas de producto, cada una con su botón de WhatsApp con mensaje prellenado distinto; (c) el build pasa. (d) *Pendiente de Gustavo:* mostrarla a 5 dueños de restaurante; **hecho si 4 de 5 dicen en 10 s para qué sirve**.

**2. Casos de éxito con el piloto de Restaurante (sin nombre) y página propia.**
- **Hecho =** (a) sección en la portada + página `/casos/restaurante/` con el título «Restaurante en Ecuador (piloto en producción)»; (b) ninguna cifra, cliente ni testimonio inventado: cada dato que falta dice «[por completar]»; (c) hay una nota visible en el código y en `web-mejoras.md` para que Gustavo ponga el nombre cuando el cliente lo autorice; (d) la página está en el sitemap.

**3. Arreglos básicos de móvil y SEO.**
- **Hecho =** (a) `<title>`/descripción con rubro y país; (b) canonical, Open Graph, Twitter card y JSON-LD; (c) `robots.txt` y `sitemap.xml` generados en el build; (d) botón flotante de WhatsApp en móvil; (e) el tramo fijado de 440 vh reducido en pantallas ≤700 px; (f) contraste de texto ≥ 4,5:1 en lo que hoy está en 4,39:1. (g) *Pendiente:* Lighthouse móvil ≥ 90 en SEO y accesibilidad (medir en Cloudflare después de desplegar).

**4. Una página por producto con precio «desde» y preguntas frecuentes (empezando por `/restaurante`).**
Para que Google y los anuncios de Instagram lleven a una página con una sola promesa, como hacen Neolo y Siigo [S].
- **Hecho =** la URL `/restaurante/` existe, tiene precio mensual real confirmado por Gustavo (hoy **[por completar]**), cinco preguntas frecuentes del rubro y aparece en el sitemap; Search Console la indexa.

**5. Medir y limpiar la credibilidad: analítica y retirar las cifras de ejemplo.**
Instalar una analítica ligera (sin cookies) con eventos «clic en WhatsApp» y «envío de formulario», y sustituir el bloque «6 países / 14 procesos» y el «20+ horas» sin respaldo por datos reales o quitarlos.
- **Hecho =** (a) se puede ver en un panel cuántas visitas y cuántos toques de WhatsApp hubo por semana; (b) no queda ninguna cifra con la etiqueta «Datos de ejemplo» ni una sin fuente en la portada.

---

## 6. Qué necesito de Gustavo (resumen)
1. URLs de Fogón, Nora y SmartMenú para compararlas de verdad.
2. Autorización del restaurante para usar su nombre, y 2–3 datos reales (antes/después del cierre de caja, mermas, etc.) o un testimonio.
3. Precio mensual de cada producto y estado de Kamira y Motor SRI.
4. Decisión sobre las cifras de ejemplo de «Alcance» y el «20+ horas» de Cake Art.
