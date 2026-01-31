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
    const { text, voice = "alloy", language = "es" } = await req.json();
    
    if (!text) {
      return Response.json({ error: 'text is required' }, { status: 400 });
    }

    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: voice,
      input: text
    });
    
    const buffer = await mp3.arrayBuffer();
    
    return new Response(buffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Disposition': 'attachment; filename="speech.mp3"',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('Error generating speech:', error);
    return Response.json({ 
      error: error.message || 'Failed to generate speech'
    }, { status: 500 });
  }
});
