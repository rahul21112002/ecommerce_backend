import Review from '../models/review.js';

class ReviewService {
    // Create a new review
    async createReview(reviewData) {
        try {
            const review = new Review(reviewData);
            return await review.save();
        } catch (error) {
            if (error.code === 11000) {
                throw new Error('User has already reviewed this product');
            }
            throw new Error(`Error creating review: ${error.message}`);
        }
    }

    // Get all reviews for a product
    async getProductReviews(productId) {
        try {
            const reviews = await Review.find({ product_id: productId });
            return reviews;
        } catch (error) {
            throw new Error(`Error fetching product reviews: ${error.message}`);
        }
    }

    // Get all reviews by a user
    async getUserReviews(userId) {
        try {
            const reviews = await Review.find({ user_id: userId });
            return reviews;
        } catch (error) {
            throw new Error(`Error fetching user reviews: ${error.message}`);
        }
    }

    // Get a specific review
    async getReviewById(reviewId) {
        try {
            const review = await Review.findById(reviewId);
            if (!review) {
                throw new Error('Review not found');
            }
            return review;
        } catch (error) {
            throw new Error(`Error fetching review: ${error.message}`);
        }
    }

    // Update a review
    async updateReview(reviewId, updateData) {
        try {
            const review = await Review.findByIdAndUpdate(
                reviewId,
                updateData,
                { new: true, runValidators: true }
            );
            if (!review) {
                throw new Error('Review not found');
            }
            return review;
        } catch (error) {
            throw new Error(`Error updating review: ${error.message}`);
        }
    }

    // Delete a review
    async deleteReview(reviewId) {
        try {
            const review = await Review.findByIdAndDelete(reviewId);
            if (!review) {
                throw new Error('Review not found');
            }
            return { message: 'Review deleted successfully' };
        } catch (error) {
            throw new Error(`Error deleting review: ${error.message}`);
        }
    }

    // Get average rating for a product
    async getProductAverageRating(productId) {
        try {
            const result = await Review.aggregate([
                { $match: { product_id: productId } },
                { $group: { _id: null, averageRating: { $avg: "$rating" } } }
            ]);
            return { averageRating: result[0]?.averageRating || 0 };
        } catch (error) {
            throw new Error(`Error calculating average rating: ${error.message}`);
        }
    }
}

export default new ReviewService(); 
