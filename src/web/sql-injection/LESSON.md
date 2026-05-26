# CWE-89: SQL Injection

## What is it?
SQL Injection occurs when user-supplied data is included in SQL queries without
proper sanitization or parameterization. Attackers can modify query logic to
bypass authentication, extract data, modify records, or even execute system commands.

## Attack Vectors
- Login bypass: `' OR '1'='1' --`
- Data extraction: `' UNION SELECT username, password FROM users --`
- Blind SQLi: Inferring data through true/false responses or time delays

## Real-World Impact
- Full database compromise (all user data, credentials, PII)
- Authentication bypass
- Data modification or deletion
- In some cases, OS-level command execution via `xp_cmdshell` or `INTO OUTFILE`

## In This Lab
A login form that directly concatenates user input into a SQL query. We'll bypass
authentication using a classic `' OR '1'='1` payload.

## Related CWEs
- CWE-564: SQL Injection: Hibernate
- CWE-943: Improper Neutralization in Data Query Logic
