# Fix: CWE-122 (Heap Buffer Overflow)

## Key Defenses
1. **Use sized allocations** — Always track and enforce buffer sizes
2. **Safe copy functions** — `memcpy` with min(input_len, buf_size)
3. **Heap hardening** — Modern allocators (jemalloc, hardened_malloc) add guard pages
4. **ASAN** — AddressSanitizer detects heap overflows immediately
5. **Use Rust/Go** — Bounds-checked by default
