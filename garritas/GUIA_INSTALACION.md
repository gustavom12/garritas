# 🐾 Guía de Instalación - Garritas

## Requisitos Previos

### 1. Instalar Node.js
- Descargar e instalar Node.js 18+ desde: https://nodejs.org/
- Verificar la instalación:
```bash
node --version  # Debe mostrar v18.x.x o superior
npm --version   # Debe mostrar 9.x.x o superior
```

### 2. Instalar Docker (Opcional pero recomendado)
- **Windows/Mac**: Descargar Docker Desktop desde: https://www.docker.com/products/docker-desktop/
- **Linux**: Seguir las instrucciones en: https://docs.docker.com/engine/install/
- Verificar la instalación:
```bash
docker --version
docker-compose --version
```

### 3. Instalar PostgreSQL (Alternativa si no usas Docker)
- Descargar desde: https://www.postgresql.org/download/
- Crear una base de datos llamada `garritas_db`

---

## 🚀 Pasos de Instalación

### Paso 1: Clonar/Descargar el Proyecto
```bash
# Si tienes el proyecto en un repositorio Git:
git clone [URL_DEL_REPO] garritas
cd garritas

# Si descargaste los archivos:
cd garritas
```

### Paso 2: Ejecutar el Script de Instalación Automática
```bash
# Hacer el script ejecutable (solo en Mac/Linux)
chmod +x setup.sh

# Ejecutar el script de instalación
./setup.sh
```

**¿Qué hace este script?**
- Verifica que Node.js esté instalado
- Instala todas las dependencias del proyecto
- Instala dependencias del backend (NestJS)
- Instala dependencias del frontend (Next.js)

### Paso 3: Configurar la Base de Datos

#### Opción A: Usar Docker (Recomendado)
```bash
# Levantar PostgreSQL con Docker
docker-compose up -d

# Verificar que los contenedores estén corriendo
docker ps
```

Esto creará:
- **PostgreSQL** en puerto 5432
- **pgAdmin** en puerto 5050 (interfaz web para la DB)

#### Opción B: PostgreSQL Local
Si instalaste PostgreSQL localmente:
1. Crear una base de datos llamada `garritas_db`
2. Crear un usuario `garritas_user` con contraseña `garritas_password`

### Paso 4: Configurar Variables de Entorno
```bash
# Copiar el archivo de ejemplo
cp backend/env.example backend/.env

# Editar el archivo .env si es necesario
# (Solo si cambiaste la configuración de la base de datos)
```

### Paso 5: Verificar la Conexión a la Base de Datos
```bash
# Intentar conectarse a PostgreSQL
docker exec -it garritas_db psql -U garritas_user -d garritas_db

# Si funciona, salir con:
\q
```

### Paso 6: Levantar la Aplicación
```bash
# Levantar frontend y backend simultáneamente
npm run dev
```

**¿Qué hace este comando?**
- Inicia el backend NestJS en puerto 3001
- Inicia el frontend Next.js en puerto 3000
- Ambos se ejecutan en modo desarrollo con hot-reload

---

## 🌐 Acceder a la Aplicación

Una vez que todo esté funcionando, podrás acceder a:

### Frontend (Interfaz Principal)
- **URL**: http://localhost:3000
- **Descripción**: Interfaz principal para usuarios

### Backend API
- **URL**: http://localhost:3001
- **Descripción**: API REST del backend

### Documentación Swagger
- **URL**: http://localhost:3001/api/docs
- **Descripción**: Documentación interactiva de la API

### pgAdmin (Gestión de Base de Datos)
- **URL**: http://localhost:5050
- **Usuario**: admin@garritas.org
- **Contraseña**: admin123

---

## 🔧 Comandos Útiles

### Desarrollo
```bash
# Levantar todo
npm run dev

# Solo frontend
npm run dev:frontend

# Solo backend
npm run dev:backend

# Construir para producción
npm run build
```

### Base de Datos
```bash
# Levantar solo la base de datos
docker-compose up -d postgres

# Ver logs de la base de datos
docker-compose logs postgres

# Parar todos los contenedores
docker-compose down

# Resetear la base de datos (elimina todos los datos)
docker-compose down -v
docker-compose up -d
```

### Debugging
```bash
# Ver logs del backend
cd backend && npm run start:dev

# Ver logs del frontend
cd frontend && npm run dev

# Verificar que los puertos estén libres
lsof -i :3000  # Frontend
lsof -i :3001  # Backend
lsof -i :5432  # PostgreSQL
```

---

## 🚨 Solución de Problemas Comunes

### Error: "Puerto ya en uso"
```bash
# Matar procesos en puertos específicos
sudo lsof -t -i:3000 | xargs kill -9  # Frontend
sudo lsof -t -i:3001 | xargs kill -9  # Backend
sudo lsof -t -i:5432 | xargs kill -9  # PostgreSQL
```

### Error: "Cannot connect to database"
1. Verificar que Docker esté corriendo: `docker ps`
2. Reiniciar los contenedores: `docker-compose restart`
3. Verificar las variables de entorno en `backend/.env`

### Error: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Para backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Para frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Error: "Permission denied" en setup.sh
```bash
# Dar permisos de ejecución
chmod +x setup.sh
```

---

## 📊 Datos de Ejemplo

La aplicación viene con datos de ejemplo pre-cargados:
- **5 animales** (perros y gatos)
- **3 donaciones** completadas
- **3 aplicaciones** de adopción/tránsito

Estos datos se cargan automáticamente cuando se crea la base de datos.

---

## 🎯 Próximos Pasos

Una vez que la aplicación esté funcionando:

1. **Explorar la interfaz** en http://localhost:3000
2. **Revisar la API** en http://localhost:3001/api/docs
3. **Gestionar datos** en pgAdmin (http://localhost:5050)
4. **Agregar nuevos animales** desde el panel administrativo
5. **Probar las funcionalidades** de adopción y donaciones

---

## 📞 Soporte

Si tienes problemas:
1. Revisa esta guía paso a paso
2. Verifica que todos los requisitos estén instalados
3. Consulta la sección de "Solución de Problemas"
4. Revisa los logs de la aplicación

¡Disfruta explorando Garritas! 🐕🐱 