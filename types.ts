
export interface Stock {
  id: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  capital: string;
  eps: number[];
  topHolders: { name: string; percentage: number }[];
}

export interface PortfolioItem {
  id: string;
  stockId: string;
  stockName: string;
  buyPrice: number;
  buyDate: string;
  quantity: number;
  currentPrice: number;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  url: string;
}

export interface ChartData {
  date: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
  ma5: number;
  ma10: number;
  ma30: number;
}

export interface FinancialData {
  date: string;
  revenue: number;
  revenueGrowth: number;
  eps: number;
  margin: number;
}

export interface ChipData {
  date: string;
  foreign: number;
  trust: number;
  dealer: number;
  marginBalance: number;
  shortBalance: number;
  instRatio: number;
  retailRatio: number;
}
