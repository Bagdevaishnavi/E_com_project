import { body } from "express-validator";

export const productValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required.'),

    body('price')
        .notEmpty()
        .withMessage('Price is required.')
        .isNumeric()
        .withMessage('Price must be a number.'),

    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required.'),

    body('category')
        .trim()
        .notEmpty()
        .withMessage('Category is required.')
]
