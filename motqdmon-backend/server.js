require("dotenv").config();
const express = require("express");
const cors = require("cors");
const newsRoutes = require("./routes/news.routes");
const connectDB = require("./config/db");
const { scrapeNews } = require("./services/scraper");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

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
