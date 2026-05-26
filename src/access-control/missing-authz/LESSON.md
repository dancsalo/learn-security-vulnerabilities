# CWE-862: Missing Authorization

## What is it?
The application performs an action without verifying that the requesting user has
the necessary privileges. Authentication (who you are) is present, but authorization
(what you're allowed to do) is missing.

## Key Difference
- **Authentication** (CWE-306): "Are you logged in?"
- **Authorization** (CWE-862): "Are you allowed to do THIS specific thing?"

## Common Patterns
- Admin endpoints accessible to regular users
- No role check on sensitive operations
- Horizontal privilege escalation (user A accesses user B's data)

## In This Lab
An API where authenticated users can access admin functions (delete users, change
settings) because the server never checks their role.
