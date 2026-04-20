import { Router } from 'express';
import { getProfile, upsertProfile, deleteProfile } from '../controllers/profile.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.get('/', getProfile);
router.post('/', authenticateToken, upsertProfile);
router.delete('/:id', authenticateToken, deleteProfile);

export default router;
