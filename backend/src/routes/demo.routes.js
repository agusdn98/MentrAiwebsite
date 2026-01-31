const express = require('express');
const router = express.Router();
const demoController = require('../controllers/demo.controller');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

/**
 * @swagger
 * tags:
 *   name: Demos
 *   description: Solicitudes de demostración
 */

// Public endpoint
router.post('/request', demoController.requestDemo);

// Protected endpoints
router.get('/', auth, adminAuth, demoController.getDemos);
router.put('/:id', auth, adminAuth, demoController.updateDemoStatus);

module.exports = router;
