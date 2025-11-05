import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DBconnection = async () => {
    try {
        const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/MyDatabase";
        
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            // Disable transactions for standalone MongoDB
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        
        console.log("DB connection established");
        return true;
    } catch (error) {
        console.error('DB connection error:', error);
        throw error;
    }
};

export default DBconnection;

