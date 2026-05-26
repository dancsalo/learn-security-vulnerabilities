#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[32];
    int privilege_level;  // 0=user, 1=admin
    void (*greet)(const char *);
} User;

void normal_greet(const char *name) {
    printf("Hello, %s! (normal user)\n", name);
}

void admin_greet(const char *name) {
    printf("Welcome back, ADMIN %s! Full access granted.\n", name);
}

int main() {
    printf("=== CWE-416: Use After Free Demo ===\n\n");

    // Step 1: Allocate a user
    printf("[1] Creating normal user 'alice'...\n");
    User *alice = (User *)malloc(sizeof(User));
    strcpy(alice->name, "alice");
    alice->privilege_level = 0;
    alice->greet = normal_greet;
    printf("    User at %p: name=%s, priv=%d\n", alice, alice->name, alice->privilege_level);
    alice->greet(alice->name);

    // Step 2: Free the user (simulating account deletion)
    printf("\n[2] Deleting user 'alice' (freeing memory)...\n");
    free(alice);
    // BUG: alice pointer is NOT set to NULL! It's now a dangling pointer.

    // Step 3: Attacker allocates new data of the same size
    printf("\n[3] Attacker allocates data of same size (reuses freed memory)...\n");
    User *evil = (User *)malloc(sizeof(User));
    strcpy(evil->name, "HACKED");
    evil->privilege_level = 1;       // Admin!
    evil->greet = admin_greet;       // Malicious function pointer
    printf("    Attacker data at %p\n", evil);

    // Step 4: Program still uses the old 'alice' pointer (USE AFTER FREE!)
    printf("\n[4] Program uses dangling 'alice' pointer (USE AFTER FREE!):\n");
    printf("    alice->name = %s\n", alice->name);
    printf("    alice->privilege_level = %d\n", alice->privilege_level);
    printf("    Calling alice->greet():\n    ");
    alice->greet(alice->name);  // Calls attacker's function!

    printf("\n[!] The freed memory was reused with attacker-controlled data.\n");
    printf("[!] Function pointer was hijacked → attacker controls execution!\n");

    free(evil);
    return 0;
}
