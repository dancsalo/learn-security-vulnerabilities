# Fix: CWE-352 (CSRF)

## Key Defenses
1. **CSRF tokens** — Include a random, session-bound token in every state-changing form
2. **SameSite cookies** — Set `SameSite=Strict` or `SameSite=Lax` on session cookies
3. **Origin/Referer checking** — Verify the request originates from your domain
4. **Custom request headers** — AJAX requests can include `X-Requested-With` (CORS blocks cross-origin)

## Modern Best Practice
```
Set-Cookie: session=abc123; SameSite=Strict; HttpOnly; Secure
```
SameSite=Strict prevents the browser from sending cookies on cross-origin requests entirely.
