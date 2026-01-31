#!/bin/bash

# Script para testear las funciones Deno localmente

echo "🧪 Testing MentrAI Deno Functions"
echo "=================================="

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Generate Feedback
echo -e "\n${YELLOW}Test 1: Generate Feedback${NC}"
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{
    "transcript": "Cliente: Hola, estoy interesado en su producto.\nVendedor: Perfecto, cuéntame más sobre tus necesidades.\nCliente: Necesitamos automatizar ventas.\nVendedor: Entiendo, ¿cuál es tu mayor dolor actual?",
    "missionType": "Discovery Call",
    "language": "es"
  }' | jq

# Test 2: Get Realtime Token
echo -e "\n${YELLOW}Test 2: Get Realtime Token${NC}"
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" | jq

# Test 3: Text to Speech
echo -e "\n${YELLOW}Test 3: Text to Speech${NC}"
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hola, bienvenido a MentrAI. Vamos a comenzar la simulación.",
    "voice": "alloy",
    "language": "es"
  }' \
  --output test-speech.mp3

if [ -f "test-speech.mp3" ]; then
  echo -e "${GREEN}✓ Audio file created: test-speech.mp3${NC}"
else
  echo -e "${RED}✗ Failed to create audio file${NC}"
fi

# Test 4: Authenticate Blog Admin
echo -e "\n${YELLOW}Test 4: Authenticate Blog Admin${NC}"
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{
    "password": "test-password"
  }' | jq

# Test 5: Send Demo Request Notification
echo -e "\n${YELLOW}Test 5: Send Demo Request Notification${NC}"
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+34 600 000 000",
    "company": "Test Company",
    "needs": "Necesitamos mejorar nuestro proceso de ventas"
  }' | jq

echo -e "\n${GREEN}=================================="
echo "Tests completed!"
echo -e "==================================${NC}"
