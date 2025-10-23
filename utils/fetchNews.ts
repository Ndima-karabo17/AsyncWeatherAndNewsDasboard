import fetch from 'node-fetch';

export async function fetchNews(): Promise<any> {
    const url = `https://newsapi.org/v2/top-headlines?country=za&apiKey=68105cb270cf40c9ab8d187aa8896758`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`News API error: ${response.statusText}`);
    return response.json();
}
