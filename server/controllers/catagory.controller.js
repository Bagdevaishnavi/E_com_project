import { validationResult } from "express-validator";
import Category from "../models/catagorymodel.js";

export const createCategory = async (req, res) => {
    try {
        const error = validationResult(req);

        if (error.array().length > 0) {
            return res.status(400).json(error.array());
        }

        const { name } = req.body;

        const existCategory = await Category.findOne({ name });

        if (existCategory) {
            return res.status(400).json({ success: false, message: "Category already exists." });
        }

        const category = await Category.create({ name });

        return res.status(200).json({ success: true, message: "Category created.", category });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getAllCategories = async (req, res) => {
    try {

        const category = await Category.find({});

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found." });
        }

        return res.status(200).json({ success: true, message: "All categories.", category })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
export const getCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found." });
        }

        return res.status(200).json({ success: true, message: "Category found.", category })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found." });
        }

        return res.status(200).json({ success: true, message: "Category Deleted.", categoryId: category.id })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const { name } = req.body;

        const category = await Category.findByIdAndUpdate(id, { name }, { new: true });

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found." });
        }

        return res.status(200).json({ success: true, message: "Category updated.", category })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}