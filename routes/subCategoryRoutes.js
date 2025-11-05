import express from 'express';
import subCategoryController from '../controllers/subCategoryController.js';

const router = express.Router();

// SubCategory routes
router.post('/create', subCategoryController.createSubCategory);
router.get('/get_all_subcategories', subCategoryController.getAllSubCategories);
router.get('/subcategories/:id', subCategoryController.getSubCategoryById);
router.get('/category/:categoryId', subCategoryController.getSubCategoriesByCategory);
// router.get('/categories/:categoryId/subcategories', subCategoryController.getSubCategoriesByCategory);

router.put('/update/:id', subCategoryController.updateSubCategory);
router.delete('/delete/:id', subCategoryController.deleteSubCategory);

export default router; 