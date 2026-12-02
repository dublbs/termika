// Almacenamiento: Vercel Blob (privado) en producción.
// Con LOCAL_STORE_DIR definido (solo pruebas locales) usa una carpeta del disco.
import { put, list, get } from '@vercel/blob';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const LOCAL = process.env.LOCAL_STORE_DIR;

export async function save(pathname, data) {
  const body = JSON.stringify(data);
  if (LOCAL) {
    const file = path.join(LOCAL, pathname);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, body);
    return;
  }
  await put(pathname, body, {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
}

export async function readAll(prefix) {
  if (LOCAL) {
    const dir = path.join(LOCAL, prefix);
    let names = [];
    try { names = (await fs.readdir(dir)).sort(); } catch { return []; }
    return Promise.all(names.map(async (n) => JSON.parse(await fs.readFile(path.join(dir, n), 'utf8'))));
  }
  const names = [];
  let cursor;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    names.push(...r.blobs.map((b) => b.pathname));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  names.sort();
  const out = [];
  for (let i = 0; i < names.length; i += 25) {
    const chunk = await Promise.all(
      names.slice(i, i + 25).map(async (n) => {
        const g = await get(n, { access: 'private' });
        if (!g || g.statusCode !== 200) return null;
        return JSON.parse(await new Response(g.stream).text());
      })
    );
    out.push(...chunk.filter(Boolean));
  }
  return out;
}
