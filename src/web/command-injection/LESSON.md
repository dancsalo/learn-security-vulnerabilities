# CWE-77: Command Injection (Generic)

## What is it?
While CWE-78 is specific to OS commands, CWE-77 covers command injection in ANY
command interpreter — including database CLIs, mail servers, LDAP, and custom
command parsers.

## Difference from CWE-78
- **CWE-78**: Specifically OS shell commands (bash, cmd.exe)
- **CWE-77**: Any command language (SMTP commands, LDAP queries, custom DSLs)

## Attack Vectors
- SMTP header injection: `attacker@evil.com\r\nBCC: victim@company.com`
- LDAP injection: `*)(uid=*)`
- Custom CLI parsers that don't escape arguments

## In This Lab
A mail-sending feature that constructs SMTP commands from user input, allowing
injection of additional email headers/recipients.
