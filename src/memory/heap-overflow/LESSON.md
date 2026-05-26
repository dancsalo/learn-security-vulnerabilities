# CWE-122: Heap-based Buffer Overflow

## What is it?
A heap overflow occurs when data is written beyond the bounds of a dynamically
allocated buffer (from `malloc`, `new`, etc.). Unlike stack overflows, heap overflows
corrupt heap metadata and adjacent heap objects.

## Why Heap Overflows Are Dangerous
- Overwrite heap management structures → arbitrary write primitive
- Overwrite adjacent objects (function pointers, virtual tables)
- More reliable than stack overflows (no stack canaries to bypass)

## In This Lab
A program that allocates a heap buffer for user input but doesn't validate the
input length, allowing overflow into adjacent heap allocations.
