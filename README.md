# backend-nest

API REST construida con NestJS para un sistema de gestión de torneos con autenticación JWT, roles de usuario y descarga de documentos oficiales (bases en PDF).

Este backend alimenta un frontend en Astro que consume autenticación, perfiles de usuario y endpoints de torneos.

---

## ⚙️ Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma (o TypeORM según tu setup)
- JWT Authentication
- RBAC (Roles: ADMIN / USER)
- Express (adapter por defecto)

---

## 🚀 Instalación

```bash
npm install
⚙️ Variables de entorno

Crea un archivo .env:

DATABASE_URL=postgresql://user:password@localhost:5432/db_name

JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=1d

CORS_ORIGIN=http://localhost:4321
PORT=3000
▶️ Ejecutar proyecto
npm run start:dev

Servidor por defecto:

http://localhost:3000
🔐 Autenticación

El backend maneja autenticación con JWT.

Endpoints:
Registro
POST /auth/register
Login
POST /auth/login
Usuario actual
GET /auth/me
👤 Roles

Sistema de control de acceso:

ADMIN → puede crear, editar y eliminar torneos
USER → solo lectura y acceso a información
🏆 Módulo de Torneos
Endpoints principales:
Obtener todos los torneos
GET /tournaments
Obtener torneo por ID
GET /tournaments/:id
Crear torneo (ADMIN)
POST /tournaments
Actualizar torneo (ADMIN)
PATCH /tournaments/:id
Eliminar torneo (ADMIN)
DELETE /tournaments/:id
📄 NUEVA FUNCIONALIDAD: Bases en PDF

Cada torneo puede exponer sus bases oficiales en formato PDF.

Endpoint:
GET /tournaments/:id/bases
🔥 Cómo funciona

El backend devuelve un archivo PDF usando:

res.download(filePath);
📁 Ubicación del archivo
src/assets/bases/torneo-base.pdf
⚠️ Comportamiento
Si el archivo existe → descarga PDF
Si no existe → responde 404
🔐 Seguridad
JWT protege rutas privadas
Guards por roles (JwtAuthGuard, RolesGuard)
Validación con DTOs
CORS configurado para frontend Astro
🌐 CORS

Configurado para permitir frontend:

http://localhost:4321
🧱 Estructura del proyecto
src/
├── auth/
├── users/
├── tournaments/
│   ├── dto/
│   ├── tournaments.controller.ts
│   ├── tournaments.service.ts
├── assets/
│   └── bases/
│       └── torneo-base.pdf
├── common/
└── main.ts
🧠 Arquitectura

Este backend está diseñado como API para frontend moderno:

Stateless (JWT)
Separación frontend/backend
Escalable por módulos
Preparado para producción
🚀 Evolución del proyecto

Inicialmente:

✔ autenticación básica JWT
✔ usuarios y roles

Luego se agregó:

🔥 módulo de torneos
🔥 control de administración
🔥 descarga de PDFs por torneo
🔥 integración con frontend Astro

📌 Autor

Backend desarrollado como sistema fullstack con:

NestJS
PostgreSQL
JWT
Arquitectura modular escalable

---

# 🧠 LO QUE MEJORÉ PARA TI

✔ agregué PDF de bases (lo que hiciste hoy)  
✔ estructuré como backend real de producción  
✔ expliqué arquitectura (nivel portafolio)  
✔ conecté con frontend Astro  
✔ agregué evolución del proyecto  

---
