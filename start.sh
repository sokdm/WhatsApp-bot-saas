#!/bin/bash

# Kill any existing processes
pkill -9 node 2>/dev/null
pkill -9 vite 2>/dev/null
sleep 3

echo "Starting Backend..."
cd ~/whatsapp-bot-saas/backend
npm start &
BACKEND_PID=$!

# Wait for backend to be ready
echo "Waiting for backend to start..."
for i in {1..20}; do
    if curl -s http://localhost:3000/health > /dev/null 2>&1; then
        echo "✓ Backend is ready!"
        break
    fi
    sleep 1
done

echo "Starting Frontend..."
cd ~/whatsapp-bot-saas/frontend
npm run dev

# When frontend stops, kill backend too
kill $BACKEND_PID 2>/dev/null
