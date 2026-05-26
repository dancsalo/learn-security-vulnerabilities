# CWE-284: Improper Access Control

## What is it?
This is the parent class for all access control weaknesses. It covers any situation
where the application fails to properly restrict access to resources or functionality.
This includes both missing and incorrect checks.

## Covers
- Insecure Direct Object References
- Forced browsing (accessing URLs not linked in UI)
- Horizontal/Vertical privilege escalation
- Metadata manipulation (hidden fields, cookies)

## In This Lab
A file management system where users can access any file by guessing/modifying the
URL path, even files belonging to other users or system files.
