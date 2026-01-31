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
    const { threadId, message } = await req.json();
    
    if (!threadId || !message) {
      return Response.json({ 
        error: 'threadId and message are required' 
      }, { status: 400 });
    }

    // Add message to thread
    await openai.beta.threads.messages.create(threadId, {
      role: "user",
      content: message
    });
    
    // Create and run
    const run = await openai.beta.threads.runs.create(threadId, {
      assistant_id: config.assistantId
    });
    
    // Poll for completion
    let runStatus = await openai.beta.threads.runs.retrieve(threadId, run.id);
    let attempts = 0;
    const maxAttempts = 30; // 30 seconds timeout
    
    while (runStatus.status !== 'completed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(threadId, run.id);
      
      if (runStatus.status === 'failed' || runStatus.status === 'cancelled' || runStatus.status === 'expired') {
        throw new Error(`Run ${runStatus.status}`);
      }
      
      attempts++;
    }
    
    if (attempts >= maxAttempts) {
      throw new Error('Timeout waiting for response');
    }
    
    // Get messages
    const messages = await openai.beta.threads.messages.list(threadId);
    const lastMessage = messages.data[0];
    
    // Extract text content
    const textContent = lastMessage.content.find((c: any) => c.type === 'text');
    const reply = textContent ? textContent.text.value : '';
    
    return Response.json({ 
      success: true,
      reply,
      threadId
    });
  } catch (error) {
    console.error('Error sending to assistant:', error);
    return Response.json({ 
      error: error.message || 'Failed to send message'
    }, { status: 500 });
  }
});
