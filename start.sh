#!/bin/bash

# MentrAI - Start Script
# Este script inicia el backend y frontend automáticamente

echo "🚀 Iniciando MentrAI..."
echo ""

# Verificar PostgreSQL
echo "📊 Verificando PostgreSQL..."
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL no está instalado. Instálalo con: brew install postgresql@14"
    exit 1
fi

if ! pg_isready -q; then
    echo "⚠️  PostgreSQL no está corriendo. Iniciándolo..."
    brew services start postgresql@14
    sleep 2
fi

echo "✅ PostgreSQL corriendo"
echo ""

# Verificar base de datos
echo "🗄️  Verificando base de datos..."
if ! psql -lqt | cut -d \| -f 1 | grep -qw mentrai; then
    echo "⚠️  Base de datos 'mentrai' no existe. Creándola..."
    createdb mentrai
    cd backend && npx prisma migrate deploy && node prisma/seed.js
    cd ..
fi

echo "✅ Base de datos lista"
echo ""

# Verificar node_modules
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Instalando dependencias del backend..."
    cd backend && npm install && cd ..
fi

echo "✅ Dependencias instaladas"
echo ""

# Crear función para cleanup
cleanup() {
    echo ""
    echo "🛑 Deteniendo servicios..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "👋 ¡Hasta luego!"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Iniciar backend
echo "🔧 Iniciando backend en puerto 5000..."
cd backend
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Esperar a que el backend esté listo
sleep 3

if ! lsof -ti:5000 > /dev/null; then
    echo "❌ Error al iniciar el backend. Revisa backend.log"
    exit 1
fi

echo "✅ Backend corriendo en http://localhost:5000"
echo "   📚 API Docs: http://localhost:5000/api-docs"
echo "   🏥 Health: http://localhost:5000/health"
echo ""

# Iniciar frontend
echo "🎨 Iniciando frontend en puerto 3000..."
python3 -m http.server 3000 > frontend.log 2>&1 &
FRONTEND_PID=$!

sleep 2

if ! lsof -ti:3000 > /dev/null; then
    echo "❌ Error al iniciar el frontend. Revisa frontend.log"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo "✅ Frontend corriendo en http://localhost:3000"
echo ""

# Mostrar resumen
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 MentrAI está corriendo!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  🌐 Frontend:  http://localhost:3000"
echo "  🔧 Backend:   http://localhost:5000"
echo "  📖 API Docs:  http://localhost:5000/api-docs"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Presiona Ctrl+C para detener todos los servicios"
echo ""

# Abrir en navegador (macOS)
if command -v open &> /dev/null; then
    echo "🌐 Abriendo navegador..."
    sleep 1
    open http://localhost:3000
fi

# Mantener el script corriendo
wait
