#!/bin/bash

echo "🔧 Instalando dependencias mínimas para Garritas"
echo "==============================================="

# Instalar dependencias principales
echo "📦 Instalando dependencias principales..."
npm install

# Backend - Instalar solo las dependencias esenciales
echo "📦 Instalando dependencias del backend..."
cd backend

# Crear package.json simplificado para el backend
cat > package.json << 'EOF'
{
  "name": "garritas-backend",
  "version": "0.0.1",
  "description": "Backend API para Garritas - Gestión de animales",
  "author": "Garritas Team",
  "private": true,
  "license": "MIT",
  "scripts": {
    "build": "tsc",
    "start": "node dist/main.js",
    "start:dev": "ts-node src/main.ts",
    "start:debug": "ts-node --inspect src/main.ts"
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/typeorm": "^10.0.0",
    "@nestjs/swagger": "^7.1.0",
    "@nestjs/config": "^3.0.0",
    "typeorm": "^0.3.17",
    "pg": "^8.11.0",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.1",
    "reflect-metadata": "^0.1.13",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@types/node": "^20.3.1",
    "@types/pg": "^8.10.0",
    "ts-node": "^10.9.1",
    "typescript": "^5.1.3"
  }
}
EOF

npm install

cd ..

# Frontend - Instalar solo las dependencias esenciales
echo "📦 Instalando dependencias del frontend..."
cd frontend

# Crear package.json simplificado para el frontend
cat > package.json << 'EOF'
{
  "name": "garritas-frontend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0",
    "typescript": "^5.1.3",
    "@types/node": "^20.3.1",
    "@types/react": "^18.2.14",
    "@types/react-dom": "^18.2.6",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24"
  }
}
EOF

npm install

cd ..

echo ""
echo "✅ ¡Instalación mínima completada!"
echo ""
echo "🚀 Para iniciar la aplicación:"
echo "   1. docker-compose up -d    # Base de datos"
echo "   2. npm run dev             # Aplicación"
echo "" 