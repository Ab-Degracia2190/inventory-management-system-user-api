import { Router } from 'express';
import { AuthController } from '@organizasyon/inventory-management-system-backend';

const router = Router();
const authController = new AuthController();

router.post('/validate-reset-token', authController.validateResetToken.bind(authController));

export default router;