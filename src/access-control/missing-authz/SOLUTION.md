# Fix: CWE-862 (Missing Authorization)

## Key Defenses
1. **Role-based middleware** — Check roles on EVERY endpoint, not just some
2. **Default deny** — All routes require authorization unless explicitly public
3. **Centralized authz** — Don't scatter `if (user.role === 'admin')` everywhere; use middleware
4. **Attribute-based access control (ABAC)** — For complex scenarios
5. **Automated testing** — Test every endpoint with each role to verify access control
