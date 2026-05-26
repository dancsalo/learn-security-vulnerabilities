# 🛡️ vuln-lab — CWE Top 25 Interactive Security Tutorial

An interactive CLI-driven educational tool for learning the **[2025 CWE Top 25 Most Dangerous Software Weaknesses](https://cwe.mitre.org/data/definitions/1435.html)**. Clone, install, and start exploiting vulnerable applications hands-on.

> ⚠️ **FOR EDUCATIONAL USE ONLY** — All vulnerable applications run on localhost. Never deploy this code to production or use these techniques against systems you don't own.

## 🚀 Quick Start

```bash
git clone <repo-url>
cd security-vulnerability-management

# Recommended: Docker (all 25 lessons work perfectly)
docker compose run --rm vuln-lab

# Alternative: Native (web lessons only — memory lessons need Linux)
npm install
npm start
```

## 📋 Prerequisites

**Docker (recommended):**
- Docker Engine 20+ or Docker Desktop / Rancher Desktop
- That's it — everything else is in the container

**Native (partial — web/access-control/input-validation only):**
- Node.js 18+
- GCC (optional, for memory lessons — but they won't work fully on macOS)

## 🎯 What You'll Learn

25 hands-on labs covering the most dangerous software weaknesses, organized into 4 categories:

### 🌐 Web Application Vulnerabilities (10 lessons)

| # | CWE | Vulnerability | Difficulty |
|---|-----|--------------|------------|
| 1 | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) | Cross-Site Scripting (XSS) | Beginner |
| 2 | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) | SQL Injection | Beginner |
| 3 | [CWE-352](https://cwe.mitre.org/data/definitions/352.html) | Cross-Site Request Forgery (CSRF) | Intermediate |
| 4 | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) | Path Traversal | Beginner |
| 5 | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) | OS Command Injection | Intermediate |
| 6 | [CWE-434](https://cwe.mitre.org/data/definitions/434.html) | Unrestricted File Upload | Intermediate |
| 7 | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) | Deserialization of Untrusted Data | Advanced |
| 8 | [CWE-77](https://cwe.mitre.org/data/definitions/77.html) | Command Injection | Intermediate |
| 9 | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) | Server-Side Request Forgery (SSRF) | Intermediate |
| 10 | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) | Code Injection | Advanced |

### 🧠 Memory Safety Vulnerabilities (7 lessons)

| # | CWE | Vulnerability | Difficulty |
|---|-----|--------------|------------|
| 11 | [CWE-787](https://cwe.mitre.org/data/definitions/787.html) | Out-of-bounds Write | Intermediate |
| 12 | [CWE-125](https://cwe.mitre.org/data/definitions/125.html) | Out-of-bounds Read | Intermediate |
| 13 | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) | Use After Free | Advanced |
| 14 | [CWE-476](https://cwe.mitre.org/data/definitions/476.html) | NULL Pointer Dereference | Beginner |
| 15 | [CWE-122](https://cwe.mitre.org/data/definitions/122.html) | Heap-based Buffer Overflow | Advanced |
| 16 | [CWE-121](https://cwe.mitre.org/data/definitions/121.html) | Stack-based Buffer Overflow | Intermediate |
| 17 | [CWE-120](https://cwe.mitre.org/data/definitions/120.html) | Classic Buffer Overflow | Beginner |

### 🔐 Access Control Vulnerabilities (5 lessons)

| # | CWE | Vulnerability | Difficulty |
|---|-----|--------------|------------|
| 18 | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) | Missing Authorization | Beginner |
| 19 | [CWE-306](https://cwe.mitre.org/data/definitions/306.html) | Missing Authentication | Beginner |
| 20 | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) | Incorrect Authorization | Intermediate |
| 21 | [CWE-284](https://cwe.mitre.org/data/definitions/284.html) | Improper Access Control | Intermediate |
| 22 | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) | IDOR (User-Controlled Key) | Beginner |

### 📥 Input Validation & Resource Management (3 lessons)

| # | CWE | Vulnerability | Difficulty |
|---|-----|--------------|------------|
| 23 | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) | Improper Input Validation | Beginner |
| 24 | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) | Resource Exhaustion (DoS) | Intermediate |
| 25 | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) | Information Disclosure | Beginner |

## 🏗️ How Each Lesson Works

```
┌─────────────────────────────────────────┐
│  1. READ    — Learn about the weakness  │
│  2. START   — Launch vulnerable app     │
│  3. EXPLOIT — Run the attack            │
│  4. FIX     — See the remediation       │
└─────────────────────────────────────────┘
```

Each lesson contains:
- `LESSON.md` — Educational content explaining the vulnerability
- `server.js` / `vulnerable.c` — The vulnerable application
- `exploit.js` — Automated exploit with annotated output
- `fix/` — The remediated version with explanation
- `SOLUTION.md` — Best practices and defense strategies

## 📁 Project Structure

```
├── bin/vuln-lab              # CLI entry point
├── cli/
│   ├── index.js              # Interactive menu
│   ├── runner.js             # Lesson lifecycle manager
│   └── lessons.js            # Lesson discovery
├── src/
│   ├── web/                  # Web application vulnerabilities
│   ├── memory/               # Memory safety (C programs)
│   ├── access-control/       # Auth/authz vulnerabilities
│   └── input-validation/     # Input handling & resource mgmt
└── package.json
```

## 🔒 Safety Notes

- Everything runs inside a Docker container (isolated from your host)
- Container auto-terminates after 1 hour (configurable via `VULN_LAB_TTL`)
- All servers bind to `127.0.0.1` (localhost only)
- Memory lessons may segfault — this is intentional and safe
- No actual data is stolen — exploits demonstrate concepts only
- ASLR is disabled inside the container for deterministic memory demos

## 📚 Reference

This project covers all weaknesses from the [CWE-1435: Weaknesses in the 2025 CWE Top 25 Most Dangerous Software Weaknesses](https://cwe.mitre.org/data/definitions/1435.html).

## 🤝 Contributing

Contributions welcome! Each lesson follows the standard structure:
1. Create a directory under the appropriate category
2. Add `lesson.json`, `LESSON.md`, vulnerable app, `exploit.js`, and `fix/`
3. Test that the exploit works against the vulnerable app

## 📄 License

MIT — Educational use encouraged.
