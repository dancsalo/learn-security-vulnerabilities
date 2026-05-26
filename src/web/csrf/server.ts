import express, { Request, Response } from 'express';
import cookieParser from 'cookie-parser';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3003;

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Simulated session store
const sessions = {};
let balance = { alice: 10000, attacker: 0 };
let transfers = [];

// Simple auth (no CSRF protection!)
app.get('/', (req, res) => {
  const session = sessions[req.cookies.session];
  if (!session) {
    return res.send(`
      <h1>Bank Login</h1>
      <form method="POST" action="/login">
        <input name="username" value="alice" /><br/>
        <button type="submit">Login as Alice</button>
      </form>
    `);
  }
  res.send(`
    <h1>Welcome, ${session.user}</h1>
    <p>Balance: $${balance[session.user]}</p>
    <h2>Transfer Money</h2>
    <form method="POST" action="/transfer">
      <input name="to" placeholder="Recipient" /><br/>
      <input name="amount" type="number" placeholder="Amount" /><br/>
      <button type="submit">Transfer</button>
    </form>
    <h2>Transfer History</h2>
    <pre>${JSON.stringify(transfers, null, 2)}</pre>
  `);
});

app.post('/login', (req, res) => {
  const sid = Math.random().toString(36).slice(2);
  sessions[sid] = { user: req.body.username };
  res.cookie('session', sid, { httpOnly: true });
  res.redirect('/');
});

// VULNERABLE: No CSRF token validation!
app.post('/transfer', (req, res) => {
  const session = sessions[req.cookies.session];
  if (!session) return res.status(401).send('Not logged in');

  const { to, amount } = req.body;
  const amt = parseInt(amount);

  if (balance[session.user] >= amt) {
    balance[session.user] -= amt;
    balance[to] = (balance[to] || 0) + amt;
    transfers.push({ from: session.user, to, amount: amt });
    res.send(`<p>Transferred $${amt} to ${to}.</p><a href="/">Back</a>`);
  } else {
    res.send('Insufficient funds');
  }
});

// Expose balance for exploit verification
app.get('/api/balance', (req, res) => res.json(balance));

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
