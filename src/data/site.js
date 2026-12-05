// Datos compartidos de la web. Si cambia el número o los enlaces, se actualizan aquí.

export const whatsappNumber = '593998730180'
export const bookingUrl = 'https://cal.com/kairos-buppna/kairos-lab-de-ia'

// Dominio público de la web, sin "/" al final. Se define en el build con la variable PUBLIC_SITE_URL
// (por ejemplo https://tudominio.com). Sin ella no se generan canonical, og:url ni sitemap con rutas absolutas.
export const siteUrl = String(import.meta.env.PUBLIC_SITE_URL || '').replace(/\/+$/, '')

export const waLink = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`

export const channels = [
  { label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}` },
  { label: 'Instagram', href: 'https://www.instagram.com/kairos.automation.lab' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kairos%E2%94%82automation-ia/posts/?feedView=all' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@kairos.ia.lab?is_from_webapp=1&sender_device=pc' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61587941937125&locale=es_LA' },
  { label: 'Correo', href: 'mailto:kairosautomation.ia@gmail.com' },
]

// ───────────────────────────────────────────────────────────────────────────────
// CASO DE ÉXITO: RESTAURANTE
// El caso se mantiene anónimo. No añadir nombre, ciudad ni resultados sin autorización del cliente.
export const restaurantCase = {
  displayName: 'Panadería-cafetería con servicio de mesa en Ecuador',
}

// Lo que el sistema hace hoy en el restaurante (hechos confirmados por el equipo).
export const restaurantModules = [
  { icon: 'list', title: 'Mesas', text: 'El mesero toma el pedido por mesa y queda registrado en el sistema.' },
  { icon: 'workflow', title: 'Cocina y barra con impresión', text: 'Cada pedido sale impreso en su estación: la cocina recibe lo suyo y la barra lo suyo.' },
  { icon: 'gauge', title: 'Caja con cierre auditable', text: 'La caja se cierra desde el sistema y el reporte llega al correo del dueño.' },
  { icon: 'search', title: 'Inventario por receta', text: 'Cada plato está ligado a su receta, así el inventario se controla por ingredientes.' },
]

export const products = [
  {
    id: 'restaurante',
    name: 'KAIROS Restaurante',
    audience: 'Para restaurantes',
    status: { label: 'En producción', kind: 'active' },
    summary: 'Mesas, cocina y barra, caja e inventario en un solo sistema. Ya funciona en un restaurante de Ecuador.',
    points: ['Mesas y pedidos', 'Cocina y barra con impresión', 'Caja con cierre auditable y reporte por correo', 'Inventario por receta'],
    cta: 'Pide una demo',
    message: 'Hola KAIROS, quiero una demo de KAIROS Restaurante. Mi restaurante se llama: ',
    secondary: { label: 'Ver el caso de éxito', href: '/casos/restaurante/' },
    page: '/productos/restaurante/',
    featured: true,
  },
  {
    id: 'dental',
    name: 'KAIROS Dental',
    audience: 'Para consultorios y clínicas dentales',
    status: { label: 'Próximamente', kind: 'soon' },
    summary: 'Agenda, pacientes, odontograma, presupuestos con enlace e importación desde Excel.',
    points: [],
    cta: 'Avísame cuando esté listo',
    message: 'Hola KAIROS, quiero que me avisen cuando KAIROS Dental esté listo. Mi consultorio o clínica: ',
    page: '/productos/dental/',
  },
  {
    id: 'kamira',
    name: 'KÁMIRA',
    audience: 'Para agentes de aduana y comercio exterior',
    status: { label: 'En construcción', kind: 'building' },
    summary: 'Compara factura, packing list, BL y orden, con alertas que muestran evidencia.',
    points: ['Comparación documental', 'Alertas con evidencia', 'Checklist con fuente'],
    cta: 'Pide una demo',
    message: 'Hola KAIROS, quiero una demo de KÁMIRA (aduanas). Mi empresa: ',
    page: '/productos/kamira/',
  },
  {
    id: 'motor-sri',
    name: 'Motor SRI',
    audience: 'Para desarrolladores que integran facturación electrónica',
    status: { label: 'Consulta disponibilidad', kind: 'building' },
    summary: 'API de facturación electrónica con un validador previo que explica posibles motivos de rechazo.',
    points: ['API para desarrolladores', 'Validador previo', 'Explicación de posibles rechazos'],
    cta: 'Pide una demo',
    message: 'Hola KAIROS, quiero una demo de Motor SRI (facturación electrónica). Mi negocio: ',
    page: '/productos/motor-sri/',
  },
]
