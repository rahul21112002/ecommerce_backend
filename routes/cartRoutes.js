import express from 'express';
import cartController from '../controllers/cartController.js';

const router = express.Router();

// Get user's cart
router.get('/getusercart/:userId', cartController.getCart);

// Add item to cart
router.post('/additem/:userId/items', cartController.addItem);

// Update item quantity
router.put('/updateitemquantity/:userId/items/:productId', cartController.updateQuantity);

// Remove item from cart
router.delete('/removeitem/:userId/items/:productId', cartController.removeItem);

// Clear cart
router.delete('/deletecart/:userId', cartController.clearCart);

export default router; 