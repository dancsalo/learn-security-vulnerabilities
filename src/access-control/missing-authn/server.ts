import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3012;
app.use(express.json());

let systemConfig = { debug: false, maxUsers: 100, secretKey: 'initial-key-do-not-share' };
const users = [
  { id: 1, username: 'admin', email: 'admin@company.com', salary: 150000 },
  { id: 2, username: 'alice', email: 'alice@company.com', salary: 95000 },
];

app.get('/', (req, res) => {
  res.json({ message: 'System API', note: 'Some endpoints should require auth...' });
});

// VULNERABLE: No authentication at all!
app.get('/api/users', (req, res) => {
  res.json({ users });
});

app.get('/api/config', (req, res) => {
  // Exposes secret configuration without any auth!
  res.json(systemConfig);
});

app.post('/api/config', (req, res) => {
  // Anyone can modify system configuration!
  systemConfig = { ...systemConfig, ...req.body };
  res.json({ message: 'Configuration updated', config: systemConfig });
});

app.post('/api/users', (req, res) => {
  // Anyone can create users!
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.json({ message: 'User created', user: newUser });
});

app.delete('/api/users/:id', (req, res) => {
  // Anyone can delete users!
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx !== -1) {
    const deleted = users.splice(idx, 1);
    res.json({ message: 'User deleted', user: deleted[0] });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
