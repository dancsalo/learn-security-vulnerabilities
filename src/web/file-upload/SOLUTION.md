# Fix: CWE-434 (Unrestricted File Upload)

## Key Defenses
1. **Validate file extension** — Whitelist allowed extensions (not blacklist)
2. **Check magic bytes** — Verify file signatures match expected format
3. **Rename uploaded files** — Use random names to prevent execution
4. **Store outside webroot** — Never serve uploads from a script-executable directory
5. **Set response headers** — `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`
6. **Use a CDN/separate domain** — Serve uploads from a cookieless domain
7. **Antivirus scanning** — Scan uploads for known malware
