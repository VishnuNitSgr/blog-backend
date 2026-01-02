import express from 'express';
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import dotenv from 'dotenv';
dotenv.config();
const app = express();
connectDB();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use("/api/posts", postRoutes);
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
