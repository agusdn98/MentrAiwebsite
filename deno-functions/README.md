# MentrAI Deno Functions

Funciones serverless de Deno para funcionalidades de IA, sin dependencia de Base44.

## 📁 Estructura

```
deno-functions/
├── config.ts                 # Configuración central
├── ai/                       # Funciones de OpenAI
│   ├── createAssistantThread.ts
│   ├── sendToAssistant.ts
│   ├── generateFeedback.ts
│   ├── getRealtimeToken.ts
│   ├── textToSpeech.ts
│   └── transcribeAudio.ts
├── roleplay/                 # Sesiones de roleplay
│   ├── startPublicRoleplaySession.ts
│   └── saveFeedback.ts
├── email/                    # Notificaciones email
│   ├── sendFeedbackEmail.ts
│   └── sendDemoRequestNotification.ts
└── auth/                     # Autenticación
    └── authenticateBlogAdmin.ts
```

## 🔐 Variables de Entorno Requeridas

```bash
# Node.js Backend API
API_URL=http://localhost:5000/api

# OpenAI
OPENAI_API_KEY=sk-proj-xxxxx
OPENAI_ASSISTANT_ID=asst_xxxxx

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=info@mentrai.es

# Auth
JWT_SECRET=your-secret-key-same-as-nodejs
BLOG_ADMIN_PASSWORD=your-secure-password
```

## 🚀 Despliegue en Deno Deploy

### Opción 1: Deploy CLI

```bash
# Instalar Deno Deploy CLI
deno install -Arf https://deno.land/x/deploy/deployctl.ts

# Deploy individual function
deployctl deploy --project=mentrai-ai-feedback ai/generateFeedback.ts

# Deploy con variables de entorno
deployctl deploy \
  --project=mentrai-realtime \
  --env=OPENAI_API_KEY=sk-xxx \
  --env=API_URL=https://api.mentrai.es \
  ai/getRealtimeToken.ts
```

### Opción 2: GitHub Integration

1. Conecta tu repo a Deno Deploy
2. Crea un proyecto por función
3. Configura las variables de entorno en el dashboard
4. Auto-deploy en cada push

### Opción 3: Local Development

```bash
# Instalar Deno
curl -fsSL https://deno.land/install.sh | sh

# Ejecutar función localmente
deno run --allow-net --allow-env ai/generateFeedback.ts

# Con archivo .env
deno run --allow-net --allow-env --allow-read ai/generateFeedback.ts
```

## 📋 Endpoints de las Funciones

### AI Functions

| Función | Método | Endpoint | Descripción |
|---------|--------|----------|-------------|
| createAssistantThread | POST | `/ai/create-thread` | Crea thread de OpenAI Assistant |
| sendToAssistant | POST | `/ai/send-message` | Envía mensaje a assistant |
| generateFeedback | POST | `/ai/generate-feedback` | Analiza transcript y genera feedback |
| getRealtimeToken | POST | `/ai/realtime-token` | Obtiene token para Realtime API |
| textToSpeech | POST | `/ai/tts` | Convierte texto a audio |
| transcribeAudio | POST | `/ai/transcribe` | Transcribe audio a texto |

### Roleplay Functions

| Función | Método | Endpoint | Descripción |
|---------|--------|----------|-------------|
| startPublicRoleplaySession | POST | `/roleplay/start` | Inicia sesión de roleplay |
| saveFeedback | POST | `/roleplay/save-feedback` | Guarda resultados de sesión |

### Email Functions

| Función | Método | Endpoint | Descripción |
|---------|--------|----------|-------------|
| sendFeedbackEmail | POST | `/email/send-feedback` | Envía feedback por email |
| sendDemoRequestNotification | POST | `/email/demo-request` | Notifica solicitud de demo |

### Auth Functions

| Función | Método | Endpoint | Descripción |
|---------|--------|----------|-------------|
| authenticateBlogAdmin | POST | `/auth/blog-admin` | Autentica admin del blog |

## 🔗 Integración con Node.js Backend

Estas funciones se comunican con tu backend Node.js/Express (puerto 5000) para:

- **Crear simulaciones**: `POST /api/simulations`
- **Actualizar resultados**: `PUT /api/simulations/:id`
- **Guardar demos**: `POST /api/demos`
- **Verificar tokens**: `POST /api/auth/verify`

Asegúrate de que tu backend Node.js esté corriendo y accesible desde las funciones Deno.

## 📝 Ejemplos de Uso

### Generar Feedback

```javascript
const response = await fetch('https://your-deno-function.deno.dev/ai/generate-feedback', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    transcript: "Cliente: Hola...\nVendedor: Buenos días...",
    missionType: "Cold Call",
    language: "es"
  })
});

const result = await response.json();
// { success: true, score: 85, feedback: "...", strengths: [...], improvements: [...] }
```

### Iniciar Roleplay

```javascript
const response = await fetch('https://your-deno-function.deno.dev/roleplay/start', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Juan Pérez",
    email: "juan@example.com",
    language: "es",
    scenario: "cold_call"
  })
});

const result = await response.json();
// { success: true, sessionId: "xxx", realtimeToken: "...", instructions: "..." }
```

### Text to Speech

```javascript
const response = await fetch('https://your-deno-function.deno.dev/ai/tts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: "Hola, bienvenido a MentrAI",
    voice: "alloy",
    language: "es"
  })
});

const audioBlob = await response.blob();
const audioUrl = URL.createObjectURL(audioBlob);
```

## 🛡️ Seguridad

- **CORS**: Configurado para permitir tu dominio
- **Rate Limiting**: Implementar en Deno Deploy dashboard
- **API Keys**: Nunca exponer en cliente, solo en funciones serverless
- **Validación**: Todas las funciones validan inputs

## 📊 Monitoreo

Deno Deploy proporciona:
- Logs en tiempo real
- Métricas de rendimiento
- Alertas de errores
- Uso de recursos

Accede al dashboard: https://dash.deno.com

## 🔧 Troubleshooting

### Error: "API_URL not defined"
- Verifica que configuraste `API_URL` en las variables de entorno

### Error: "Failed to connect to backend"
- Asegúrate de que tu backend Node.js esté accesible públicamente
- Si está en local, usa ngrok o similar para tunneling

### Error: "OpenAI API key invalid"
- Verifica que `OPENAI_API_KEY` esté correctamente configurada
- Asegúrate de tener créditos en tu cuenta de OpenAI

## 📖 Próximos Pasos

1. Despliega las funciones en Deno Deploy
2. Actualiza el frontend para llamar a las nuevas URLs
3. Configura webhooks si es necesario
4. Implementa rate limiting
5. Agrega logging y monitoreo
