# Fix: CWE-125 (Out-of-bounds Read)

## Key Defenses
1. **Always validate indices** — Check `index >= 0 && index < array_size` before access
2. **Use the actual length** — Never trust a user-supplied length field (Heartbleed lesson)
3. **Safe languages** — Rust panics on OOB access, Java/Go throw exceptions
4. **AddressSanitizer** — Compile with `-fsanitize=address` to catch OOB reads
5. **Bounds-checked APIs** — Use `strnlen`, `memchr` with explicit limits
