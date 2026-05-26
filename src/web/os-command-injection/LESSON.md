# CWE-78: OS Command Injection

## What is it?
OS Command Injection occurs when user input is passed to a system shell without
sanitization. Attackers can append shell metacharacters (`;`, `|`, `&&`, `` ` ``)
to execute arbitrary operating system commands.

## Common Payloads
- `; cat /etc/passwd`
- `| whoami`
- `$(id)`
- `` `uname -a` ``

## Real-World Impact
- Full system compromise (RCE)
- Data exfiltration
- Lateral movement in the network
- Cryptocurrency mining / botnet enrollment

## In This Lab
A "network utility" web app that pings a user-specified host by passing input
directly to `child_process.exec()`. We'll inject commands after the hostname.
