#include <stdio.h>
#include <string.h>
#include <stdlib.h>

// Simulates the Heartbleed-style vulnerability
// A buffer contains public data followed by secret data in adjacent memory

void demonstrate_oob_read() {
    // Secret data placed in memory first
    char secret[] = "SECRET_KEY=s3cr3t_p@ssw0rd!";

    // Public buffer (what you're supposed to read)
    char public_data[32];
    strcpy(public_data, "Hello, this is public data!");

    printf("[*] public_data address: %p (size: 32)\n", public_data);
    printf("[*] Public content: \"%s\"\n\n", public_data);

    // Simulate a "length" field controlled by attacker (like Heartbleed)
    // Attacker claims the data is 64 bytes, but only 32 are allocated
    int claimed_length = 64;
    int actual_length = strlen(public_data);

    printf("[*] Actual data length: %d bytes\n", actual_length);
    printf("[*] Attacker-claimed length: %d bytes\n\n", claimed_length);
    printf("[*] Reading %d bytes (overreading by %d):\n", claimed_length, claimed_length - actual_length);
    printf("    \"");

    // VULNERABLE: Reading past the buffer boundary
    for (int i = 0; i < claimed_length; i++) {
        char c = public_data[i];
        if (c >= 32 && c < 127) {
            printf("%c", c);
        } else {
            printf(".");
        }
    }
    printf("\"\n\n");

    printf("[!] Notice: data after the public buffer was leaked!\n");
    printf("[!] In Heartbleed, this leaked private keys and session tokens.\n");
}

// Another example: array index out of bounds
void array_oob_read() {
    int scores[5] = {85, 92, 78, 96, 88};
    int secrets_after_array[3] = {0xDEAD, 0xBEEF, 0xCAFE};

    printf("\n=== Array Index OOB Read ===\n");
    printf("[*] Array has 5 elements (indices 0-4)\n");
    printf("[*] Secret values placed after array in memory\n\n");

    // VULNERABLE: No bounds check on index
    for (int i = 0; i < 8; i++) {
        printf("    scores[%d] = %d (0x%X)\n", i, scores[i], scores[i]);
        if (i >= 5) printf("       ^ OUT OF BOUNDS! Reading adjacent memory\n");
    }
}

int main() {
    printf("=== CWE-125: Out-of-bounds Read Demo ===\n\n");
    demonstrate_oob_read();
    array_oob_read();
    return 0;
}
