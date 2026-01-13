import type { CurrencyRate, CommodityRate, HistoryPoint } from '../types';

const NBP_API_URL = 'https://api.nbp.pl/api';

export const fetchCurrencies = async (): Promise<CurrencyRate[]> => {
    try {
        const response = await fetch(`${NBP_API_URL}/exchangerates/tables/A/?format=json`);
        const data = await response.json();
        return data[0].rates.map((rate: any) => {
            let name = rate.currency;
            if (name === 'jen (Japonia)') name = 'jen japoński';
            if (name === 'hrywna (Ukraina)') name = 'hrywna ukraińska';
            // General cleanup for others if needed, though user specifically asked for these
            return {
                code: rate.code,
                name: name,
                rate: rate.mid,
            };
        });
    } catch (error) {
        console.error('Error fetching currencies:', error);
        return [];
    }
};

export const fetchGoldPrice = async (): Promise<CommodityRate | null> => {
    try {
        const response = await fetch(`${NBP_API_URL}/cenyzlota/?format=json`);
        const data = await response.json();
        return {
            name: 'Złoto',
            price: data[0].cena * 31.1034768, // Convert 1g price to 1oz
            unit: 'PLN/uncja',
            updatedAt: new Date().toISOString(),
        };
    } catch (error) {
        console.error('Error fetching gold price:', error);
        return null;
    }
};

export const fetchCurrencyHistory = async (code: string, days: number = 30): Promise<HistoryPoint[]> => {
    try {
        const response = await fetch(`${NBP_API_URL}/exchangerates/rates/A/${code}/last/${days}/?format=json`);
        const data = await response.json();
        return data.rates.map((rate: any) => ({
            date: rate.effectiveDate,
            value: rate.mid
        }));
    } catch (error) {
        console.error(`Error fetching history for ${code}:`, error);
        return [];
    }
}
