#include <stdio.h>
#include <string.h>

void process_username(const char *input) {
    char dest[16];
    int authenticated = 0;

    printf("[*] dest buffer: 16 bytes @ %p\n", dest);
    printf("[*] authenticated flag @ %p\n", &authenticated);
    printf("[*] Input: \"%s\" (%zu bytes)\n\n", input, strlen(input));

    // VULNERABLE: Classic strcpy without size check
    strcpy(dest, input);

    printf("[*] After strcpy:\n");
    printf("    dest = \"%s\"\n", dest);
    printf("    authenticated = %d (0x%X)\n\n", authenticated, authenticated);

    if (authenticated) {
        printf("[!] OVERFLOW: authenticated flag was corrupted!\n");
        printf("[!] Attacker bypassed authentication via buffer overflow.\n");
    } else {
        printf("[+] Normal: user not authenticated.\n");
    }
}

int main() {
    printf("=== CWE-120: Classic Buffer Overflow Demo ===\n\n");

    printf("[1] Normal input:\n");
    process_username("alice");

    printf("\n[2] Overflow input (overwrite adjacent variable):\n");
    process_username("AAAAAAAAAAAAAAAABBBB");  // 16 A's overflow, BBBB hits next var

    return 0;
}
