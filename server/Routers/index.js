import { Router } from "express";
import userRouter from "./user.route.js";
import adminRouter from "./admin.route.js";
import categoryRouter from "./catagory.route.js";
import productRouter from "./product.route.js";
import cartRouter from "./cart.route.js";
import wishlistRouter from "./wishlist.route.js";
import reviewRouter from "./review.route.js";
import orderRouter from "./order.route.js";
import { verifyAdmin, verifytoken } from "../middlewares/adminauth.js";

const router = Router();

router.use('/user',userRouter);
router.use('/admin',adminRouter);
router.use('/product',productRouter);
router.use('/category',categoryRouter);
router.use('/cart',cartRouter)
router.use('/wishlist',wishlistRouter)
router.use('/review',reviewRouter)
router.use('/order',orderRouter)

export default router;