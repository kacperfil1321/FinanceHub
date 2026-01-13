import React, { useEffect, useState } from 'react';
import { fetchNews } from '../services/newsService';
import type { NewsItem } from '../types';
import { ExternalLink } from 'lucide-react';

const News: React.FC = () => {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const loadNews = async () => {
            const data = await fetchNews();
            setNews(data);
            setLoading(false);
        };
        loadNews();
    }, []);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Wiadomości Finansowe</h1>

            {loading ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Ładowanie wiadomości...</div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {news.map((item, index) => (
                        <a
                            key={index}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-card"
                            style={{
                                display: 'block',
                                padding: '1.5rem',
                                textDecoration: 'none',
                                color: 'inherit',
                                transition: 'transform 0.2s'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>{item.title}</h3>
                                <ExternalLink size={16} color="var(--accent-color)" />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                <span>{item.source}</span>
                                <span>{item.pubDate}</span>
                            </div>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};

export default News;
