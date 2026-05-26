# CWE-79: Cross-Site Scripting (XSS)

## What is it?
Cross-Site Scripting (XSS) occurs when an application includes untrusted data in a web
page without proper validation or escaping. This allows attackers to execute scripts in
the victim's browser, hijacking sessions, defacing websites, or redirecting users.

## Types
- **Reflected XSS**: Payload is in the request (URL, form) and reflected back immediately
- **Stored XSS**: Payload is stored (database) and served to other users later
- **DOM-based XSS**: Payload is processed by client-side JavaScript

## Real-World Impact
- Session hijacking (steal cookies)
- Credential theft (fake login forms)
- Malware distribution
- Defacement

## In This Lab
The vulnerable server reflects user input directly into HTML without sanitization.
We'll inject a `<script>` tag via a search parameter to demonstrate reflected XSS.

## Related CWEs
- CWE-80: Improper Neutralization of Script-Related HTML Tags
- CWE-116: Improper Encoding or Escaping of Output
