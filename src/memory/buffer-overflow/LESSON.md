# CWE-120: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')

## What is it?
This is the most general form of buffer overflow — using functions like `strcpy()`,
`sprintf()`, or `memcpy()` without verifying that the source data fits in the
destination buffer.

## Difference from CWE-121/122
- CWE-120: The general case (any buffer, any location)
- CWE-121: Specifically stack buffers
- CWE-122: Specifically heap buffers

## Historic Significance
The Morris Worm (1988) exploited a buffer overflow in `fingerd` using `gets()`.
This vulnerability class has been known for 35+ years and STILL appears in new code.

## In This Lab
A username processing function that uses `strcpy()` without length validation.
