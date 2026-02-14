
export interface MarketPrice {
  crop: string;
  price: number;
  unit: string;
  change: number;
  trend: 'up' | 'down';
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  rainChance: number;
}
