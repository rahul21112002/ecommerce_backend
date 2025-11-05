import express from 'express';
import {
    createReview,
    getProductReviews,
    getUserReviews,
    getReviewById,
    updateReview,
    deleteReview,
    getProductAverageRating
} from '../controllers/reviewController.js';

const router = express.Router();

// Create a new review
router.post('/create', createReview);

// Get all reviews for a product
router.get('/product/:product_id', getProductReviews);

// Get all reviews by a user
router.get('/user/:user_id', getUserReviews);

// Get a specific review
router.get('/:review_id', getReviewById);

// Update a review
router.put('/:review_id', updateReview);

// Delete a review
router.delete('/:review_id', deleteReview);

// Get average rating for a product
router.get('/product/:product_id/average', getProductAverageRating);

export default router; 

