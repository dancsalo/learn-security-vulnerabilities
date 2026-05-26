# CWE-352: Cross-Site Request Forgery (CSRF)

## What is it?
CSRF tricks an authenticated user's browser into sending a forged request to a
vulnerable web application. Since the browser automatically attaches cookies,
the server processes the request as if the user intended it.

## How It Works
1. User is logged into `bank.com`
2. User visits `evil.com` (or clicks a link)
3. `evil.com` contains a hidden form that auto-submits to `bank.com/transfer`
4. Browser sends the request with the user's session cookie
5. Bank processes the transfer as a legitimate request

## Real-World Impact
- Unauthorized fund transfers
- Password/email changes
- Account takeover
- Administrative actions performed unknowingly

## In This Lab
A banking app with no CSRF protection. We'll craft a malicious page that auto-submits
a money transfer when an authenticated user visits it.
