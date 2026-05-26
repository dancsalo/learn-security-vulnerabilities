# Fix: CWE-863 (Incorrect Authorization)

## Key Defenses
1. **Server-side role determination** — NEVER trust client headers for role/identity
2. **Signed tokens (JWT)** — Role embedded in a cryptographically signed token
3. **Logic review** — Audit authorization conditions (AND vs OR, negation errors)
4. **Unit tests for authz** — Test each endpoint with each role combination
5. **Principle of least privilege** — Default deny, explicitly grant permissions
