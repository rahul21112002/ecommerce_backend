import mongoose from 'mongoose';
import Category from '../models/Category.js';

class CategoryService {
    async createCategory(categoryData) {
        try {
            // Check if category with same name already exists
            const existingCategory = await Category.findOne({ name: categoryData.name });
            if (existingCategory) {
                throw new Error('Category with this name already exists');
            }
            
            const category = new Category(categoryData);
            return await category.save();
        } catch (error) {
            throw error;
        }
    }

    async getAllCategories() {
        try {
            return await Category.find().sort({ createdAt: -1 });
        } catch (error) {
            throw error;
        }
    }

    async getCategoryById(id) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid category ID');
            }
            return await Category.findById(id);
        } catch (error) {
            throw error;
        }
    }

    async updateCategory(id, updateData) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid category ID');
            }

            // Check if new name already exists for another category
            if (updateData.name) {
                const existingCategory = await Category.findOne({ 
                    name: updateData.name, 
                    _id: { $ne: id } 
                });
                if (existingCategory) {
                    throw new Error('Category with this name already exists');
                }
            }

            return await Category.findByIdAndUpdate(
                id, 
                updateData, 
                { new: true, runValidators: true }
            );
        } catch (error) {
            throw error;
        }
    }

    async deleteCategory(id) {
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new Error('Invalid category ID');
            }
            return await Category.findByIdAndDelete(id);
        } catch (error) {
            throw error;
        }
    }
}

export default new CategoryService(); 