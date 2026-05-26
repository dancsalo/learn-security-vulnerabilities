import express, { Request, Response } from 'express';
import { exec } from 'child_process';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3005;

app.get('/', (req, res) => {
  res.send(`
    <h1>Network Diagnostic Tool</h1>
    <form method="GET" action="/ping">
      <input name="host" placeholder="Enter hostname to ping" value="127.0.0.1" />
      <button type="submit">Ping</button>
    </form>
    <form method="GET" action="/dns">
      <input name="domain" placeholder="DNS lookup" value="example.com" />
      <button type="submit">Lookup</button>
    </form>
  `);
});

// VULNERABLE: User input directly in shell command
app.get('/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1';
  const cmd = `ping -c 2 ${host}`;
  console.log(`  [EXEC] ${cmd}`);

  exec(cmd, { timeout: 10000 }, (err, stdout, stderr) => {
    res.type('text/plain').send(`Command: ${cmd}\n\nOutput:\n${stdout || stderr || err?.message}`);
  });
});

// VULNERABLE: Another injection point
app.get('/dns', (req, res) => {
  const domain = req.query.domain || 'example.com';
  const cmd = `nslookup ${domain}`;
  console.log(`  [EXEC] ${cmd}`);

  exec(cmd, { timeout: 10000 }, (err, stdout, stderr) => {
    res.type('text/plain').send(`Command: ${cmd}\n\nOutput:\n${stdout || stderr || err?.message}`);
  });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
