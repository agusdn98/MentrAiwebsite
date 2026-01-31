# Sistema de Blog - MentrAI

El blog ahora está completamente integrado con el backend local. Ya no redirige a páginas externas.

## Configuración

### 1. Base de Datos

Asegúrate de tener PostgreSQL corriendo localmente en el puerto 5432.

```bash
# En macOS con Homebrew
brew services start postgresql@14

# O instala PostgreSQL si no lo tienes
brew install postgresql@14
```

### 2. Variables de Entorno

Crea un archivo `.env` en la carpeta `backend` con:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/mentrai"
PORT=5000
FRONTEND_URL=http://localhost:8000
```

### 3. Migración de Base de Datos

```bash
cd backend
npx prisma migrate dev --name add_blog_posts
```

### 4. Cargar Datos de Ejemplo

```bash
node prisma/seed.js
```

## Características del Blog

### Frontend
- ✅ Carga dinámica de posts desde API local
- ✅ Filtros por categoría
- ✅ Modal de vista detallada del post
- ✅ Contador de vistas
- ✅ Sistema de tags
- ✅ Diseño responsivo

### Backend API
- `GET /api/blog` - Listar todos los posts
  - Query params: `category`, `published`, `limit`, `offset`
- `GET /api/blog/:slug` - Obtener un post por slug
- `GET /api/blog/categories` - Listar categorías con conteo
- `POST /api/blog` - Crear post (admin)
- `PUT /api/blog/:id` - Actualizar post (admin)
- `DELETE /api/blog/:id` - Eliminar post (admin)

### Categorías Disponibles
- `IA_STRATEGY` - Estrategia de IA
- `SALES_ENABLEMENT` - Habilitación de Ventas
- `PRODUCTIVIDAD` - Productividad
- `ONBOARDING` - Onboarding
- `GENERAL` - General

## Uso

Una vez que el backend esté corriendo (`npm run dev`), el blog cargará automáticamente desde la API local.

Los posts se pueden filtrar por categoría haciendo clic en los botones de filtro.

Al hacer clic en "Leer artículo", se abre un modal con el contenido completo del post.

## Administración

Para crear, editar o eliminar posts, usa los endpoints de admin con autenticación:

```bash
# Ejemplo: Crear un nuevo post
curl -X POST http://localhost:5000/api/blog \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "mi-nuevo-post",
    "title": "Mi Nuevo Post",
    "excerpt": "Una breve descripción",
    "content": "Contenido completo del post...",
    "category": "IA_STRATEGY",
    "tags": ["AI", "Sales"],
    "readTime": 5,
    "published": true
  }'
```

## Próximos Pasos

- [ ] Panel de administración visual para gestionar posts
- [ ] Editor de markdown integrado
- [ ] Búsqueda de posts
- [ ] Comentarios en posts
- [ ] Compartir en redes sociales
