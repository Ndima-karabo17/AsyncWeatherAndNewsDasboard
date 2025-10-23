import fetch from 'node-fetch';
export async function fetchWeather() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=polokwane&appid=2af682340b186e44c1923720521ab60f&units=metric`;
    const response = await fetch(url);
    if (!response.ok)
        throw new Error(`Weather API error: ${response.statusText}`);
    return response.json();
}
//# sourceMappingURL=fetchWeather.js.map