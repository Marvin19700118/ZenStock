
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ChevronRight, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_STOCKS } from '../constants';

const Watchlist: React.FC = () => {
  const { watchlist, removeFromWatchlist } = useApp();
  const navigate = useNavigate();

  return (
    <div className="space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          觀察名單
        </h1>
        <span className="text-[10px] font-black uppercase tracking-widest bg-[#151b15] px-3 py-1.5 rounded-xl border border-[#232b23] text-gray-500">
          {watchlist.length} 支股票
        </span>
      </div>

      {watchlist.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {watchlist.map(id => {
            const stock = MOCK_STOCKS[id];
            if (!stock) return null;
            return (
              <div 
                key={id}
                className="bg-[#151b15] rounded-[24px] p-5 border border-[#232b23] flex items-center justify-between hover:border-[#00ff00]/30 transition-all cursor-pointer group"
                onClick={() => navigate(`/stock/${id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0d110d] rounded-2xl flex items-center justify-center text-xs font-black text-[#00ff00] border border-[#232b23]">
                    {stock.id.slice(-2)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{stock.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">{stock.id}.TW</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="text-xl font-bold text-white">NT$ {stock.price.toFixed(1)}</div>
                    <div className={`text-xs font-bold flex items-center justify-end gap-1 ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
                      {stock.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {Math.abs(stock.changePercent)}%
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWatchlist(id);
                    }}
                    className="p-3 text-gray-700 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#151b15] rounded-[32px] p-20 text-center border border-dashed border-[#232b23]">
          <div className="w-16 h-16 bg-[#0d110d] rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-700 border border-[#232b23]">
            <Eye size={32} />
          </div>
          <p className="text-gray-500 font-bold">觀察名單還是空的</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-6 bg-[#00ff00] text-black px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all"
          >
            去搜尋股票
          </button>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
