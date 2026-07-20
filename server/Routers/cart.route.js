import { Router } from "express";
import { verifytoken } from "../middlewares/auth.middleware.js";
import { AddToCart, clearCart, getcard, removeFromCart, updateCartItem } from "../controllers/Cart.controller.js";

const cartRouter = Router();

cartRouter.use(verifytoken);

// api/cart
cartRouter.get('/', getcard);
cartRouter.post('/', AddToCart);
cartRouter.delete('/', clearCart);

// api/cart/:id
cartRouter.patch('/:id', updateCartItem);
cartRouter.delete('/:id', removeFromCart);

export default cartRouter;