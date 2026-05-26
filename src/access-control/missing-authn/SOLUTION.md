# Fix: CWE-306 (Missing Authentication)

## Key Defenses
1. **Authentication required by default** — All routes require auth unless explicitly public
2. **Network-level protection** — Internal services behind VPN/firewall, not internet-facing
3. **API keys/tokens** — At minimum, require bearer tokens for API access
4. **mTLS** — Mutual TLS for service-to-service communication
5. **Security scanning** — Tools that detect exposed admin interfaces

## Common Mistakes
- "It's internal only" (then it gets exposed accidentally)
- "We'll add auth later" (you won't)
- Debug/admin endpoints left enabled in production
