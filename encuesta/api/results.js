// Lectura privada para el panel. Exige la clave de la variable DASHBOARD_KEY.
import { createHash, timingSafeEqual } from 'node:crypto';
import { readAll } from './_store.js';

const same = (a, b) =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.DASHBOARD_KEY;
  if (!key) return res.status(500).json({ error: 'Falta la variable DASHBOARD_KEY en Vercel' });

  const given = String(req.headers['x-dashboard-key'] || '');
  if (!same(given, key)) {
    await new Promise((r) => setTimeout(r, 800)); // frena intentos repetidos
    return res.status(401).json({ error: 'Clave incorrecta' });
  }

  try {
    if (req.query && req.query.contacts) {
      const items = await readAll('contactos/');
      return res.status(200).json({ contacts: items.map((x) => x.c) });
    }
    const items = await readAll('respuestas/');
    items.sort((a, b) => (a.t < b.t ? -1 : 1));
    return res.status(200).json({ n: items.length, responses: items });
  } catch (e) {
    console.error('results error', e && e.message);
    return res.status(500).json({ error: 'No se pudieron leer las respuestas' });
  }
}
