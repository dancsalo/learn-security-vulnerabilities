# Fix: CWE-94 (Code Injection)

## Key Defenses
1. **Never use `eval()`** — Use purpose-built parsers (math.js for expressions, Handlebars for templates)
2. **Input allowlisting** — Only allow expected characters (numbers, operators for a calculator)
3. **Sandboxing** — If dynamic code is necessary, use VM2 or isolated-vm
4. **Content Security Policy** — Prevents client-side eval
5. **Static templates** — Use compiled template engines that don't allow arbitrary code

## The Rule
If you see `eval()`, `new Function()`, `setTimeout(string)`, or `vm.runInThisContext(userInput)` — it's a vulnerability.
