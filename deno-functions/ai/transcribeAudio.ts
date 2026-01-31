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
    const formData = await req.formData();
    const audioFile = formData.get('audio');
    const language = formData.get('language') || 'es';
    
    if (!audioFile) {
      return Response.json({ error: 'audio file is required' }, { status: 400 });
    }

    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: "whisper-1",
      language: language
    });
    
    return Response.json({
      success: true,
      text: transcription.text
    });
  } catch (error) {
    console.error('Error transcribing audio:', error);
    return Response.json({ 
      error: error.message || 'Failed to transcribe audio'
    }, { status: 500 });
  }
});
