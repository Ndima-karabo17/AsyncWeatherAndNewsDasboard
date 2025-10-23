

function fetchWeather(): Promise<any> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=polokwane&appid=2af682340b186e44c1923720521ab60f&units=metric`;
    return fetch(url).then(res => res.json());
}

function fetchNews(): Promise<any> {
    const url = `https://newsapi.org/v2/top-headlines?country=za&apiKey=68105cb270cf40c9ab8d187aa8896758`;
    return fetch(url).then(res => res.json());
}

fetchWeather()
    .then(weather => {
        console.log('Weather:', weather.main.temp, '°C');
        return fetchNews();
    })
    .then(news => {
        console.log('Top 3 News Headlines:');
        news.articles.slice(0, 3).forEach((article: any, index: number) => {
            console.log(`${index + 1}. ${article.title}`);
        });
    })
    .catch(err => console.error('Error:', err.message));


Promise.all([fetchWeather(), fetchNews()])
    .then(([weather, news]) => {
        console.log('\n[Promise.all]');
        console.log('Weather:', weather.main.temp, '°C');
        console.log('News:', news.articles.slice(0, 3).map((n: any) => n.title));
    });

Promise.race([fetchWeather(), fetchNews()])
    .then(result => {
        console.log('\n[Promise.race]');
        console.log('Fastest response:', result);
    });
