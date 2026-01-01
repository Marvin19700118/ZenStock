
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_STOCKS } from '../constants';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const { addToWatchlist, portfolio } = useApp();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const stock = MOCK_STOCKS[searchQuery];
    if (stock) {
      setSearchResult(stock);
    } else {
      alert("找不到該股票代碼 (試試: 2330, 2317, 2454)");
      setSearchResult(null);
    }
  };

  const calculatePortfolioStats = () => {
    if (portfolio.length === 0) return null;
    let totalInvested = 0;
    let totalValue = 0;
    portfolio.forEach(item => {
      totalInvested += item.buyPrice * item.quantity * 1000;
      totalValue += item.currentPrice * item.quantity * 1000;
    });
    const profit = totalValue - totalInvested;
    const profitPercent = (profit / totalInvested) * 100;
    return { totalInvested, totalValue, profit, profitPercent };
  };

  const stats = calculatePortfolioStats();

  return (
    <div className="space-y-8 pb-24">
      {/* Search Section */}
      <section className="bg-[#151b15] rounded-[24px] p-6 border border-[#232b23]">
        <h2 className="text-lg font-bold mb-4 text-gray-200">股票搜尋</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="輸入股票代碼 (例如: 2330)"
              className="w-full pl-11 pr-4 py-3 bg-[#0d110d] border border-[#232b23] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#00ff00] transition-all text-white placeholder-gray-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-[#00ff00] text-black px-6 py-3 rounded-xl font-bold hover:bg-[#00cc00] transition-colors"
          >
            搜尋
          </button>
        </form>

        {searchResult && (
          <div className="mt-6 p-5 bg-[#0d110d] rounded-2xl border border-[#232b23] flex items-center justify-between group cursor-pointer" onClick={() => navigate(`/stock/${searchResult.id}`)}>
            <div className="flex items-center gap-4">
              <div className="bg-[#151b15] p-3 rounded-xl">
                <TrendingUp size={24} className="text-[#00ff00]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{searchResult.name}</h3>
                <p className="text-xs text-gray-500 font-medium">{searchResult.id}.TW</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xl font-bold">NT$ {searchResult.price}</p>
                <p className={`text-xs font-bold ${searchResult.change >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
                  {searchResult.change >= 0 ? '▲' : '▼'} {Math.abs(searchResult.change)} ({searchResult.changePercent}%)
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToWatchlist(searchResult.id);
                  alert("已加入觀察名單");
                }}
                className="p-2 bg-[#1a2e1a] text-[#00ff00] rounded-full hover:bg-[#00ff00] hover:text-black transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Portfolio Summary Section */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white">資產概覽</h2>
          <button onClick={() => navigate('/portfolio')} className="text-sm text-[#00ff00] font-bold flex items-center gap-1">
            查看詳情 <ChevronRight size={16} />
          </button>
        </div>

        {stats ? (
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23]">
              <p className="text-gray-500 text-xs mb-1 font-bold">總資產市值</p>
              <p className="text-xl font-bold text-white">NT$ {stats.totalValue.toLocaleString()}</p>
            </div>
            <div className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23]">
              <p className="text-gray-500 text-xs mb-1 font-bold">總投資金額</p>
              <p className="text-xl font-bold text-white">NT$ {stats.totalInvested.toLocaleString()}</p>
            </div>
            <div className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23] col-span-2 flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs mb-1 font-bold">未實現損益</p>
                <div className={`text-2xl font-bold ${stats.profit >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
                  {stats.profit >= 0 ? '+' : ''}{stats.profit.toLocaleString()}
                </div>
              </div>
              <div className={`px-4 py-2 rounded-xl font-bold text-sm ${stats.profit >= 0 ? 'bg-[#1a2e1a] text-[#00ff00]' : 'bg-red-500/10 text-red-500'}`}>
                {stats.profitPercent.toFixed(2)}%
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#151b15] rounded-3xl p-12 text-center border border-dashed border-[#232b23]">
            <p className="text-gray-500 font-medium">目前尚無資產數據</p>
            <button onClick={() => navigate('/')} className="mt-4 text-[#00ff00] text-sm font-bold">去搜尋並加入下單</button>
          </div>
        )}

        {portfolio.length > 0 && (
          <div className="bg-[#151b15] rounded-[24px] border border-[#232b23] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#232b23] text-sm font-bold text-gray-400">主要持股</div>
            <div className="divide-y divide-[#232b23]">
              {portfolio.slice(0, 3).map((item) => {
                const profit = (item.currentPrice - item.buyPrice) * item.quantity * 1000;
                const profitPct = ((item.currentPrice - item.buyPrice) / item.buyPrice) * 100;
                return (
                  <div key={item.id} className="p-5 flex items-center justify-between hover:bg-[#1a201a] transition-colors cursor-pointer" onClick={() => navigate(`/stock/${item.stockId}`)}>
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 bg-[#0d110d] rounded-xl flex items-center justify-center text-xs font-bold text-gray-500">{item.stockId.slice(-2)}</div>
                      <div>
                        <div className="font-bold text-white text-base">{item.stockName}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.quantity} 張</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white">NT$ {item.currentPrice.toFixed(1)}</div>
                      <div className={`text-xs font-bold ${profit >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
                        {profit >= 0 ? '+' : ''}{profitPct.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
