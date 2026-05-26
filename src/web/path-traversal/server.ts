import express, { Request, Response } from 'express';
import * as path from 'path';
import * as fs from 'fs';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3004;

// Create some "safe" files
const DOCS_DIR = path.join(__dirname, 'docs');
if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });
fs.writeFileSync(path.join(DOCS_DIR, 'readme.txt'), 'Welcome to our file server!');
fs.writeFileSync(path.join(DOCS_DIR, 'report.txt'), 'Q4 sales report: $1.2M revenue');

// Create a "secret" file outside the docs directory
const SECRET_FILE = path.join(__dirname, 'secret-config.json');
fs.writeFileSync(SECRET_FILE, JSON.stringify({
  db_password: 'p@ssw0rd_pr0d!',
  api_key: 'sk-live-abc123xyz789',
  admin_token: 'eyJhbGciOiJIUzI1NiJ9.admin.secret'
}, null, 2));

app.get('/', (req, res) => {
  res.send(`
    <h1>File Server</h1>
    <ul>
      <li><a href="/file?name=readme.txt">readme.txt</a></li>
      <li><a href="/file?name=report.txt">report.txt</a></li>
    </ul>
  `);
});

// VULNERABLE: No path traversal protection
app.get('/file', (req, res) => {
  const filename = req.query.name as string;
  if (!filename) return res.status(400).send('Missing filename');

  // VULNERABLE: Directly joining user input to base path
  const filePath = path.join(DOCS_DIR, filename);
  console.log(`  [FILE ACCESS] Requested: ${filename} → Resolved: ${filePath}`);

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    res.type('text/plain').send(content);
  } catch (e) {
    res.status(404).send(`File not found: ${filename}`);
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
