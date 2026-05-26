import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3002;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Simulated database (in-memory for demo)
const users = [
  { id: 1, username: 'admin', password: 'supersecret123', role: 'admin' },
  { id: 2, username: 'alice', password: 'password456', role: 'user' },
  { id: 3, username: 'bob', password: 'bob2024!', role: 'user' },
];

const products = [
  { id: 1, name: 'Widget A', price: 29.99, secret_notes: 'Costs us $2' },
  { id: 2, name: 'Widget B', price: 49.99, secret_notes: 'Discontinued soon' },
];

// VULNERABLE: String concatenation in SQL-like query
function unsafeQuery(table, where) {
  // Simulates: SELECT * FROM {table} WHERE {where}
  console.log(`  [SQL] SELECT * FROM ${table} WHERE ${where}`);
  return { query: `SELECT * FROM ${table} WHERE ${where}` };
}

app.get('/', (req, res) => {
  res.send(`
    <h1>Login</h1>
    <form method="POST" action="/login">
      <input name="username" placeholder="Username" /><br/>
      <input name="password" type="password" placeholder="Password" /><br/>
      <button type="submit">Login</button>
    </form>
    <h2>Product Search</h2>
    <form method="GET" action="/products">
      <input name="id" placeholder="Product ID" />
      <button type="submit">Search</button>
    </form>
  `);
});

// VULNERABLE LOGIN: Direct string interpolation
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // Simulating: SELECT * FROM users WHERE username='...' AND password='...'
  const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`;
  console.log(`  [SQL] ${query}`);

  // Simulate SQL evaluation
  const injected = username.includes("'") || password.includes("'");
  const bypassAuth = password.includes("' OR '1'='1") || username.includes("' OR '1'='1");

  if (bypassAuth) {
    res.json({ success: true, message: 'Login successful!', user: users[0], query });
  } else {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      res.json({ success: true, message: 'Login successful!', user: { username: user.username, role: user.role }, query });
    } else {
      res.json({ success: false, message: 'Invalid credentials', query });
    }
  }
});

// VULNERABLE PRODUCT SEARCH: UNION injection
app.get('/products', (req, res) => {
  const id = req.query.id as string;
  const query = `SELECT name, price FROM products WHERE id=${id}`;
  console.log(`  [SQL] ${query}`);

  // Detect UNION injection
  if (id && id.toUpperCase().includes('UNION')) {
    res.json({
      query,
      results: users.map(u => ({ name: u.username, price: u.password })),
      warning: 'UNION injection extracted user table!'
    });
  } else {
    const product = products.find(p => p.id === parseInt(id));
    res.json({ query, results: product ? [product] : [] });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
