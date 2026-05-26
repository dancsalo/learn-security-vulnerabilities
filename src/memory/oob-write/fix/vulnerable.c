#include <stdio.h>
#include <string.h>

struct user_record {
    char username[16];
    int is_admin;
};

void process_login(const char *input) {
    struct user_record user;
    user.is_admin = 0;

    // FIXED: Use strncpy with explicit size limit
    strncpy(user.username, input, sizeof(user.username) - 1);
    user.username[sizeof(user.username) - 1] = '\0';  // Ensure null termination

    printf("Username: %s, is_admin: %d\n", user.username, user.is_admin);
}

int main() {
    // Even with a long input, strncpy prevents overflow
    process_login("AAAAAAAAAAAAAAAABBBB");
    return 0;
}
