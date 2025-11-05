import User from '../models/User.js';

import jwt from 'jsonwebtoken';

const JWT_SECRET = 'your-secret-key';


export const createUser = async (data) => {
  const user = new User(data);
  return await user.save();
};

// export const validateUser = async (email,password) => {
//     let exist = await RegisterModel.findOne({email:email});
//     if(!exist){
//         return {message:"User Not Found"}
//     }
//     if(exist.password !== md5(password)){
//         return {message:`Password Not Match`}
//     }
//     return generateToken(exist)
// }


export const validateUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    return null; // User not found
  }

  const isValid = await user.comparePassword(password);
  if (!isValid) {
    return null; // Password mismatch
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  return token;
};

export const getUsers = async () => {
  return await User.find().populate('createdBy', 'email');
};

export const getUserById = async (id) => {
  return await User.findById(id);
};

export const updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};

export const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};
