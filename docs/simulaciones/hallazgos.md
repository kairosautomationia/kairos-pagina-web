# Hallazgos (simulaciones, sitio en `main` antes de los cambios)

"Verificado" = comprobado en código, captura o medición. "Opinión" = juicio de la persona simulada. Gravedad: alta / media / baja. Esfuerzo: S (horas), M (un día o dos), L (más, o depende de datos del dueño). Estado: ver `backlog.md`.

| ID | Persona | Problema | Evidencia | Gravedad | Esfuerzo | Estado |
|---|---|---|---|---|---|---|
| H01 | P01-P06, P08-P11 | Cifras marcadas "Datos de ejemplo" publicadas: 6 países, 14 procesos, <48 h | Verificado: `index.astro`, sección Alcance | Alta | S | Hecho |
| H02 | P01-P04, P06, P07, P11 | El diagnóstico promete enviar el reporte por correo y no se envía nada | Verificado: `diagnostico.js` sin envío | Alta | S | Hecho (texto) |
| H03 | P01-P04, P06, P07, P11 | Dice "Diagnóstico enviado" sin haber enviado; el bloque se veía incluso sin tocar nada | Verificado: `.diag-cta-step2{display:flex}` anulaba `hidden` | Alta | S | Hecho |
| H04 | P01-P08, P10, P11 | No hay precio ni se dice si el diagnóstico es gratis | Verificado: ningún texto lo dice | Alta | S | **Falta dato del dueño** |
| H05 | P02-P06, P09-P11 | No se sabe quién está detrás: sin nombres, fotos, RUC; correo Gmail | Verificado | Alta | M | **Falta dato del dueño** |
| H06 | P01, P02, P04, P06, P10 | Nada habla de restaurante, bodega, tienda o quien trabaja solo | Verificado por búsqueda de texto | Alta | M | Hecho en parte |
| H07 | P01, P02, P05-P07, P09 | Caso Cake Art sin línea base, plazo ni método; las cifras están dentro de una imagen ilegible en celular | Verificado (captura) | Alta | M | Hecho en parte |
| H08 | P02, P03, P05, P06, P07, P10 | "20+ horas" es a la vez meta general y resultado del caso | Verificado | Alta | S | **Falta confirmar** |
| H09 | P03, P06, P07, P11 | Se piden datos sin aviso de privacidad (LOPDP) | Verificado: no existe página ni texto legal | Alta | M | Hecho en parte |
| H10 | P01, P02, P04, P07, P10 | En celular los números 01-04 tapaban el texto de los pasos | Verificado (captura) | Alta | S | Hecho |
| H11 | P01, P08 | El logo 3D cae sobre el titular en celular | Verificado (captura) | Alta | S | Hecho |
| H12 | P08 | Diagnóstico en blanco más de 20 s si Google Fonts o el CDN de iconos no responden | Verificado (simulación de red) | Alta | S | Hecho |
| H13 | P11 | El teclado pierde el foco en cada paso del diagnóstico | Verificado | Alta | M | Hecho |
| H14 | P01-P06, P10 | El diagnóstico es largo (21 pasos), con palabras de gerente, y no avisa antes | Verificado | Alta | M | Hecho en parte (avisa) |
| H15 | P04 | El diagnóstico no sirve a quien trabaja solo (comité, equipo, pilotos) | Verificado | Alta | M | Pendiente |
| H16 | P01, P02, P05, P08, P10 | Demasiado adorno antes de lo útil; 17 pantallas en escritorio | Verificado (altura 14.205 px); la molestia es opinión | Media | M | Hecho |
| H17 | P01, P02, P05-P07 | Mezcla "tú" y "usted" | Verificado | Media | S | Hecho |
| H18 | P10, P01 | Jerga: "lab de IA", "sistematizar", "modelo de datos" | Opinión | Media | S | Hecho en parte |
| H19 | P09, P10 | WhatsApp y correo poco visibles; la dirección de correo no se leía | Verificado | Media | S | Hecho |
| H20 | P05, P07, P09 | KÁMIRA e IONDU: candado y "En construcción" sin explicar qué son | Verificado | Media | S | Hecho en parte (sin candado) |
| H21 | P10, P11 | Letra de 8 a 11 px y pie con contraste 4,39:1 | Verificado (medido) | Media | S | Hecho en parte |
| H22 | P11 | Casillas del formulario casi invisibles; errores no ligados a su campo | Verificado (1,24:1) | Media | S | Hecho |
| H23 | P11 | Menú móvil: el foco se va detrás; Escape no lo devuelve | Verificado | Media | S | Hecho |
| H24 | P11 | Correo mal escrito: el botón queda apagado sin explicar | Verificado | Media | S | Hecho |
| H25 | P07 | SEO: sin Open Graph, robots.txt ni sitemap; título sin país ni servicio | Verificado | Media | S | Hecho en parte (falta dominio) |
| H26 | P07, P08 | JavaScript pesado solo para adorno (tubos 760 KB, three 740 KB sin comprimir) | Verificado | Media | M | Hecho en parte |
| H27 | P08, P11 | El globo se ve como círculo negro | Visto solo con 3D por software; no confirmado en equipo real | Media | S | Quitado junto con H01 |
| H28 | P03 | El puntaje cuenta palabras en preguntas abiertas y no lo dice | Verificado: `scoreFreeText` | Media | S | Hecho (se avisa) |
| H29 | P03 | "24/7" y "<48 h" como primera respuesta se confunden | Verificado | Baja | S | Hecho (se quitó <48 h) |
| H30 | P08 | El diagnóstico no guarda avance si se cierra la pestaña | Verificado | Media | S | Pendiente |
| H31 | P08 | Los iconos son 64% del peso del diagnóstico | Medido: 175 de 275 KB | Media | M | Pendiente |
| H32 | P09 | No hay vía para quien no es cliente (pasantías, alianzas) | Verificado | Baja | S | Descartado |
| H33 | P01, P04 | "1 personas" en el resultado | Verificado | Baja | S | Hecho |
