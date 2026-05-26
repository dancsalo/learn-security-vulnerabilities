import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3017;

// VULNERABLE: No body size limit
app.use(express.json({ limit: '100mb' })); // Way too large!

const dataStore = [];

app.get('/', (req, res) => {
  res.json({ message: 'Data API', stored: dataStore.length });
});

// VULNERABLE: No limit on allocation size
app.get('/api/generate', (req, res) => {
  const size = parseInt(req.query.size as string) || 100;
  // VULNERABLE: Allocates based on user-controlled size with no upper bound!
  console.log(`  [ALLOC] Generating array of size: ${size}`);
  const data = new Array(size).fill('x'.repeat(100));
  res.json({ generated: data.length, sample: data[0] });
});

// VULNERABLE: No rate limiting on writes
app.post('/api/data', (req, res) => {
  // No limit on how many items can be stored
  dataStore.push(req.body);
  res.json({ stored: dataStore.length });
});

// VULNERABLE: ReDoS — evil regex with user input
app.get('/api/validate', (req, res) => {
  const input = (req.query.email as string) || '';
  // VULNERABLE: Catastrophic backtracking regex
  // Nested quantifiers cause exponential time on non-matching inputs
  const evilRegex = /^([a-zA-Z0-9]+)+@([a-zA-Z0-9]+\.)+[a-zA-Z]{2,}$/;
  const start = Date.now();
  const valid = evilRegex.test(input);
  const elapsed = Date.now() - start;
  res.json({ input: input.slice(0, 40), valid, processingTime: `${elapsed}ms` });
});

// VULNERABLE: No pagination limit
app.get('/api/users', (req, res) => {
  const limit = parseInt(req.query.limit as string) || 10;
  // VULNERABLE: If limit=10000000, generates massive response
  const fakeUsers = Array.from({length: Math.min(limit, 10000)}, (_, i) => ({
    id: i, name: `user_${i}`, email: `user${i}@example.com`
  }));
  res.json({ count: fakeUsers.length, users: fakeUsers });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
