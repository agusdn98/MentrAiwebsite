# MentrAI Backend API

Backend completo para la plataforma MentrAI - Sistema de simulaciones de entrevistas con IA.

## 🚀 Tecnologías

- **Node.js** + **Express** - Framework web
- **PostgreSQL** - Base de datos relacional
- **Prisma** - ORM moderno
- **JWT** - Autenticación
- **OpenAI GPT-4** - Simulaciones conversacionales con IA
- **Swagger** - Documentación automática de la API

## 📋 Características

### ✅ Autenticación y Usuarios
- Registro y login con JWT
- Roles: ADMIN, RECRUITER, VIEWER
- Gestión de perfil de usuario

### ✅ Gestión de Candidatos
- CRUD completo de candidatos
- Estados: PENDING, IN_PROGRESS, COMPLETED, RECOMMENDED, REJECTED
- Filtros por posición (SDR, AE, CSM) y estado

### ✅ Simulaciones de Entrevistas con IA
- **5 tipos de simulación:**
  - Cold Call (llamada en frío)
  - Discovery (descubrimiento de necesidades)
  - Objection Handling (manejo de objeciones)
  - Closing (cierre de venta)
  - Full Cycle (ciclo completo)
- Conversación en tiempo real con GPT-4
- Análisis automático y scoring
- Métricas: tono, escucha activa, manejo de objeciones, cierre

### ✅ Sistema de Demos
- Formulario público para solicitar demos
- Panel administrativo para gestionar solicitudes
- Notificaciones por email

### ✅ Panel de Estadísticas
- Dashboard con métricas clave
- Promedio de scores
- Actividad reciente
- Gestión de usuarios (admin)

## 🛠️ Instalación

### Prerrequisitos
- Node.js 18+
- PostgreSQL 14+
- Cuenta de OpenAI (API Key)

### Pasos

1. **Instalar dependencias:**
```bash
cd backend
npm install
```

2. **Configurar variables de entorno:**
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mentrai"
JWT_SECRET="tu-clave-secreta-super-segura"
OPENAI_API_KEY="sk-..."
EMAIL_USER="tu-email@gmail.com"
EMAIL_PASS="tu-contraseña"
```

3. **Configurar base de datos:**
```bash
# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run migrate

# (Opcional) Abrir Prisma Studio para ver los datos
npm run prisma:studio
```

4. **Iniciar servidor:**
```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start
```

El servidor estará en: `http://localhost:5000`

## 📚 Documentación API

Accede a Swagger UI en: `http://localhost:5000/api-docs`

### Endpoints Principales

#### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Obtener perfil (requiere auth)

#### Candidatos
- `POST /api/candidates` - Crear candidato
- `GET /api/candidates` - Listar candidatos
- `GET /api/candidates/:id` - Obtener candidato
- `PUT /api/candidates/:id` - Actualizar candidato
- `DELETE /api/candidates/:id` - Eliminar candidato

#### Simulaciones
- `POST /api/simulations` - Crear simulación
- `GET /api/simulations/:id` - Obtener simulación
- `POST /api/simulations/:id/message` - Enviar mensaje (chat con IA)
- `POST /api/simulations/:id/complete` - Finalizar y analizar

#### Demos
- `POST /api/demos/request` - Solicitar demo (público)
- `GET /api/demos` - Listar demos (admin)
- `PUT /api/demos/:id` - Actualizar estado (admin)

#### Admin
- `GET /api/admin/stats` - Estadísticas del dashboard
- `GET /api/admin/users` - Listar usuarios (admin)

## 🔐 Autenticación

Incluye el token JWT en el header:
```
Authorization: Bearer <tu-token>
```

## 🧪 Ejemplo de Uso

### 1. Registrar usuario
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "recruiter@empresa.com",
    "password": "password123",
    "name": "Ana García",
    "company": "TechCorp"
  }'
```

### 2. Crear candidato
```bash
curl -X POST http://localhost:5000/api/candidates \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "email": "candidato@email.com",
    "name": "Juan Pérez",
    "position": "SDR",
    "phone": "+34 600 000 000"
  }'
```

### 3. Crear simulación
```bash
curl -X POST http://localhost:5000/api/simulations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "candidateId": "uuid-del-candidato",
    "type": "COLD_CALL"
  }'
```

### 4. Conversar con la IA
```bash
curl -X POST http://localhost:5000/api/simulations/<simulation-id>/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "message": "Buenos días, soy Juan de TechCorp. ¿Tiene un minuto?"
  }'
```

### 5. Finalizar simulación
```bash
curl -X POST http://localhost:5000/api/simulations/<simulation-id>/complete \
  -H "Authorization: Bearer <token>"
```

## 📊 Base de Datos

### Modelos principales:
- **User** - Usuarios del sistema
- **Candidate** - Candidatos a evaluar
- **Simulation** - Simulaciones de entrevista
- **DemoRequest** - Solicitudes de demo

Ver schema completo en: `prisma/schema.prisma`

## 🔒 Seguridad

- ✅ Helmet.js para headers de seguridad
- ✅ Rate limiting (100 req/15min)
- ✅ CORS configurado
- ✅ Contraseñas hasheadas con bcrypt
- ✅ JWT con expiración
- ✅ Validación de datos con Joi

## 🚢 Deployment

### Variables de entorno requeridas en producción:
```
NODE_ENV=production
PORT=5000
DATABASE_URL=<postgresql-url>
JWT_SECRET=<secret-fuerte>
OPENAI_API_KEY=<tu-api-key>
FRONTEND_URL=https://tu-dominio.com
```

### Recomendaciones:
- Usa Railway, Render o Heroku para deploy rápido
- PostgreSQL en Supabase o Neon
- SSL/TLS obligatorio
- Backups automáticos de base de datos

## 📝 Licencia

ISC

## 👨‍💻 Autor

MentrAI Team
