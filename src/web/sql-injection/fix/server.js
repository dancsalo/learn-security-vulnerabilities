// FIXED: Use parameterized queries (prepared statements)
// In a real app, use a library like 'better-sqlite3' or an ORM

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3002;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Simulated parameterized query
function safeQuery(username, password) {
  // Real code would use: db.prepare('SELECT * FROM users WHERE username = ? AND password = ?').get(username, password)
  // The ? placeholders ensure user input is NEVER interpreted as SQL
  console.log(`  [SQL] SELECT * FROM users WHERE username = ? AND password = ? [params: ${username}, ${password}]`);
}

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // Parameters are bound separately — never concatenated into the query string
  safeQuery(username, password);
  res.json({ message: 'Using parameterized query — SQL injection not possible' });
});

app.get('/products', (req, res) => {
  const id = parseInt(req.query.id, 10); // Cast to integer
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Product ID must be a number' });
  }
  // Use parameterized: db.prepare('SELECT * FROM products WHERE id = ?').get(id)
  res.json({ message: 'Using parameterized query with type validation' });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${server.address().port}`);
});
