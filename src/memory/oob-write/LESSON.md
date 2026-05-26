# CWE-787: Out-of-bounds Write

## What is it?
An out-of-bounds write occurs when a program writes data past the end (or before
the beginning) of an allocated buffer. This can overwrite adjacent memory,
corrupting data structures, function pointers, or return addresses.

## Why It's #2 on the CWE Top 25
OOB writes are the foundation of most memory corruption exploits. They enable:
- Code execution (overwriting return addresses or function pointers)
- Denial of service (corrupting program state)
- Privilege escalation

## Common Causes
- Writing past array bounds without length checks
- Off-by-one errors in loop conditions
- Integer overflow leading to small allocations for large writes
- `strcpy()` / `sprintf()` without bounds checking

## In This Lab
A C program that writes user input into a fixed-size buffer without bounds checking,
demonstrating how adjacent variables get corrupted.
