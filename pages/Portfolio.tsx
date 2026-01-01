
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar, BarChart3, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Portfolio: React.FC = () => {
  const { portfolio } = useApp();

  const calculateTotalStats = () => {
    let totalInvested = 0;
    let totalValue = 0;
    portfolio.forEach(item => {
      totalInvested += item.buyPrice * item.quantity * 1000;
      totalValue += item.currentPrice * item.quantity * 1000;
    });
    const profit = totalValue - totalInvested;
    const profitPercent = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;
    return { totalInvested, totalValue, profit, profitPercent };
  };

  const stats = calculateTotalStats();

  return (
    <div className="space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-white mb-6">資產詳情</h1>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23]">
          <div className="flex items-center gap-2 text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">
            <DollarSign size={14} className="text-[#00ff00]" /> 投資本金
          </div>
          <p className="text-xl font-bold text-white">NT$ {stats.totalInvested.toLocaleString()}</p>
        </div>
        <div className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23]">
          <div className="flex items-center gap-2 text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">
            <BarChart3 size={14} className="text-[#00ff00]" /> 目前市值
          </div>
          <p className="text-xl font-bold text-white">NT$ {stats.totalValue.toLocaleString()}</p>
        </div>
        <div className="bg-[#151b15] p-6 rounded-3xl border border-[#232b23] col-span-2 flex justify-between items-center shadow-[0_0_24px_rgba(0,0,0,0.2)]">
          <div>
            <div className="flex items-center gap-2 text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">
              <TrendingUp size={14} className="text-[#00ff00]" /> 未實現盈虧
            </div>
            <p className={`text-3xl font-black ${stats.profit >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
              {stats.profit >= 0 ? '+' : ''}{stats.profit.toLocaleString()}
            </p>
          </div>
          <div className={`px-5 py-2.5 rounded-2xl font-black text-base ${stats.profit >= 0 ? 'bg-[#1a2e1a] text-[#00ff00]' : 'bg-red-500/10 text-red-500'}`}>
            {stats.profitPercent.toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="bg-[#151b15] rounded-[32px] border border-[#232b23] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#232b23] flex justify-between items-center bg-[#1a201a]">
          <h2 className="font-bold text-white text-base">歷史買賣紀錄</h2>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{portfolio.length} 筆資料</span>
        </div>
        <div className="overflow-x-auto">
          {portfolio.length > 0 ? (
            <div className="divide-y divide-[#232b23]">
              {portfolio.map((item) => {
                const profit = (item.currentPrice - item.buyPrice) * item.quantity * 1000;
                const profitPct = ((item.currentPrice - item.buyPrice) / item.buyPrice) * 100;
                return (
                  <div key={item.id} className="p-6 flex flex-col space-y-4 hover:bg-[#1a201a] transition-all">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 bg-[#0d110d] rounded-xl flex items-center justify-center text-xs font-black text-[#00ff00] border border-[#232b23]">
                          {item.stockId.slice(-2)}
                        </div>
                        <div>
                          <div className="font-bold text-white text-base">{item.stockName}</div>
                          <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{item.stockId}.TW</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-black text-lg ${profit >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
                          {profit >= 0 ? '+' : ''}{profit.toLocaleString()}
                        </div>
                        <div className={`text-[10px] font-black uppercase ${profit >= 0 ? 'text-[#00ff00]/60' : 'text-red-500/60'}`}>
                          {profitPct.toFixed(2)}% 報酬率
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#232b23]/50">
                      <div>
                        <p className="text-[9px] font-black uppercase text-gray-600 mb-1 tracking-widest">持有張數</p>
                        <p className="text-xs font-bold text-white">{item.quantity} 張</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase text-gray-600 mb-1 tracking-widest">成交成本</p>
                        <p className="text-xs font-bold text-white">NT$ {item.buyPrice}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] font-black uppercase text-gray-600 mb-1 tracking-widest">購買日期</p>
                        <p className="text-xs font-bold text-white">{item.buyDate}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-6 py-24 text-center">
              <div className="w-16 h-16 bg-[#0d110d] rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-800 border border-[#232b23]">
                <Briefcase size={32} />
              </div>
              <p className="text-gray-500 font-bold">目前尚無庫存買賣紀錄</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
