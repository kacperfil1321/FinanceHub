import type { NewsItem } from '../types';

// Using a CORS proxy + simple RSS parser logic or fetching from a public JSON news API if available.
// Since we installed 'rss-parser' but using it in browser often hits CORS, 
// we'll try to fetch from a friendly Crypto/Finance news API or fallback to mock.
// 'min-api.cryptocompare.com' has news.

export const fetchNews = async (): Promise<NewsItem[]> => {
    try {
        const response = await fetch('https://min-api.cryptocompare.com/data/v2/news/?lang=EN');
        const data = await response.json();

        if (data.Data && Array.isArray(data.Data)) {
            return data.Data.slice(0, 10).map((item: any) => ({
                title: item.title,
                link: item.url,
                pubDate: new Date(item.published_on * 1000).toLocaleDateString(),
                source: item.source_info.name
            }));
        }
        return [];
    } catch (error) {
        console.error('Error fetching news:', error);
        // Fallback mock news
        return [
            { title: 'Market Rally Continues as Inflation Cools', link: '#', pubDate: new Date().toLocaleDateString(), source: 'FinanceHub' },
            { title: 'Gold Prices Hit All-Time High', link: '#', pubDate: new Date().toLocaleDateString(), source: 'FinanceHub' },
            { title: 'Tech Stocks Surge on AI Optimism', link: '#', pubDate: new Date().toLocaleDateString(), source: 'FinanceHub' }
        ];
    }
};
