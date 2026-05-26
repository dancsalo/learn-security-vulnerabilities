import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3016;
app.use(express.json());

let inventory = { widgets: 100, gadgets: 50 };
let orders = [];

app.get('/', (req, res) => {
  res.json({ message: 'E-Commerce API', inventory, orders: orders.length });
});

// VULNERABLE: No input validation on quantity
app.post('/order', (req, res) => {
  const { item, quantity, email } = req.body;

  // VULNERABLE: No validation! Negative quantity = free money
  const price = 10;
  const total = price * quantity;

  if (inventory[item] !== undefined) {
    inventory[item] -= quantity;  // Negative quantity ADDS to inventory!
    orders.push({ item, quantity, total, email });
    res.json({ message: 'Order placed', total, inventory: inventory[item] });
  } else {
    res.status(400).json({ error: 'Item not found' });
  }
});

// VULNERABLE: No validation on user age — allows impossible values
app.post('/register', (req, res) => {
  const { username, age, email } = req.body;
  // No validation: age could be -5, 999, or "hello"
  res.json({ message: 'Registered', user: { username, age, email } });
});

// VULNERABLE: Redirect without URL validation
app.get('/redirect', (req, res) => {
  const url = req.query.url as string;
  // VULNERABLE: Open redirect — no validation of destination
  res.redirect(url);
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
