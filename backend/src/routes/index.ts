import { Router } from 'express';
import authRoutes from './auth.routes.js';
import skillRoutes from './skills.routes.js';
import experienceRoutes from './experience.routes.js';
import projectRoutes from './project.routes.js';
import listRoutes from './list.routes.js';
import profileRoutes from './profile.routes.js';

const router = Router();

router.use('/', authRoutes);
router.use('/skills', skillRoutes);
router.use('/experience', experienceRoutes);
router.use('/projects', projectRoutes);
router.use('/lists', listRoutes);
router.use('/profile', profileRoutes);

export default router;
