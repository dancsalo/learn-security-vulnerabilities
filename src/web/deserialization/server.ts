import express, { Request, Response } from 'express';
const app: express.Application = express();
const PORT: number = Number(process.env.PORT) || 3007;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// VULNERABLE: Custom deserialization that uses eval (simulates node-serialize behavior)
function unsafeDeserialize(serialized) {
  // This simulates how libraries like node-serialize work internally
  // They use eval() or Function() to reconstruct objects, including functions
  try {
    const obj = JSON.parse(serialized);
    // VULNERABLE: If a property looks like a function, we "revive" it
    for (const key of Object.keys(obj)) {
      if (typeof obj[key] === 'string' && obj[key].startsWith('_$$ND_FUNC$$_')) {
        const funcBody = obj[key].replace('_$$ND_FUNC$$_', '');
        obj[key] = eval('(' + funcBody + ')');
        // Auto-invoke if it's an IIFE pattern
        if (typeof obj[key] === 'function') {
          obj[key] = obj[key]();
        }
      }
    }
    return obj;
  } catch (e) {
    return { error: e.message };
  }
}

app.get('/', (req, res) => {
  res.send(`
    <h1>User Profile Service</h1>
    <p>Send a JSON payload to POST /profile to update your profile.</p>
    <p>The server deserializes the data to reconstruct your profile object.</p>
    <form method="POST" action="/profile">
      <textarea name="data" rows="5" cols="60">{"username":"alice","role":"user"}</textarea><br/>
      <button type="submit">Update Profile</button>
    </form>
  `);
});

// VULNERABLE: Deserializes user-controlled data
app.post('/profile', (req, res) => {
  const data = req.body.data || JSON.stringify(req.body);
  console.log(`  [DESERIALIZE] Input: ${data}`);

  const profile = unsafeDeserialize(data);
  console.log(`  [DESERIALIZE] Result:`, profile);

  res.json({ message: 'Profile updated', profile });
});

// Endpoint that reads serialized data from a cookie
app.get('/session', (req, res) => {
  const sessionData = req.headers['x-session-data'];
  if (sessionData) {
    const decoded = Buffer.from(sessionData as string, 'base64').toString();
    console.log(`  [SESSION] Deserializing: ${decoded}`);
    const session = unsafeDeserialize(decoded);
    res.json({ session });
  } else {
    res.json({ message: 'No session data provided' });
  }
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${(server.address() as any).port}`);
});
