import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    
    images: {
        type: [String],
        default: []
    },
    stock: {
        type: Number,
        default: 50
    },
    brand: {
        type: String,
        default: ''
    },
    mrp: {
        type: Number
    },
    ratingsAverage: {
        type: Number,
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
})

const Product = mongoose.model('Product', productSchema);

export default Product;