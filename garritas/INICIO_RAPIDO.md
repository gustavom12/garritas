# 🚀 Inicio Rápido - Garritas

## ⚡ Modo Súper Rápido (1 comando)

### Opción A: Versión Completa
```bash
./start.sh
```

### Opción B: Versión Mínima (Recomendado si hay errores)
```bash
./start-minimal.sh
```

¡Eso es todo! Estos comandos hacen todo automáticamente:
- ✅ Instalan dependencias
- ✅ Configuran la base de datos  
- ✅ Inician frontend y backend

---

## 📋 Modo Paso a Paso (Si quieres más control)

### 1. Verificar Requisitos
```bash
./check-requirements.sh
```

### 2. Instalar Dependencias
```bash
./setup.sh
```

### 3. Configurar Base de Datos
```bash
docker-compose up -d
```

### 4. Iniciar Aplicación
```bash
npm run dev
```

---

## 🌐 URLs de la Aplicación

Una vez iniciado, accede a:

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:3000 | Interfaz principal |
| **Backend API** | http://localhost:3001 | API REST |
| **Swagger Docs** | http://localhost:3001/api/docs | Documentación API |
| **pgAdmin** | http://localhost:5050 | Gestión de DB |

---

## 🛑 Para Detener

```bash
# Detener aplicación (Ctrl+C en la terminal)
# Detener base de datos
docker-compose down
```

---

## 🆘 Si algo falla

1. **Verificar requisitos**: `./check-requirements.sh`
2. **Reinstalar**: `rm -rf node_modules && ./setup.sh`
3. **Resetear DB**: `docker-compose down -v && docker-compose up -d`
4. **Ver guía completa**: Abrir `GUIA_INSTALACION.md`

---

## 🎯 Datos de Ejemplo

La app viene con datos pre-cargados:
- 🐕 **5 animales** (Luna, Milo, Bella, Max, Coco)
- 💰 **3 donaciones** completadas  
- 📝 **3 aplicaciones** de adopción

¡Ya puedes empezar a explorar! 🐾 