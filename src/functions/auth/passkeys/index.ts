import { Router } from 'express';
import { AuthController } from '@organizasyon/inventory-management-system-backend';

const router = Router();
const authController = new AuthController();

// Passkey registration
router.post('/passkey/register', authController.registerPasskey.bind(authController));
router.post('/passkey/complete-registration', authController.completePasskeyRegistration.bind(authController));

// Passkey authentication
router.post('/passkey/authenticate', authController.authenticatePasskey.bind(authController));
router.post('/passkey/verify', authController.verifyPasskey.bind(authController));

// Passkey management
router.get('/passkeys/:user_id', authController.getPasskeys.bind(authController));
router.delete('/passkey/:passkeyId', authController.deletePasskey.bind(authController));

export default router;