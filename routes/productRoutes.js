import express from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Create product with image upload
router.post('/', upload.array('image', 5), createProduct);

// Get all products
router.get('/', getProducts);

// Get single product by ID
router.get('/:id', getProductById);

// Update product with image upload
router.put('/:id', upload.array('image', 5), updateProduct);

// Delete product
router.delete('/:id', deleteProduct);

export default router;
