import nodemailer from "npm:nodemailer@6.9.7";
import { config, apiRequest } from "../config.ts";

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { name, email, phone, company, needs } = await req.json();
    
    if (!name || !email) {
      return Response.json({ 
        error: 'name and email are required' 
      }, { status: 400 });
    }

    // Save demo request in your Node.js backend
    await apiRequest('/demos', {
      method: 'POST',
      body: JSON.stringify({
        name,
        email,
        company,
        phone,
        message: needs
      })
    });
    
    // Send email notification
    const transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass
      }
    });
    
    await transporter.sendMail({
      from: config.smtp.from,
      to: "info@mentrai.es",
      subject: `Nueva solicitud de demo - ${company || name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Nueva Solicitud de Demo</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #E5E7EB;">
              <td style="padding: 12px 0; font-weight: bold;">Nombre:</td>
              <td style="padding: 12px 0;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #E5E7EB;">
              <td style="padding: 12px 0; font-weight: bold;">Email:</td>
              <td style="padding: 12px 0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #E5E7EB;">
              <td style="padding: 12px 0; font-weight: bold;">Teléfono:</td>
              <td style="padding: 12px 0;">${phone || 'No proporcionado'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #E5E7EB;">
              <td style="padding: 12px 0; font-weight: bold;">Empresa:</td>
              <td style="padding: 12px 0;">${company || 'No proporcionada'}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; vertical-align: top;">Necesidades:</td>
              <td style="padding: 12px 0;">${needs || 'No especificadas'}</td>
            </tr>
          </table>
          <p style="margin-top: 30px; padding: 15px; background: #F3F4F6; border-radius: 8px;">
            <strong>Acción requerida:</strong> Contactar al prospecto en las próximas 24 horas.
          </p>
        </div>
      `
    });
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error sending demo notification:', error);
    return Response.json({ 
      error: error.message || 'Failed to send notification'
    }, { status: 500 });
  }
});
