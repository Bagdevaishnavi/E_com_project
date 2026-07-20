import { Router } from "express";
import { createCategory, deleteCategory, getAllCategories, getCategory, updateCategory } from "../controllers/catagory.controller.js";
import { verifyAdmin, verifytoken } from "../middlewares/adminauth.js";
import { categoryValidation } from "../middlewares/catagory.validation.js";

const categoryRouter = Router();
categoryRouter.post('/',categoryValidation , verifytoken, verifyAdmin, createCategory);
categoryRouter.get('/', getAllCategories);
categoryRouter.delete('/:id', verifytoken, verifyAdmin, deleteCategory);
categoryRouter.patch('/:id', verifytoken, verifyAdmin, updateCategory);

export default categoryRouter;