# Fix: CWE-502 (Deserialization of Untrusted Data)

## Key Defenses
1. **Never deserialize untrusted data** — Use data-only formats (JSON) with strict parsing
2. **No `eval()` or `Function()`** — Never use these to reconstruct objects
3. **Schema validation** — Validate all deserialized data against a strict schema
4. **Use allowlists** — Only permit known classes/types to be deserialized
5. **Integrity checks** — Sign serialized data (HMAC) to detect tampering
6. **Avoid native serialization** — Don't use `pickle`, `ObjectInputStream`, `unserialize()` on user input

## Language-Specific
- **Java**: Use `ObjectInputFilter` (JEP 290), avoid `ObjectInputStream` with untrusted data
- **Python**: Never `pickle.loads()` untrusted data; use JSON
- **Node.js**: Stick to `JSON.parse()`; avoid `node-serialize`, `js-yaml` with `!!python/object`
