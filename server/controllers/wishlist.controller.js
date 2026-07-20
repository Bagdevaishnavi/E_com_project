import Wishlist from "../models/wishlist.model.js";
import Product from "../models/productmodel.js";

export const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.find({ user: req.user.id }).populate({
            path: 'product',
            populate: { path: 'category' }
        });

        return res.status(200).json({ success: true, message: "Wishlist fetched.", wishlist });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({ success: false, message: "Product id is required." });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        const exists = await Wishlist.findOne({ user: req.user.id, product: productId });

        if (exists) {
            return res.status(400).json({ success: false, message: "Already in wishlist." });
        }

        let item = await Wishlist.create({ user: req.user.id, product: productId });

        item = await item.populate({ path: 'product', populate: { path: 'category' } });

        return res.status(200).json({ success: true, message: "Added to wishlist.", item });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;

        const item = await Wishlist.findOneAndDelete({ user: req.user.id, product: productId });

        if (!item) {
            return res.status(404).json({ success: false, message: "Wishlist item not found." });
        }

        return res.status(200).json({ success: true, message: "Removed from wishlist.", productId });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}