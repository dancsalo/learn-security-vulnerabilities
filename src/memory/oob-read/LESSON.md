# CWE-125: Out-of-bounds Read

## What is it?
An out-of-bounds read occurs when a program reads data past the boundaries of an
allocated buffer. While this doesn't directly allow code execution, it leaks memory
contents that may include sensitive data.

## Famous Example
**Heartbleed (CVE-2014-0160)**: An OOB read in OpenSSL leaked private keys,
session cookies, and passwords from millions of servers.

## Impact
- Information disclosure (passwords, encryption keys, memory layout)
- Defeating ASLR (leaking addresses enables further exploits)
- Denial of service (reading invalid memory → crash)

## In This Lab
A program that reads user-specified indices from an array without bounds checking,
leaking adjacent memory contents.
