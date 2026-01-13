import type { StockRate } from '../types';

// Mock data as real stock APIs usually require specific API keys (e.g. Alpha Vantage, Finnhub).
// Simulating realistic prices for 8 popular stocks.
const MOCK_STOCKS: StockRate[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 259.35, currency: 'USD' },
    { symbol: 'MSFT', name: 'Microsoft', price: 470.67, currency: 'USD' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 335.04, currency: 'USD' },
    { symbol: 'AMZN', name: 'Amazon', price: 242.10, currency: 'USD' },
    { symbol: 'TSLA', name: 'Tesla', price: 447.43, currency: 'USD' },
    { symbol: 'NVDA', name: 'NVIDIA', price: 184.93, currency: 'USD' },
    { symbol: 'META', name: 'Meta Platforms', price: 628.61, currency: 'USD' },
    { symbol: 'NFLX', name: 'Netflix', price: 89.37, currency: 'USD' }
];

export const fetchStockRates = async (): Promise<StockRate[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Slight random fluctuation to make it look "live"
    return MOCK_STOCKS.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() * 2 - 1),
        change: Math.random() * 2 - 1
    }));
};
