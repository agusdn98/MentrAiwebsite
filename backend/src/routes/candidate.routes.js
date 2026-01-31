const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidate.controller');
const auth = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Candidates
 *   description: Gestión de candidatos
 */

router.use(auth);

router.post('/', candidateController.createCandidate);
router.get('/', candidateController.getCandidates);
router.get('/:id', candidateController.getCandidate);
router.put('/:id', candidateController.updateCandidate);
router.delete('/:id', candidateController.deleteCandidate);

module.exports = router;
