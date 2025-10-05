// server.js
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import 'dotenv/config';
import userRouter from './routes/userRoutes.js';
import connectCloudinary from './config/cloudinary.js';
import { stripeWebhooks } from './controller/orderController.js';
import { StreamClient } from '@stream-io/node-sdk';

const app = express();
const port = process.env.PORT || 4000;

// Ensure env vars
await connectDB();
await connectCloudinary();

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
];

// ✅ Enable CORS
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form-data
app.use(cookieParser());

// Test route
app.get('/', (req, res) => res.send('Hello World!'));

// Routes
app.use('/api/user', userRouter);

// Start server
app.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`));
