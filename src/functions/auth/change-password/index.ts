import { Router } from 'express';
import { AuthController } from '@organizasyon/inventory-management-system-backend';
import { authenticateToken } from '../../../middlewares/auth';

const router = Router();
const authController = new AuthController();

router.post('/change-password', authenticateToken, authController.changePassword.bind(authController));

export default router;