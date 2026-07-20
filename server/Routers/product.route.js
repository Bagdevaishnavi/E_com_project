import { Router } from "express";
import { createProduct, deleteProduct, getAllProducts, getProduct, updateProduct } from "../controllers/productcontroller.js";
import { verifyAdmin, verifytoken } from "../middlewares/adminauth.js";
import { productValidation } from "../middlewares/productvalidation.js";

const productRouter = Router();

// create product route
// api/product
productRouter.post('/', productValidation, verifytoken, verifyAdmin, createProduct);

// get all products route
// api/product
productRouter.get('/', getAllProducts);

// get single product by id
// api/product/:id
productRouter.get("/:id", getProduct);

// delete product by id route
// api/product/:id
productRouter.delete('/:id', verifytoken, verifyAdmin, deleteProduct);

// update product by id route
// api/product/:id
productRouter.patch('/:id', verifytoken, verifyAdmin, updateProduct);

export default productRouter;