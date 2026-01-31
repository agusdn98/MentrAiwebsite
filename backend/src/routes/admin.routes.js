const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Panel de administración
 */

router.use(auth);

router.get('/stats', adminController.getStats);
router.get('/users', adminAuth, adminController.getAllUsers);

module.exports = router;
