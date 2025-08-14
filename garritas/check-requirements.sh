#!/bin/bash

echo "🔍 Verificando Requisitos para Garritas"
echo "======================================"

# Verificar Node.js
echo -n "Node.js: "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ $NODE_VERSION"
else
    echo "❌ No instalado"
    echo "   Instalar desde: https://nodejs.org/"
fi

# Verificar npm
echo -n "npm: "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ v$NPM_VERSION"
else
    echo "❌ No instalado"
fi

# Verificar Docker
echo -n "Docker: "
if command -v docker &> /dev/null; then
    DOCKER_VERSION=$(docker --version | cut -d ' ' -f3 | cut -d ',' -f1)
    echo "✅ $DOCKER_VERSION"
else
    echo "⚠️  No instalado (opcional)"
    echo "   Instalar desde: https://www.docker.com/products/docker-desktop/"
fi

# Verificar Docker Compose
echo -n "Docker Compose: "
if command -v docker-compose &> /dev/null; then
    COMPOSE_VERSION=$(docker-compose --version | cut -d ' ' -f3 | cut -d ',' -f1)
    echo "✅ $COMPOSE_VERSION"
else
    echo "⚠️  No instalado (opcional)"
fi

# Verificar PostgreSQL (opcional)
echo -n "PostgreSQL: "
if command -v psql &> /dev/null; then
    PSQL_VERSION=$(psql --version | cut -d ' ' -f3)
    echo "✅ $PSQL_VERSION"
else
    echo "⚠️  No instalado (opcional si usas Docker)"
fi

echo ""
echo "📋 Resumen:"
echo "- ✅ = Instalado correctamente"
echo "- ❌ = Requerido, necesita instalación"
echo "- ⚠️  = Opcional, pero recomendado"

echo ""
echo "🚀 Si todo está ✅, puedes continuar con:"
echo "   ./setup.sh" 