# CWE-918: Server-Side Request Forgery (SSRF)

## What is it?
SSRF occurs when an attacker can make the server-side application send HTTP requests
to an arbitrary destination. The server acts as a proxy, allowing access to internal
services that are not directly reachable from the internet.

## Why It's Dangerous
- The server is often on an internal network with access to:
  - Cloud metadata APIs (AWS `169.254.169.254`, GCP, Azure)
  - Internal microservices
  - Databases, caches (Redis, Memcached)
  - Admin panels

## Famous Exploits
- **Capital One breach (2019)**: SSRF to AWS metadata → IAM credentials → 100M records
- Cloud metadata endpoints: `http://169.254.169.254/latest/meta-data/iam/security-credentials/`

## In This Lab
A URL preview/fetching feature that follows user-provided URLs. We'll make it
request internal services and cloud metadata endpoints.
