#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *name;
    int age;
} Person;

Person* find_person(const char *name) {
    // Simulated lookup — returns NULL if not found
    if (strcmp(name, "alice") == 0) {
        Person *p = malloc(sizeof(Person));
        p->name = "alice";
        p->age = 30;
        return p;
    }
    return NULL;  // Not found!
}

void print_greeting(Person *person) {
    // VULNERABLE: No NULL check before dereference!
    printf("Hello, %s! You are %d years old.\n", person->name, person->age);
}

int main() {
    printf("=== CWE-476: NULL Pointer Dereference Demo ===\n\n");

    // Safe case
    printf("[1] Looking up 'alice' (exists):\n");
    Person *alice = find_person("alice");
    print_greeting(alice);  // OK
    free(alice);

    printf("\n[2] Looking up 'bob' (doesn't exist):\n");
    printf("    find_person returns NULL...\n");
    Person *bob = find_person("bob");  // Returns NULL!

    printf("    Attempting to dereference NULL pointer...\n");
    // VULNERABLE: This will crash!
    print_greeting(bob);  // SEGFAULT!

    printf("    This line is never reached.\n");
    return 0;
}
