import { Router } from 'express';
import { ModulesController } from '@organizasyon/inventory-management-system-backend';

const modulesController = new ModulesController();
const router = Router();

router.get('/modules', modulesController.getModules.bind(modulesController));
router.post('/modules/seed', modulesController.runSeeders.bind(modulesController));

export default router;