# MentrAI - Backend Completo Sin Base44

✅ **Backend adaptado completamente sin dependencia de Base44**

## 📁 Estructura del Proyecto

```
MentrAiwebsite/
├── backend/                    # Node.js/Express API (Puerto 5000)
│   ├── src/
│   │   ├── server.js
│   │   ├── controllers/
│   │   │   ├── blog.controller.js
│   │   │   ├── candidate.controller.js
│   │   │   ├── simulation.controller.js
│   │   │   └── demo.controller.js
│   │   ├── routes/
│   │   └── middleware/
│   ├── prisma/
│   │   └── schema.prisma       # PostgreSQL schema
│   └── package.json
│
├── deno-functions/             # Funciones Serverless de Deno
│   ├── config.ts               # Configuración central
│   ├── ai/                     # OpenAI integrations
│   │   ├── createAssistantThread.ts
│   │   ├── sendToAssistant.ts
│   │   ├── generateFeedback.ts
│   │   ├── getRealtimeToken.ts
│   │   ├── textToSpeech.ts
│   │   └── transcribeAudio.ts
│   ├── roleplay/               # Sesiones de roleplay
│   │   ├── startPublicRoleplaySession.ts
│   │   └── saveFeedback.ts
│   ├── email/                  # Email notifications
│   │   ├── sendFeedbackEmail.ts
│   │   └── sendDemoRequestNotification.ts
│   ├── auth/
│   │   └── authenticateBlogAdmin.ts
│   ├── README.md
│   ├── INTEGRATION.md
│   └── .env.example
│
├── index.html                  # Landing page
├── app.js                      # Frontend JavaScript
└── README.md
```

## 🎯 Separación de Responsabilidades

### Node.js Backend (Puerto 5000)
**Funciones:**
- ✅ Gestión de base de datos (PostgreSQL + Prisma)
- ✅ Autenticación JWT
- ✅ CRUD de candidatos
- ✅ CRUD de simulaciones
- ✅ Sistema de blog completo
- ✅ Demo requests
- ✅ API REST tradicional

**Stack:**
- Express.js
- Prisma ORM
- PostgreSQL
- JWT para auth
- Swagger para docs

### Deno Functions (Serverless)
**Funciones:**
- ✅ OpenAI Assistant (chatbot)
- ✅ OpenAI Realtime API (voz)
- ✅ Generación de feedback con GPT-4
- ✅ Text-to-Speech (TTS)
- ✅ Speech-to-Text (Whisper)
- ✅ Email notifications (SMTP)
- ✅ Roleplay sessions management

**Stack:**
- Deno Deploy
- OpenAI SDK
- Nodemailer
- Sin Base44 ✅

## 🔄 Comunicación Entre Servicios

Las funciones Deno se comunican con Node.js vía HTTP:

```typescript
// config.ts
export async function apiRequest(endpoint: string, options: any) {
  const url = `${config.apiUrl}${endpoint}`; // http://localhost:5000/api
  const response = await fetch(url, options);
  return await response.json();
}
```

Ejemplo de uso:
```typescript
// Guardar simulación desde Deno
await apiRequest('/simulations', {
  method: 'POST',
  body: JSON.stringify({ type: 'COLD_CALL', ... })
});
```

## ⚙️ Variables de Entorno

### Node.js (.env en /backend)
```env
PORT=5000
DATABASE_URL=postgresql://localhost:5432/mentrai
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:8000
```

### Deno Functions (.env en /deno-functions)
```env
API_URL=http://localhost:5000/api
OPENAI_API_KEY=sk-proj-xxxxx
OPENAI_ASSISTANT_ID=asst_xxxxx
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=info@mentrai.es
JWT_SECRET=your-secret-key  # Same as Node.js
BLOG_ADMIN_PASSWORD=admin123
```

## 🚀 Cómo Ejecutar

### 1. Node.js Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar .env
cp .env.example .env
# Editar .env con tus valores

# Iniciar PostgreSQL
brew services start postgresql@14

# Crear base de datos
createdb mentrai

# Ejecutar migraciones
npx prisma migrate dev

# Generar cliente Prisma
npx prisma generate

# Iniciar servidor
npm run dev
```

Backend corriendo en: http://localhost:5000

### 2. Deno Functions (Local)

```bash
cd deno-functions

# Instalar Deno (si no lo tienes)
curl -fsSL https://deno.land/install.sh | sh

# Configurar .env
cp .env.example .env
# Editar .env con tus valores

# Ejecutar función individual
deno run --allow-net --allow-env --allow-read ai/generateFeedback.ts

# O usar los tasks definidos en deno.json
deno task dev:feedback
```

### 3. Frontend

```bash
# Simplemente abrir en navegador
open index.html
```

## 📡 Endpoints Disponibles

### Node.js API (localhost:5000)

**Auth:**
- `POST /api/auth/login`
- `POST /api/auth/register`

**Candidates:**
- `GET /api/candidates`
- `POST /api/candidates`
- `GET /api/candidates/:id`

**Simulations:**
- `GET /api/simulations`
- `POST /api/simulations`
- `PUT /api/simulations/:id`

**Blog:**
- `GET /api/blog`
- `GET /api/blog/:slug`
- `POST /api/blog` (admin)

**Demos:**
- `POST /api/demos`

### Deno Functions (cuando estén desplegadas)

**AI:**
- `POST /ai/create-thread`
- `POST /ai/send-message`
- `POST /ai/generate-feedback`
- `POST /ai/realtime-token`
- `POST /ai/tts`
- `POST /ai/transcribe`

**Roleplay:**
- `POST /roleplay/start`
- `POST /roleplay/save-feedback`

**Email:**
- `POST /email/send-feedback`
- `POST /email/demo-request`

## 📦 Despliegue

### Node.js Backend

**Opciones:**
1. **Railway** (recomendado)
2. **Render**
3. **DigitalOcean App Platform**
4. **Heroku**

```bash
# Railway CLI
railway up

# O conectar repo en railway.app
```

### Deno Functions

**Deno Deploy:**
```bash
# Install deployctl
deno install -Arf https://deno.land/x/deploy/deployctl.ts

# Deploy each function
deployctl deploy --project=mentrai-feedback ai/generateFeedback.ts
deployctl deploy --project=mentrai-realtime ai/getRealtimeToken.ts
# etc...
```

O conectar el repo a Deno Deploy desde el dashboard.

### Frontend

**Opciones:**
1. **Vercel** (recomendado)
2. **Netlify**
3. **GitHub Pages**
4. **Cloudflare Pages**

## 🔐 Seguridad

### ✅ Implementado:
- JWT para autenticación
- CORS configurado
- Validación de inputs
- Rate limiting en Node.js
- Secrets en variables de entorno
- Sin API keys expuestas

### 🔜 Recomendaciones:
- Implementar helmet.js
- HTTPS en producción
- Rate limiting en Deno
- Logging con Winston/Pino
- Monitoreo con Sentry

## 📊 Base de Datos

### Modelos Prisma:

- **User**: Usuarios del sistema
- **Candidate**: Candidatos evaluados
- **Simulation**: Sesiones de roleplay
- **DemoRequest**: Solicitudes de demo
- **BlogPost**: Posts del blog

Ver schema completo en: `backend/prisma/schema.prisma`

## 🧪 Testing

### Node.js
```bash
cd backend
npm test
```

### Deno Functions
```bash
cd deno-functions
chmod +x test-functions.sh
./test-functions.sh
```

## 📚 Documentación

- **API Docs**: http://localhost:5000/api-docs (Swagger)
- **Deno README**: `deno-functions/README.md`
- **Integration Guide**: `deno-functions/INTEGRATION.md`

## 🎉 Ventajas de Esta Arquitectura

1. **Sin vendor lock-in**: No dependes de Base44
2. **Escalable**: Node.js para CRUD, Deno para IA
3. **Costos optimizados**: Deno gratis hasta 100K requests
4. **TypeScript en Deno**: Type safety
5. **Fácil debug**: Ambos backends pueden correr localmente
6. **Separación clara**: Cada servicio tiene su responsabilidad

## 🐛 Troubleshooting

**Error: "Cannot connect to database"**
```bash
# Verificar que PostgreSQL esté corriendo
brew services list
brew services start postgresql@14
```

**Error: "OpenAI API error"**
- Verifica tu API key en .env
- Asegúrate de tener créditos en OpenAI

**Error: "Deno function timeout"**
- Aumenta timeout en Deno Deploy settings
- Optimiza la función (reduce prompts, etc)

## 📞 Soporte

Para dudas o problemas, revisa:
1. `deno-functions/README.md`
2. `deno-functions/INTEGRATION.md`
3. Logs del servidor
4. Documentación de OpenAI

---

**¡Todo listo! Backend completo sin Base44** 🚀
