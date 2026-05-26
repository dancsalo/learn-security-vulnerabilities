// FIXED: Resource limits
const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

// FIXED: Strict body size limit
app.use(express.json({ limit: '1mb' }));

// FIXED: Rate limiting
app.use(rateLimit({ windowMs: 60000, max: 100 }));

app.get('/api/generate', (req, res) => {
  const size = Math.min(parseInt(req.query.size) || 100, 1000); // FIXED: cap at 1000
  const data = new Array(size).fill('x');
  res.json({ generated: data.length });
});

app.get('/api/users', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 10, 100); // FIXED: max 100
  // ...
});
