import mongoose from "mongoose";
import user from "./usermodel";
import Product from "./productmodel";

export const wishlistmodel = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    Product : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required : true
    }
}, {
    timestamps : true
})

wishlistmodel.index({
    user : 1,
    Product :1
},
{
    unique : true
})

const Wishlist = mongoose.model('Wishlist', wishlistmodel);

export default Wishlist;