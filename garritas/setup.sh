#!/bin/bash

echo "🐾 Configurando Garritas - Plataforma de Gestión Animal"
echo "======================================================"

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js 18+ antes de continuar."
    exit 1
fi

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado. Por favor instala npm antes de continuar."
    exit 1
fi

echo "✅ Node.js y npm detectados"

# Instalar dependencias del proyecto principal
echo "📦 Instalando dependencias principales..."
npm install

# Instalar dependencias del backend
echo "📦 Instalando dependencias del backend..."
cd backend
npm install
cd ..

# Instalar dependencias del frontend
echo "📦 Instalando dependencias del frontend..."
cd frontend
npm install
cd ..

echo ""
echo "🎉 ¡Instalación completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Configura tu base de datos PostgreSQL"
echo "2. Copia backend/env.example a backend/.env y configura las variables"
echo "3. Ejecuta 'npm run dev' para iniciar ambos servidores"
echo ""
echo "🔗 URLs importantes:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo "   Swagger Docs: http://localhost:3001/api/docs"
echo ""
echo "📚 Comandos útiles:"
echo "   npm run dev              - Ejecutar frontend + backend"
echo "   npm run dev:frontend     - Solo frontend"
echo "   npm run dev:backend      - Solo backend"
echo "   npm run build            - Construir para producción"
echo ""
echo "¡Que tengas un excelente desarrollo! 🐕🐱" 