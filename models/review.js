import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
    product_id: {
        type: String,
        required: true
    },
    user_id: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

// Compound index to ensure one user can only review a product once
reviewSchema.index({ product_id: 1, user_id: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);
export default Review; 

