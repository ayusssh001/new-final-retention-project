#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STARTED_PIDS=()

is_listening() {
  local port="$1"
  lsof -nP -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1
}

start_service() {
  local name="$1"
  local port="$2"
  local dir="$3"
  local cmd="$4"

  if is_listening "$port"; then
    echo "✅ $name already running on port $port"
    return
  fi

  echo "🚀 Starting $name on port $port..."
  (cd "$dir" && eval "$cmd") &
  local pid=$!
  STARTED_PIDS+=("$pid")
  echo "$name PID: $pid"
}

start_service "ML Service" 8000 "$SCRIPT_DIR/ml-service" "python3 run.py"
start_service "Backend" 8080 "$SCRIPT_DIR/backend" "mvn spring-boot:run"
start_service "Frontend" 3000 "$SCRIPT_DIR/frontend" "npm run dev"

echo ""
echo "✅ Combined startup complete:"
echo "   Frontend    → http://localhost:3000"
echo "   Backend API → http://localhost:8080"
echo "   ML Service  → http://localhost:8000"
echo "   ML Docs     → http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop only services started by this script"

cleanup() {
  if [ ${#STARTED_PIDS[@]} -gt 0 ]; then
    kill "${STARTED_PIDS[@]}" 2>/dev/null || true
  fi
  echo "Combined launcher stopped."
}

trap cleanup EXIT
wait
