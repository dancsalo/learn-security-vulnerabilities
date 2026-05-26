# CWE-502: Deserialization of Untrusted Data

## What is it?
Deserialization vulnerabilities occur when an application deserializes (converts back
to an object) data from an untrusted source without validation. Attackers can craft
malicious serialized objects that, when deserialized, execute arbitrary code.

## Affected Languages
- **Java**: `ObjectInputStream.readObject()` — most notorious (Apache Commons, Log4Shell-adjacent)
- **PHP**: `unserialize()` — POP chains
- **Python**: `pickle.loads()` — arbitrary code execution
- **Node.js**: `node-serialize`, YAML, `eval()`-based parsers
- **.NET**: `BinaryFormatter`, `XmlSerializer`

## Real-World Impact
- Remote Code Execution (RCE)
- Complete server takeover
- Used in major breaches (Equifax, many others)

## In This Lab
A Node.js app that uses `node-serialize` (which uses `eval()` internally) to
deserialize user session data from cookies. We'll craft a payload that executes
system commands during deserialization.
