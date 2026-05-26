# CWE-200: Exposure of Sensitive Information to an Unauthorized Actor

## What is it?
The application unintentionally exposes sensitive information through error messages,
debug output, API responses, or metadata. This information helps attackers plan
further attacks.

## Types of Exposed Information
- Stack traces with file paths and line numbers
- Database error messages revealing schema
- API responses with more data than the user should see
- Debug/verbose mode left enabled in production
- Comments in HTML/JS source code
- .git directories, .env files exposed

## Real-World Impact
- Reconnaissance for further attacks
- Credential exposure (API keys in error logs)
- PII leakage (SSN, medical records, financial data)
- Regulatory violations (GDPR, HIPAA, PCI-DSS)

## In This Lab
An API that leaks sensitive data through verbose error messages, debug endpoints,
and overly-detailed API responses.
