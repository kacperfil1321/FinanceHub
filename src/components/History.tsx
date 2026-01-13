import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchCurrencyHistory } from '../services/nbpService';
import type { HistoryPoint } from '../types';

const History: React.FC = () => {
    const [historyData, setHistoryData] = useState<HistoryPoint[]>([]);
    const [currency, setCurrency] = useState<string>('USD');
    const [days, setDays] = useState<number>(30);
    const [loading, setLoading] = useState<boolean>(false);

    // List of popular currencies to check history for
    const currencies = ['USD', 'EUR', 'GBP', 'CHF', 'JPY', 'AUD', 'CAD', 'UAH', 'NOK', 'SEK'];

    useEffect(() => {
        const loadHistory = async () => {
            setLoading(true);
            const data = await fetchCurrencyHistory(currency, days);
            setHistoryData(data);
            setLoading(false);
        };
        loadHistory();
    }, [currency, days]);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h2 style={{ margin: 0 }}>Historia Kursów</h2>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            style={{
                                padding: '0.5rem',
                                borderRadius: '6px',
                                background: '#1e293b',
                                color: 'white',
                                border: '1px solid #334155'
                            }}
                        >
                            {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>

                        <select
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                            style={{
                                padding: '0.5rem',
                                borderRadius: '6px',
                                background: '#1e293b',
                                color: 'white',
                                border: '1px solid #334155'
                            }}
                        >
                            <option value={7}>Tydzień</option>
                            <option value={30}>Miesiąc</option>
                            <option value={90}>Kwartał</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                        Ładowanie danych...
                    </div>
                ) : (
                    <div style={{ height: '400px', width: '100%' }}>
                        <ResponsiveContainer>
                            <LineChart data={historyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis
                                    dataKey="date"
                                    stroke="#94a3b8"
                                    tickFormatter={(val) => new Date(val).toLocaleDateString()}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    domain={['auto', 'auto']} // Auto scale to show variance
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                                    formatter={(value: any) => [value ? Number(value).toFixed(4) : '', 'Kurs']}
                                    labelFormatter={(label) => new Date(label).toLocaleDateString()}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="var(--accent-color)"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={{ r: 8 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;
