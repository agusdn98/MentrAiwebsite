import OpenAI from "npm:openai@4.24.1";
import { config, apiRequest } from "../config.ts";

const openai = new OpenAI({
  apiKey: config.openaiKey,
});

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { name, email, language = 'es', scenario = 'cold_call' } = await req.json();
    
    if (!name || !email) {
      return Response.json({ 
        error: 'name and email are required' 
      }, { status: 400 });
    }

    // Create session in your Node.js backend
    const session = await apiRequest('/simulations', {
      method: 'POST',
      body: JSON.stringify({
        type: scenario.toUpperCase(),
        candidateEmail: email,
        candidateName: name,
        language
      })
    });
    
    // Get OpenAI realtime token
    const tokenResponse = await openai.sessions.create({
      model: "gpt-4o-realtime-preview-2024-12-17",
      voice: language === 'es' ? 'alloy' : 'echo'
    });
    
    const instructions = language === 'es'
      ? `Eres un cliente potencial interesado en un producto B2B SaaS de automatización de ventas. 
         Tu objetivo es hacer preguntas difíciles y plantear objeciones realistas como:
         - "El precio es muy alto comparado con la competencia"
         - "Ya tenemos una solución similar, ¿por qué cambiar?"
         - "No tengo presupuesto este trimestre"
         Sé conversacional, natural y profesional. Tu empresa es del sector tecnológico con 50-100 empleados.`
      : `You are a potential B2B SaaS customer interested in a sales automation product.
         Your goal is to ask difficult questions and raise realistic objections such as:
         - "The price is too high compared to competitors"
         - "We already have a similar solution, why switch?"
         - "I don't have budget this quarter"
         Be conversational, natural and professional. Your company is in tech with 50-100 employees.`;
    
    return Response.json({
      success: true,
      sessionId: session.data.id,
      instructions,
      realtimeToken: tokenResponse.client_secret.value,
      expiresAt: tokenResponse.expires_at
    });
  } catch (error) {
    console.error('Error starting roleplay session:', error);
    return Response.json({ 
      error: error.message || 'Failed to start session'
    }, { status: 500 });
  }
});
