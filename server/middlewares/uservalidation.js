import { body } from "express-validator";
import user from "../models/usermodel.js";
export const uservalidation = [
    body('name').trim().notEmpty().withMessage('name is requird.'),
    body('email').trim().notEmpty().withMessage('email is requird'),
    body('password').trim().notEmpty().withMessage('password is requird').isStrongPassword().withMessage("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."),
]