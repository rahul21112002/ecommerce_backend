import subCategoryService from '../services/subCategoryService.js';

class SubCategoryController {
    async createSubCategory(req, res) {
        try {
            const subCategory = await subCategoryService.createSubCategory(req.body);
            res.status(201).json(subCategory);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getAllSubCategories(req, res) {
        try {
            const subCategories = await subCategoryService.getAllSubCategories();
            res.json(subCategories);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getSubCategoryById(req, res) {
        try {
            const subCategory = await subCategoryService.getSubCategoryById(req.params.id);
            if (!subCategory) {
                return res.status(404).json({ message: 'SubCategory not found' });
            }
            res.json(subCategory);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getSubCategoriesByCategory(req, res) {
        try {
            const subCategories = await subCategoryService.getSubCategoriesByCategory(req.params.categoryId);
            res.json(subCategories);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateSubCategory(req, res) {
        try {
            const subCategory = await subCategoryService.updateSubCategory(req.params.id, req.body);
            if (!subCategory) {
                return res.status(404).json({ message: 'SubCategory not found' });
            }
            res.json(subCategory);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteSubCategory(req, res) {
        try {
            const subCategory = await subCategoryService.deleteSubCategory(req.params.id);
            if (!subCategory) {
                return res.status(404).json({ message: 'SubCategory not found' });
            }
            res.json({ message: 'SubCategory deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default new SubCategoryController(); 