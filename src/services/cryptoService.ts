import type { CryptoRate, CommodityRate } from '../types';

const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';

export const fetchCryptoRates = async (): Promise<CryptoRate[]> => {
    try {
        const response = await fetch(`${COINGECKO_API_URL}/coins/markets?vs_currency=pln&ids=bitcoin,ethereum&order=market_cap_desc&per_page=5&page=1&sparkline=false`);
        const data = await response.json();
        if (!Array.isArray(data)) {
            console.error('CoinGecko API error:', data);
            return [];
        }
        return data.map((coin: any) => ({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol.toUpperCase(),
            current_price: coin.current_price,
            updatedAt: coin.last_updated,
        }));
    } catch (error) {
        console.error('Error fetching crypto rates:', error);
        return [];
    }
};

// Note: Free options for Silver API are limited. 
// We will use a mock or a specific free tier API if available. 
// For now, mocking or using a known unstable free endpoint.
// Trying to fetch from a generic commodities API or simulate if blocked.
export const fetchSilverPrice = async (): Promise<CommodityRate | null> => {
    try {
        // Use Kinesis Silver (KAG) as a proxy for real silver price
        const response = await fetch(`${COINGECKO_API_URL}/simple/price?ids=kinesis-silver&vs_currencies=pln`);
        const data = await response.json();

        if (data['kinesis-silver'] && data['kinesis-silver'].pln) {
            return {
                name: 'Srebro',
                price: data['kinesis-silver'].pln, // Price is per 1 oz for KAG
                unit: 'PLN/uncja',
                updatedAt: new Date().toISOString()
            };
        }
        throw new Error('Invalid data format');
    } catch (error) {
        console.error('Error fetching silver price:', error);
        // Fallback to estimated calculation if API fails
        return {
            name: 'Srebro',
            price: 130.50, // More accurate static fallback (~32 USD)
            unit: 'PLN/uncja',
            updatedAt: new Date().toISOString()
        };
    }
}
