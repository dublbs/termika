# Encuesta ciudadana Termika

Formulario anónimo (una pregunta por pantalla), guardado en Vercel Blob y panel privado para ver resultados.

## Archivos
- `index.html` — formulario público (`/`).
- `dashboard.html` — panel privado (`/panel`), pide la clave `DASHBOARD_KEY`.
- `questions.js` — textos y opciones de todas las pantallas (único lugar para editar preguntas).
- `api/submit.js` — guarda cada respuesta. No guarda IP ni navegador. El correo de contacto (opcional) va aparte.
- `api/results.js` — entrega las respuestas al panel, solo con la clave.
- `dev/` — pruebas y servidor local (`npm test`, `npm run dev`). No se despliega.

## Despliegue en Vercel (desde el panel, con tu sesión)
1. **Código:** subir esta carpeta a GitHub (como subcarpeta `encuesta/` de `dublbs/termika` o como repo nuevo).
2. **Proyecto:** Vercel → Add New → Project → importar el repo. Si es subcarpeta, Root Directory = `encuesta`. Framework: Other. Deploy.
3. **Almacén:** en el proyecto, Storage → Create → Blob → elegir acceso **Private** → Connect to Project. Vercel crea `BLOB_READ_WRITE_TOKEN`.
4. **Clave del panel:** Settings → Environment Variables → `DASHBOARD_KEY` = la clave elegida (Production). Redeploy.
5. **Probar:** abrir el enlace, responder una vez, entrar a `/panel` con la clave y confirmar que aparece 1 respuesta. Esa respuesta de prueba se puede ignorar al analizar (fecha y hora figuran en el CSV).

## Antes de difundir el enlace
- Elegir una clave larga (la corta es fácil de adivinar).
- Confirmar los textos finales en `questions.js`.
- Vercel registra visitas en sus propios registros de plataforma; las respuestas guardadas no incluyen IP.

## Alternativa sin GitHub
`npm i -g vercel` y `vercel` dentro de esta carpeta (pide iniciar sesión una vez).

<!-- redeploy: almacén Blob conectado -->
