import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
    product_id: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    count: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true
});

const Inventory = mongoose.model('Inventory', inventorySchema);
export default Inventory;