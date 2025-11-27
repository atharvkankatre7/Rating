import { Router } from 'express';
import { StoreOwnerController } from '../controllers/storeOwnerController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

// All store owner routes require authentication and store_owner role
router.use(authenticateToken, authorizeRoles('store_owner'));

router.get('/dashboard', StoreOwnerController.getDashboard);
router.get('/ratings', StoreOwnerController.getRatings);

export default router;

