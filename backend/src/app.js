import "dotenv/config";
import express from "express";
import globalRouter from "./routes/index.js";
import cors from "cors";

const app = express();

const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());

// Allowed frontend origins
const allowOrigins = [
  "http://localhost:3000",
  "https://isumi-mart.vercel.app",
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/api", globalRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error("API Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? "Internal server error. Please try again later."
        : err.message || "Something went wrong.",
  });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on 🚀 http://localhost:${PORT}`);
});