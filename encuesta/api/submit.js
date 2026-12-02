// Recibe una respuesta anónima. No guarda IP, navegador ni cabeceras.
import { randomBytes } from 'node:crypto';
import { save } from './_store.js';

const MAX_KEYS = 40;

function clean(v) {
  if (typeof v === 'string') return v.trim().slice(0, 600);
  if (Array.isArray(v)) return v.slice(0, 12).map((x) => String(x).trim().slice(0, 200)).filter(Boolean);
  return undefined;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (body.hp) return res.status(200).json({ ok: true }); // campo trampa para bots

  const raw = body.answers && typeof body.answers === 'object' ? body.answers : null;
  if (!raw) return res.status(400).json({ error: 'Faltan respuestas' });

  const answers = {};
  for (const [k, v] of Object.entries(raw).slice(0, MAX_KEYS)) {
    if (!/^[a-z0-9_]{1,16}$/.test(k)) continue;
    const c = clean(v);
    if (c === undefined || c === '' || (Array.isArray(c) && c.length === 0)) continue;
    answers[k] = c;
  }
  if (Object.keys(answers).length === 0) return res.status(400).json({ error: 'Respuestas vacías' });

  try {
    const now = new Date().toISOString();
    const stamp = now.replace(/[:.]/g, '-');
    await save(`respuestas/${stamp}-${randomBytes(6).toString('hex')}.json`, { t: now, a: answers });

    // El correo de contacto (opcional) se guarda aparte, sin vínculo con las respuestas.
    const contact = typeof body.contact === 'string' ? body.contact.trim().slice(0, 200) : '';
    if (/^\S+@\S+\.\S+$/.test(contact)) {
      await save(`contactos/${randomBytes(8).toString('hex')}.json`, { c: contact });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('submit error', e && e.message);
    return res.status(500).json({ error: 'No se pudo guardar' });
  }
}
