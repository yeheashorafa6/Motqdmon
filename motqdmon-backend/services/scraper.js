const axios = require("axios");
const cheerio = require("cheerio");
const News = require("../models/news");

const SCRAPE_URL =
  "https://www.motadmon.com/search/label/%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A7%D8%AA"; // Motadmon "Aid" Label

const scrapeNews = async () => {
  console.log("Starting scrape job...");
  try {
    // Start scraping from page 1
    console.log(`Debug: Scrape URL is ${SCRAPE_URL}`);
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

        console.log(
          `Debug: Found article: "${title}" | Raw Date: "${dateStr}" | Parsed Date: ${date}`,
        );

        const newsItem = {
          title,
          url: link,
          date,
        };

        promises.push(
          News.updateOne(
            { title: newsItem.title },
            { $setOnInsert: newsItem },
            { upsert: true },
          ),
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
