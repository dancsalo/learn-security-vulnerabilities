import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3011;
app.use(express.json());

// Simulated users
const users = [
  { id: 1, username: 'admin', role: 'admin', email: 'admin@company.com' },
  { id: 2, username: 'alice', role: 'user', email: 'alice@company.com' },
  { id: 3, username: 'bob', role: 'user', email: 'bob@company.com' },
];

// Simple auth middleware (checks IF logged in, but NOT what they can do)
function authenticate(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  // Simulate: any token starting with "user:" is a valid user
  const username = token.replace('Bearer ', '');
  req.user = users.find(u => u.username === username);
  if (!req.user) return res.status(401).json({ error: 'Invalid user' });
  next();
}

app.get('/', (req, res) => {
  res.json({ message: 'API Server', endpoints: ['/users', '/admin/users', '/admin/settings'] });
});

// Normal endpoint
app.get('/users', authenticate, (req, res) => {
  res.json({ users: users.map(u => ({ id: u.id, username: u.username })) });
});

// VULNERABLE: Admin endpoint — authenticates but NEVER checks role!
app.delete('/admin/users/:id', authenticate, (req, res) => {
  // Missing: if (req.user.role !== 'admin') return res.status(403).json({error: 'Forbidden'});
  const id = parseInt(req.params.id);
  const idx = users.findIndex(u => u.id === id);
  if (idx !== -1) {
    const deleted = users.splice(idx, 1);
    res.json({ message: `User ${deleted[0].username} deleted`, by: req.user.username });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// VULNERABLE: Admin settings — no role check
app.post('/admin/settings', authenticate, (req, res) => {
  // Missing authorization check!
  res.json({ message: 'Settings updated', changedBy: req.user.username, settings: req.body });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
