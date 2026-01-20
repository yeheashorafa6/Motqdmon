const News = require("../models/news");

// Get News with Pagination, Filtering, and Sorting
// Query Params: page, limit, search, sort (date_asc, date_desc)
exports.getNews = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const sort = req.query.sort || "date_desc"; // Default sort by date descending

    const query = {};

    // Search Filter
    if (search) {
      // Check if search query is a valid date
      const searchDate = new Date(search);
      if (!isNaN(searchDate.getTime())) {
        // Clone date for start and end of day
        const startOfDay = new Date(searchDate);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(searchDate);
        endOfDay.setHours(23, 59, 59, 999);

        query.date = {
          $gte: startOfDay,
          $lte: endOfDay,
        };
      } else {
        // Existing Title Search
        query.title = { $regex: search, $options: "i" };
      }
    }

    // Sorting
    let sortOption = { date: -1 }; // Default desc
    if (sort === "date_asc") sortOption = { date: 1 };
    if (sort === "date_desc") sortOption = { date: -1 };

    const totalDocs = await News.countDocuments(query);
    const news = await News.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: news,
      pagination: {
        totalDocs,
        currentPage: page,
        totalPages: Math.ceil(totalDocs / limit),
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add Like to a News Item
exports.likeNews = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await News.findByIdAndUpdate(
      id,
      { $inc: { likes: 1 } },
      { new: true },
    );

    if (!news) {
      return res
        .status(404)
        .json({ success: false, message: "News not found" });
    }

    res.status(200).json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
