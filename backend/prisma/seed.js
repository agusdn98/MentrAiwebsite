const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Función helper para crear artículos
async function createBlogPosts() {
  const posts = [];
  
  // 🇬🇧 ARTICLE 1: AI in Sales (English)
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Artificial Intelligence in Sales: What It Is, How to Use It, and Why It\'s Transforming Sales Teams',
      slug: 'BlogAIInSales',
      excerpt: 'Discover how artificial intelligence is revolutionizing sales across Europe. From lead generation to sales forecasting, AI helps sales teams be faster, more accurate, and more profitable.',
      content: `# Artificial Intelligence in Sales

According to McKinsey, companies that integrate AI into their sales strategy can increase leads by up to 50% and reduce costs by 40-60%.

## What is AI in Sales
AI in sales uses algorithms and machine learning to automate, analyze, and improve sales processes - from identifying high-conversion leads to analyzing emotional tone in sales calls.

## Main Types of AI
- Predictive AI: forecasts sales and identifies at-risk customers
- Conversational AI: chatbots interacting 24/7
- Generative AI: creates personalized content
- Machine Learning: improves with each interaction
- Sentiment Analysis: interprets emotions to adjust pitch

## Real Cases in Europe
- Santander Bank uses AI to prioritize SME leads
- Delivery Hero optimizes corporate acquisition with predictive models
- Personio analyzes conversion patterns

## Key Benefits
- 30% more productive time for salespeople
- Eliminates human bias
- Data-driven decisions
- Personalized customer experience

📊 Deloitte (2025): AI + coaching = 23% more conversion + 18% more retention

## Implementation Steps
1. Evaluate your current process
2. Define key metrics
3. Choose integrated tools
4. Pilot with small team
5. Train your team

## FAQ

**Q: Will AI replace salespeople?**
A: No. AI empowers salespeople by automating tasks. Human touch remains irreplaceable.

**Q: How expensive is it?**
A: Platforms like MentrAI start at €49/user/month. ROI positive in 3-6 months.

**Q: Need to be tech-savvy?**
A: No. Modern tools are intuitive and user-friendly.

**Q: How long to see results?**
A: Initial results in 2-4 weeks. Significant results in 2-3 months.

**Q: Works for small companies?**
A: Yes. AI is scalable for all company sizes.

## The Future
By 2030, AI will be increasingly autonomous. Conversational agents will analyze pipelines and execute tasks without human supervision.

> "Organizations that adopt AI strategically will see salespeople transform into trusted advisors, not just deal closers." - Forrester (2025)`,
      category: 'AI_STRATEGY',
      tags: ['AI', 'Sales', 'B2B', 'Europe', 'Technology'],
      coverImage: '1974ba9ff_UntitledProject3.jpg',
      readTime: 16,
      published: true,
      views: 0
    }
  }));

  // 🇬🇧 ARTICLE 2: Training That Talks Back
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Training That Talks Back: How MentrAI Is Transforming Sales Teams',
      slug: 'BlogTrainingThatTalksBack',
      excerpt: 'Discover how MentrAI is redefining sales training through adaptive AI conversations that build empathy, confidence, and performance at scale.',
      content: `# Training That Talks Back

## The Problem
Traditional sales training is trapped in classrooms and static playbooks. 70% of what's learned is forgotten within a week.

Problems:
- Coaching is inconsistent
- Roleplays limited by time and subjectivity
- Less than 20% can apply what they learn

## The Solution
MentrAI bridges the gap between "knowing" and "doing" through interactive AI coaching that listens, reacts, and adapts.

## Why MentrAI Works

### 1. AI That Adapts
Every conversation adjusts based on your performance.

### 2. Real-World Scenarios
Practice objections, discovery, and closing conversations.

### 3. Measurable Progress
Detailed scorecards on empathy, active listening, persuasion.

### 4. Scalable for Teams
Train 5 or 500 reps with consistent quality.

## Empathy as Measurable Skill
Our AI analyzes:
- Empathy level
- Discovery quality
- Objection handling
- Active listening ratio

> "MentrAI is like having a personal sales coach 24/7. The feedback is instant and actionable." - Sofia Carabetta, SDR at JOY

## Results
- 50% Faster onboarding
- 30% Higher close rates
- 24/7 Practice availability

## The Future
Sales training is entering a new era. From passive consumption to active practice, from theory to experience.`,
      category: 'PRODUCT_UPDATES',
      tags: ['Training', 'AI', 'Sales', 'Empathy', 'Coaching'],
      readTime: 8,
      published: true,
      views: 0
    }
  }));

  // 🇬🇧 ARTICLE 3: Reduce Ramp-Up Time
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'How to Reduce Your Sales Team\'s Ramp-Up Time by 50%',
      slug: 'BlogReduceRampUpTime',
      excerpt: 'Discover proven techniques and AI tools that enable new salespeople to reach full productivity in half the time.',
      content: `# Reduce Ramp-Up Time by 50%

Average salesperson takes 3-6 months to become productive (Salesforce). Meanwhile, companies invest in salary and lost opportunities.

## What is Ramp-Up?
Period from joining until reaching full productivity (meeting quota).

## Why Crucial?
- Higher operational cost
- Lost opportunities
- Lower team morale
- Early turnover

📊 CSO Insights: Reducing ramp-up 30% = 15% increase in annual revenue

## 7 Strategies

### 1. Structure 30-60-90 Onboarding
- Days 1-30: Product, market, personas
- Days 31-60: Intensive practice
- Days 61-90: First real sales

### 2. Use AI Simulations
Practice 10-20 scenarios without risk

### 3. Buddy/Mentor System
Senior pairing for first 60 days

### 4. Daily Microlearning
10-15 minute pills instead of 3-hour sessions

### 5. Record & Analyze Calls
Gong, Chorus for specific feedback

### 6. Low-Risk Lead Access
Practice live without big risk

### 7. Measure Continuously
Weekly KPIs and confidence levels

## AI Tools
- MentrAI: Simulations + feedback
- Gong/Chorus: Conversation analysis
- Lessonly: Microlearning
- HubSpot Academy: Self-guided courses

## Case Study: Scale SaaS
- Problem: 6 month ramp-up, 35% turnover
- Solution: 30-60-90 plan + AI roleplays + buddy system
- Results: 8 weeks ramp-up, 18% turnover, €180K savings

## FAQ

**Q: Ideal ramp-up length?**
A: Depends on product. B2B SaaS: 3-6 months standard. With AI: 6-12 weeks.

**Q: Does AI replace manager?**
A: No. AI automates practice, manager stays key for coaching.

**Q: Works for small teams?**
A: Yes. Startups benefit as much as large teams.

**Q: Cost?**
A: MentrAI starts at €49/user/month. ROI positive in 2-3 months.

**Q: How to measure improvement?**
A: Time to first sale, time to quota, retention rate.`,
      category: 'BEST_PRACTICES',
      tags: ['Ramp-up', 'Onboarding', 'Sales', 'AI', 'Training'],
      coverImage: '9e03db0f0_Screenshot2025-01-23at170459.png',
      readTime: 8,
      published: true,
      views: 0
    }
  }));

  // 🇬🇧 ARTICLE 4: AI Roleplays Future
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Why AI Roleplays Are the Future of Sales Onboarding',
      slug: 'BlogAIRoleplaysFutureOnboarding',
      excerpt: 'AI-powered simulators let new reps practice real conversations and reach productivity faster.',
      content: `# AI Roleplays: Future of Onboarding

## Challenges of Traditional Onboarding
- Limited practice time
- Subjective feedback
- Fear of mistakes
- Limited scenarios

## How AI Solves Them
- Unlimited 24/7 practice
- Objective instant feedback
- Safe environment
- Infinite variety

## Data
SuperAGI 2025 study:
- 47% Productivity improvement
- 3x More practice
- 50% Reduction in ramp-up time

## How MentrAI Scales
- Adapts difficulty to progress
- Detailed scorecards
- CRM integration
- Frees managers for strategic coaching`,
      category: 'PRODUCT_UPDATES',
      tags: ['AI', 'Roleplays', 'Onboarding', 'Sales', 'Training'],
      readTime: 6,
      published: true,
      views: 0
    }
  }));

  // 🇪🇸 ARTICLE 5: IA en Ventas (Spanish version of Article 1)
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Inteligencia Artificial en Ventas: Qué es, Cómo Usarla y Por Qué Está Transformando los Equipos Comerciales',
      slug: 'BlogIAEnVentas',
      excerpt: 'Descubre cómo la inteligencia artificial está revolucionando la forma de vender. Desde la generación de leads hasta la previsión de ventas.',
      content: `# Inteligencia Artificial en Ventas

Según McKinsey, las empresas que integran IA pueden aumentar leads hasta un 50% y reducir costes en 40-60%.

## Qué es la IA en ventas
Usar algoritmos y machine learning para automatizar, analizar y mejorar procesos comerciales.

## Tipos principales de IA
- IA predictiva: prevé ventas e identifica clientes en riesgo
- IA conversacional: chatbots 24/7
- IA generativa: crea contenido personalizado
- Machine Learning: mejora con cada interacción
- Análisis de sentimiento: interpreta emociones

## Casos reales en España
- Banco Sabadell prioriza leads de pymes
- Cabify optimiza captación corporativa
- Factorial analiza patrones de conversión

## Beneficios clave
- 30% más tiempo productivo
- Elimina sesgos humanos
- Decisiones basadas en datos
- Experiencia personalizada

📊 Deloitte (2025): IA + coaching = 23% más conversión + 18% más retención

## FAQ

**P: ¿La IA reemplazará vendedores?**
R: No. La IA potencia vendedores automatizando tareas. El toque humano es irremplazable.

**P: ¿Cuánto cuesta?**
R: MentrAI desde €49/usuario/mes. ROI positivo en 3-6 meses.

**P: ¿Necesito ser experto en tecnología?**
R: No. Herramientas modernas son intuitivas.

**P: ¿Cuánto tardan los resultados?**
R: Resultados iniciales en 2-4 semanas. Significativos en 2-3 meses.

**P: ¿Funciona para empresas pequeñas?**
R: Sí. La IA es escalable para todos los tamaños.`,
      category: 'AI_STRATEGY',
      tags: ['IA', 'Ventas', 'B2B', 'España', 'Tecnología'],
      coverImage: '1974ba9ff_UntitledProject3.jpg',
      readTime: 16,
      published: true,
      views: 0
    }
  }));

  // 🇪🇸 ARTICLE 6: Nueva Era Entrenamiento
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'La nueva era del entrenamiento comercial: cómo la IA transforma la formación en ventas',
      slug: 'BlogNuevaEraEntrenamientoComercial',
      excerpt: 'Descubre cómo la IA impulsa la formación comercial, acelera el aprendizaje y mejora el rendimiento.',
      content: `# La nueva era del entrenamiento comercial

## ¿Por qué cambiar?
El 70% de lo aprendido se olvida en una semana sin práctica inmediata.

## Qué aporta la IA
Highspot 2025: 90% de empresas usan o planean usar IA en sales enablement.

Ventajas:
- Simulaciones 24/7
- Feedback instantáneo
- Escalabilidad sin límites

## Ventajas clave

### Reducción del onboarding
Con simulaciones desde día 1, productividad en semanas, no meses.

### Feedback instantáneo
Roleplays con IA ofrecen feedback en segundos.

### Mayor retención
Práctica repetida aumenta retención del 20% al 80%.`,
      category: 'BEST_PRACTICES',
      tags: ['Entrenamiento', 'IA', 'Ventas', 'Formación', 'Coaching'],
      readTime: 7,
      published: true,
      views: 0
    }
  }));

  // 🇪🇸 ARTICLE 7: Entrenamiento que Responde
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Entrenamiento que responde: la nueva era del aprendizaje comercial con IA',
      slug: 'BlogEntrenamientoQueResponde',
      excerpt: 'Descubre cómo MentrAI revoluciona la formación con simulaciones de IA que desarrollan empatía y confianza.',
      content: `# Entrenamiento que responde

## El problema
El 70% de lo aprendido se olvida en una semana. Los vendedores absorben teoría pero cuando enfrentan un comprador real, el guión desaparece.

## La solución
MentrAI cierra la brecha entre "saber" y "hacer" con coaching de IA interactivo.

## Por qué funciona

### 1. IA que se adapta
Cada conversación se ajusta según rendimiento.

### 2. Escenarios reales
Practica objeciones, discovery y cierres.

### 3. Progreso medible
Scorecards sobre empatía y escucha activa.

### 4. Escalable
Entrena 5 o 500 comerciales con calidad consistente.

## Empatía medible
La IA analiza:
- Nivel de empatía
- Calidad del descubrimiento
- Manejo de objeciones
- Ratio de escucha activa

> "MentrAI cambió mi forma de prepararme. Practico con IA y recibo feedback inmediato." - Sofía Carabetta, SDR en JOY

## Resultados
- 50% Onboarding más rápido
- 30% Mayor tasa de cierre
- 24/7 Disponibilidad`,
      category: 'PRODUCT_UPDATES',
      tags: ['Entrenamiento', 'IA', 'Ventas', 'Empatía', 'Coaching'],
      readTime: 8,
      published: true,
      views: 0
    }
  }));

  // 🇪🇸 ARTICLE 8: Reducir Ramp-Up
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Cómo reducir el tiempo de ramp-up de tu equipo de ventas en un 50%',
      slug: 'BlogReducirRampUp',
      excerpt: 'Técnicas probadas y herramientas de IA que permiten a nuevos vendedores alcanzar productividad en la mitad del tiempo.',
      content: `# Reducir Ramp-Up en 50%

Un vendedor promedio tarda 3-6 meses en ser productivo (Salesforce).

## ¿Qué es el ramp-up?
Período desde que se une hasta alcanzar productividad plena (cumplir cuota).

## ¿Por qué es crucial?
- Mayor coste operativo
- Oportunidades perdidas
- Menor moral del equipo
- Rotación temprana

📊 CSO Insights: -30% ramp-up = +15% revenue anual

## 7 Estrategias

### 1. Onboarding 30-60-90
Días 1-30: Producto, mercado
Días 31-60: Práctica intensiva
Días 61-90: Primeras ventas reales

### 2. Simulaciones IA
Practica 10-20 escenarios sin riesgo

### 3. Sistema de buddy
Mentor senior primeros 60 días

### 4. Microlearning diario
Píldoras de 10-15 minutos

### 5. Grabar y analizar llamadas
Feedback específico

### 6. Leads de bajo riesgo
Practicar en vivo sin riesgo grande

### 7. Medir continuamente
KPIs semanales

## Herramientas IA
- MentrAI: Simulaciones + feedback
- Gong/Chorus: Análisis conversaciones
- Lessonly: Microlearning

## Caso: Scale SaaS
- Problema: 6 meses ramp-up, 35% rotación
- Solución: Plan 30-60-90 + roleplays IA
- Resultados: 8 semanas, 18% rotación, €180K ahorro`,
      category: 'BEST_PRACTICES',
      tags: ['Ramp-up', 'Onboarding', 'Ventas', 'IA', 'Formación'],
      coverImage: '9e03db0f0_Screenshot2025-01-23at170459.png',
      readTime: 8,
      published: true,
      views: 0
    }
  }));

  // 🇪🇸 ARTICLE 9: Roleplays Futuro
  posts.push(await prisma.blogPost.create({
    data: {
      title: 'Por qué los roleplays con IA son el futuro del onboarding comercial',
      slug: 'BlogRoleplaysFuturoOnboarding',
      excerpt: 'Los simuladores con IA permiten practicar conversaciones reales y acortar el tiempo de productividad.',
      content: `# Roleplays IA: Futuro del Onboarding

## Retos del onboarding tradicional
- Tiempo limitado de práctica
- Feedback subjetivo
- Miedo al error
- Escenarios limitados

## Cómo la IA los soluciona
- Práctica ilimitada 24/7
- Feedback objetivo e instantáneo
- Entorno seguro
- Variedad infinita

## Los números
SuperAGI 2025:
- 47% Mejora en productividad
- 3x Más práctica
- 50% Reducción en ramp-up

## Cómo MentrAI lo hace escalable
- Adapta dificultad según progreso
- Scorecards detallados
- Integración con CRM
- Managers enfocados en coaching estratégico`,
      category: 'PRODUCT_UPDATES',
      tags: ['IA', 'Roleplays', 'Onboarding', 'Ventas', 'Formación'],
      readTime: 6,
      published: true,
      views: 0
    }
  }));

  return posts;
}

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.blogPost.deleteMany({});
  console.log('✅ Datos anteriores eliminados');

  // Crear posts
  const posts = await createBlogPosts();
  
  console.log(`\n✅ Creados ${posts.length} posts de blog:`);
  posts.forEach((post, index) => {
    console.log(`${index + 1}. [${post.category}] ${post.slug} - ${post.title.substring(0, 50)}...`);
  });
  
  console.log('\n🎉 Seed completado exitosamente');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
