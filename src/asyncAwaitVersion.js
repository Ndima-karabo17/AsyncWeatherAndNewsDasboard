import { fetchNews } from "../utils/fetchNews.js";
import { fetchWeather } from "../utils/fetchWeather.js";
async function main() {
    try {
        const weather = await fetchWeather();
        const news = await fetchNews();
        console.log('Weather in Polokwane:', weather.main.temp, '°C');
        console.log('Top 3 News Headlines:');
        news.articles.slice(0, 3).forEach((article, index) => {
            console.log(`${index + 1}. ${article.title}`);
        });
        const [weatherAll, newsAll] = await Promise.all([fetchWeather(), fetchNews()]);
        console.log('\n[Promise.all]');
        console.log('Weather:', weatherAll.main.temp, '°C');
        console.log('News:', newsAll.articles.slice(0, 3).map((a) => a.title));
        const first = await Promise.race([fetchWeather(), fetchNews()]);
        console.log('\n[Promise.race]');
        console.log('Fastest Response:', first);
    }
    catch (err) {
        console.error('Error:', err.message);
    }
}
main();
//# sourceMappingURL=asyncAwaitVersion.js.map