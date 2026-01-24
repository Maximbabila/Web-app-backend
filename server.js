import express from "express";
import dotenv from "dotenv";
import taskRoutes from "./Routes/taskRoutes.js";
import connectDB from "./config/db.js"
import cors from "cors";

dotenv.config();
connectDB();

const app = express()

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://web-app-dev-frontend.vercel.app"
  ],
  credentials: true
}));