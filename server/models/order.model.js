import mongoose from "mongoose";
import Product from "./productmodel.js";
import user from "./usermodel.js";

export const orderitemmodel = new mongoose.Schema({
    Product :{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required : true
    },
    name : {type : String, required : true},
    price : {type : Number, required : true},
    quantity : {type : Number, required : true, default : 1},
    image : { type : String}
},{_id : false});   

const ordermodel = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    items : {
        type : [orderitemmodel],
        required : true,
        validate : v => Array.isArray(v) && v.length > 0
    },
     shippingAddress: {
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        addressLine: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true }
    },
    paymentMethod: {
        type: String,
        enum: ['COD', 'ONLINE'],
        default: 'COD'
    },
    itemprice : {type : Number , required : true},
    shippingprise : {type : Number, required : true , default : 0},
    taxprice : {type : Number, required : true, default : 0},
    Discount : {
        type : Number,
        required : true,
        default : 0
    },
    totalprise : {
        type : Number,
        required : true,
    },
    Status : {
        type : String,
        enum : ['placed' , 'Confirmed' , 'shipped' , 'Delivered', 'Cancelled'],
        default : 'placed'
    }
}, {
    timestamps : true
});

const Order = mongoose.model('Order', ordermodel);

export default Order;