# Fix: CWE-22 (Path Traversal)

## Key Defenses
1. **Canonicalize then validate** — Use `path.resolve()` and verify the result starts with the allowed directory
2. **Whitelist approach** — Only serve files from a predefined list
3. **Reject `..` sequences** — But be careful of encoding bypasses (`%2e%2e`, etc.)
4. **Chroot/sandboxing** — Restrict the process's filesystem view

## Pattern
```js
const resolved = path.resolve(BASE_DIR, userInput);
if (!resolved.startsWith(BASE_DIR + path.sep)) {
  return res.status(403).send('Forbidden');
}
```
