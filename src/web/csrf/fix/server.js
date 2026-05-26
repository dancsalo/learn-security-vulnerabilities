// FIXED: CSRF token validation
const express = require('express');
const crypto = require('crypto');
const app = express();
const PORT = process.env.PORT || 3003;
app.use(express.urlencoded({ extended: true }));

const csrfTokens = new Map();

function generateCsrfToken(sessionId) {
  const token = crypto.randomBytes(32).toString('hex');
  csrfTokens.set(sessionId, token);
  return token;
}

function validateCsrfToken(sessionId, token) {
  return csrfTokens.get(sessionId) === token;
}

// Transfer now requires a valid CSRF token
app.post('/transfer', (req, res) => {
  const session = sessions[req.cookies.session];
  if (!session) return res.status(401).send('Not logged in');

  // FIXED: Validate CSRF token
  if (!validateCsrfToken(req.cookies.session, req.body._csrf)) {
    return res.status(403).send('Invalid CSRF token — request rejected');
  }

  // ... process transfer
});

// Forms include the CSRF token as a hidden field
// <input type="hidden" name="_csrf" value="${generateCsrfToken(sid)}" />

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${server.address().port}`);
});
