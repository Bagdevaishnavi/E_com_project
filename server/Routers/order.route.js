import { Router } from "express";
import { createOrder, getAllOrders, getMyOrders, getOrderById, updateOrderStatus } from "../controllers/order.controller.js";
import { verifyAdmin, verifytoken } from "../middlewares/adminauth.js";

const orderRouter = Router();

orderRouter.use(verifytoken);

orderRouter.get('/admin/all', verifyAdmin, getAllOrders);
orderRouter.patch('/admin/:id/status', verifyAdmin, updateOrderStatus);

orderRouter.post('/', createOrder);
orderRouter.get('/', getMyOrders);

orderRouter.get('/:id', getOrderById);

export default orderRouter;