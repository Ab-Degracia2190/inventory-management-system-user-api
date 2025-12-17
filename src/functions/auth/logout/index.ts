import { Router } from 'express';
import { UsersController } from '@organizasyon/inventory-management-system-backend';

const router = Router();
const usersController = new UsersController();

router.post('/logout', usersController.logout.bind(usersController));

export default router;