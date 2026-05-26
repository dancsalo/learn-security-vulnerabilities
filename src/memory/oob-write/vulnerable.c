#include <stdio.h>
#include <string.h>
#include <stdlib.h>

// Demonstrate out-of-bounds write using memcpy (avoids macOS strcpy fortification)
// A struct with adjacent fields — overflow in one corrupts the other

typedef struct {
    char name[16];        // 16 bytes for name
    char role[16];        // 16 bytes for role — adjacent to name in memory!
} UserRecord;

void process_login(const char *input, size_t input_len) {
    UserRecord *user = (UserRecord *)malloc(sizeof(UserRecord));

    // Initialize with safe defaults
    memset(user, 0, sizeof(UserRecord));
    memcpy(user->role, "guest", 5);

    printf("[*] user->name @ offset 0  (16 bytes)\n");
    printf("[*] user->role @ offset 16 (16 bytes)\n");
    printf("[*] role BEFORE: \"%s\"\n", user->role);
    printf("[*] Input length: %zu bytes (buffer size: 16)\n\n", input_len);

    // VULNERABLE: Writing input_len bytes into a 16-byte field!
    // No bounds check — if input_len > 16, it overflows into role
    memcpy(user->name, input, input_len);

    printf("[*] AFTER write:\n");
    printf("    name (first 16): \"%.16s\"\n", user->name);
    printf("    role: \"%s\"\n\n", user->role);

    if (strcmp(user->role, "guest") != 0) {
        printf("[!] OUT-OF-BOUNDS WRITE SUCCESS!\n");
        printf("[!] Overflow in 'name' corrupted adjacent 'role' field!\n");
        printf("[!] Role changed from 'guest' to '%s'\n", user->role);
        if (strcmp(user->role, "admin") == 0) {
            printf("[!] PRIVILEGE ESCALATION: Attacker is now ADMIN!\n");
        }
    } else {
        printf("[+] Safe: role is still 'guest'.\n");
    }

    free(user);
}

int main() {
    printf("=== CWE-787: Out-of-bounds Write Demo ===\n\n");

    printf("━━━ Test 1: Normal input (5 bytes into 16-byte buffer) ━━━\n\n");
    process_login("alice", 5);

    printf("\n━━━ Test 2: Overflow! (21 bytes into 16-byte buffer) ━━━\n\n");
    printf("Payload: 16 bytes of 'A' padding + \"admin\" overwrites role field\n\n");
    // 16 A's fill the name buffer, then "admin" overflows into role
    process_login("AAAAAAAAAAAAAAAAadmin", 21);

    return 0;
}
