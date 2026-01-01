
import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioItem, Stock } from '../types';

interface AppContextType {
  watchlist: string[];
  addToWatchlist: (id: string) => void;
  removeFromWatchlist: (id: string) => void;
  portfolio: PortfolioItem[];
  addToPortfolio: (item: Omit<PortfolioItem, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('zenstock_watchlist');
    return saved ? JSON.parse(saved) : ["2330", "2317"];
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('zenstock_portfolio');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('zenstock_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('zenstock_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  const addToWatchlist = (id: string) => {
    if (!watchlist.includes(id)) {
      setWatchlist(prev => [...prev, id]);
    }
  };

  const removeFromWatchlist = (id: string) => {
    setWatchlist(prev => prev.filter(item => item !== id));
  };

  const addToPortfolio = (item: Omit<PortfolioItem, 'id'>) => {
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    setPortfolio(prev => [...prev, newItem]);
  };

  return (
    <AppContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, portfolio, addToPortfolio }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
