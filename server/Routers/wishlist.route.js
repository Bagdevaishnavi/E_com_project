import { Router } from "express";
import { addToWishlist, getWishlist, removeFromWishlist } from "../controllers/wishlist.controller.js";
import { verifytoken } from "../middlewares/adminauth.js";

const wishlistRouter = Router();

wishlistRouter.use(verifytoken);

wishlistRouter.get('/', getWishlist);
wishlistRouter.post('/', addToWishlist);

wishlistRouter.delete('/:productId', removeFromWishlist);

export default wishlistRouter;