import { Router } from 'express';
import { UsersController } from '@organizasyon/inventory-management-system-backend';
import { authenticateToken } from '../../middlewares/auth';

const router = Router();
const usersController = new UsersController();

router.get('/profile', authenticateToken, usersController.getProfile.bind(usersController));

export default router;