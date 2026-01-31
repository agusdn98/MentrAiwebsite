# MentrAI Website - Full Stack Application

## 🚀 Sistema Completo

Este proyecto integra un frontend moderno con un backend robusto para la plataforma MentrAI.

## 📁 Estructura del Proyecto

```
MentrAiwebsite/
├── index.html              # Frontend principal
├── app.js                  # Lógica de conexión con backend
├── backend/                # API Backend
│   ├── src/
│   │   ├── server.js      # Servidor Express
│   │   ├── controllers/   # Controladores de rutas
│   │   ├── routes/        # Definición de rutas API
│   │   └── config/        # Configuración (DB, Swagger)
│   ├── prisma/
│   │   ├── schema.prisma  # Esquema de base de datos
│   │   └── seed.js        # Datos iniciales (9 artículos de blog)
│   └── package.json
└── deno-functions/         # Funciones serverless de IA
    ├── ai/                # Funciones de OpenAI
    ├── roleplay/          # Simulaciones de roleplay
    ├── email/             # Notificaciones por email
    └── auth/              # Autenticación
```

## 🔧 Tecnologías

### Frontend
- **HTML5 + TailwindCSS** - UI moderna y responsive
- **Vanilla JavaScript** - Sin frameworks, rápido y eficiente
- **Iconify** - Iconos vectoriales

### Backend
- **Node.js + Express** - API REST
- **Prisma ORM** - Gestión de base de datos
- **PostgreSQL** - Base de datos relacional
- **Swagger** - Documentación automática de API
- **Nodemailer** - Sistema de emails

### Funciones Serverless (Deno)
- **Deno Runtime** - Ejecución segura
- **OpenAI SDK** - GPT-4, Whisper, TTS, Realtime API
- **TypeScript** - Tipado estático

## 🏃‍♂️ Cómo Ejecutar

### 1. Iniciar Backend

```bash
cd backend
npm install
npm run dev
```

El backend correrá en: **http://localhost:5000**

- API Docs: http://localhost:5000/api-docs
- Health Check: http://localhost:5000/health

### 2. Iniciar Frontend

Desde la raíz del proyecto:

```bash
python3 -m http.server 3000
```

El frontend estará disponible en: **http://localhost:3000**

### 3. Todo junto (Alternativa)

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
python3 -m http.server 3000
```

## 📊 Base de Datos

### Estado Actual
- **PostgreSQL 14** instalado y corriendo
- **Database**: `mentrai`
- **Migraciones**: Aplicadas ✅
- **Seed Data**: 9 artículos de blog cargados ✅

### Modelos Disponibles
- `User` - Usuarios del sistema
- `Candidate` - Candidatos evaluados
- `Simulation` - Simulaciones de roleplay
- `DemoRequest` - Solicitudes de demo
- `BlogPost` - Artículos del blog

### Categorías de Blog
- `AI_STRATEGY` - Estrategia de IA
- `BEST_PRACTICES` - Mejores prácticas
- `PRODUCT_UPDATES` - Actualizaciones de producto
- `CASE_STUDIES` - Casos de estudio
- `INSIGHTS` - Insights del sector
- `GENERAL` - General

## 🔌 API Endpoints

### Blog
- `GET /api/blog` - Listar todos los artículos
- `GET /api/blog/:slug` - Obtener artículo por slug
- `GET /api/blog?category=AI_STRATEGY` - Filtrar por categoría
- `GET /api/blog?lang=es` - Filtrar por idioma

### Demos
- `POST /api/demos/request` - Solicitar demo

### Auth (Admin)
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro

### Candidatos
- `POST /api/candidates` - Crear candidato
- `GET /api/candidates/:id` - Obtener candidato
- `PUT /api/candidates/:id` - Actualizar candidato

### Simulaciones
- `POST /api/simulations` - Crear simulación
- `GET /api/simulations/:id` - Obtener resultados
- `GET /api/candidates/:id/simulations` - Simulaciones de un candidato

## 🎨 Características del Frontend

### Conexión con Backend
El archivo `app.js` maneja toda la comunicación con el backend:

```javascript
const API_URL = 'http://localhost:5000/api';

// Cargar artículos del blog
await loadBlogPosts();

// Solicitar demo
await apiCall('/demos/request', 'POST', data);

// Filtrar por categoría
await loadBlogPosts('AI_STRATEGY');
```

### Funcionalidades Implementadas
✅ **Blog dinámico** - Carga artículos desde la API
✅ **Filtros de categoría** - Filtra artículos en tiempo real
✅ **Modal de lectura** - Abre artículos en modal responsive
✅ **Formulario de demo** - Envía solicitudes al backend
✅ **Waitlist** - Registro en lista de espera
✅ **Animaciones** - Scroll animations suaves

## 📝 Contenido del Blog

### Artículos en Inglés (4)
1. **AI in Sales: Beyond the Hype** (16 min) - AI_STRATEGY
2. **Training That Talks Back** (8 min) - PRODUCT_UPDATES
3. **Reduce Ramp-Up Time by 50%** (8 min) - BEST_PRACTICES
4. **AI Roleplays: The Future of Onboarding** (6 min) - PRODUCT_UPDATES

### Artículos en Español (5)
1. **IA en Ventas: Más Allá del Hype** (16 min) - AI_STRATEGY
2. **Nueva Era del Entrenamiento Comercial** (7 min) - BEST_PRACTICES
3. **Entrenamiento que Responde** (8 min) - PRODUCT_UPDATES
4. **Reducir el Ramp-Up en un 50%** (8 min) - BEST_PRACTICES
5. **Roleplays con IA: El Futuro del Onboarding** (6 min) - PRODUCT_UPDATES

## 🔐 Variables de Entorno

### Backend (.env)
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mentrai"
JWT_SECRET="tu_secret_super_seguro_aqui"
PORT=5000
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="tu@email.com"
SMTP_PASS="tu_password"
```

### Deno Functions (.env)
```env
OPENAI_API_KEY="sk-..."
NODE_API_URL="http://localhost:5000/api"
NODE_API_TOKEN="tu_token_secreto"
```

## 🚢 Deploy

### Backend (Railway/Render/Vercel)
1. Conectar repositorio
2. Configurar variables de entorno
3. Ejecutar migrations: `npx prisma migrate deploy`
4. Ejecutar seed: `node prisma/seed.js`

### Frontend (Netlify/Vercel)
1. Conectar repositorio
2. Build command: `echo "Static site"`
3. Publish directory: `/`
4. Actualizar `API_URL` en `app.js` con URL de producción

### Deno Functions (Deno Deploy)
```bash
cd deno-functions
deployctl deploy --project=mentrai-functions --entrypoint=ai/createAssistantThread.ts
```

## 📚 Documentación Adicional

- [Backend README](./backend/README.md)
- [Deno Functions README](./deno-functions/README.md)
- [Integration Guide](./deno-functions/INTEGRATION.md)
- [API Documentation](http://localhost:5000/api-docs) (cuando el servidor está corriendo)

## ✅ Estado del Proyecto

- ✅ Backend funcionando
- ✅ Frontend conectado
- ✅ Base de datos configurada
- ✅ Blog posts cargados
- ✅ API documentada con Swagger
- ✅ Funciones Deno listas para deploy
- ✅ Sistema completo integrado

## 🎯 Próximos Pasos

1. **Deploy a producción**
   - Backend → Railway/Render
   - Frontend → Netlify/Vercel
   - Deno Functions → Deno Deploy

2. **Autenticación completa**
   - JWT tokens
   - Protected routes
   - Admin dashboard

3. **Analytics**
   - Track article views
   - User behavior
   - Demo requests

4. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests

## 🤝 Soporte

Para problemas o preguntas, revisar:
1. Logs del backend: Terminal donde corre `npm run dev`
2. Consola del navegador: DevTools → Console
3. API Docs: http://localhost:5000/api-docs

---

**MentrAI** - Inteligencia artificial para equipos de RRHH que exigen datos, no intuición.
