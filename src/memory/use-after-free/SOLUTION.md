# Fix: CWE-416 (Use After Free)

## Key Defenses
1. **Null pointers after free** — `free(ptr); ptr = NULL;`
2. **Smart pointers (C++)** — `std::unique_ptr`, `std::shared_ptr` manage lifetimes automatically
3. **Use Rust** — Ownership system makes UAF impossible at compile time
4. **AddressSanitizer** — Detects UAF at runtime during testing
5. **Reference counting** — Track how many references exist before freeing
6. **Arena/pool allocators** — Free all memory at once at end of scope
