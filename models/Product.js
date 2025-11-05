import mongoose from 'mongoose';

// Custom validator function for image array
function arrayLimit(val) {
  return Array.isArray(val) && val.length >= 1 && val.length <= 5;
}

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Product name is required'],
    trim: true,
    index: true
  },

  image: {
    type: [String],
    required: [true, 'At least one product image is required'],
    validate: {
      validator: arrayLimit,
      message: 'You can upload between 1 and 5 images'
    }
  },

  description: { 
    type: String,
    trim: true
  },

  price: { 
    type: Number, 
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required'],
    index: true
  },

  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',
    default: null
  },

  brand: { 
    type: String,
    trim: true
  },

  color: [{ 
    type: String,
    trim: true
  }],

  size: [{ 
    type: String,
    trim: true
  }],

  weight: { 
    type: String,
    trim: true
  },

  stock: {
    type: Number,
    default: 0,
    min: [0, 'Stock cannot be negative']
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create compound index for name and category with case-insensitive collation
productSchema.index(
  { name: 1, category: 1 }, 
  { 
    unique: true,
    collation: { locale: 'en', strength: 2 }
  }
);

// Index for better search performance
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

// Pre-save middleware to ensure name uniqueness within category
productSchema.pre('save', async function(next) {
  if (this.isModified('name') || this.isNew) {
    try {
      // Check for same name in same category
      const sameCategoryMatch = await this.constructor.findOne({
        name: { $regex: new RegExp(`^${this.name}$`, 'i') },
        category: this.category,
        _id: { $ne: this._id }
      }).collation({ locale: 'en', strength: 2 });

      if (sameCategoryMatch) {
        return next(new Error(`A product with name "${this.name}" already exists in this category`));
      }
    } catch (error) {
      return next(error);
    }
  }
  next();
});

const Product = mongoose.model('Product', productSchema);
export default Product;
