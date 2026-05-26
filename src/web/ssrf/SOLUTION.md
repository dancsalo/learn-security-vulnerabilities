# Fix: CWE-918 (SSRF)

## Key Defenses
1. **URL allowlisting** — Only permit requests to known-good domains
2. **Block private/internal IPs** — Reject 10.x, 172.16-31.x, 192.168.x, 127.x, 169.254.x
3. **Require HTTPS** — Prevents accessing many internal services (which use HTTP)
4. **DNS rebinding protection** — Resolve DNS first, then check the IP before connecting
5. **Network segmentation** — The server shouldn't have access to metadata/internal services
6. **IMDSv2 (AWS)** — Requires a PUT request with a TTL header (blocks simple GETs)
7. **Disable redirects** — Or re-validate after each redirect
