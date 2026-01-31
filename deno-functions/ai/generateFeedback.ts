import OpenAI from "npm:openai@4.24.1";
import { config } from "../config.ts";

const openai = new OpenAI({
  apiKey: config.openaiKey,
});

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { transcript, missionType, language = 'es' } = await req.json();
    
    if (!transcript) {
      return Response.json({ error: 'transcript is required' }, { status: 400 });
    }

    const systemPrompt = language === 'es' 
      ? `Eres un evaluador experto de habilidades de ventas y comunicación. Analiza esta conversación y proporciona un JSON con:
         1. score: puntuación general (0-100)
         2. feedback: feedback detallado en texto
         3. strengths: array de fortalezas
         4. improvements: array de áreas de mejora
         5. detailed_scores: objeto con engagement, discovery, objections, closing (cada una 0-100)`
      : `You are an expert evaluator of sales and communication skills. Analyze this conversation and provide JSON with:
         1. score: overall score (0-100)
         2. feedback: detailed feedback text
         3. strengths: array of strengths
         4. improvements: array of areas for improvement
         5. detailed_scores: object with engagement, discovery, objections, closing (each 0-100)`;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { 
          role: "user", 
          content: `Tipo de misión: ${missionType || 'Cold Call'}\n\nTranscripción:\n${transcript}` 
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7
    });
    
    const result = JSON.parse(completion.choices[0].message.content || '{}');
    
    return Response.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Error generating feedback:', error);
    return Response.json({ 
      error: error.message || 'Failed to generate feedback'
    }, { status: 500 });
  }
});
