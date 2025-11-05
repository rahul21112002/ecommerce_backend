import * as productService from '../services/productService.js';

// Helper to parse comma-separated values into arrays
const parseArrayFields = (body) => {
  const parsed = { ...body };

  if (typeof parsed.color === 'string') {
    parsed.color = parsed.color.split(',').map(item => item.trim()).filter(Boolean);
  }

  if (typeof parsed.size === 'string') {
    parsed.size = parsed.size.split(',').map(item => item.trim()).filter(Boolean);
  }

  return parsed;
};

// Create product with image upload
export const createProduct = async (req, res) => {
  try {
    // Check if images are uploaded
    if (!req.files || req.files.length < 1 || req.files.length > 5) {
      return res.status(400).json({ 
        success: false,
        message: 'You must upload between 1 and 5 images.' 
      });
    }

    const imageUrls = req.files.map(file => file.path);
    const parsedData = parseArrayFields(req.body);

    // Call service to create product
    const newProduct = await productService.create_Product(parsedData, imageUrls);
    
    res.status(201).json({
      success: true,
      data: newProduct
    });
  } catch (err) {
    console.error('Create Product Error:', err);
    
    // Handle duplicate product error
    if (err.message.includes('already exists') || err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: err.message
      });
    }

    // Handle validation errors
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Get all products with filtering and pagination
export const getProducts = async (req, res) => {
  try {
    const products = await productService.get_Products(req.query);
    
    res.status(200).json({
      success: true,
      ...products
    });
  } catch (err) {
    console.error('Get Products Error:', err);
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ 
        success: false,
        message: 'Product ID is required' 
      });
    }

    const product = await productService.get_ProductById(id);
    
    res.status(200).json({
      success: true,
      data: product
    });
  } catch (err) {
    console.error('Get Product By ID Error:', err);
    if (err.message === 'Product not found') {
      return res.status(404).json({ 
        success: false,
        message: err.message 
      });
    }
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ 
        success: false,
        message: 'Product ID is required' 
      });
    }

    const parsedData = parseArrayFields(req.body);
    let imageUrls = null;

    // Handle image updates if new images are uploaded
    if (req.files && req.files.length > 0) {
      if (req.files.length > 5) {
        return res.status(400).json({ 
          success: false,
          message: 'You can upload maximum 5 images' 
        });
      }
      imageUrls = req.files.map(file => file.path);
    }

    const updatedProduct = await productService.update_Product(id, parsedData, imageUrls);
    
    res.status(200).json({
      success: true,
      data: updatedProduct
    });
  } catch (err) {
    console.error('Update Product Error:', err);
    if (err.message === 'Product not found') {
      return res.status(404).json({ 
        success: false,
        message: err.message 
      });
    }
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ 
        success: false,
        message: 'Product ID is required' 
      });
    }

    const result = await productService.delete_Product(id);
    
    res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (err) {
    console.error('Delete Product Error:', err);
    if (err.message === 'Product not found') {
      return res.status(404).json({ 
        success: false,
        message: err.message 
      });
    }
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};
