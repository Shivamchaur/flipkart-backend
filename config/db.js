import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

let cachedConnection = null;

const connectDB = async () => {
    if (cachedConnection) {
        console.log('Using cached database connection');
        return cachedConnection;
    }
    try { 
        const uri = process.env.MONGODB_URI || "mongodb+srv://shivamchaurasiya7021_db_user:shivam1234@binkeyit.bfq9kua.mongodb.net/";
        console.log('Connecting to database...');
        cachedConnection = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000 // fail early if IP is blocked
        });
        console.log('Connected to database successfully');
        return cachedConnection;
    } catch (error) {
        console.log('mongodb connection error:', error.message);
        throw error;
    }
};

export default connectDB
