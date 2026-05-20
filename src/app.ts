import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import snippetRoutes from "./routes/snippet.routes";

import { logger } from "./middleware/logger.middleware";
import { errorHandler } from "./middleware/errorHandler.middleware";

const app = express();

// Built-in middlewares
app.use(cors());
app.use(express.json());

// Custom middlewares
app.use(logger);

// Routes
app.use("/api/snippets", snippetRoutes);

// Health check route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "DevSnippet API is running",
  });
});

// Global error handler
app.use(errorHandler);

export default app;
