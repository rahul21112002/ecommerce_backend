import express from 'express';
import categoryController from '../controllers/categoryController.js';

const router = express.Router();

// Category routes
router.post('/createcategory', categoryController.createCategory);
router.get('/getallcategories', categoryController.getAllCategories);
router.get('/category/:id', categoryController.getCategoryById);
router.put('/updatecategoryby/:id', categoryController.updateCategory);
router.delete('/delete/:id', categoryController.deleteCategory);

export default router; 