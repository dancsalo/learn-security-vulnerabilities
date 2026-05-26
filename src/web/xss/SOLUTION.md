# Fix: CWE-79 (XSS)

## Key Changes
1. **Output encoding** — All user input is HTML-escaped before being inserted into the page
2. **Content Security Policy** — Add `Content-Security-Policy` header to prevent inline scripts
3. **Use a template engine** — Engines like EJS/Handlebars auto-escape by default

## Best Practices
- Never use `.innerHTML` or template literals to inject user data into HTML
- Use `textContent` for DOM manipulation in client-side code
- Implement CSP headers: `Content-Security-Policy: default-src 'self'`
- Use HTTP-only cookies to prevent JavaScript access to session tokens
- Consider libraries like DOMPurify for sanitizing rich HTML content
