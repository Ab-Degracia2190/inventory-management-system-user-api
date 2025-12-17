import { Router } from 'express';
import { AuthController } from '@organizasyon/inventory-management-system-backend';

const router = Router();
const authController = new AuthController();

router.post('/forgot-password', authController.forgotPassword.bind(authController));

export default router;