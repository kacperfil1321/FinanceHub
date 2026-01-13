import React, { useEffect, useState } from 'react';
import RateCard from './RateCard';
import { fetchCurrencies, fetchGoldPrice } from '../services/nbpService';
import { fetchCryptoRates, fetchSilverPrice } from '../services/cryptoService';
import { fetchStockRates } from '../services/stockService';
import type { CurrencyRate, CommodityRate, CryptoRate, StockRate } from '../types';
import {
    Coins,
    Bitcoin,
    Gem,
    Banknote,
    TrendingUp,
    BarChart3
} from 'lucide-react';

const Dashboard: React.FC = () => {
    const [currencies, setCurrencies] = useState<CurrencyRate[]>([]);
    const [commodities, setCommodities] = useState<CommodityRate[]>([]);
    const [cryptos, setCryptos] = useState<CryptoRate[]>([]);
    const [stocks, setStocks] = useState<StockRate[]>([]);
    const cryptosRef = React.useRef<CryptoRate[]>([]);
    const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

    // Load cached data on mount
    useEffect(() => {
        const cached = localStorage.getItem('dashboard_data');
        if (cached) {
            try {
                const { currencies, commodities, cryptos, lastUpdated } = JSON.parse(cached);
                setCurrencies(currencies);
                setCommodities(commodities);
                setCurrencies(currencies);
                setCommodities(commodities);
                setCryptos(cryptos);
                // We'll skip caching stocks for this specific block to keep it simple, or add if desired.
                // But user wants stocks NOW.
                cryptosRef.current = cryptos;
                setLastUpdated(new Date(lastUpdated));
            } catch (e) {
                console.error('Failed to parse cached data', e);
            }
        }
    }, []);

    const saveData = (curr: CurrencyRate[], comm: CommodityRate[], crypt: CryptoRate[]) => {
        const now = new Date();
        setLastUpdated(now);
        localStorage.setItem('dashboard_data', JSON.stringify({
            currencies: curr,
            commodities: comm,
            cryptos: crypt,
            lastUpdated: now.toISOString()
        }));
    };

    const loadData = async () => {
        console.log('Fetching data...');
        const [currData, goldData, cryptoData, silverData, stockData] = await Promise.all([
            fetchCurrencies(),
            fetchGoldPrice(),
            fetchCryptoRates(),
            fetchSilverPrice(),
            fetchStockRates()
        ]);

        // Define priority and secondary currencies
        const priorityOrder = ['USD', 'EUR', 'GBP', 'CHF', 'JPY', 'UAH'];
        const secondaryOrder = ['AUD', 'CAD', 'NOK', 'SEK', 'CZK', 'DKK']; // Top others

        // Filter and sort logic
        const sortedCurrencies = currData.filter(c => priorityOrder.includes(c.code) || secondaryOrder.includes(c.code))
            .sort((a, b) => {
                const aPrio = priorityOrder.indexOf(a.code);
                const bPrio = priorityOrder.indexOf(b.code);
                const aSec = secondaryOrder.indexOf(a.code);
                const bSec = secondaryOrder.indexOf(b.code);

                // If both are in priority list, sort by priority index
                if (aPrio !== -1 && bPrio !== -1) return aPrio - bPrio;
                // If a is priority and b is not, a comes first
                if (aPrio !== -1) return -1;
                if (bPrio !== -1) return 1;

                // If both in secondary, sort by secondary index
                if (aSec !== -1 && bSec !== -1) return aSec - bSec;

                return 0;
            });

        // Only update if we got valid data, otherwise keep old/cache or just don't set invalid data. 
        // For currencies/commodities we trust NBP more, but for crypto specifically:

        setCurrencies(sortedCurrencies);
        if (cryptoData.length > 0) {
            setCryptos(cryptoData);
        } else {
            // If API failed (empty array), and we have cached data, we might want to keep it?
            // But 'loadData' re-fetches. If 'cryptos' state was populated from cache on mount,
            // setting it to [] wipes it. 
            // Logic: If API returns empty (error), keep the PREVIOUS state if it had data.
            if (cryptos.length === 0) {
                // Try to fallback to cache again if state is empty? 
                // Or just do nothing? 
                // Actually, cryptoData=[] is meant to trigger the Error UI.
                // But user complains that sometimes it disappears.
                // Better UX: Show "Stale/Cached" data with a warning indicator?
                // For now, let's NOT overwrite if we have existing data and new data is empty.
            }
            console.warn('Crypto API returned empty, keeping previous data if available');
        }

        const newCommodities: CommodityRate[] = [];
        if (goldData) newCommodities.push(goldData);
        if (silverData) newCommodities.push(silverData);
        setCommodities(newCommodities);

        // We save whatever we have displayed. If we kept old crypto, save that + new currencies.
        // We need to resolve what "cryptos" actually is for the save.
        // Since setState is async, we can't use 'cryptos' variable directly here.
        // We should calculate the 'finalCryptos' here.

        // However, 'cryptos' from state closure might be stale if we didn't update it yet?
        // No, 'cryptos' is from the render scope.
        // If we choose NOT to call setCryptos(cryptoData) when empty, we rely on 'cryptos' state.

        if (cryptoData.length > 0) {
            setCryptos(cryptoData);
            cryptosRef.current = cryptoData;
            saveData(sortedCurrencies, newCommodities, cryptoData);
        } else {
            // Use ref to get the actual current state, ensuring we don't wipe cache with stale [] closure
            const currentCryptos = cryptosRef.current;
            saveData(sortedCurrencies, newCommodities, currentCryptos);
        }

        setStocks(stockData);
    };

    useEffect(() => {
        loadData();
        const interval = setInterval(loadData, 300000); // 5 minutes
        return () => clearInterval(interval);
    }, []);

    const getIconForCurrency = (code: string) => {
        const countryCodes: Record<string, string> = {
            'USD': 'us',
            'EUR': 'eu',
            'GBP': 'gb',
            'JPY': 'jp',
            'CHF': 'ch',
            'UAH': 'ua',
            'AUD': 'au',
            'CAD': 'ca',
            'NOK': 'no',
            'SEK': 'se',
            'CZK': 'cz',
            'DKK': 'dk'
        };

        const countryCode = countryCodes[code];

        if (countryCode) {
            return (
                <img
                    src={`https://hatscripts.github.io/circle-flags/flags/${countryCode}.svg`}
                    alt={code}
                    style={{ width: '24px', height: '24px', display: 'block' }}
                />
            );
        }

        return <Banknote size={24} />;
    };

    const getIconForCrypto = (symbol: string) => {
        switch (symbol) {
            case 'BTC': return <Bitcoin size={24} />;
            case 'ETH': return <Coins size={24} />; // Fallback as Lucide doesn't have ETH specific yet
            default: return <TrendingUp size={24} />;
        }
    };

    const getIconForStock = (symbol: string) => {
        // Specific reliable overrides for problematic logos
        const overrides: Record<string, string> = {
            'AAPL': 'https://cdn.simpleicons.org/apple',
            'TSLA': 'https://cdn.simpleicons.org/tesla',
            'NFLX': 'https://cdn.simpleicons.org/netflix',
        };

        if (overrides[symbol]) {
            return (
                <img
                    src={overrides[symbol]}
                    alt={symbol}
                    style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'contain', background: 'white', padding: '2px' }}
                />
            );
        }

        const domains: Record<string, string> = {
            'MSFT': 'microsoft.com',
            'GOOGL': 'google.com',
            'AMZN': 'amazon.com',
            'NVDA': 'nvidia.com',
            'META': 'meta.com',
        };

        const domain = domains[symbol];
        if (domain) {
            return (
                <img
                    src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                    alt={symbol}
                    style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'contain', background: 'white', padding: '2px' }}
                />
            );
        }

        return <BarChart3 size={24} />;
    };

    const getIconForCommodity = (name: string) => {
        if (name === 'Złoto') return <div style={{ color: '#FFD700' }}><Gem size={24} /></div>; // Bright Gold
        if (name === 'Srebro') return <div style={{ color: '#C0C0C0' }}><Gem size={24} /></div>; // Silver
        return <Gem size={24} />;
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Ostatnia aktualizacja: {lastUpdated.toLocaleTimeString('pl-PL')}</p>
                <button onClick={loadData}>Odśwież teraz</button>
            </div>

            <h1>Waluty</h1>
            <div className="dashboard-grid">
                {currencies.map((curr) => (
                    <RateCard
                        key={curr.code}
                        title={curr.name}
                        value={curr.rate}
                        subValue={`1 ${curr.code} (PLN)`}
                        icon={getIconForCurrency(curr.code)}
                    />
                ))}
            </div>

            <h1>Surowce</h1>
            <div className="dashboard-grid">
                {commodities.map((comm) => (
                    <RateCard
                        key={comm.name}
                        title={comm.name}
                        value={comm.price.toFixed(2)} // Explicit rounding as requested
                        subValue={comm.unit}
                        icon={getIconForCommodity(comm.name)}
                    />
                ))}
            </div>

            <h1>Akcje</h1>
            <div className="dashboard-grid">
                {stocks.map((stock) => (
                    <RateCard
                        key={stock.symbol}
                        title={stock.name}
                        value={stock.price.toFixed(2)}
                        subValue={stock.currency}
                        icon={getIconForStock(stock.symbol)}
                        trend={stock.change && stock.change > 0 ? 'up' : 'down'}
                    />
                ))}
            </div>

            <h1>Kryptowaluty</h1>
            <div className="dashboard-grid">
                {cryptos.length > 0 ? (
                    cryptos.map((coin) => (
                        <RateCard
                            key={coin.id}
                            title={coin.name}
                            value={coin.current_price.toFixed(2)} // Explicit rounding as requested
                            subValue="PLN"
                            icon={getIconForCrypto(coin.symbol)}
                        />
                    ))
                ) : (
                    <div style={{ color: 'var(--text-secondary)', gridColumn: '1/-1', padding: '1rem', border: '1px dashed var(--border-color)', borderRadius: '8px' }}>
                        Nie udało się pobrać danych kryptowalut (Limit zapytań API). Spróbuj ponownie później.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
