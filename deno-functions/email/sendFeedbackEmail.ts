import nodemailer from "npm:nodemailer@6.9.7";
import { config } from "../config.ts";

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { email, sessionId, score, feedback, language = 'es' } = await req.json();
    
    if (!email || !score) {
      return Response.json({ 
        error: 'email and score are required' 
      }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass
      }
    });
    
    const subject = language === 'es' 
      ? `Tu feedback de práctica - Puntuación: ${score}/100`
      : `Your practice feedback - Score: ${score}/100`;
    
    const htmlContent = language === 'es'
      ? `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Resultados de tu sesión de práctica</h2>
          <p><strong>Puntuación general:</strong> <span style="font-size: 24px; color: #4F46E5;">${score}/100</span></p>
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Feedback detallado:</h3>
            <p style="line-height: 1.6;">${feedback || 'No hay feedback disponible'}</p>
          </div>
          <p style="margin-top: 30px;">Sigue practicando en <a href="https://mentrai.es" style="color: #4F46E5;">MentrAI</a></p>
          <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 30px 0;">
          <p style="color: #6B7280; font-size: 12px;">
            Este es un correo automático. Por favor no respondas a este mensaje.
          </p>
        </div>
      `
      : `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Your Practice Session Results</h2>
          <p><strong>Overall Score:</strong> <span style="font-size: 24px; color: #4F46E5;">${score}/100</span></p>
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Detailed Feedback:</h3>
            <p style="line-height: 1.6;">${feedback || 'No feedback available'}</p>
          </div>
          <p style="margin-top: 30px;">Keep practicing at <a href="https://mentrai.es" style="color: #4F46E5;">MentrAI</a></p>
          <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 30px 0;">
          <p style="color: #6B7280; font-size: 12px;">
            This is an automated email. Please do not reply to this message.
          </p>
        </div>
      `;
    
    await transporter.sendMail({
      from: config.smtp.from,
      to: email,
      subject,
      html: htmlContent
    });
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error sending feedback email:', error);
    return Response.json({ 
      error: error.message || 'Failed to send email'
    }, { status: 500 });
  }
});
