# CWE-863: Incorrect Authorization

## What is it?
The application has an authorization check, but it's implemented incorrectly.
The check can be bypassed through logic flaws, type confusion, or parameter manipulation.

## Difference from CWE-862
- CWE-862: Authorization check is MISSING entirely
- CWE-863: Authorization check EXISTS but is WRONG

## Common Patterns
- Checking client-side role (easily modified)
- Case-sensitive comparison that can be bypassed
- Logic error in permission evaluation (OR instead of AND)
- Relying on request headers (X-User-Role) that clients control

## In This Lab
An API where the role check can be bypassed by manipulating a client-controlled header
or exploiting a logic flaw in the permission system.
