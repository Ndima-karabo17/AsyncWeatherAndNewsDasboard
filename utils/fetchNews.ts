import fetch from 'node-fetch';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * fetchNews utility
 * Fetches the latest news headlines for the configured country from NewsAPI.
 * API key, country, and base URL are loaded from environment variables.
 */
export async function fetchNews(): Promise<any> {
    const apiKey = process.env.NEWS_API_KEY;
    const country = process.env.NEWS_COUNTRY;
    const baseUrl = process.env.NEWS_URL;

    // Validate that all required env variables are set
    if (!apiKey || !country || !baseUrl) {
        throw new Error('Missing news environment variables. Check your .env file.');
    }

    // Build the full URL with query parameters
    const url = `${baseUrl}?country=${country}&apiKey=${apiKey}`;

    const response = await fetch(url);

    // Throw a descriptive error if the API request fails
    if (!response.ok) throw new Error(`News API error: ${response.statusText}`);

    // Parse and return the JSON body (contains articles array)
    return response.json();
}