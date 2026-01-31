const prisma = require('../config/database');

exports.getStats = async (req, res, next) => {
  try {
    const [
      totalCandidates,
      totalSimulations,
      completedSimulations,
      recommendedCandidates,
      pendingDemos,
    ] = await Promise.all([
      prisma.candidate.count({ where: { userId: req.user.userId } }),
      prisma.simulation.count({
        where: { candidate: { userId: req.user.userId } },
      }),
      prisma.simulation.count({
        where: {
          candidate: { userId: req.user.userId },
          status: 'COMPLETED',
        },
      }),
      prisma.candidate.count({
        where: {
          userId: req.user.userId,
          status: 'RECOMMENDED',
        },
      }),
      prisma.demoRequest.count({ where: { status: 'PENDING' } }),
    ]);

    // Average scores
    const avgScores = await prisma.simulation.aggregate({
      where: {
        candidate: { userId: req.user.userId },
        status: 'COMPLETED',
      },
      _avg: {
        overallScore: true,
        toneScore: true,
        listeningScore: true,
        objectionScore: true,
        closingScore: true,
      },
    });

    // Recent activity
    const recentSimulations = await prisma.simulation.findMany({
      where: {
        candidate: { userId: req.user.userId },
        status: 'COMPLETED',
      },
      include: {
        candidate: {
          select: {
            name: true,
            position: true,
          },
        },
      },
      orderBy: { completedAt: 'desc' },
      take: 5,
    });

    res.json({
      stats: {
        totalCandidates,
        totalSimulations,
        completedSimulations,
        recommendedCandidates,
        pendingDemos,
      },
      averageScores: avgScores._avg,
      recentActivity: recentSimulations,
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    // Only admins can access this
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Acceso denegado' });
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        company: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            candidates: true,
            demos: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ users });
  } catch (error) {
    next(error);
  }
};
