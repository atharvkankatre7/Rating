import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateUserCreation, validateStoreCreation } from '../middleware/validation';

const router = Router();

// All admin routes require authentication and admin role
router.use(authenticateToken, authorizeRoles('admin'));

router.get('/dashboard', AdminController.getDashboard);
router.get('/users', AdminController.getUsers);
router.post('/users', validateUserCreation, AdminController.createUser);
router.get('/users/:id', AdminController.getUser);
router.delete('/users/:id', AdminController.deleteUser);
router.get('/stores', AdminController.getStores);
router.post('/stores', validateStoreCreation, AdminController.createStore);
router.delete('/stores/:id', AdminController.deleteStore);

export default router;

