
import { Stock, NewsItem, ChartData, FinancialData, ChipData } from './types';

export const MOCK_STOCKS: Record<string, Stock> = {
  "2330": {
    id: "2330",
    name: "台積電",
    price: 940,
    change: 5,
    changePercent: 0.53,
    marketCap: "24.3 兆",
    capital: "2,593 億",
    eps: [8.5, 9.2, 7.8, 8.4],
    topHolders: [
      { name: "行政院國家發展基金管理會", percentage: 6.38 },
      { name: "摩根大通託管信託基金投資專戶", percentage: 3.25 },
      { name: "花旗託管新加坡政府投資專戶", percentage: 2.11 }
    ]
  },
  "2317": {
    id: "2317",
    name: "鴻海",
    price: 185,
    change: -2,
    changePercent: -1.07,
    marketCap: "2.56 兆",
    capital: "1,386 億",
    eps: [2.1, 2.8, 3.2, 1.9],
    topHolders: [
      { name: "郭台銘", percentage: 12.57 },
      { name: "大通託管鴻海海外存託憑證", percentage: 5.42 }
    ]
  },
  "2454": {
    id: "2454",
    name: "聯發科",
    price: 1250,
    change: 15,
    changePercent: 1.21,
    marketCap: "2.0 兆",
    capital: "159 億",
    eps: [15.2, 16.8, 14.5, 12.9],
    topHolders: [
      { name: "蔡明介", percentage: 2.89 }
    ]
  }
};

export const generateTechnicalData = (): ChartData[] => {
  const data: ChartData[] = [];
  const base = 900;
  for (let i = 0; i < 40; i++) {
    const open = base + Math.random() * 50;
    const close = base + Math.random() * 50;
    data.push({
      date: `08/${String(i + 1).padStart(2, '0')}`,
      open,
      close,
      high: Math.max(open, close) + Math.random() * 10,
      low: Math.min(open, close) - Math.random() * 10,
      volume: Math.floor(Math.random() * 50000) + 10000,
      ma5: base + 25 + Math.random() * 5,
      ma10: base + 25 + Math.random() * 10,
      ma30: base + 25 + Math.random() * 15,
    });
  }
  return data;
};

export const generateFinancialData = (): FinancialData[] => {
  const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  return months.map(m => ({
    date: `2024/${m}`,
    revenue: 50000 + Math.random() * 20000,
    revenueGrowth: -5 + Math.random() * 20,
    eps: 2 + Math.random() * 5,
    margin: 45 + Math.random() * 10
  }));
};

export const generateChipData = (): ChipData[] => {
  const data: ChipData[] = [];
  for (let i = 0; i < 20; i++) {
    data.push({
      date: `08/${String(i + 1).padStart(2, '0')}`,
      foreign: Math.floor(Math.random() * 10000) - 5000,
      trust: Math.floor(Math.random() * 5000) - 2500,
      dealer: Math.floor(Math.random() * 3000) - 1500,
      marginBalance: 200000 + Math.random() * 10000,
      shortBalance: 5000 + Math.random() * 1000,
      instRatio: 75 + Math.random() * 5,
      retailRatio: 20 + Math.random() * 5
    });
  }
  return data;
};

export const MOCK_NEWS: NewsItem[] = Array.from({ length: 10 }).map((_, i) => ({
  id: String(i),
  title: `台積電 2 奈米廠進展順利，預計 2025 年量產第 ${i + 1} 階段報告`,
  source: "工商時報",
  date: "2024-08-25",
  url: "#"
}));
