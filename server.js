const express = require('express');
const { spawn } = require('child_process');
const archiver = require('archiver');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;
const DOWNLOAD_DIR = path.join(__dirname, 'downloads');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(DOWNLOAD_DIR)) fs.mkdirSync(DOWNLOAD_DIR);
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

app.use(express.json());
app.use(express.static(__dirname));

const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (req, file, cb) => cb(null, Date.now() + '_' + file.originalname)
});
const upload = multer({ storage });

// ── SSE: Descargar una URL con yt-dlp ──────────────────────────────────────
app.get('/api/download', (req, res) => {
  const { url, name } = req.query;
  if (!url) return res.status(400).json({ error: 'No URL' });

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const safeName = (name || 'file').replace(/[^a-zA-Z0-9._\-() ]/g, '_');
  const outputTemplate = path.join(DOWNLOAD_DIR, `${safeName}.%(ext)s`);

  const args = [
    url,
    '-o', outputTemplate,
    '--newline',
    '--no-playlist',
    '--merge-output-format', 'mp4'
  ];

  const ytdlp = spawn('yt-dlp', args);
  const send = (type, data) => res.write(`data: ${JSON.stringify({ type, data })}\n\n`);

  ytdlp.stdout.on('data', chunk => send('progress', chunk.toString().trim()));
  ytdlp.stderr.on('data', chunk => send('log', chunk.toString().trim()));
  ytdlp.on('close', code => { send('done', { code, success: code === 0 }); res.end(); });
  req.on('close', () => ytdlp.kill('SIGTERM'));
});

// ── Descifrar archivo .dlc vía dcrypt.it ──────────────────────────────────
app.post('/api/decrypt-dlc', upload.single('dlc'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No se recibió el archivo' });

  try {
    const form = new FormData();
    form.append('dlc', fs.createReadStream(req.file.path), req.file.originalname);

    const response = await fetch('https://dcrypt.it/decrypt/upload', {
      method: 'POST',
      body: form,
      headers: form.getHeaders(),
      timeout: 15000
    });

    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = {}; }

    fs.unlinkSync(req.file.path);

    const links = (data.success?.links || []).map(l => l.url).filter(Boolean);
    if (links.length === 0) return res.status(422).json({ error: 'No se pudieron extraer enlaces del DLC', raw: text.slice(0, 500) });

    res.json({ links });
  } catch (err) {
    try { fs.unlinkSync(req.file.path); } catch {}
    res.status(500).json({ error: err.message });
  }
});

// ── Listar archivos descargados ────────────────────────────────────────────
app.get('/api/files', (req, res) => {
  const files = fs.readdirSync(DOWNLOAD_DIR)
    .filter(f => !f.startsWith('.'))
    .map(f => {
      const stat = fs.statSync(path.join(DOWNLOAD_DIR, f));
      return { name: f, size: stat.size };
    });
  res.json(files);
});

// ── Descargar archivo individual ──────────────────────────────────────────
app.get('/api/files/:name', (req, res) => {
  const filePath = path.join(DOWNLOAD_DIR, path.basename(req.params.name));
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Archivo no encontrado' });
  res.download(filePath);
});

// ── Crear ZIP con todos los archivos ──────────────────────────────────────
app.get('/api/zip', (req, res) => {
  const files = fs.readdirSync(DOWNLOAD_DIR).filter(f => !f.startsWith('.'));
  if (files.length === 0) return res.status(400).json({ error: 'No hay archivos descargados' });

  res.attachment('batch_download.zip');
  const archive = archiver('zip', { zlib: { level: 5 } });
  archive.on('error', err => res.status(500).send(err.message));
  archive.pipe(res);
  archive.directory(DOWNLOAD_DIR, false);
  archive.finalize();
});

// ── Borrar todos los archivos ─────────────────────────────────────────────
app.delete('/api/files', (req, res) => {
  fs.readdirSync(DOWNLOAD_DIR)
    .filter(f => !f.startsWith('.'))
    .forEach(f => fs.unlinkSync(path.join(DOWNLOAD_DIR, f)));
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║   🚀  Batch Downloader  iniciado     ║');
  console.log(`║   http://localhost:${PORT}              ║`);
  console.log('╚══════════════════════════════════════╝\n');
});
