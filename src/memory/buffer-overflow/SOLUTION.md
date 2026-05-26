# Fix: CWE-120 (Classic Buffer Overflow)

## The Rule: Never use unbounded copy functions

| Dangerous | Safe Alternative |
|-----------|-----------------|
| `strcpy(dst, src)` | `strncpy(dst, src, sizeof(dst)-1)` |
| `sprintf(dst, ...)` | `snprintf(dst, sizeof(dst), ...)` |
| `gets(buf)` | `fgets(buf, sizeof(buf), stdin)` |
| `strcat(dst, src)` | `strncat(dst, src, remaining)` |

## Modern Approach
Use languages with bounds checking (Rust, Go, Java) or C++ `std::string`.
