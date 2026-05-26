# Fix: CWE-476 (NULL Pointer Dereference)

## Key Defenses
1. **Always check return values** — `if (ptr == NULL) { handle_error(); return; }`
2. **Use languages with null safety** — Rust (`Option<T>`), Kotlin, Swift
3. **Compiler warnings** — Enable `-Wall -Wextra` to catch uninitialized pointers
4. **Static analysis** — Clang analyzer, Coverity detect null dereference paths
5. **Defensive programming** — Assert preconditions at function entry
