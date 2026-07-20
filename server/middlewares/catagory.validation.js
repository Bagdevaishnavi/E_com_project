export const categoryValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required.')
]