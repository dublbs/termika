// Pruebas del guardado y de la lectura protegida (usa carpeta temporal, no Vercel).
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'termika-test-'));
process.env.LOCAL_STORE_DIR = dir;
process.env.DASHBOARD_KEY = 'clave-de-prueba';
const submit = (await import('../api/submit.js')).default;
const results = (await import('../api/results.js')).default;

function mk(method, body, headers = {}, query = {}) {
  const res = { code: 200, headers: {}, out: null,
    setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(o) { this.out = o; return this; } };
  return [{ method, body, headers, query }, res];
}
let t = 0; const ok = (m) => console.log('ok', ++t, m);

let [rq, rs] = mk('GET'); await submit(rq, rs); assert.equal(rs.code, 405); ok('submit rechaza GET');
[rq, rs] = mk('POST', {}); await submit(rq, rs); assert.equal(rs.code, 400); ok('submit rechaza vacío');
[rq, rs] = mk('POST', { hp: 'x', answers: { q2: 'a' } }); await submit(rq, rs); assert.equal(rs.code, 200);
assert.equal((await fs.readdir(dir)).length, 0); ok('campo trampa no guarda nada');

[rq, rs] = mk('POST', { answers: { q2: 'Sí, todos los días', q7: ['Ganadería', 'Forestal'], 'MAL KEY': 'x', q11: '  texto  ', q20: '4', q99: '' }, contact: 'ana@correo.cl' });
await submit(rq, rs); assert.equal(rs.code, 200); ok('submit guarda respuesta y contacto');
const files = await fs.readdir(path.join(dir, 'respuestas')); assert.equal(files.length, 1);
const rec = JSON.parse(await fs.readFile(path.join(dir, 'respuestas', files[0]), 'utf8'));
assert.deepEqual(Object.keys(rec).sort(), ['a', 't']);
assert.deepEqual(rec.a, { q2: 'Sí, todos los días', q7: ['Ganadería', 'Forestal'], q11: 'texto', q20: '4' }); ok('se descartan claves inválidas y vacías, y se recorta texto');
assert.ok(!JSON.stringify(rec).includes('ana@'), 'el correo no debe estar en la respuesta'); ok('correo separado de la respuesta');
assert.equal((await fs.readdir(path.join(dir, 'contactos'))).length, 1);

[rq, rs] = mk('POST', { answers: { q2: 'x' }, contact: 'no-es-correo' }); await submit(rq, rs);
assert.equal((await fs.readdir(path.join(dir, 'contactos'))).length, 1); ok('correo inválido se ignora');

[rq, rs] = mk('GET', undefined, {}); await results(rq, rs); assert.equal(rs.code, 401); ok('results sin clave: 401');
[rq, rs] = mk('GET', undefined, { 'x-dashboard-key': 'otra' }); await results(rq, rs); assert.equal(rs.code, 401); ok('results clave errónea: 401');
[rq, rs] = mk('GET', undefined, { 'x-dashboard-key': 'clave-de-prueba' }); await results(rq, rs);
assert.equal(rs.code, 200); assert.equal(rs.out.n, 2); ok('results con clave: 2 respuestas');
[rq, rs] = mk('GET', undefined, { 'x-dashboard-key': 'clave-de-prueba' }, { contacts: '1' }); await results(rq, rs);
assert.deepEqual(rs.out.contacts, ['ana@correo.cl']); ok('results de contactos');
delete process.env.DASHBOARD_KEY;
[rq, rs] = mk('GET', undefined, { 'x-dashboard-key': '' }); await results(rq, rs); assert.equal(rs.code, 500); ok('sin DASHBOARD_KEY configurada: 500 explícito');
await fs.rm(dir, { recursive: true }); console.log('\nTodas las pruebas pasaron (' + t + ')');
