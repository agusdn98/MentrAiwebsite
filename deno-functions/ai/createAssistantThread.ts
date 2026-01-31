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
    const { userMessage } = await req.json();
    
    if (!userMessage) {
      return Response.json({ error: 'userMessage is required' }, { status: 400 });
    }

    // Create a new thread
    const thread = await openai.beta.threads.create();
    
    // Add user message to thread
    await openai.beta.threads.messages.create(thread.id, {
      role: "user",
      content: userMessage
    });
    
    // Create a run
    const run = await openai.beta.threads.runs.create(thread.id, {
      assistant_id: config.assistantId
    });
    
    return Response.json({ 
      success: true,
      threadId: thread.id, 
      runId: run.id 
    });
  } catch (error) {
    console.error('Error creating assistant thread:', error);
    return Response.json({ 
      error: error.message || 'Failed to create thread'
    }, { status: 500 });
  }
});
