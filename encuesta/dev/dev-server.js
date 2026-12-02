// Servidor local solo para pruebas: sirve los archivos estáticos y ejecuta los mismos handlers de /api.
// Guarda en una carpeta del disco (LOCAL_STORE_DIR) en vez de Vercel Blob.
import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.env.LOCAL_STORE_DIR ||= '/tmp/termika-store';
process.env.DASHBOARD_KEY ||= 'clave-de-prueba-local';
const PORT = Number(process.env.PORT || 3456);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.woff2': 'font/woff2', '.json': 'application/json' };

async function readBody(req) {
  const chunks = []; for await (const c of req) chunks.push(c);
  const t = Buffer.concat(chunks).toString('utf8');
  try { return t ? JSON.parse(t) : {}; } catch { return {}; }
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith('/api/')) {
    const name = url.pathname.slice(5).replace(/[^a-z]/g, '');
    try {
      const mod = await import(pathToFileURL(path.join(root, 'api', `${name}.js`)).href);
      req.body = req.method === 'POST' ? await readBody(req) : undefined;
      req.query = Object.fromEntries(url.searchParams);
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); return res; };
      return await mod.default(req, res);
    } catch (e) { res.statusCode = 500; return res.end(String(e)); }
  }
  let p = url.pathname === '/' ? '/index.html' : url.pathname === '/panel' ? '/dashboard.html' : url.pathname;
  const file = path.join(root, p);
  if (!file.startsWith(root) || file.includes('node_modules') || file.includes('/dev/') || file.includes('/api/')) { res.statusCode = 404; return res.end('no encontrado'); }
  try { const b = await fs.readFile(file); res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); res.end(b); }
  catch { res.statusCode = 404; res.end('no encontrado'); }
}).listen(PORT, () => console.log('http://localhost:' + PORT));
