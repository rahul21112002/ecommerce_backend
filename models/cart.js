import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    user_id: {
        type: String,
        required: true,
        unique: true
    },
    items: [{
        product_id: {
            type: String,
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        price: {
            type: Number,
            required: true,
            min: 0
        }
    }],
    total: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Cart = mongoose.model('Cart', cartSchema);
export default Cart; 