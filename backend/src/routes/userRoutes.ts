import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { validateRatingSubmission } from '../middleware/validation';

const router = Router();

// All user routes require authentication and user role
router.use(authenticateToken, authorizeRoles('user'));

router.get('/stores', UserController.getStores);
router.post('/ratings', validateRatingSubmission, UserController.submitRating);
router.get('/ratings/:storeId', UserController.getUserRating);

export default router;

