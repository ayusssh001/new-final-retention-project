#!/bin/bash
set -euo pipefail

# Helper script: start all services (via run-all.sh) and open the frontend URL
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [ ! -x ./run-all.sh ]; then
  chmod +x ./run-all.sh || true
fi

./run-all.sh &
RUN_PID=$!
echo "Started run-all.sh (PID: $RUN_PID)"

# Wait for frontend port 3000 to be ready (timeout 60s)
TIMEOUT=60
COUNT=0
while ! lsof -nP -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1; do
  sleep 1
  COUNT=$((COUNT+1))
  if [ "$COUNT" -ge "$TIMEOUT" ]; then
    echo "Timed out waiting for frontend on port 3000"
    exit 1
  fi
done

FRONTEND_URL="http://localhost:3000/"
BACKEND_URL="http://localhost:8080"
ML_URL="http://localhost:8000"

echo "Opening frontend: $FRONTEND_URL"
open "$FRONTEND_URL" || true

echo "Services should be available:
  Frontend: $FRONTEND_URL
  Backend:  $BACKEND_URL
  ML:       $ML_URL"

wait $RUN_PID
