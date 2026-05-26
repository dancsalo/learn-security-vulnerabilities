# CWE-416: Use After Free

## What is it?
Use-after-free (UAF) occurs when a program continues to use a pointer after the
memory it points to has been freed. If the freed memory is reallocated for a
different purpose, the dangling pointer now accesses the wrong data.

## Why It's Dangerous
- Freed memory can be reallocated with attacker-controlled data
- The program then uses the attacker's data as if it were the original structure
- If the structure contains function pointers, attacker gains code execution

## Real-World Impact
- Browser exploits (Chrome, Firefox — most browser CVEs are UAF)
- Kernel exploits (Linux kernel UAF → root)
- Used in every major exploit chain

## In This Lab
A user management system where a deleted user's memory is reused, allowing
an attacker to inject a fake user object with admin privileges.
