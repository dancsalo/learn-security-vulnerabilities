import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3014;
app.use(express.json());

// Simulated file system
const files = {
  'alice/document.txt': { owner: 'alice', content: 'Alice\'s private document' },
  'alice/taxes.pdf': { owner: 'alice', content: 'Alice\'s tax return: SSN 123-45-6789' },
  'bob/notes.txt': { owner: 'bob', content: 'Bob\'s private notes' },
  'admin/config.yml': { owner: 'admin', content: 'database_password: pr0d_s3cr3t\napi_key: sk-live-xyz' },
  'admin/users.csv': { owner: 'admin', content: 'admin,admin@co.com\nalice,alice@co.com\nbob,bob@co.com' },
};

app.get('/', (req, res) => {
  res.json({ message: 'File Manager', hint: 'Try /files/alice/document.txt' });
});

// VULNERABLE: No access control on file retrieval!
// Any authenticated user can access ANY file by knowing/guessing the path
app.get('/files/:user/:filename', (req, res) => {
  const path = `${req.params.user}/${req.params.filename}`;
  const file = files[path];

  if (!file) return res.status(404).json({ error: 'File not found' });

  // VULNERABLE: No check if requesting user owns this file!
  res.json({ path, content: file.content });
});

// VULNERABLE: Listing all files (forced browsing)
app.get('/files', (req, res) => {
  res.json({ files: Object.keys(files) });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
