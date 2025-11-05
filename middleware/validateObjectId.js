import mongoose from 'mongoose';

// Middleware to validate MongoDB ObjectId
const validateObjectId = (req, res, next) => {
  const { product_id, user_id, review_id } = req.params;

  // Check if each parameter is a valid ObjectId
  if (product_id && !mongoose.Types.ObjectId.isValid(product_id)) {
    return res.status(400).json({ message: 'Invalid product ID format' });
  }

  if (user_id && !mongoose.Types.ObjectId.isValid(user_id)) {
    return res.status(400).json({ message: 'Invalid user ID format' });
  }

  if (review_id && !mongoose.Types.ObjectId.isValid(review_id)) {
    return res.status(400).json({ message: 'Invalid review ID format' });
  }

  next();  // Move to the next middleware or route handler
};

export default validateObjectId;
