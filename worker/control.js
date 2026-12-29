// Lectura de KAIROS Control (kairos-intel, docs/CONTROL-API.md). La web no tiene empresas ni usuarios: solo dice que está en pie.
// Apagada sin el secreto CONTROL_API_KEY_SHA256 (SHA-256 en hexadecimal de la clave); el resto del sitio son archivos estáticos.
const respuestas = {
  '/control/v1/health': () => ({ status: 'ok' }),
  '/control/v1/usage': () => ({ period: new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 7), metrics: [] }), // mes en Ecuador (UTC-5)
  '/control/v1/companies': () => ({ companies: [] }),
}

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')
const sha256 = async (texto) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)))

export default {
  async fetch(request, env) {
    const ruta = respuestas[new URL(request.url).pathname]
    const esperado = (env.CONTROL_API_KEY_SHA256 ?? '').trim().toLowerCase()
    if (request.method !== 'GET' || !ruta || !/^[0-9a-f]{64}$/.test(esperado)) return env.ASSETS.fetch(request)
    const [tipo, clave] = (request.headers.get('Authorization') ?? '').split(' ')
    // Se comparan hashes, no la clave: el tiempo de la comparación no la delata.
    if (tipo !== 'Bearer' || !clave || (await sha256(clave)) !== esperado) return new Response(null, { status: 401 })
    return Response.json(ruta(), { headers: { 'Cache-Control': 'no-store' } })
  },
}
