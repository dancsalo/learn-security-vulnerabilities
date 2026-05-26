#include <stdio.h>
#include <string.h>
#include <stdlib.h>

void secret_function() {
    printf("\n[!] SECRET FUNCTION CALLED!\n");
    printf("[!] In a real exploit, this would be shellcode or a ROP gadget.\n");
    printf("[!] The return address was overwritten to redirect execution here.\n");
    exit(0);
}

void vulnerable_function(const char *input) {
    char buffer[64];  // Only 64 bytes on the stack!

    printf("[*] buffer @ %p (64 bytes on stack)\n", buffer);
    printf("[*] Input length: %zu bytes\n", strlen(input));

    // VULNERABLE: strcpy with no bounds check
    // If input > 64 bytes, overwrites saved frame pointer and return address
    strcpy(buffer, input);

    printf("[*] Buffer contents: %.64s...\n", buffer);
    printf("[*] Function returning normally (if not overwritten)...\n");
}

int main() {
    printf("=== CWE-121: Stack-based Buffer Overflow Demo ===\n\n");

    printf("[*] Address of secret_function: %p\n\n", secret_function);

    // Safe input
    printf("[1] Normal input (safe):\n");
    vulnerable_function("Hello, World!");

    printf("\n[2] Overflowing input (80 bytes into 64-byte buffer):\n");
    printf("    This overwrites the saved return address on the stack.\n\n");

    // Create overflow payload
    char payload[128];
    memset(payload, 'A', 80);  // Fill buffer + saved RBP
    payload[80] = '\0';

    vulnerable_function(payload);

    printf("\n[*] Note: With protections disabled, the overwritten return address\n");
    printf("    would redirect execution to secret_function() or shellcode.\n");
    printf("    Address to jump to: %p\n", secret_function);

    return 0;
}
