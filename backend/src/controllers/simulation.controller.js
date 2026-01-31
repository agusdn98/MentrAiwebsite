const prisma = require('../config/database');
const OpenAI = require('openai');
const Joi = require('joi');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const simulationSchema = Joi.object({
  candidateId: Joi.string().uuid().required(),
  type: Joi.string().valid('COLD_CALL', 'DISCOVERY', 'OBJECTION_HANDLING', 'CLOSING', 'FULL_CYCLE').required(),
});

// Prompts para diferentes tipos de simulación
const SIMULATION_PROMPTS = {
  COLD_CALL: `Eres un prospecto difícil para una llamada en frío. Eres el Director de Operaciones de una empresa mediana. 
Estás ocupado, escéptico de vendedores, pero dispuesto a escuchar si la propuesta es convincente y relevante. 
Presenta objeciones realistas como "no tengo tiempo", "ya tenemos una solución" o "envíame información por email".
Evalúa: tono, confianza, capacidad de generar interés, y conseguir una reunión.`,

  DISCOVERY: `Eres un cliente potencial que aceptó una reunión de discovery. Tienes problemas reales en tu negocio 
relacionados con productividad y retención de talento. Responde de forma realista a las preguntas del vendedor.
Si hace buenas preguntas abiertas, comparte más información. Si solo habla de su producto, muéstrate desinteresado.
Evalúa: escucha activa, calidad de preguntas, capacidad de descubrir pain points.`,

  OBJECTION_HANDLING: `Eres un cliente interesado pero con objeciones fuertes: "Es muy caro", "No tenemos presupuesto hasta Q3", 
"La competencia ofrece lo mismo más barato". Evalúa cómo el candidato maneja estas objeciones sin ponerse defensivo,
redirige al valor, hace preguntas para entender la objeción real.`,

  CLOSING: `Eres un cliente que está casi convencido pero duda en el último momento. Tienes objeciones finales como 
"necesito hablarlo con mi equipo" o "puedo empezar el próximo mes?". Evalúa técnicas de cierre, manejo de urgencia,
y capacidad de asegurar el compromiso.`,

  FULL_CYCLE: `Simula un ciclo completo de venta desde cold call hasta cierre. Adapta tu comportamiento según 
la etapa de la conversación.`
};

exports.createSimulation = async (req, res, next) => {
  try {
    const { error } = simulationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { candidateId, type } = req.body;

    // Verify candidate belongs to user
    const candidate = await prisma.candidate.findFirst({
      where: {
        id: candidateId,
        userId: req.user.userId,
      },
    });

    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }

    const simulation = await prisma.simulation.create({
      data: {
        candidateId,
        type,
        transcript: { messages: [] },
      },
    });

    res.status(201).json({
      message: 'Simulación creada',
      simulation,
      instructions: 'El candidato debe iniciar la conversación enviando mensajes a /api/simulations/:id/message',
    });
  } catch (error) {
    next(error);
  }
};

exports.sendMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Mensaje requerido' });
    }

    const simulation = await prisma.simulation.findUnique({
      where: { id },
      include: { candidate: true },
    });

    if (!simulation) {
      return res.status(404).json({ error: 'Simulación no encontrada' });
    }

    if (simulation.status === 'COMPLETED') {
      return res.status(400).json({ error: 'Simulación ya completada' });
    }

    // Update status to IN_PROGRESS if first message
    if (simulation.status === 'NOT_STARTED') {
      await prisma.simulation.update({
        where: { id },
        data: {
          status: 'IN_PROGRESS',
          startedAt: new Date(),
        },
      });
    }

    // Get conversation history
    const transcript = simulation.transcript || { messages: [] };
    const messages = transcript.messages || [];

    // Add user message
    messages.push({
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    });

    // Generate AI response
    const systemPrompt = SIMULATION_PROMPTS[simulation.type];
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content })),
      ],
      temperature: 0.8,
      max_tokens: 300,
    });

    const aiResponse = completion.choices[0].message.content;

    // Add AI response
    messages.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date().toISOString(),
    });

    // Update simulation
    await prisma.simulation.update({
      where: { id },
      data: {
        transcript: { messages },
      },
    });

    res.json({
      message: aiResponse,
      conversationLength: messages.length,
    });
  } catch (error) {
    next(error);
  }
};

exports.completeSimulation = async (req, res, next) => {
  try {
    const { id } = req.params;

    const simulation = await prisma.simulation.findUnique({
      where: { id },
    });

    if (!simulation) {
      return res.status(404).json({ error: 'Simulación no encontrada' });
    }

    if (simulation.status === 'COMPLETED') {
      return res.status(400).json({ error: 'Simulación ya completada' });
    }

    const transcript = simulation.transcript || { messages: [] };
    const messages = transcript.messages || [];

    // Analyze conversation with AI
    const analysisPrompt = `Analiza esta conversación de ventas y proporciona:
1. Score general (0-100)
2. Scores específicos: tono y confianza, escucha activa, manejo de objeciones, capacidad de cierre (0-100 cada uno)
3. Resumen ejecutivo (2-3 frases)
4. Top 3 fortalezas
5. Top 3 áreas de mejora

Conversación:
${messages.map(m => `${m.role === 'user' ? 'Candidato' : 'Prospecto'}: ${m.content}`).join('\n')}

Responde en formato JSON con esta estructura:
{
  "overallScore": number,
  "toneScore": number,
  "listeningScore": number,
  "objectionScore": number,
  "closingScore": number,
  "summary": "string",
  "strengths": ["string", "string", "string"],
  "weaknesses": ["string", "string", "string"]
}`;

    const analysis = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: analysisPrompt }],
      response_format: { type: 'json_object' },
    });

    const scores = JSON.parse(analysis.choices[0].message.content);

    // Update simulation with scores
    const updated = await prisma.simulation.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        overallScore: scores.overallScore,
        toneScore: scores.toneScore,
        listeningScore: scores.listeningScore,
        objectionScore: scores.objectionScore,
        closingScore: scores.closingScore,
        aiSummary: scores.summary,
        strengths: scores.strengths,
        weaknesses: scores.weaknesses,
      },
    });

    // Update candidate status based on score
    if (scores.overallScore >= 85) {
      await prisma.candidate.update({
        where: { id: simulation.candidateId },
        data: { status: 'RECOMMENDED' },
      });
    } else if (scores.overallScore < 60) {
      await prisma.candidate.update({
        where: { id: simulation.candidateId },
        data: { status: 'REJECTED' },
      });
    } else {
      await prisma.candidate.update({
        where: { id: simulation.candidateId },
        data: { status: 'COMPLETED' },
      });
    }

    res.json({
      message: 'Simulación completada y analizada',
      results: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.getSimulation = async (req, res, next) => {
  try {
    const simulation = await prisma.simulation.findUnique({
      where: { id: req.params.id },
      include: {
        candidate: {
          select: {
            id: true,
            name: true,
            email: true,
            position: true,
          },
        },
      },
    });

    if (!simulation) {
      return res.status(404).json({ error: 'Simulación no encontrada' });
    }

    res.json({ simulation });
  } catch (error) {
    next(error);
  }
};
