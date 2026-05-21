#!/bin/bash

# Get absolute path to the project root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start ML Service in background
echo "🚀 Starting ML Service on port 8000..."
cd "$SCRIPT_DIR/ml-service"
python3 run.py &
ML_PID=$!
echo "ML Service PID: $ML_PID"

# Start Frontend in background
echo "🎨 Starting Frontend on port 3000..."
cd "$SCRIPT_DIR/frontend"
npm run dev &
FE_PID=$!
echo "Frontend PID: $FE_PID"

echo ""
echo "✅ Services started:"
echo "   ML Service  → http://localhost:8000"
echo "   ML API Docs → http://localhost:8000/docs"
echo "   Frontend    → http://localhost:3000"
echo "   Backend     → http://localhost:8080 (start manually with Maven)"
echo ""
echo "Press Ctrl+C to stop all services"

trap "kill $ML_PID $FE_PID 2>/dev/null; echo 'Services stopped.'" EXIT
wait
