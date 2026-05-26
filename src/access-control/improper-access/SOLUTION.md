# Fix: CWE-284 (Improper Access Control)

## Key Defenses
1. **Ownership verification** — Check that the requesting user owns the resource
2. **Use indirect references** — Map user-facing IDs to internal IDs server-side
3. **Default deny** — Only allow access to explicitly permitted resources
4. **Directory listing disabled** — Never expose file listings
5. **Access control matrix** — Define who can access what, enforce systematically
