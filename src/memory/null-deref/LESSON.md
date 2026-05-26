# CWE-476: NULL Pointer Dereference

## What is it?
A NULL pointer dereference occurs when a program attempts to read or write through
a pointer that is NULL (address 0x0). This typically causes a crash (segfault)
but can sometimes be exploited for code execution (in kernel space) or DoS.

## Impact
- **Denial of Service** — Most common: program crashes
- **Code Execution** — In kernel context, page 0 can sometimes be mapped
- **Information Disclosure** — Error messages may leak internal state

## Common Causes
- Forgetting to check `malloc()` return value
- Dereferencing before null check
- Race conditions where pointer is cleared by another thread
- Error paths that don't handle null properly

## In This Lab
A program that fails to check if memory allocation succeeded, leading to a crash
when the system is under memory pressure or input is invalid.
