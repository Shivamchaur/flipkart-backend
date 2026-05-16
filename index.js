import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import helmet, { crossOriginResourcePolicy } from 'helmet'
import connectDB from './config/db.js'
import authRouter from './routers/auth.router.js'
import productRouter from './routers/product.router.js'
import orderRouter from './routers/orderRouter.js'

dotenv.config()

const app=express();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173'

app.use(cors({
    origin: FRONTEND_URL,
    credentials:true,
}))

app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))
app.use(helmet({
    crossOriginResourcePolicy:false
}))

const PORT= process.env.PORT || 8080

app.use('/api/auth',authRouter);
app.use("/api/products",productRouter);
app.use("/api/orders", orderRouter);

let isconnected=false;

app.use("/",(req,res)=>{
    if(isconnected){
        res.status(200).json({message:"Flipkart API is running"});
    }else{
        res.status(500).json({message:"Flipkart API is not running"});
    }
})


if (process.env.NODE_ENV !== 'production' || process.env.VERCEL) {
    connectDB().then(()=>{
        isconnected=true;
        if (process.env.NODE_ENV !== 'production') {
            app.listen(PORT,()=>{
                console.log('server is running ',PORT)
            })
        }
    })
}

export default app;

