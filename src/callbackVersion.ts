import https from 'https';

function get(url: string, callback: (error: Error | null, data?: any) => void) {
    https.get(url, res => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const parsed = JSON.parse(data);
                callback(null, parsed);
            } catch (err) {
                callback(err as Error);
            }
        });
    }).on('error', error => callback(error));
}

const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=polokwane&appid=2af682340b186e44c1923720521ab60f&units=metric`;
const newsUrl = `https://newsapi.org/v2/top-headlines?country=za&apiKey=68105cb270cf40c9ab8d187aa8896758`;

get(weatherUrl, (weatherErr, weatherData) => {
    if (weatherErr) return console.error('Weather error:', weatherErr.message);
    console.log('Weather:', weatherData.main.temp, '°C');

    get(newsUrl, (newsErr, newsData) => {
        if (newsErr) return console.error('News error:', newsErr.message);
        console.log('Top 3 News Headlines:');
        newsData.articles.slice(0, 3).forEach((article: any, index: number) => {
            console.log(`${index + 1}. ${article.title}`);
        });
    });
});
