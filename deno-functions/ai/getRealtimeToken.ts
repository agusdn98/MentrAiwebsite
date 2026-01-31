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
    // Create ephemeral token for OpenAI Realtime API
    const response = await openai.sessions.create({
      model: "gpt-4o-realtime-preview-2024-12-17",
      voice: "alloy"
    });
    
    return Response.json({
      success: true,
      token: response.client_secret.value,
      expiresAt: response.expires_at
    });
  } catch (error) {
    console.error('Error getting realtime token:', error);
    return Response.json({ 
      error: error.message || 'Failed to get realtime token'
    }, { status: 500 });
  }
});
