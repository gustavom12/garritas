# 🐾 Garritas - Plataforma de Gestión Animal

Una plataforma moderna y hermosa para la gestión de animales perdidos, adopciones, tránsito y donaciones.

## 🚀 Características

- **Adopciones y Tránsito**: Listado completo de animales disponibles para adopción o tránsito
- **Gestión Administrativa**: Panel de administración para cargar y gestionar datos de animales
- **Donaciones**: Sistema de donaciones para operaciones y gastos veterinarios
- **Historiales Clínicos**: Seguimiento completo del estado de salud de cada animal

## 🛠️ Tecnologías

### Frontend
- **Next.js** con React
- **TypeScript** para type safety
- **Tailwind CSS** para estilos modernos

### Backend
- **NestJS** framework
- **PostgreSQL** base de datos
- **TypeORM** para manejo de datos
- **Swagger** documentación API

## 📦 Instalación Rápida

### Opción 1: Inicio Automático (Recomendado)
```bash
# Todo en un comando
./start.sh
```

### Opción 2: Paso a Paso
```bash
# 1. Verificar requisitos
./check-requirements.sh

# 2. Instalar dependencias
./setup.sh

# 3. Configurar base de datos
docker-compose up -d

# 4. Iniciar aplicación
npm run dev
```

### Comandos Individuales
```bash
# Solo frontend
npm run dev:frontend

# Solo backend
npm run dev:backend

# Construir para producción
npm run build
```

## 🏗️ Estructura del Proyecto

```
garritas/
├── frontend/          # Next.js + React + TypeScript
├── backend/           # NestJS + PostgreSQL + TypeORM
├── package.json       # Scripts principales
└── README.md
```

## 🌟 Características del Diseño

- Interfaz moderna y amigable
- Responsive design
- Experiencia de usuario optimizada
- Diseño innovador y atractivo

## 🚀 Desarrollo

Este es un producto beta diseñado para testing y validación antes del desarrollo complejo.

---

Hecho con ❤️ para ayudar a nuestros amigos de cuatro patas 🐕🐱 