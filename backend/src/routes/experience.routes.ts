import { Router } from 'express';
import { getExperience, createExperience, updateExperience, deleteExperience } from '../controllers/experience.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.get('/', getExperience);
router.post('/', authenticateToken, createExperience);
router.put('/:id', authenticateToken, updateExperience);
router.delete('/:id', authenticateToken, deleteExperience);

export default router;
