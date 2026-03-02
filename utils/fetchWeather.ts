import fetch from 'node-fetch';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * fetchWeather utility
 * Fetches current weather data for the configured city from OpenWeatherMap API.
 * API key, city, and base URL are loaded from environment variables.
 */
export async function fetchWeather(): Promise<any> {
    const apiKey = process.env.WEATHER_API_KEY;
    const city = process.env.WEATHER_CITY;
    const baseUrl = process.env.WEATHER_URL;

    // Validate that all required env variables are set
    if (!apiKey || !city || !baseUrl) {
        throw new Error('Missing weather environment variables. Check your .env file.');
    }

    // Build the full URL with query parameters
    const url = `${baseUrl}?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    // Throw a descriptive error if the API request fails
    if (!response.ok) throw new Error(`Weather API error: ${response.statusText}`);

    // Parse and return the JSON body (contains main.temp, weather, etc.)
    return response.json();
}