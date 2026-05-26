# CWE-121: Stack-based Buffer Overflow

## What is it?
A stack buffer overflow occurs when data is written past the bounds of a local
(stack-allocated) variable. This can overwrite the saved return address, giving
the attacker control of the instruction pointer (EIP/RIP).

## Classic Exploitation
1. Overflow a local buffer on the stack
2. Overwrite the saved return address with address of attacker's shellcode
3. When the function returns, execution jumps to shellcode

## Modern Mitigations
- Stack canaries (detect overwrites before return)
- ASLR (randomize stack addresses)
- DEP/NX (mark stack as non-executable)
- These can often be bypassed with ROP chains

## In This Lab
A program with a classic `gets()`-style vulnerability that overwrites the return address.
