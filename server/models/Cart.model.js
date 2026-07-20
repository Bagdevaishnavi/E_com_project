import mongoose from "mongoose";
import Product from "./productmodel.js";
import user from "./usermodel.js";

export const cart = new mongoose.Schema({
    Product : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required : true
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    quantity : {
        type : Number,
        required : true,
        default : 1
    }
})

const Cart = mongoose.model('Cart' , cart);

export default Cart;