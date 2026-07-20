import Review from "../models/review.model.js";
import Product from "../models/productmodel.js";

const recalcProductRating = async (productId) => {
    const reviews = await Review.find({ product: productId });

    const numReviews = reviews.length;

    const ratingsAverage = numReviews
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / numReviews
        : 0;

    await Product.findByIdAndUpdate(productId, {
        ratingsAverage: Math.round(ratingsAverage * 10) / 10,
        numReviews
    });
}

export const getProductReviews = async (req, res) => {
    try {
        const { productId } = req.params;

        const reviews = await Review.find({ product: productId })
            .populate('user', 'name')
            .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, message: "Reviews fetched.", reviews });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const addReview = async (req, res) => {
    try {
        const { productId, rating, title, comment } = req.body;

        if (!productId || !rating || !comment) {
            return res.status(400).json({ success: false, message: "Product, rating and comment are required." });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ success: false, message: "Rating must be between 1 and 5." });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        let review = await Review.findOne({ user: req.user.id, product: productId });

        if (review) {
            review.rating = rating;
            review.title = title;
            review.comment = comment;
            await review.save();
        } else {
            review = await Review.create({
                user: req.user.id,
                product: productId,
                rating,
                title,
                comment
            });
        }

        await recalcProductRating(productId);

        review = await review.populate('user', 'name');

        return res.status(200).json({ success: true, message: "Review submitted.", review });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;

        const review = await Review.findOne({ _id: id, user: req.user.id });

        if (!review) {
            return res.status(404).json({ success: false, message: "Review not found." });
        }

        const productId = review.product;

        await review.deleteOne();

        await recalcProductRating(productId);

        return res.status(200).json({ success: true, message: "Review deleted." });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}