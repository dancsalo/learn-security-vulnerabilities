# Fix: CWE-89 (SQL Injection)

## Key Changes
1. **Parameterized queries** — Use `?` placeholders, never string concatenation
2. **Input type validation** — Cast numeric inputs with `parseInt()` before use
3. **Least privilege** — Database user should only have SELECT on needed tables
4. **ORM usage** — ORMs like Sequelize/Prisma parameterize by default

## Example (Node.js + better-sqlite3)
```js
// VULNERABLE
db.exec(`SELECT * FROM users WHERE id = ${req.params.id}`);

// FIXED
db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
```

## Defense in Depth
- Web Application Firewall (WAF) rules for SQLi patterns
- Stored procedures with parameterized inputs
- Regular security scanning (sqlmap, etc.)
