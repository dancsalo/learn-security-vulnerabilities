# Fix: CWE-639 (IDOR)

## Key Defenses
1. **Verify ownership** — Always check `resource.owner === req.user.id`
2. **Use indirect references** — Map session-based references to actual IDs
3. **UUIDs over sequential IDs** — Harder to enumerate (but NOT a security control alone)
4. **Access control tests** — Automated tests that verify user A cannot access user B's data
5. **Query scoping** — `SELECT * FROM orders WHERE id=? AND user_id=?`
