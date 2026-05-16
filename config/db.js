import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

 const connectDB=async ()=>{
    try { 
        const uri = process.env.MONGODB_URI || "mongodb+srv://shivamchaurasiya7021_db_user:shivam1234@binkeyit.bfq9kua.mongodb.net/";
        await mongoose.connect(uri);
        console.log('connect to database ')
        
    } catch (error) {
        console.log('mongodb connection error', error)
    }
}

export default connectDB
