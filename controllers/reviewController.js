import reviewService from '../services/reviewService.js';

// Create a new review
export const createReview = async (req, res) => {
    try {
        const review = await reviewService.createReview(req.body);
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all reviews for a product
export const getProductReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getProductReviews(req.params.product_id);
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all reviews by a user
export const getUserReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getUserReviews(req.params.user_id);
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a specific review
export const getReviewById = async (req, res) => {
    try {
        const review = await reviewService.getReviewById(req.params.review_id);
        res.json(review);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Update a review
export const updateReview = async (req, res) => {
    try {
        const review = await reviewService.updateReview(req.params.review_id, req.body);
        res.json(review);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Delete a review
export const deleteReview = async (req, res) => {
    try {
        const result = await reviewService.deleteReview(req.params.review_id);
        res.json(result);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Get average rating for a product
export const getProductAverageRating = async (req, res) => {
    try {
        const result = await reviewService.getProductAverageRating(req.params.product_id);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}; 
