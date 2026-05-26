# Fix: CWE-200 (Information Disclosure)

## Key Defenses
1. **Minimal API responses** — Only return fields the user needs (DTO pattern)
2. **Generic error messages** — Never expose stack traces, SQL queries, or internal paths
3. **Remove debug endpoints** — Use environment-based feature flags
4. **Response filtering** — Strip sensitive fields in middleware
5. **Security headers** — `X-Content-Type-Options`, `Server` header removal
6. **Logging vs. displaying** — Log details server-side, show generic messages to clients

## Example DTO Pattern
```js
// WRONG: res.json(user)  ← returns ALL fields
// RIGHT:
res.json({ id: user.id, username: user.username, email: user.email });
```
