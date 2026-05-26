# CWE-94: Code Injection

## What is it?
Code injection occurs when an application generates code from user input and then
executes it. Unlike command injection (CWE-77/78) which targets OS commands, code
injection targets the application's own runtime (JavaScript, Python, Ruby, etc.).

## Common Vectors
- `eval()` with user input
- Template injection (SSTI): `{{7*7}}` → `49`
- `new Function()` constructor
- Dynamic `require()` / `import()`
- `setTimeout(userInput)` / `setInterval(userInput)`

## Difference from CWE-78
- CWE-78: Injects into OS shell (bash, cmd)
- CWE-94: Injects into the application's language runtime (JS, Python, etc.)

## In This Lab
A "calculator" feature that uses `eval()` to process math expressions. We'll
inject JavaScript code to access the server's environment and filesystem.
