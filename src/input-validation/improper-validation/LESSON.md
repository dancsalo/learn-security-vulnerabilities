# CWE-20: Improper Input Validation

## What is it?
The application receives input but does not validate it (or validates incorrectly)
before using it. This is the root cause of many other vulnerabilities.

## Why It's Foundational
CWE-20 is the parent of many injection flaws. When input isn't validated:
- Special characters enable SQL injection (CWE-89)
- Path separators enable path traversal (CWE-22)
- Shell metacharacters enable command injection (CWE-78)
- Extreme values cause integer overflow, buffer overflow, or DoS

## Common Failures
- No validation at all (trusting the client)
- Client-side only validation (easily bypassed)
- Incomplete validation (blocks some attacks but not all)
- Wrong validation (checking the wrong property)

## In This Lab
An API that accepts age, email, and quantity parameters without proper validation,
allowing negative numbers, invalid formats, and extreme values.
