import Cart, { cart } from "../models/Cart.model.js"
import Product from "../models/productmodel.js";

export const getcard = async (req,res)=> {
    try {
        const cart = await Cart.find({user : req.user.id}).populate({
            path : 'product',
            populate : {path : 'catagory'}
        });
        return res.status(200).json({
            success : true,
            message : "Cart fetched.",
            cart 
        })
        
    } catch (error) {
        console.log(error);
        
           return res.status(500).json({ success: false, message: error.message });
    }
}

export const AddToCart = async (req,res)=> {
    try {
        const {ProductId, quantity} = req.body;
        if(!ProductId){
            return res.status(400).json({ success: false, message: "Product id is required." });
        }
         const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        let cartItem = await Cart.findOne({user: req.user.id, product : ProductId});
        if(cartItem){
            cartItem.quantity += quantity && quantity > 0 ? quantity : 1;
            await cartItem.save();
        }else{
            cartItem = await Cart.create({
                user : req.user.id,
                product : productId,
                quantity : quantity && quantity > 0 ? quantity : 1
            })

        }
        cartItem = await cartItem.populate({
            path : 'product',
            populate: { path: 'category' }
        })
        return res.status(200).json({ success: true, message: "Added to cart.", cartItem });

    } catch (error) {
        console.log(error);
        
        return res.status(500).json({ success: false, message: error.message }); 
    }
}
export const updateCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({ success: false, message: "Quantity must be at least 1." });
        }

        const cartItem = await Cart.findOne({ _id: id, user: req.user.id });

        if (!cartItem) {
            return res.status(404).json({ success: false, message: "Cart item not found." });
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        const populated = await cartItem.populate({ path: 'product', populate: { path: 'category' } });

        return res.status(200).json({ success: true, message: "Cart updated.", cartItem: populated });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
export const removeFromCart = async (req, res) => {
    try {
        const { id } = req.params;

        const cartItem = await Cart.findOneAndDelete({ _id: id, user: req.user.id });

        if (!cartItem) {
            return res.status(404).json({ success: false, message: "Cart item not found." });
        }

        return res.status(200).json({ success: true, message: "Removed from cart.", cartItemId: cartItem.id });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
export const clearCart = async (req, res) => {
    try {
        await Cart.deleteMany({ user: req.user.id });

        return res.status(200).json({ success: true, message: "Cart cleared." });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}