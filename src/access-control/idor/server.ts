import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3015;
app.use(express.json());

const accounts = [
  { id: 1001, owner: 'alice', balance: 52340, transactions: [{desc: 'Salary', amount: 5000}, {desc: 'Rent', amount: -2000}] },
  { id: 1002, owner: 'bob', balance: 12500, transactions: [{desc: 'Freelance', amount: 3000}] },
  { id: 1003, owner: 'charlie', balance: 99999, transactions: [{desc: 'Investment', amount: 50000}] },
];

// Simulate auth — user is always "alice"
app.use((req, res, next) => {
  req.user = { username: 'alice', accountId: 1001 };
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'Banking API', yourAccount: `/api/accounts/${req.user.accountId}` });
});

// VULNERABLE: Uses account ID from URL without verifying ownership
app.get('/api/accounts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const account = accounts.find(a => a.id === id);

  if (!account) return res.status(404).json({ error: 'Account not found' });

  // VULNERABLE: No check that req.user owns this account!
  res.json(account);
});

// VULNERABLE: Transfer from any account
app.post('/api/accounts/:id/transfer', (req, res) => {
  const id = parseInt(req.params.id);
  const account = accounts.find(a => a.id === id);
  if (!account) return res.status(404).json({ error: 'Account not found' });

  // VULNERABLE: Can transfer FROM any account, not just your own
  const amount = req.body.amount || 100;
  account.balance -= amount;
  res.json({ message: `Transferred $${amount} from account ${id}`, newBalance: account.balance });
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
