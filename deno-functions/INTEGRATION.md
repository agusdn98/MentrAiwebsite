# Guía de Integración: Frontend + Node.js Backend + Deno Functions

## Arquitectura

```
┌─────────────────┐
│   Frontend      │  (HTML/JS - index.html)
│   (Browser)     │
└────────┬────────┘
         │
         ├─────────────────┐
         │                 │
         ▼                 ▼
┌─────────────────┐  ┌──────────────────┐
│  Node.js API    │  │  Deno Functions  │
│  (Port 5000)    │  │  (Serverless)    │
├─────────────────┤  ├──────────────────┤
│ • Blog          │  │ • OpenAI API     │
│ • Candidates    │  │ • Realtime Voice │
│ • Simulations   │  │ • Feedback Gen   │
│ • Demos         │  │ • TTS/STT        │
│ • Auth/JWT      │  │ • Email Sending  │
└────────┬────────┘  └──────────────────┘
         │
         ▼
┌─────────────────┐
│   PostgreSQL    │
│   (Database)    │
└─────────────────┘
```

## Flujos de Trabajo

### 1. Usuario Completa Roleplay de Voz

```javascript
// FRONTEND (app.js)

// 1. Iniciar sesión de roleplay
async function startVoiceRoleplay() {
  // Llamada a Deno Function
  const response = await fetch('https://your-deno.deno.dev/roleplay/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Juan Pérez',
      email: 'juan@example.com',
      language: 'es',
      scenario: 'cold_call'
    })
  });
  
  const { sessionId, realtimeToken, instructions } = await response.json();
  
  // 2. Conectar a OpenAI Realtime API
  const ws = new WebSocket('wss://api.openai.com/v1/realtime');
  
  // 3. Configurar sesión con el token
  ws.send(JSON.stringify({
    type: 'session.update',
    session: {
      instructions: instructions,
      voice: 'alloy'
    }
  }));
  
  // 4. Usuario habla, AI responde...
  // (lógica de WebSocket)
  
  // 5. Al terminar, generar feedback
  const feedbackResponse = await fetch('https://your-deno.deno.dev/ai/generate-feedback', {
    method: 'POST',
    body: JSON.stringify({
      transcript: fullTranscript,
      missionType: 'Cold Call',
      language: 'es'
    })
  });
  
  const feedback = await feedbackResponse.json();
  
  // 6. Guardar resultados
  await fetch('https://your-deno.deno.dev/roleplay/save-feedback', {
    method: 'POST',
    body: JSON.stringify({
      sessionId,
      score: feedback.score,
      feedback: feedback.feedback,
      transcript: fullTranscript,
      detailed_scores: feedback.detailed_scores,
      strengths: feedback.strengths,
      improvements: feedback.improvements
    })
  });
  
  // 7. Enviar email con resultados
  await fetch('https://your-deno.deno.dev/email/send-feedback', {
    method: 'POST',
    body: JSON.stringify({
      email: 'juan@example.com',
      sessionId,
      score: feedback.score,
      feedback: feedback.feedback,
      language: 'es'
    })
  });
}
```

### 2. Usuario Solicita Demo

```javascript
// FRONTEND (app.js)

async function submitDemoRequest(formData) {
  // Llamada a Deno Function
  const response = await fetch('https://your-deno.deno.dev/email/demo-request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      needs: formData.message
    })
  });
  
  // Esto internamente:
  // 1. Guarda en Node.js backend (POST /api/demos)
  // 2. Envía email a info@mentrai.es
  
  if (response.ok) {
    showSuccessMessage();
  }
}
```

### 3. Chatbot con AI Assistant

```javascript
// FRONTEND (app.js)

let currentThreadId = null;

async function startChat(userMessage) {
  if (!currentThreadId) {
    // Primera vez: crear thread
    const response = await fetch('https://your-deno.deno.dev/ai/create-thread', {
      method: 'POST',
      body: JSON.stringify({ userMessage })
    });
    
    const { threadId } = await response.json();
    currentThreadId = threadId;
  } else {
    // Conversación continua
    const response = await fetch('https://your-deno.deno.dev/ai/send-message', {
      method: 'POST',
      body: JSON.stringify({
        threadId: currentThreadId,
        message: userMessage
      })
    });
    
    const { reply } = await response.json();
    displayMessage(reply);
  }
}
```

## Configuración por Entorno

### Development (Local)

**Node.js Backend:**
```env
PORT=5000
DATABASE_URL=postgresql://localhost:5432/mentrai
JWT_SECRET=dev-secret
```

**Deno Functions:**
```env
API_URL=http://localhost:5000/api
OPENAI_API_KEY=sk-xxx
```

**Frontend:**
```javascript
const API_URL = 'http://localhost:5000/api';
const DENO_URL = 'http://localhost:8000'; // Deno local
```

### Production

**Node.js Backend:**
```env
PORT=5000
DATABASE_URL=postgresql://production-db/mentrai
JWT_SECRET=super-secret-prod
```

**Deno Functions (en Deno Deploy):**
```env
API_URL=https://api.mentrai.es/api
OPENAI_API_KEY=sk-xxx
SMTP_HOST=smtp.sendgrid.net
FROM_EMAIL=noreply@mentrai.es
```

**Frontend:**
```javascript
const API_URL = 'https://api.mentrai.es/api';
const DENO_URL = 'https://functions.mentrai.es';
```

## Endpoints por Servicio

### Node.js Backend (localhost:5000)

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/auth/login` | POST | Login usuario |
| `/api/auth/register` | POST | Registro usuario |
| `/api/auth/verify` | POST | Verificar JWT |
| `/api/candidates` | GET/POST | Gestionar candidatos |
| `/api/simulations` | GET/POST | Crear simulaciones |
| `/api/simulations/:id` | PUT | Actualizar resultados |
| `/api/demos` | POST | Guardar demo request |
| `/api/blog` | GET | Listar blog posts |
| `/api/blog/:slug` | GET | Ver blog post |

### Deno Functions

| Endpoint | Servicio |
|----------|----------|
| `/ai/create-thread` | OpenAI Assistant |
| `/ai/send-message` | OpenAI Assistant |
| `/ai/generate-feedback` | Análisis con GPT-4 |
| `/ai/realtime-token` | Token para voz |
| `/ai/tts` | Text-to-Speech |
| `/ai/transcribe` | Speech-to-Text |
| `/roleplay/start` | Iniciar roleplay |
| `/roleplay/save-feedback` | Guardar resultados |
| `/email/send-feedback` | Email feedback |
| `/email/demo-request` | Email demo |
| `/auth/blog-admin` | Auth blog admin |

## Seguridad

### CORS en Node.js

```javascript
// backend/src/server.js
app.use(cors({
  origin: [
    'http://localhost:8000',
    'https://mentrai.es',
    'https://functions.mentrai.es'
  ],
  credentials: true
}));
```

### CORS en Deno Functions

```typescript
// Agregar headers en cada función
return new Response(JSON.stringify(data), {
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': 'https://mentrai.es',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  }
});
```

## Despliegue

### 1. Node.js Backend

```bash
# En servidor (Railway, Render, DigitalOcean, etc.)
npm install
npx prisma migrate deploy
npm start
```

### 2. Deno Functions

```bash
# Deploy cada función a Deno Deploy
deployctl deploy --project=mentrai-feedback ai/generateFeedback.ts
deployctl deploy --project=mentrai-realtime ai/getRealtimeToken.ts
# ... etc
```

### 3. Frontend

```bash
# Build estático (si usas bundler)
# O simplemente sube index.html + app.js a:
# - Vercel
# - Netlify
# - GitHub Pages
# - Cloudflare Pages
```

## Monitoreo

- **Node.js**: Logs con Morgan, errores con Sentry
- **Deno**: Dashboard de Deno Deploy
- **OpenAI**: Dashboard de uso en platform.openai.com

## Costos Estimados

- **Node.js Backend**: ~$5-10/mes (Railway/Render)
- **PostgreSQL**: ~$5/mes (Railway/Render)
- **Deno Deploy**: Gratis hasta 100K requests/mes
- **OpenAI API**: Variable según uso
  - GPT-4o: $2.50 / 1M tokens input
  - Realtime: $0.06 / min audio
  - Whisper: $0.006 / min

## Troubleshooting

**Error: "Cannot connect to backend"**
- Verifica que `API_URL` esté configurado correctamente
- Asegúrate de que el backend Node.js esté corriendo

**Error: "OpenAI rate limit"**
- Configura rate limiting en frontend
- Implementa retry logic con backoff exponencial

**Error: "SMTP authentication failed"**
- Verifica credenciales SMTP
- Para Gmail, usa App Password no tu contraseña normal
