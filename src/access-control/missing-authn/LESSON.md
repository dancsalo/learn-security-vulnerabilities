# CWE-306: Missing Authentication for Critical Function

## What is it?
A critical function (admin panel, API endpoint, config interface) is exposed without
requiring ANY authentication. Anyone with network access can perform the action.

## Real-World Examples
- MongoDB instances exposed without auth (thousands breached)
- Jenkins admin consoles without login
- Docker APIs exposed on port 2375 without TLS
- Kubernetes dashboards without authentication

## In This Lab
An admin API with endpoints for user management and system configuration that
doesn't require any authentication token — anyone can access it.
