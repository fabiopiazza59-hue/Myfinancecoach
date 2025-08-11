export type AssetType = 'Stock' | 'Crypto';

export interface Asset {
  symbol: string; // Ex: AAPL, BTC
  name: string;   // Ex: Apple Inc., Bitcoin
  type: AssetType;
  id?: string; // Pour l'API CoinGecko (ex: 'bitcoin')
}

export type Signal = 'BUY' | 'SELL';

export interface Opportunity {
  asset: Asset;
  signal: Signal;
  score: number;
  reason: string;
  price: number;
}