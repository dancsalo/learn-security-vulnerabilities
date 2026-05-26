#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== CWE-122: Heap-based Buffer Overflow Demo ===\n\n");

    // Allocate two adjacent heap buffers
    char *buffer = (char *)malloc(32);
    char *secret = (char *)malloc(32);

    strcpy(secret, "TOP_SECRET_API_KEY_12345");
    strcpy(buffer, "normal data here");

    printf("[*] buffer @ %p (32 bytes): \"%s\"\n", buffer, buffer);
    printf("[*] secret @ %p (32 bytes): \"%s\"\n", secret, secret);
    printf("[*] Distance between buffers: %ld bytes\n\n", (long)(secret - buffer));

    // VULNERABLE: Copy more than 32 bytes into 'buffer'
    printf("[*] Overflowing buffer with 48 bytes...\n");
    printf("    Writing: 'AAAA...AAAA' (32 bytes) + 'OVERFLOW_WINS!!!' (16 bytes)\n\n");

    // This writes past buffer's 32 bytes into the heap metadata and possibly 'secret'
    memcpy(buffer, "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOVERFLOW_WINS!!!", 48);

    printf("[*] After overflow:\n");
    printf("    buffer: \"%s\"\n", buffer);
    printf("    secret: \"%s\"\n", secret);

    // Check if secret was corrupted
    if (strcmp(secret, "TOP_SECRET_API_KEY_12345") != 0) {
        printf("\n[!] SECRET CORRUPTED! Heap overflow overwrote adjacent allocation.\n");
        printf("[!] Attacker can overwrite function pointers, vtables, or heap metadata.\n");
    } else {
        printf("\n[*] Note: On this allocator, buffers may not be adjacent.\n");
        printf("[*] The overflow still happened — it corrupted heap metadata.\n");
    }

    free(buffer);
    free(secret);
    return 0;
}
