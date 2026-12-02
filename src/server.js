import express from 'express'
import cookieParser from 'cookie-parser';
import dns from "node:dns";
import cors from 'cors'
import helmet from 'helmet';
import dotenv from 'dotenv'
import { rateLimit } from 'express-rate-limit'
import connectDB from './configs/db.js';
import uploadRoute from './routes/upload.route.js'
import categoryRoute from './routes/category.route.js'
import authRoute from './routes/auth.route.js'
import postRoute from './routes/post.route.js'
import { protect, } from './middlewares/auth.middleware.js';
dotenv.config()
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const app = express()
const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        error: 'To many request from this IP, please try again after 5 minutes'
    }
})

app.use(limiter)

app.use(express.json())
app.use(cookieParser())
app.use(helmet({
    crossOriginResourcePolicy: false
}))

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Set-Cookie", "Authorization"]
}))
connectDB()

app.use('/api/uploads', protect, uploadRoute)
app.use('/api/categories', protect, categoryRoute)
app.use('/api/posts', protect, postRoute)
app.use('/api/auth', authRoute)

const port = process.env.PORT
app.listen(port, () => {
    console.log(`server http://localhost:${port} running `)
})
