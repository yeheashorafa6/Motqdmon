const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true, // Prevent duplicates
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      index: true, // Optimized for sorting/filtering
    },
    url: {
      type: String,
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("News", newsSchema);
