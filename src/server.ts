import http from 'http';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

// Load environment variables from .env file
dotenv.config();

/**
 * Server
 * A simple HTTP server that exposes weather and news data as REST endpoints.
 * All API keys and URLs are loaded from .env — never hardcoded.
 *
 * Available endpoints:
 * GET /weather        → current weather for configured city
 * GET /news           → top headlines for configured country
 * GET /all            → weather and news fetched concurrently (Promise.all)
 */

// --- Helper: fetch weather from OpenWeatherMap ---
async function fetchWeather(): Promise<any> {
    const apiKey = process.env.WEATHER_API_KEY;
    const city = process.env.WEATHER_CITY;
    const baseUrl = process.env.WEATHER_URL;

    if (!apiKey || !city || !baseUrl) {
        throw new Error('Missing weather environment variables. Check your .env file.');
    }

    const url = `${baseUrl}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Weather API error: ${response.statusText}`);
    return response.json();
}

// --- Helper: fetch news from NewsAPI ---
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

// --- Helper: send JSON response ---
function sendJSON(res: http.ServerResponse, statusCode: number, data: any) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

// --- Create HTTP server ---
const server = http.createServer(async (req, res) => {
    const { method, url } = req;

    // Only allow GET requests
    if (method !== 'GET') {
        return sendJSON(res, 405, { message: 'Method not allowed' });
    }

    // GET /weather → returns current weather data
    if (url === '/weather') {
        try {
            const weather = await fetchWeather();
            return sendJSON(res, 200, {
                city: weather.name,
                temperature: weather.main.temp,
                feels_like: weather.main.feels_like,
                description: weather.weather[0].description,
                humidity: weather.main.humidity,
            });
        } catch (error: any) {
            return sendJSON(res, 500, { message: error.message });
        }
    }

    // GET /news → returns top 5 news headlines
    if (url === '/news') {
        try {
            const news = await fetchNews();
            const articles = news.articles.slice(0, 5).map((a: any) => ({
                title: a.title,
                source: a.source.name,
                url: a.url,
                publishedAt: a.publishedAt,
            }));
            return sendJSON(res, 200, { articles });
        } catch (error: any) {
            return sendJSON(res, 500, { message: error.message });
        }
    }

    // GET /all → fetches weather and news concurrently using Promise.all
    if (url === '/all') {
        try {
            const [weather, news] = await Promise.all([fetchWeather(), fetchNews()]);
            return sendJSON(res, 200, {
                weather: {
                    city: weather.name,
                    temperature: weather.main.temp,
                    description: weather.weather[0].description,
                },
                news: news.articles.slice(0, 5).map((a: any) => ({
                    title: a.title,
                    source: a.source.name,
                })),
            });
        } catch (error: any) {
            return sendJSON(res, 500, { message: error.message });
        }
    }

    // Default route
    sendJSON(res, 200, {
        message: 'Async Patterns API is running',
        endpoints: {
            weather: 'GET /weather',
            news: 'GET /news',
            all: 'GET /all',
        },
    });
});

const PORT = Number(process.env.PORT) || 5000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});