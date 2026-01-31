const prisma = require('../config/database');
const Joi = require('joi');

const candidateSchema = Joi.object({
  email: Joi.string().email().required(),
  name: Joi.string().min(2).required(),
  phone: Joi.string().optional(),
  position: Joi.string().valid('SDR', 'AE', 'CSM').required(),
});

exports.createCandidate = async (req, res, next) => {
  try {
    const { error } = candidateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const candidate = await prisma.candidate.create({
      data: {
        ...req.body,
        userId: req.user.userId,
      },
    });

    res.status(201).json({
      message: 'Candidato creado exitosamente',
      candidate,
    });
  } catch (error) {
    next(error);
  }
};

exports.getCandidates = async (req, res, next) => {
  try {
    const { status, position, page = 1, limit = 10 } = req.query;
    
    const where = { userId: req.user.userId };
    if (status) where.status = status;
    if (position) where.position = position;

    const candidates = await prisma.candidate.findMany({
      where,
      include: {
        simulations: {
          select: {
            id: true,
            type: true,
            status: true,
            overallScore: true,
            completedAt: true,
          },
        },
      },
      skip: (page - 1) * limit,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.candidate.count({ where });

    res.json({
      candidates,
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

exports.getCandidate = async (req, res, next) => {
  try {
    const candidate = await prisma.candidate.findFirst({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
      include: {
        simulations: true,
      },
    });

    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }

    res.json({ candidate });
  } catch (error) {
    next(error);
  }
};

exports.updateCandidate = async (req, res, next) => {
  try {
    const { status, ...updateData } = req.body;

    const candidate = await prisma.candidate.updateMany({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
      data: {
        ...updateData,
        ...(status && { status }),
      },
    });

    if (candidate.count === 0) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }

    const updated = await prisma.candidate.findUnique({
      where: { id: req.params.id },
    });

    res.json({
      message: 'Candidato actualizado',
      candidate: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteCandidate = async (req, res, next) => {
  try {
    const deleted = await prisma.candidate.deleteMany({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (deleted.count === 0) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }

    res.json({ message: 'Candidato eliminado exitosamente' });
  } catch (error) {
    next(error);
  }
};
