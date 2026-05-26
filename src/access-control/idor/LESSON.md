# CWE-639: Authorization Bypass Through User-Controlled Key (IDOR)

## What is it?
Insecure Direct Object Reference (IDOR) occurs when an application uses user-supplied
input (like an ID in a URL) to directly access objects without verifying that the
user is authorized to access that specific object.

## Classic Pattern
- `GET /api/orders/1234` — User can change 1234 to 1235 and see another user's order
- `GET /api/invoices?user_id=5` — Change user_id to access other users' invoices

## Why It's So Common
- Developers think sequential IDs won't be guessed (they will)
- Frontend hides the links, but the API doesn't enforce access control
- Often found in mobile APIs

## In This Lab
A banking API where you can view any account's balance and transactions just by
changing the account ID in the URL.
