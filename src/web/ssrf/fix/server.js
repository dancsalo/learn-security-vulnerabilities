// FIXED: URL validation and allowlisting
const express = require('express');
const { URL } = require('url');
const app = express();

const ALLOWED_DOMAINS = ['example.com', 'api.github.com', 'httpbin.org'];
const BLOCKED_IPS = ['127.0.0.1', '0.0.0.0', '169.254.169.254', '::1'];

app.get('/fetch', (req, res) => {
  const urlStr = req.query.url;
  if (!urlStr) return res.status(400).send('Missing url');

  try {
    const parsed = new URL(urlStr);

    // FIXED: Only allow HTTPS
    if (parsed.protocol !== 'https:') {
      return res.status(400).json({ error: 'Only HTTPS URLs allowed' });
    }

    // FIXED: Block internal/private IPs
    if (BLOCKED_IPS.includes(parsed.hostname) || parsed.hostname.startsWith('10.') ||
        parsed.hostname.startsWith('192.168.') || parsed.hostname.startsWith('172.')) {
      return res.status(403).json({ error: 'Internal addresses are blocked' });
    }

    // FIXED: Allowlist domains
    if (!ALLOWED_DOMAINS.includes(parsed.hostname)) {
      return res.status(403).json({ error: 'Domain not in allowlist' });
    }

    // Proceed with fetch...
  } catch (e) {
    return res.status(400).json({ error: 'Invalid URL' });
  }
});
