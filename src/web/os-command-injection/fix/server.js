const express = require('express');
const { execFile } = require('child_process');
const app = express();
const PORT = process.env.PORT || 3005;

app.get('/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1';

  // FIXED: Validate input (whitelist allowed characters)
  if (!/^[a-zA-Z0-9.\-]+$/.test(host)) {
    return res.status(400).send('Invalid hostname');
  }

  // FIXED: Use execFile (not exec) — does NOT invoke a shell
  // Arguments are passed as array, not interpolated into a command string
  execFile('ping', ['-c', '2', host], { timeout: 10000 }, (err, stdout, stderr) => {
    res.type('text/plain').send(stdout || stderr || err?.message);
  });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${server.address().port}`);
});
