const axios = require("axios");
const cheerio = require("cheerio");
const News = require("../models/news");

const SCRAPE_URL = "https://www.motqdmon.com/search/label/%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A7%D8%AA"; // Motqdmon "Aid" Label

const scrapeNews = async () => {
    console.log("Starting scrape job...");
    try {
        let pagesToScrape = 10;
        let scrapedCount = 0;

        for (let i = 1; i <= pagesToScrape; i++) {
            const url = `${SCRAPE_URL}?updated-max=2024-01-01T00:00:00-08:00&max-results=20&start=${(i - 1) * 20}&by-date=false`; // Approx pagination logic or just simple parameter based if valid
            // Notes: Blogspot pagination often uses `updated-max` tokens. 
            // Simple page parameters might not work on standard Blogspot templates. 
            // Let's try standard request first and see what pagination links look like, 
            // BUT for simplicity in this MVP, let's assume we can follow "Older Posts" links or just scrape the first page for now and I will refine pagination logic after a test run.
            
            // Actually, best approach for Blogspot is following 'next' selector.
        }

        // Re-strategy: Recursive scraping or simple loop following 'Next' button.
        await scrapePage(SCRAPE_URL, 1);
        
    } catch (error) {
        console.error("Scraping failed:", error.message);
    }
};

const scrapePage = async (url, pageCount) => {
    if (pageCount > 10) return;

    try {
        console.log(`Scraping page ${pageCount}: ${url}`);
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);

        // Select news items - This selector needs to be accurate to the target site. 
        // Based on typical Motqdmon/Blogspot structure:
        // Titles often: .post-title, .entry-title
        // Dates: .timestamp-link, .published
        
        // As I cannot see the DOM, I will use generic "post" selectors common in Blogspot themes, 
        // and logging to verify. User said "read titles and dates".
        
        const posts = $(".blog-posts .date-outer"); // Common blogspot structure

        const promises = [];

        $(".post").each((index, element) => {
            const title = $(element).find(".post-title a").text().trim();
            const link = $(element).find(".post-title a").attr("href");
            const dateStr = $(element).find(".published").attr("title"); // or text()

            if (title && link) {
                // Parse Date - Blogspot dates can be tricky.
                const date = dateStr ? new Date(dateStr) : new Date();

                const newsItem = {
                    title,
                    url: link,
                    date
                };

                promises.push(
                    News.updateOne(
                        { title: newsItem.title }, 
                        { $setOnInsert: newsItem }, 
                        { upsert: true }
                    )
                );
            }
        });

        await Promise.all(promises);
        console.log(`Page ${pageCount} processed.`);

        // Find next page link
        const nextPage = $("a.blog-pager-older-link").attr("href");
        if (nextPage) {
            await scrapePage(nextPage, pageCount + 1);
        } else {
            console.log("No next page found.");
        }

    } catch (err) {
        console.error(`Error scraping page ${pageCount}:`, err.message);
    }
};

module.exports = { scrapeNews };
