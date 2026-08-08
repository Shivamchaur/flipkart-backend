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

const app = express();

const allowedOrigins = [
    "https://flipkart-frontend-mu.vercel.app",
    "https://localhost:5173"
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));



app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))
app.use(helmet({
}))

const PORT = process.env.PORT || 8080

app.use('/api/auth', authRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.get("/", (req, res) => {
    res.json({ message: "Flipkart API is running" });
});

// Connect to database on startup
connectDB();

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log('server is running ', PORT)
    })
}

export default app;

