import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Name validation: 20-60 characters
export const validateName = body('name')
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

// Address validation: Max 400 characters
export const validateAddress = body('address')
  .isLength({ max: 400 })
  .withMessage('Address must not exceed 400 characters')
  .notEmpty()
  .withMessage('Address is required');

// Password validation: 8-16 characters, at least one uppercase and one special character
export const validatePassword = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be between 8 and 16 characters')
  .matches(/[A-Z]/)
  .withMessage('Password must contain at least one uppercase letter')
  .matches(/[!@#$%^&*(),.?":{}|<>]/)
  .withMessage('Password must contain at least one special character');

// Email validation
export const validateEmail = body('email')
  .isEmail()
  .withMessage('Please provide a valid email address')
  .normalizeEmail();

// Rating validation: 1-5
export const validateRating = body('rating')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be between 1 and 5');

// Signup validation
export const validateSignup = [
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  validateRequest
];

// Login validation
export const validateLogin = [
  validateEmail,
  body('password').notEmpty().withMessage('Password is required'),
  validateRequest
];

// User creation by admin
export const validateUserCreation = [
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  body('role')
    .isIn(['admin', 'user', 'store_owner'])
    .withMessage('Role must be admin, user, or store_owner'),
  validateRequest
];

// Store creation validation
export const validateStoreCreation = [
  validateName,
  validateEmail,
  validateAddress,
  body('ownerId')
    .optional()
    .isInt()
    .withMessage('Owner ID must be a valid integer'),
  validateRequest
];

// Change password validation
export const validateChangePassword = [
  body('oldPassword').notEmpty().withMessage('Old password is required'),
  validatePassword,
  validateRequest
];

// Rating submission validation
export const validateRatingSubmission = [
  validateRating,
  body('storeId').isInt().withMessage('Store ID must be a valid integer'),
  validateRequest
];

