import express, { Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3006;

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Simple multipart parser (for demo purposes)
app.use(express.raw({ type: '*/*', limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  const files = fs.existsSync(UPLOADS_DIR) ? fs.readdirSync(UPLOADS_DIR) : [];
  res.send(`
    <h1>Image Upload</h1>
    <form method="POST" action="/upload" enctype="multipart/form-data">
      <input type="file" name="avatar" accept="image/*" />
      <button type="submit">Upload</button>
    </form>
    <h2>Uploaded Files</h2>
    <ul>${files.map(f => `<li><a href="/uploads/${f}">${f}</a></li>`).join('')}</ul>
  `);
});

// VULNERABLE: Only checks Content-Type header (easily spoofed)
app.post('/upload', (req, res) => {
  // Simulate file upload handling
  const contentType = req.headers['content-type'] || '';
  const filename = (req.headers['x-filename'] as string) || 'upload.txt';

  // VULNERABLE: Only validates MIME type, not actual file content or extension
  if (contentType.includes('image/') || contentType.includes('multipart/')) {
    const filePath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(filePath, req.body || 'uploaded content');
    console.log(`  [UPLOAD] Saved: ${filename} (${contentType})`);
    res.send(`File uploaded: <a href="/uploads/${filename}">${filename}</a>`);
  } else {
    res.status(400).send('Only images are allowed');
  }
});

// Serve uploaded files (VULNERABLE: serves any file type, including scripts)
app.use('/uploads', express.static(UPLOADS_DIR));

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
