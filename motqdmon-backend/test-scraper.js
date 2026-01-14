require("dotenv").config();
const mongoose = require("mongoose");
const { scrapeNews } = require("./services/scraper");

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected for Test");
        
        await scrapeNews();
        
        console.log("Scrape finished. Exiting...");
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
