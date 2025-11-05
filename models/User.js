import mongoose from 'mongoose';
import argon2 from 'argon2';


const permissionSchema = new mongoose.Schema({
  read: { type: Boolean, default: false },
  write: { type: Boolean, default: false },
  handle: { type: Boolean, default: false }
}, { _id: false });

const addressSchema = new mongoose.Schema({
  name: String,
  mobileNo: String,
  pinCode: String,
  locality: String,
  city: String,
  state: String,
  landmark: String,
  alternativeNo: String
}, { _id: false });

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,
  role: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  permissions: {
    products: permissionSchema,
    orders: permissionSchema,
    employee: permissionSchema,
    category: permissionSchema,
    subcategory: permissionSchema
  },
  address: addressSchema,
  otp: String
}, { timestamps: true });


// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    this.password = await argon2.hash(this.password);
    next();
  } catch (err) {
    next(err);
  }
});

// Method to compare password for login
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await argon2.verify(this.password, candidatePassword);
};

const User = mongoose.model('User', userSchema);
export default User;
