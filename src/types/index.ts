export interface CurrencyRate {
  code: string;
  name: string;
  rate: number;
}

export interface CommodityRate {
  name: string;
  price: number;
  unit: string;
  updatedAt: string;
}

export interface CryptoRate {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  updatedAt: string;
}

export interface HistoryPoint {
  date: string;
  value: number;
}

export interface StockRate {
  symbol: string;
  name: string;
  price: number;
  change?: number;
  currency: string;
}

export interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
}
