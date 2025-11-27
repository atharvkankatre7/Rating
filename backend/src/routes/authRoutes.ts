import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { validateSignup, validateLogin, validateChangePassword } from '../middleware/validation';

const router = Router();

router.post('/signup', validateSignup, AuthController.signup);
router.post('/login', validateLogin, AuthController.login);
router.post('/change-password', authenticateToken, validateChangePassword, AuthController.changePassword);
router.get('/profile', authenticateToken, AuthController.getProfile);

export default router;

