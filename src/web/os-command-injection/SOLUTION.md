# Fix: CWE-78 (OS Command Injection)

## Key Defenses
1. **Avoid shell commands entirely** — Use language-native libraries (e.g., `dns.resolve()` instead of `nslookup`)
2. **Use `execFile` not `exec`** — `execFile` doesn't invoke a shell, preventing metacharacter interpretation
3. **Input validation** — Whitelist allowed characters for hostnames: `/^[a-zA-Z0-9.\-]+$/`
4. **Least privilege** — Run the app as a restricted user with minimal permissions

## Critical Rule
Never pass user input to `exec()`, `system()`, `os.popen()`, or backticks.
