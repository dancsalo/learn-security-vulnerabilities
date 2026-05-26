# Fix: CWE-787 (Out-of-bounds Write)

## Key Defenses
1. **Use bounds-checked functions** — `strncpy`, `snprintf`, `memcpy_s` instead of `strcpy`, `sprintf`
2. **Use safe languages** — Rust, Go, Java have built-in bounds checking
3. **Enable compiler protections** — Stack canaries (`-fstack-protector-all`), ASLR, DEP/NX
4. **Static analysis** — Tools like Coverity, CodeQL detect potential overflows
5. **AddressSanitizer** — Compile with `-fsanitize=address` during development
6. **Use C++ containers** — `std::string`, `std::vector` instead of raw arrays
