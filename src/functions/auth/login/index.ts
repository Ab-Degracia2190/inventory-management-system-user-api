import { Router } from 'express';
import { UsersController } from '@organizasyon/inventory-management-system-backend';

const router = Router();
const usersController = new UsersController();

router.post('/login', usersController.login.bind(usersController));

export default router;