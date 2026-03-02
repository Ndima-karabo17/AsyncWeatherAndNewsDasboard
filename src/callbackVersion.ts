import https from 'https';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Callback Version
 * Demonstrates the traditional Node.js way of handling async operations
 * using callbacks — functions passed as arguments and called when data is ready.
 * Drawback: deeply nested callbacks can lead to "callback hell".
 */

// Generic HTTP GET helper using Node's built-in https module
// Accepts a URL and a callback that receives either an error or parsed JSON data
function get(url: string, callback: (error: Error | null, data?: any) => void) {
    https.get(url, res => {
        let data = '';

        // Collect data chunks as they stream in
        res.on('data', chunk => data += chunk);

        // Once all data is received, parse the JSON and pass it to the callback
        res.on('end', () => {
            try {
                const parsed = JSON.parse(data);
                callback(null, parsed); // null = no error
            } catch (err) {
                callback(err as Error); // pass parse error to callback
            }
        });
    }).on('error', error => callback(error)); // handle network errors
}

// Load API config from environment variables
const weatherApiKey = process.env.WEATHER_API_KEY;
const weatherCity = process.env.WEATHER_CITY;
const weatherBaseUrl = process.env.WEATHER_URL;

const newsApiKey = process.env.NEWS_API_KEY;
const newsCountry = process.env.NEWS_COUNTRY;
const newsBaseUrl = process.env.NEWS_URL;

// Validate env variables before making requests
if (!weatherApiKey || !weatherCity || !weatherBaseUrl || !newsApiKey || !newsCountry || !newsBaseUrl) {
    console.error('Missing environment variables. Check your .env file.');
    process.exit(1);
}

// Build full API URLs from env variables
const weatherUrl = `${weatherBaseUrl}?q=${weatherCity}&appid=${weatherApiKey}&units=metric`;
const newsUrl = `${newsBaseUrl}?country=${newsCountry}&apiKey=${newsApiKey}`;

// Fetch weather first, then fetch news inside the callback (sequential/nested)
get(weatherUrl, (weatherErr, weatherData) => {
    if (weatherErr) return console.error('Weather error:', weatherErr.message);

    console.log('Weather in Polokwane:', weatherData.main.temp, '°C');

    // Nested callback — only runs after weather is done (callback hell example)
    get(newsUrl, (newsErr, newsData) => {
        if (newsErr) return console.error('News error:', newsErr.message);

        console.log('Top 3 News Headlines:');
        newsData.articles.slice(0, 3).forEach((article: any, index: number) => {
            console.log(`${index + 1}. ${article.title}`);
        });
    });
});