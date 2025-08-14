#!/bin/bash

echo "🐾 Iniciando Garritas - Versión Mínima"
echo "======================================"

# Verificar si las dependencias están instaladas
if [ ! -d "node_modules" ] || [ ! -d "frontend/node_modules" ] || [ ! -d "backend/node_modules" ]; then
    echo "📦 Dependencias no encontradas. Ejecutando instalación mínima..."
    ./install-minimal.sh
    if [ $? -ne 0 ]; then
        echo "❌ Error en la instalación. Abortando."
        exit 1
    fi
fi

# Verificar si existe el archivo .env
if [ ! -f "backend/.env" ]; then
    echo "⚙️  Configurando variables de entorno..."
    cp backend/env.example backend/.env
    echo "✅ Archivo .env creado desde el ejemplo"
fi

# Verificar si Docker está disponible y levantar la base de datos
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo "🐳 Levantando base de datos con Docker..."
    docker-compose up -d
    
    # Esperar a que PostgreSQL esté listo
    echo "⏳ Esperando que PostgreSQL esté listo..."
    sleep 10
    
    # Verificar conexión a la base de datos
    if docker exec garritas_db pg_isready -U garritas_user > /dev/null 2>&1; then
        echo "✅ Base de datos lista"
    else
        echo "⚠️  Base de datos aún no está lista, pero continuando..."
    fi
else
    echo "⚠️  Docker no disponible. Asegúrate de tener PostgreSQL corriendo localmente."
fi

echo ""
echo "🚀 Iniciando aplicación (versión simplificada)..."
echo "   Frontend: http://localhost:3000"
echo "   Backend: http://localhost:3001"
echo ""
echo "Presiona Ctrl+C para detener la aplicación"
echo ""

# Iniciar la aplicación
npm run dev 