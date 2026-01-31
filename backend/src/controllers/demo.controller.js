const prisma = require('../config/database');
const nodemailer = require('nodemailer');
const Joi = require('joi');

const demoSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  company: Joi.string().optional(),
  phone: Joi.string().optional(),
  message: Joi.string().max(500).optional(),
});

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.requestDemo = async (req, res, next) => {
  try {
    const { error } = demoSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const demo = await prisma.demoRequest.create({
      data: req.body,
    });

    // Send confirmation email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: demo.email,
        subject: 'Solicitud de Demo Recibida - MentrAI',
        html: `
          <h1>¡Gracias por tu interés en MentrAI!</h1>
          <p>Hola ${demo.name},</p>
          <p>Hemos recibido tu solicitud de demo. Nuestro equipo se pondrá en contacto contigo en las próximas 24 horas.</p>
          <p>Mientras tanto, puedes:</p>
          <ul>
            <li>Visitar nuestra <a href="${process.env.FRONTEND_URL}">página web</a></li>
            <li>Leer nuestro blog sobre mejores prácticas de contratación</li>
          </ul>
          <p>Saludos,<br>El equipo de MentrAI</p>
        `,
      });
    } catch (emailError) {
      console.error('Error sending email:', emailError);
    }

    res.status(201).json({
      message: 'Solicitud de demo recibida exitosamente',
      demo: {
        id: demo.id,
        name: demo.name,
        email: demo.email,
        createdAt: demo.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getDemos = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const where = {};
    if (status) where.status = status;

    const demos = await prisma.demoRequest.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      skip: (page - 1) * limit,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.demoRequest.count({ where });

    res.json({
      demos,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.updateDemoStatus = async (req, res, next) => {
  try {
    const { status, userId } = req.body;

    const demo = await prisma.demoRequest.update({
      where: { id: req.params.id },
      data: {
        status,
        ...(userId && { userId }),
      },
    });

    res.json({
      message: 'Estado actualizado',
      demo,
    });
  } catch (error) {
    next(error);
  }
};
