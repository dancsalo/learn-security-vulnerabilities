import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3010;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <h1>Online Calculator</h1>
    <form method="GET" action="/calc">
      <input name="expr" placeholder="e.g., 2 + 2" size="40" />
      <button type="submit">Calculate</button>
    </form>
    <h2>Template Preview</h2>
    <form method="POST" action="/template">
      <textarea name="template" rows="4" cols="40" placeholder="Hello {{name}}!"></textarea><br/>
      <input name="name" placeholder="Your name" /><br/>
      <button type="submit">Preview</button>
    </form>
  `);
});

// VULNERABLE: eval() with user input
app.get('/calc', (req, res) => {
  const expr = (req.query.expr as string) || '0';
  console.log(`  [EVAL] Expression: ${expr}`);

  try {
    // VULNERABLE: Direct eval of user input
    const result = eval(expr);
    res.json({ expression: expr, result: String(result) });
  } catch (e) {
    res.json({ expression: expr, error: e.message });
  }
});

// VULNERABLE: Server-side template injection
app.post('/template', (req, res) => {
  const { template, name } = req.body;
  console.log(`  [TEMPLATE] Input: ${template}`);

  try {
    // VULNERABLE: Using Function constructor with require access
    const render = new Function('name', 'require', `return \`${template}\``);
    const output = render(name, require);
    res.json({ rendered: output });
  } catch (e) {
    res.json({ error: e.message });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
