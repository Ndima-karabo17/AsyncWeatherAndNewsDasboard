import fetch from 'node-fetch';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Async/Await Version
 * The most modern and readable way to handle async operations in TypeScript.
 * async/await is syntactic sugar over Promises — it makes async code look synchronous.
 * Also demonstrates Promise.all() and Promise.race() using await.
 *
 * API keys and URLs are loaded from .env via dotenv.
 */

// Fetches current weather data for the configured city
async function fetchWeather(): Promise<any> {
    const apiKey = process.env.WEATHER_API_KEY;
    const city = process.env.WEATHER_CITY;
    const baseUrl = process.env.WEATHER_URL;

    if (!apiKey || !city || !baseUrl) {
        throw new Error('Missing weather environment variables. Check your .env file.');
    }

    // Build URL from env variables
    const url = `${baseUrl}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Weather API error: ${response.statusText}`);
    return response.json();
}

// Fetches top news headlines for the configured country
async function fetchNews(): Promise<any> {
    const apiKey = process.env.NEWS_API_KEY;
    const country = process.env.NEWS_COUNTRY;
    const baseUrl = process.env.NEWS_URL;

    if (!apiKey || !country || !baseUrl) {
        throw new Error('Missing news environment variables. Check your .env file.');
    }

    const url = `${baseUrl}?country=${country}&apiKey=${apiKey}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`News API error: ${response.statusText}`);
    return response.json();
}

async function main() {
    try {
        // --- Sequential requests using await ---
        // Each line waits for the previous one to finish before continuing
        const weather = await fetchWeather();
        const news = await fetchNews();

        console.log('Weather in Polokwane:', weather.main.temp, '°C');

        // Display only the first 3 headlines
        console.log('Top 3 News Headlines:');
        news.articles.slice(0, 3).forEach((article: any, index: number) => {
            console.log(`${index + 1}. ${article.title}`);
        });

        // --- Promise.all() with await ---
        // Both requests run concurrently; await pauses until both resolve
        // More efficient than sequential when results are independent
        const [weatherAll, newsAll] = await Promise.all([fetchWeather(), fetchNews()]);
        console.log('\n[Promise.all] — Both resolved:');
        console.log('Weather:', weatherAll.main.temp, '°C');
        console.log('News:', newsAll.articles.slice(0, 3).map((a: any) => a.title));

        // --- Promise.race() with await ---
        // Resolves as soon as the fastest request completes
        const first = await Promise.race([fetchWeather(), fetchNews()]);
        console.log('\n[Promise.race] — Fastest response:');
        console.log(first);

    } catch (error: any) {
        // Catches any error from any await above — much cleaner than nested callbacks
        console.error('Error:', error.message);
    }
}

// Entry point — kick off the async function
main();