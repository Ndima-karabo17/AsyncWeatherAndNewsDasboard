import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Promise Version
 * Demonstrates async operations using Promises — a cleaner alternative to callbacks.
 * Promises represent a value that will be available in the future (resolved or rejected).
 * Also demonstrates Promise.all() and Promise.race() for concurrent requests.
 */

// Returns a Promise that resolves with weather data for the configured city
function fetchWeather(): Promise<any> {
    const apiKey = process.env.WEATHER_API_KEY;
    const city = process.env.WEATHER_CITY;
    const baseUrl = process.env.WEATHER_URL;

    if (!apiKey || !city || !baseUrl) {
        return Promise.reject(new Error('Missing weather environment variables. Check your .env file.'));
    }

    // Build URL from env variables and fetch; .then() chains handle each step
    const url = `${baseUrl}?q=${city}&appid=${apiKey}&units=metric`;
    return fetch(url).then(res => res.json());
}

// Returns a Promise that resolves with top news headlines for the configured country
function fetchNews(): Promise<any> {
    const apiKey = process.env.NEWS_API_KEY;
    const country = process.env.NEWS_COUNTRY;
    const baseUrl = process.env.NEWS_URL;

    if (!apiKey || !country || !baseUrl) {
        return Promise.reject(new Error('Missing news environment variables. Check your .env file.'));
    }

    const url = `${baseUrl}?country=${country}&apiKey=${apiKey}`;
    return fetch(url).then(res => res.json());
}

// --- Sequential with .then() chaining ---
// Fetch weather first, then fetch news after weather resolves
fetchWeather()
    .then(weather => {
        console.log('Weather in Polokwane:', weather.main.temp, '°C');
        return fetchNews(); // return next promise to chain it
    })
    .then(news => {
        console.log('Top 3 News Headlines:');
        news.articles.slice(0, 3).forEach((article: any, index: number) => {
            console.log(`${index + 1}. ${article.title}`);
        });
    })
    .catch(err => console.error('Error:', err.message)); // single catch handles any error in the chain


// --- Promise.all() ---
// Runs both requests concurrently and waits for ALL to resolve
// Faster than sequential since both requests run at the same time
Promise.all([fetchWeather(), fetchNews()])
    .then(([weather, news]) => {
        console.log('\n[Promise.all] — Both resolved:');
        console.log('Weather:', weather.main.temp, '°C');
        console.log('News:', news.articles.slice(0, 3).map((n: any) => n.title));
    });


// --- Promise.race() ---
// Runs both requests concurrently and resolves as soon as the FIRST one settles
// Useful for timeouts or getting the fastest available response
Promise.race([fetchWeather(), fetchNews()])
    .then(result => {
        console.log('\n[Promise.race] — Fastest response:');
        console.log(result);
    });