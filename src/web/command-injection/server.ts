import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3008;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Simulated command log (represents what would be sent to a command interpreter)
const commandLog = [];

app.get('/', (req, res) => {
  res.send(`
    <h1>Contact Form / Email Service</h1>
    <form method="POST" action="/send">
      <input name="to" placeholder="Recipient email" value="support@company.com" /><br/>
      <input name="subject" placeholder="Subject" /><br/>
      <textarea name="message" placeholder="Message"></textarea><br/>
      <button type="submit">Send Email</button>
    </form>
    <h2>LDAP User Search</h2>
    <form method="GET" action="/search">
      <input name="username" placeholder="Username" />
      <button type="submit">Search</button>
    </form>
  `);
});

// VULNERABLE: SMTP command injection
app.post('/send', (req, res) => {
  const { to, subject, message } = req.body;

  // Constructing SMTP-like commands (simulated)
  const commands = [
    `MAIL FROM: <noreply@company.com>`,
    `RCPT TO: <${to}>`,  // VULNERABLE: no newline sanitization
    `SUBJECT: ${subject}`, // VULNERABLE: header injection
    `DATA: ${message}`,
  ];

  console.log('  [SMTP Commands Generated]:');
  commands.forEach(cmd => console.log(`    ${cmd}`));
  commandLog.push(...commands);

  res.json({
    message: 'Email sent (simulated)',
    commands_executed: commands,
  });
});

// VULNERABLE: LDAP injection
app.get('/search', (req, res) => {
  const username = (req.query.username as string) || '';
  // VULNERABLE: User input directly in LDAP filter
  const ldapFilter = `(&(objectClass=user)(uid=${username}))`;
  console.log(`  [LDAP] Filter: ${ldapFilter}`);

  // Simulate LDAP response
  if (username.includes('*') || username.includes(')(')) {
    // Injection detected — would return all users
    res.json({
      filter: ldapFilter,
      warning: 'LDAP injection! Filter modified to match all users.',
      results: [
        { uid: 'admin', cn: 'Administrator', email: 'admin@company.com' },
        { uid: 'alice', cn: 'Alice Smith', email: 'alice@company.com' },
        { uid: 'bob', cn: 'Bob Jones', email: 'bob@company.com' },
      ]
    });
  } else {
    res.json({ filter: ldapFilter, results: [{ uid: username, cn: 'User', email: `${username}@company.com` }] });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
