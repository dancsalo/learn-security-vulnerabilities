import express, { Request, Response } from 'express';
import * as http from 'http';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3009;

app.use(express.json());

// Simulated internal services
const internalApp = express();
internalApp.get('/internal/admin', (req, res) => {
  res.json({ secret: 'ADMIN_TOKEN_xyz789', users: ['admin', 'root'], dbPassword: 's3cr3t!' });
});
internalApp.get('/internal/health', (req, res) => {
  res.json({ status: 'healthy', internalIP: '10.0.1.5', version: '3.2.1' });
});
// Simulated cloud metadata
internalApp.get('/latest/meta-data/iam/security-credentials/role', (req, res) => {
  res.json({
    AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    Token: 'FwoGZXIvYXdzEBYaDH...truncated...',
    Expiration: '2025-12-01T00:00:00Z'
  });
});
const internalServer = internalApp.listen(3019, '127.0.0.1');

app.get('/', (req, res) => {
  res.send(`
    <h1>URL Preview Service</h1>
    <p>Enter a URL to fetch and preview its content:</p>
    <form method="GET" action="/fetch">
      <input name="url" placeholder="https://example.com" size="50" />
      <button type="submit">Fetch</button>
    </form>
  `);
});

// VULNERABLE: Fetches any URL the user provides, including internal ones
app.get('/fetch', (req, res) => {
  const url = req.query.url as string;
  if (!url) return res.status(400).send('Missing url parameter');

  console.log(`  [SSRF] Fetching: ${url}`);

  // VULNERABLE: No URL validation — can access internal services
  http.get(url, (response) => {
    let data = '';
    response.on('data', chunk => data += chunk);
    response.on('end', () => {
      res.json({ url, status: response.statusCode, body: data });
    });
  }).on('error', (err) => {
    res.json({ url, error: err.message });
  });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
