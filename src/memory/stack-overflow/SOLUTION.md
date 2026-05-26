# Fix: CWE-121 (Stack Buffer Overflow)

## Key Defenses
1. **Bounds-checked I/O** — Never use `gets()`, use `fgets(buf, size, stdin)`
2. **Stack canaries** — Compile with `-fstack-protector-all`
3. **ASLR** — Randomizes stack address (enabled by OS)
4. **DEP/NX** — Mark stack non-executable (prevents shellcode)
5. **Use safe languages** — Rust, Go, Java don't have stack overflows
6. **Static analysis** — Detect unbounded copies at compile time
