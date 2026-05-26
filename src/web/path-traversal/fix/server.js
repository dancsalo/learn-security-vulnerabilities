const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3004;

const DOCS_DIR = path.join(__dirname, 'docs');

app.get('/file', (req, res) => {
  const filename = req.query.name;
  if (!filename) return res.status(400).send('Missing filename');

  // FIXED: Resolve and verify the path stays within DOCS_DIR
  const resolvedPath = path.resolve(DOCS_DIR, filename);

  if (!resolvedPath.startsWith(DOCS_DIR + path.sep)) {
    console.log(`  [BLOCKED] Path traversal attempt: ${filename} → ${resolvedPath}`);
    return res.status(403).send('Access denied: path traversal detected');
  }

  try {
    const content = fs.readFileSync(resolvedPath, 'utf-8');
    res.type('text/plain').send(content);
  } catch (e) {
    res.status(404).send('File not found');
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${server.address().port}`);
});
