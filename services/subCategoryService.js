import mongoose from 'mongoose';
import SubCategory from '../models/SubCategory.js';

class SubCategoryService {
    async createSubCategory(subCategoryData) {
        try {
            // Validate category ID
            if (!mongoose.Types.ObjectId.isValid(subCategoryData.category)) {
                throw new Error('Invalid category ID');
            }

            // Check if subcategory with same name already exists for this category
            const existingSubCategory = await SubCategory.findOne({
                name: subCategoryData.name,
                category: subCategoryData.category
            });
            if (existingSubCategory) {
                throw new Error('SubCategory with this name already exists for this category');
            }

            const subCategory = new SubCategory(subCategoryData);
            return await subCategory.save();
        } catch (error) {
            throw error;
        }
    }

    async getAllSubCategories() {
        try {
            return await SubCategory.find()
                .populate('category', 'name')
                .sort({ createdAt: -1 });
        } catch (error) {
            throw error;
        }
    }

    async getSubCategoryById(id) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid subcategory ID');
            }
            return await SubCategory.findById(id).populate('category', 'name');
        } catch (error) {
            throw error;
        }
    }

    async getSubCategoriesByCategory(categoryId) {
        try {
            if (!mongoose.Types.ObjectId.isValid(categoryId)) {
                throw new Error('Invalid category ID');
            }
            return await SubCategory.find({ category: categoryId })
                .populate('category', 'name')
                .sort({ createdAt: -1 });
        } catch (error) {
            throw error;
        }
    }

    async updateSubCategory(id, updateData) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid subcategory ID');
            }

            // If category is being updated, validate the new category ID
            if (updateData.category && !mongoose.Types.ObjectId.isValid(updateData.category)) {
                throw new Error('Invalid category ID');
            }

            // Check if new name already exists for this category
            if (updateData.name) {
                const existingSubCategory = await SubCategory.findOne({
                    name: updateData.name,
                    category: updateData.category || (await SubCategory.findById(id)).category,
                    _id: { $ne: id }
                });
                if (existingSubCategory) {
                    throw new Error('SubCategory with this name already exists for this category');
                }
            }

            return await SubCategory.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            ).populate('category', 'name');
        } catch (error) {
            throw error;
        }
    }

    async deleteSubCategory(id) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid subcategory ID');
            }
            return await SubCategory.findByIdAndDelete(id);
        } catch (error) {
            throw error;
        }
    }
}

export default new SubCategoryService(); 