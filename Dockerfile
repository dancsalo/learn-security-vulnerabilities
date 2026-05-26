FROM node:18-bullseye

# Install GCC and security tools for memory lessons
RUN apt-get update && apt-get install -y \
    gcc \
    gdb \
    libc6-dev \
    && rm -rf /var/lib/apt/lists/*

# Disable ASLR inside container (makes memory demos deterministic)
# Note: requires --privileged or appropriate seccomp profile
RUN echo 0 > /proc/sys/kernel/randomize_va_space 2>/dev/null || true

WORKDIR /app

# Install Node dependencies first (for layer caching)
COPY package.json package-lock.json ./
RUN npm ci --production

# Copy source
COPY . .

# Pre-compile all C programs (with protections disabled for demos)
RUN for f in src/memory/*/vulnerable.c; do \
      dir=$(dirname "$f"); \
      echo "Compiling $f..."; \
      gcc -o "$dir/vulnerable" \
        -fno-stack-protector \
        -fno-builtin \
        -no-pie \
        -z execstack \
        -g -O0 \
        "$f" 2>/dev/null || \
      gcc -o "$dir/vulnerable" \
        -fno-stack-protector \
        -fno-builtin \
        -no-pie \
        -g -O0 \
        "$f"; \
    done

# Make CLI executable
RUN chmod +x bin/vuln-lab

# TTL wrapper + entrypoint
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["node", "bin/vuln-lab"]
