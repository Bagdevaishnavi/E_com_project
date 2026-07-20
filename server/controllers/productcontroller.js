import { validationResult } from "express-validator";
import Product from "../models/productmodel.js";

export const createProduct = async (req, res) => {
    try {

        const error = validationResult(req);

        if (error.array().length > 0) {
            return res.status(400).json(error.array());
        }

        const {
            name,
            price,
            mrp,
            stock,
            brand,
            description,
            category,
            images
        } = req.body;

        const product = await Product.create({
            name,
            price,
            mrp,
            stock,
            brand,
            description,
            category,
            images
        });

        return res.status(200).json({
            success: true,
            message: "Product created.",
            product
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({}).populate('category');

        if (!products) {
            return res.status(400).json({ success: false, message: "Product not found" })
        }

        return res.status(200).json({ success: true, message: "Get All Products", products });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id).populate('category');

        if (!product) {
            return res.status(400).json({ success: false, message: "Product not found" })
        }

        return res.status(200).json({ success: true, message: "Product Found", product });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id).populate('category');

        if (!product) {
            return res.status(400).json({ success: false, message: "Product not found" })
        }

        return res.status(200).json({ success: true, message: "Product Deleted", productId: product.id });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndUpdate(id, req.body, { new: true }).populate('category');

        if (!product) {
            return res.status(400).json({ success: false, message: "Product not found" })
        }

        return res.status(200).json({ success: true, message: "Product updated", product });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}