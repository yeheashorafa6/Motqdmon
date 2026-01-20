require("dotenv").config();
const express = require("express");
const cors = require("cors");
const newsRoutes = require("./routes/news.routes");
const connectDB = require("./config/db");
const { scrapeNews } = require("./services/scraper");

// Security & Performance Middleware
const compression = require("compression");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");

const app = express();

// Middlewares
app.use(cors()); // In production, configure origin: 'frontend-domain'
app.use(express.json());
app.use(helmet()); // Secure HTTP Headers
app.use(compression()); // Compress responses
app.use(mongoSanitize()); // Prevent NoSQL Injection

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: "Too many requests from this IP, please try again later.",
});
app.use("/api", limiter);

// Connect MongoDB
connectDB();

// Routes
app.use("/api", newsRoutes);

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Start scraping on server start (non-blocking)
  scrapeNews();
});
