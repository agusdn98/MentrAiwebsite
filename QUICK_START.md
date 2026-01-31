# MentrAI - Quick Start Guide

## ✅ Sistema Completo Funcionando

El backend y frontend están conectados y funcionando correctamente.

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)
```bash
./start.sh
```

Este script:
- ✅ Verifica PostgreSQL
- ✅ Inicia el backend (puerto 5000)
- ✅ Inicia el frontend (puerto 3000)
- ✅ Abre el navegador automáticamente
- 🛑 Presiona Ctrl+C para detener todo

### Opción 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
python3 -m http.server 3000
```

## 🌐 URLs Importantes

| Servicio | URL |
|----------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:5000/api |
| **API Docs (Swagger)** | http://localhost:5000/api-docs |
| **Health Check** | http://localhost:5000/health |

## 📊 Blog Posts Disponibles

El sistema tiene **9 artículos** precargados:

### Inglés (4 artículos)
- AI in Sales: Beyond the Hype
- Training That Talks Back
- Reduce Ramp-Up Time by 50%
- AI Roleplays: The Future of Onboarding

### Español (5 artículos)
- IA en Ventas: Más Allá del Hype
- Nueva Era del Entrenamiento Comercial
- Entrenamiento que Responde
- Reducir el Ramp-Up en un 50%
- Roleplays con IA: El Futuro del Onboarding

## 🎯 Funcionalidades Implementadas

### Frontend → Backend
✅ **Carga de blog posts** desde API
✅ **Filtrado por categorías** en tiempo real
✅ **Modal de lectura** para artículos completos
✅ **Formulario de demo** con envío al backend
✅ **Waitlist** para registro anticipado
✅ **Animaciones** y UX moderna

### Categorías Disponibles
- AI Strategy
- Best Practices
- Product Updates
- Case Studies
- Insights
- General

## 🔧 Arquitectura

```
┌─────────────────┐
│   Frontend      │  http://localhost:3000
│   (HTML/JS)     │
└────────┬────────┘
         │ API Calls
         ↓
┌─────────────────┐
│   Backend       │  http://localhost:5000
│   (Express.js)  │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   PostgreSQL    │  localhost:5432/mentrai
│   (Database)    │
└─────────────────┘
```

## 📝 Logs y Debugging

### Ver logs del backend:
```bash
tail -f backend.log
```

### Ver logs del frontend:
```bash
tail -f frontend.log
```

### Consola del navegador:
1. Abre http://localhost:3000
2. F12 → Console
3. Verás: "✅ MentrAI Frontend conectado al backend en: http://localhost:5000/api"

## 🧪 Probar API Endpoints

### Listar todos los blog posts:
```bash
curl http://localhost:5000/api/blog
```

### Filtrar por categoría:
```bash
curl http://localhost:5000/api/blog?category=AI_STRATEGY
```

### Obtener un artículo específico:
```bash
curl http://localhost:5000/api/blog/ai-in-sales-beyond-the-hype
```

### Solicitar demo:
```bash
curl -X POST http://localhost:5000/api/demos/request \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@empresa.com",
    "company": "Mi Empresa",
    "phone": "+34 600 000 000"
  }'
```

## ⚙️ Variables de Entorno

### Backend (.env)
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mentrai"
JWT_SECRET="tu_secret_super_seguro_aqui"
PORT=5000
```

### Frontend (app.js)
```javascript
const API_URL = 'http://localhost:5000/api';
```

## 🐛 Troubleshooting

### Backend no inicia:
```bash
# Verificar que PostgreSQL esté corriendo
brew services list

# Si no está corriendo:
brew services start postgresql@14
```

### Puerto 5000 ocupado:
```bash
# Matar el proceso
lsof -ti:5000 | xargs kill -9

# Reiniciar backend
cd backend && npm run dev
```

### Puerto 3000 ocupado:
```bash
# Matar el proceso
lsof -ti:3000 | xargs kill -9

# Reiniciar frontend
python3 -m http.server 3000
```

### No se ven los artículos del blog:
```bash
# Verificar que la base de datos tenga datos
cd backend
npx prisma studio

# Re-ejecutar seed si es necesario
node prisma/seed.js
```

## 📚 Documentación Completa

- [README Principal](./README.md) - Documentación completa del proyecto
- [Backend README](./backend/README.md) - Detalles del backend
- [Deno Functions](./deno-functions/README.md) - Funciones serverless
- [Swagger UI](http://localhost:5000/api-docs) - Documentación interactiva de la API

## 🎉 ¡Todo Listo!

El sistema está completamente integrado y funcionando. Puedes:

1. **Navegar** por el sitio en http://localhost:3000
2. **Ver el blog** con los 9 artículos cargados
3. **Filtrar** por categorías
4. **Leer artículos** completos en modal
5. **Solicitar demos** desde el formulario
6. **Explorar la API** en http://localhost:5000/api-docs

---

**¿Necesitas ayuda?** Revisa los logs o la documentación completa en [README.md](./README.md)
