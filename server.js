import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from 'cors';
import path from 'path';
import dotenv from "dotenv";
import mongoose from "mongoose";
import DBconnection from "./config/db.config.js";
import categoryRoutes from './routes/categoryRoutes.js';
import subCategoryRoutes from './routes/subCategoryRoutes.js';
import inventoryRoutes from "./routes/inventoryRoutes.js";
import reviewRoutes from './routes/reviewRoutes.js'; // Import your review routes
import cartRoutes from './routes/cartRoutes.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';


// Load environment variables
dotenv.config();

const app = express();                              

// Middleware
app.use(cors());                                    
app.use(bodyParser.json());                        
app.use(cookieParser());    
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); 

// Static folder to serve uploaded images
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));


// Routes
app.use('/api/inventory', inventoryRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
// app.use('/api/auth', authRoutes);



// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5002;

// Connect to database and start server
DBconnection()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server started and running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Failed to start server:', error);
        process.exit(1);
    }); 
