import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false
    },
    price: {
        type: Number,
        required: true
    },
    size: {
        type: String,
        required: true
    },
    material: {
        type: String,
        required: true
    },

    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});


const Product = mongoose.model('Product', productSchema);

export default Product;