# Fix: CWE-20 (Improper Input Validation)

## Key Defenses
1. **Validate on the server** — Never rely on client-side validation alone
2. **Use schema validation** — Libraries like Joi, Zod, or JSON Schema
3. **Whitelist over blacklist** — Define what's ALLOWED, reject everything else
4. **Type checking** — Ensure numbers are numbers, emails are emails
5. **Range checking** — `quantity > 0 && quantity < MAX_ORDER`
6. **URL validation** — Only redirect to same-origin or allowlisted domains

## Example
```js
const schema = Joi.object({
  quantity: Joi.number().integer().min(1).max(999).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(13).max(120).required(),
});
```
