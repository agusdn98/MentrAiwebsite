const express = require('express');
const router = express.Router();
const simulationController = require('../controllers/simulation.controller');
const auth = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Simulations
 *   description: Simulaciones de entrevistas con IA
 */

router.use(auth);

router.post('/', simulationController.createSimulation);
router.get('/:id', simulationController.getSimulation);
router.post('/:id/message', simulationController.sendMessage);
router.post('/:id/complete', simulationController.completeSimulation);

module.exports = router;
