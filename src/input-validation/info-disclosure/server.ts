import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3018;
app.use(express.json());

// Sensitive configuration (should never be exposed)
const config = {
  dbHost: 'prod-db-01.internal.company.com',
  dbPassword: 'Pr0d_P@ssw0rd_2025!',
  apiSecret: 'sk-live-abc123xyz789secret',
  internalIPs: ['10.0.1.5', '10.0.1.6', '10.0.2.10'],
};

const users = [
  { id: 1, username: 'alice', password_hash: '$2b$10$abc...', ssn: '123-45-6789', salary: 95000, email: 'alice@company.com' },
  { id: 2, username: 'bob', password_hash: '$2b$10$def...', ssn: '987-65-4321', salary: 82000, email: 'bob@company.com' },
];

app.get('/', (req, res) => {
  res.json({ message: 'User API', version: '3.2.1', server: 'Express/4.18.2', node: process.version });
});

// VULNERABLE: Returns ALL fields including sensitive data
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    // VULNERABLE: Detailed error with internal info
    return res.status(404).json({
      error: 'User not found',
      query: `SELECT * FROM users WHERE id=${req.params.id}`,
      dbHost: config.dbHost,
    });
  }
  // VULNERABLE: Returns password hash, SSN, salary!
  res.json(user);
});

// VULNERABLE: Debug endpoint left in production
app.get('/debug/config', (req, res) => {
  res.json(config);
});

app.get('/debug/env', (req, res) => {
  res.json(process.env);
});

// VULNERABLE: Stack trace in error response
app.get('/api/process', (req, res) => {
  try {
    const data = JSON.parse(req.query.data as string);
    res.json(data);
  } catch(e) {
    // VULNERABLE: Full stack trace exposed to client
    res.status(500).json({
      error: e.message,
      stack: e.stack,
      file: __filename,
      cwd: process.cwd(),
    });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
