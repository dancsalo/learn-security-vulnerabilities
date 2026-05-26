# CWE-434: Unrestricted Upload of File with Dangerous Type

## What is it?
When an application allows file uploads without proper validation of file type,
content, or extension, attackers can upload executable scripts (web shells,
malware) that get executed by the server.

## Attack Vectors
- Upload `.php`, `.jsp`, `.aspx` web shells
- Upload `.html` with JavaScript for stored XSS
- Bypass extension filters with double extensions: `shell.php.jpg`
- MIME type spoofing: changing Content-Type header

## Real-World Impact
- Remote Code Execution via web shell
- Complete server compromise
- Data exfiltration
- Pivot point for lateral movement

## In This Lab
An image upload feature that only checks the Content-Type header (easily spoofed).
We'll upload a "PHP web shell" disguised as an image.
