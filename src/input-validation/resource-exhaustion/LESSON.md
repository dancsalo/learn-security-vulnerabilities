# CWE-770: Allocation of Resources Without Limits or Throttling

## What is it?
The application allocates resources (memory, CPU, disk, connections, threads)
based on user input without imposing limits. Attackers can exhaust resources,
causing Denial of Service (DoS).

## Attack Vectors
- Sending extremely large request bodies
- Requesting very large page sizes (GET /api/users?limit=999999999)
- Creating millions of sessions/connections
- Uploading files without size limits
- ReDoS: crafted regexes that cause exponential backtracking

## Real-World Impact
- Service outage (DoS)
- Resource starvation for other users
- Increased cloud costs (billing attack)
- Server crashes from OOM

## In This Lab
An API with no rate limiting and no size limits on allocations.
