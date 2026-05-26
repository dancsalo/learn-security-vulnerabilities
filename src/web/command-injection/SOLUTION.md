# Fix: CWE-77 (Command Injection)

## Key Defenses
1. **Use libraries, not raw commands** — Use nodemailer (not SMTP strings), ldapjs (not filter strings)
2. **Input validation** — Strict regex for expected formats (emails, usernames)
3. **Escape special characters** — Each command language has its own metacharacters to escape
4. **Parameterized interfaces** — Use APIs that separate commands from data
5. **Reject CRLF** — Strip `\r\n` from any input that will be used in line-based protocols
