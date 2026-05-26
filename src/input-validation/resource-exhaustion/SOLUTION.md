# Fix: CWE-770 (Resource Exhaustion)

## Key Defenses
1. **Rate limiting** — Limit requests per IP/user (e.g., express-rate-limit)
2. **Request size limits** — `app.use(express.json({ limit: '1mb' }))`
3. **Pagination caps** — `const limit = Math.min(parseInt(req.query.limit) || 10, 100)`
4. **Timeout on operations** — Kill long-running operations
5. **Safe regexes** — Use `re2` library or avoid nested quantifiers
6. **Resource quotas** — Per-user storage/computation limits
7. **Circuit breakers** — Fail fast when resource thresholds are hit
