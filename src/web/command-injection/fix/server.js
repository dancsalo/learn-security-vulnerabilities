// FIXED: Input sanitization for command interpreters
const express = require('express');
const app = express();
app.use(express.json());

// FIXED: Validate and sanitize email addresses
function isValidEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

// FIXED: Escape LDAP special characters
function escapeLdap(input) {
  return input.replace(/[\\*()&|!=/><~\x00]/g, (c) => '\\' + c.charCodeAt(0).toString(16));
}

app.post('/send', (req, res) => {
  const { to } = req.body;
  if (!isValidEmail(to)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  // Use a proper email library (nodemailer) instead of raw SMTP commands
});

app.get('/search', (req, res) => {
  const username = escapeLdap(req.query.username || '');
  const ldapFilter = `(&(objectClass=user)(uid=${username}))`;
  // Escaped characters prevent filter modification
});
