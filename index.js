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

app.use(cors())

app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))
app.use(helmet({
    crossOriginResourcePolicy:false
}))

const PORT= process.env.PORT || 8080

// Ensure database is connected before handling any API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        res.status(500).json({ error: "Database connection failed: " + err.message });
    }
});

app.use('/api/auth',authRouter);
app.use("/api/products",productRouter);
app.use("/api/orders", orderRouter);

app.get("/", (req, res) => {
    res.json({ message: "Flipkart API is running" });
});

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(PORT,()=>{
        console.log('server is running ',PORT)
    })
}

export default app;

