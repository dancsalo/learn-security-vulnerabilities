#!/bin/bash
set -e

# ═══════════════════════════════════════════════════
# vuln-lab Docker Entrypoint
# - Disables ASLR for memory demos
# - Sets a TTL (auto-shutdown after 1 hour)
# - Cleans up child processes on exit
# ═══════════════════════════════════════════════════

TTL_SECONDS=${VULN_LAB_TTL:-3600}  # Default: 1 hour

# Disable ASLR if possible (requires --privileged or sysctl capability)
if [ -w /proc/sys/kernel/randomize_va_space ]; then
    echo 0 > /proc/sys/kernel/randomize_va_space
    echo "[vuln-lab] ASLR disabled for memory demos"
fi

# TTL watchdog: kill the main process after timeout
(
    sleep "$TTL_SECONDS"
    echo ""
    echo "⏰ Session TTL expired ($TTL_SECONDS seconds). Shutting down..."
    kill -TERM 1 2>/dev/null
) &
TTL_PID=$!

# Cleanup function
cleanup() {
    # Kill TTL watchdog
    kill $TTL_PID 2>/dev/null || true
    # Kill any lingering server processes
    pkill -f "node src/" 2>/dev/null || true
    echo ""
    echo "🧹 Cleaned up. Goodbye!"
}

trap cleanup EXIT INT TERM

# Run the main command
exec "$@"
