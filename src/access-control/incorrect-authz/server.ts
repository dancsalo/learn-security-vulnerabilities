import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3013;
app.use(express.json());

// VULNERABLE: Trusting a client-supplied header for authorization!
app.use((req, res, next) => {
  // "Authentication" via token
  req.user = { username: (req.headers['x-username'] as string) || 'anonymous' };
  // VULNERABLE: Role comes from client-controlled header!
  req.user.role = (req.headers['x-user-role'] as string) || 'user';
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'Authenticated API', user: req.user });
});

// Has an auth check... but it's wrong
app.get('/admin/data', (req, res) => {
  // VULNERABLE: The role was set from a client header!
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  res.json({
    secret: 'TOP_SECRET_DATA',
    dbCredentials: { host: 'prod-db.internal', password: 'pr0d_p@ss!' },
  });
});

// Another logic flaw: OR instead of AND
app.post('/admin/action', (req, res) => {
  // VULNERABLE: Logic flaw — should be AND, not OR
  if (req.user.role === 'admin' || req.body.override === true) {
    res.json({ message: 'Admin action performed', action: req.body.action });
  } else {
    res.status(403).json({ error: 'Forbidden' });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
