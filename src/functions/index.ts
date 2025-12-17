import { Router } from 'express';
import healthRoutes from './health';
import modulesRoutes from './modules';
import scriptsRoutes from './scripts';
import seedersRoutes from './seeders';
import authRoutes from './auth';
import profileRoutes from './profile';

const router = Router();

// Routes
router.use(healthRoutes);
router.use(modulesRoutes);
router.use(scriptsRoutes);
router.use(seedersRoutes);
router.use(authRoutes);
router.use(profileRoutes);

export default router;