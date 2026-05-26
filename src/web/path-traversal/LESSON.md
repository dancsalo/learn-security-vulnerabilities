# CWE-22: Path Traversal

## What is it?
Path traversal (directory traversal) occurs when an application uses user input to
construct file paths without properly neutralizing sequences like `../`. Attackers
can escape the intended directory and access arbitrary files on the system.

## Common Payloads
- `../../../etc/passwd` — Read system user list (Linux)
- `..\\..\\windows\\system32\\config\\sam` — Windows SAM file
- `....//....//etc/shadow` — Double-encoding bypass

## Real-World Impact
- Reading sensitive configuration files (database credentials, API keys)
- Accessing source code
- Reading `/etc/shadow` for password cracking
- In write scenarios: overwriting files, uploading webshells

## In This Lab
A file server that serves static files based on a URL parameter. We'll use `../`
sequences to read `/etc/passwd` (or equivalent).
