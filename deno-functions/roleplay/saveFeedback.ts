import { config, apiRequest } from "../config.ts";

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const {
      sessionId,
      score,
      feedback,
      transcript,
      detailed_scores,
      strengths,
      improvements,
      duration_minutes = 10
    } = await req.json();
    
    if (!sessionId) {
      return Response.json({ error: 'sessionId is required' }, { status: 400 });
    }

    // Update simulation in your Node.js backend
    const result = await apiRequest(`/simulations/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify({
        status: 'COMPLETED',
        overallScore: score,
        transcript: transcript ? JSON.stringify({ text: transcript }) : null,
        aiSummary: feedback,
        strengths: strengths || [],
        weaknesses: improvements || [],
        toneScore: detailed_scores?.engagement || null,
        listeningScore: detailed_scores?.discovery || null,
        objectionScore: detailed_scores?.objections || null,
        closingScore: detailed_scores?.closing || null,
        completedAt: new Date().toISOString()
      })
    });
    
    return Response.json({ 
      success: true, 
      recordId: sessionId,
      data: result
    });
  } catch (error) {
    console.error('Error saving feedback:', error);
    return Response.json({ 
      error: error.message || 'Failed to save feedback'
    }, { status: 500 });
  }
});
