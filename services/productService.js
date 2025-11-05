import mongoose from 'mongoose';
import Product from '../models/Product.js';
import SubCategory from '../models/SubCategory.js';
import { deleteFiles } from '../utils/fileUtils.js';

// Helper function to validate subcategory
const validateSubcategory = async (categoryId, subcategoryId) => {
  if (!subcategoryId) return true; // Subcategory is optional

  if (!mongoose.Types.ObjectId.isValid(subcategoryId)) {
    throw new Error('Invalid subcategory ID format');
  }

  const subCat = await SubCategory.findById(subcategoryId);
  if (!subCat) {
    throw new Error('Subcategory not found');
  }

  if (subCat.category.toString() !== categoryId) {
    throw new Error('Subcategory does not belong to the selected category');
  }

  return true;
};

// Create new product
export const create_Product = async (data, imageUrls) => {
  try {
    const { category, subcategory, name } = data;

    // Validate category ID
    if (!mongoose.Types.ObjectId.isValid(category)) {
      throw new Error('Invalid category ID format');
    }

    // Check for duplicates only within the same category
    const duplicateCheck = await Product.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') },
      category: category
    }).collation({ locale: 'en', strength: 2 });

    if (duplicateCheck) {
      throw new Error(`A product with name "${name}" already exists in this category`);
    }

    // Validate subcategory if provided
    if (subcategory) {
      await validateSubcategory(category, subcategory);
    }

    // Prepare the product data
    const productData = {
      ...data,
      image: imageUrls,
      color: Array.isArray(data.color) ? data.color : [],
      size: Array.isArray(data.size) ? data.size : []
    };

    // Create the product
    const product = new Product(productData);
    await product.save();

    return product;

  } catch (error) {
    if (error.name === 'ValidationError') {
      throw new Error(Object.values(error.errors).map(err => err.message).join(', '));
    }
    if (error.code === 11000) {
      throw new Error(`A product with name "${data.name}" already exists in this category`);
    }
    throw new Error(error.message);
  }
};

// Get all products with filtering and pagination
export const get_Products = async (query = {}) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = '-createdAt',
      category,
      subcategory,
      minPrice,
      maxPrice,
      search,
      isActive
    } = query;

    // Build filter object
    const filter = {};
    
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (isActive !== undefined) filter.isActive = isActive;
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const products = await Product.find(filter)
      .populate('category', 'name')
      .populate('subcategory', 'name')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .lean();

    const total = await Product.countDocuments(filter);

    return {
      products,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

// Get product by ID
export const get_ProductById = async (id) => {
  try {
    if (!id) throw new Error('Product ID is required');
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid product ID format');
    }

    const product = await Product.findById(id)
      .populate('category', 'name')
      .populate('subcategory', 'name');

    if (!product) throw new Error('Product not found');

    return product;
  } catch (error) {
    throw new Error(error.message);
  }
};

// Update product
export const update_Product = async (id, data, imageUrls = null) => {
  try {
    if (!id) throw new Error('Product ID is required');
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid product ID format');
    }

    const { category, subcategory } = data;

    // Validate category ID if provided
    if (category && !mongoose.Types.ObjectId.isValid(category)) {
      throw new Error('Invalid category ID format');
    }

    // Get current product data if category is not being updated
    let currentProduct;
    if (subcategory && !category) {
      currentProduct = await Product.findById(id);
      if (!currentProduct) throw new Error('Product not found');
    }

    // Validate subcategory if provided
    if (subcategory) {
      await validateSubcategory(category || currentProduct.category, subcategory);
    }

    // Prepare update data
    const updateData = { ...data };
    if (imageUrls) {
      updateData.image = imageUrls;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      updateData,
      { 
        new: true, 
        runValidators: true,
        context: 'query'
      }
    ).populate('category', 'name')
     .populate('subcategory', 'name');

    if (!updatedProduct) {
      throw new Error('Product not found');
    }

    return updatedProduct;
  } catch (error) {
    if (error.name === 'ValidationError') {
      throw new Error(Object.values(error.errors).map(err => err.message).join(', '));
    }
    throw new Error(error.message);
  }
};

// Delete product
export const delete_Product = async (id) => {
  try {
    if (!id) throw new Error('Product ID is required');
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid product ID format');
    }

    // Find the product first to get the image paths
    const product = await Product.findById(id);
    if (!product) throw new Error('Product not found');

    // Delete the product
    await Product.findByIdAndDelete(id);

    // Delete associated images
    if (product.image && product.image.length > 0) {
      await deleteFiles(product.image);
    }

    return { message: 'Product and associated images deleted successfully' };
  } catch (error) {
    throw new Error(error.message);
  }
};
