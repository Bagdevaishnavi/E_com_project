import { Router } from "express";
import { addReview, deleteReview, getProductReviews } from "../controllers/review.controller.js";
import { verifytoken } from "../middlewares/adminauth.js";

const reviewRouter = Router();

reviewRouter.get('/:productId', getProductReviews);

reviewRouter.post('/', verifytoken, addReview);

reviewRouter.delete('/:id', verifytoken, deleteReview);

export default reviewRouter;