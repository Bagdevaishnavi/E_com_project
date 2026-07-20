import Order from "../models/order.model.js ";
import Cart from "../models/Cart.model.js";

export const createOrder = async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod, clearCartAfter } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "No order items provided." });
        }

        if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone ||
            !shippingAddress.addressLine || !shippingAddress.city ||
            !shippingAddress.state || !shippingAddress.pincode) {
            return res.status(400).json({ success: false, message: "Complete shipping address is required." });
        }

        const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        const shippingPrice = itemsPrice > 499 ? 0 : 40;
        const taxPrice = Math.round(itemsPrice * 0.02 * 100) / 100;
        const totalPrice = Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100;

        const order = await Order.create({
            user: req.user.id,
            items,
            shippingAddress,
            paymentMethod: paymentMethod || 'COD',
            itemsPrice,
            shippingPrice,
            taxPrice,
            discount: 0,
            totalPrice
        });

        if (clearCartAfter) {
            await Cart.deleteMany({ user: req.user.id });
        }

        return res.status(200).json({ success: true, message: "Order placed successfully.", order });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });

        return res.status(200).json({ success: true, message: "Orders fetched.", orders });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findOne({ _id: id, user: req.user.id });

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }

        return res.status(200).json({ success: true, message: "Order fetched.", order });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });

        return res.status(200).json({ success: true, message: "All orders fetched.", orders });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowed = ['Placed', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

        if (!allowed.includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status." });
        }

        const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }

        return res.status(200).json({ success: true, message: "Order status updated.", order });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}