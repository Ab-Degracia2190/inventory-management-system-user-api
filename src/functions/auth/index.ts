import { Router } from 'express';
import loginRoutes from './login';
import logoutRoutes from './logout';
import forgotPasswordRoutes from './forgot-password';
import changePasswordRoutes from './change-password';
import validateResetTokenRoutes from './validate-reset-token';
import resetPasswordRoutes from './reset-password';
import passkeysRoutes from './passkeys';

const router = Router();

// Authentication routes
router.use(loginRoutes);
router.use(logoutRoutes);
router.use(forgotPasswordRoutes);
router.use(changePasswordRoutes);
router.use(validateResetTokenRoutes);
router.use(resetPasswordRoutes);
router.use(passkeysRoutes);

export default router;