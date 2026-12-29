import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import worker from './control.js'

const clave = 'clave-de-control-inventada-1234'
const env = { CONTROL_API_KEY_SHA256: createHash('sha256').update(clave).digest('hex'), ASSETS: { fetch: async () => new Response('sitio') } }
const pedir = (ruta, auth, e = env) => worker.fetch(new Request(`https://x.test${ruta}`, { headers: auth ? { Authorization: auth } : {} }), e)

test('sin secreto sigue siendo el sitio', async () => {
  const r = await pedir('/control/v1/health', `Bearer ${clave}`, { ASSETS: env.ASSETS })
  assert.equal(await r.text(), 'sitio')
})

test('clave mala o ausente: 401', async () => {
  for (const auth of [undefined, clave, 'Bearer ', 'Bearer otra-clave-inventada-0000']) {
    assert.equal((await pedir('/control/v1/companies', auth)).status, 401)
  }
})

test('las tres lecturas', async () => {
  const leer = async (p) => (await pedir(`/control/v1/${p}`, `Bearer ${clave}`)).json()
  assert.deepEqual(await leer('health'), { status: 'ok' })
  assert.deepEqual((await leer('usage')).metrics, [])
  assert.deepEqual(await leer('companies'), { companies: [] })
})
