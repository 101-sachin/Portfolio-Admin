import { Router } from 'express';
import { getLists, createList, updateList, deleteList } from '../controllers/list.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.get('/', getLists);
router.post('/', authenticateToken, createList);
router.put('/:id', authenticateToken, updateList);
router.delete('/:id', authenticateToken, deleteList);

export default router;
