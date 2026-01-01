
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area, BarChart, LineChart
} from 'recharts';
import { 
  ArrowLeft, MoreHorizontal, Globe, Landmark, TrendingUp, Users, 
  Maximize2, Sparkles, Plus, DollarSign, X, Calendar, PieChart
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_STOCKS, generateTechnicalData, generateFinancialData, generateChipData, MOCK_NEWS } from '../constants';
import { analyzeTechnical, analyzeFinancial, analyzeChips } from '../services/geminiService';

const StockDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToPortfolio, addToWatchlist } = useApp();
  const stock = MOCK_STOCKS[id || ""] || MOCK_STOCKS["2330"];
  
  const [activeTab, setActiveTab] = useState('technical');
  const [showTradeDrawer, setShowTradeDrawer] = useState(false);
  const [buyForm, setBuyForm] = useState({ date: new Date().toISOString().split('T')[0], price: stock.price, quantity: 1 });
  
  const [techData] = useState(generateTechnicalData());
  const [finData] = useState(generateFinancialData());
  const [chipData] = useState(generateChipData());

  const [aiAnalysis, setAiAnalysis] = useState<Record<string, { loading: boolean, text: string | null }>>({
    technical: { loading: false, text: null },
    financial: { loading: false, text: null },
    chips: { loading: false, text: null }
  });

  const handleAIRequest = async (type: 'technical' | 'financial' | 'chips') => {
    setAiAnalysis(prev => ({ ...prev, [type]: { ...prev[type], loading: true } }));
    try {
      let result = '';
      if (type === 'technical') result = await analyzeTechnical(techData);
      else if (type === 'financial') result = await analyzeFinancial(finData);
      else if (type === 'chips') result = await analyzeChips(chipData);
      setAiAnalysis(prev => ({ ...prev, [type]: { loading: false, text: result } }));
    } catch (err) {
      alert("AI 分析失敗。請確保環境變數 API_KEY 已設置且有效。");
      setAiAnalysis(prev => ({ ...prev, [type]: { loading: false, text: null } }));
    }
  };

  const handleSaveToPortfolio = () => {
    addToPortfolio({
      stockId: stock.id,
      stockName: stock.name,
      buyPrice: buyForm.price,
      buyDate: buyForm.date,
      quantity: buyForm.quantity,
      currentPrice: stock.price
    });
    setShowTradeDrawer(false);
    alert("已成功加入投資組合！");
  };

  return (
    <div className="min-h-screen bg-[#0d110d] text-white pb-32">
      {/* Top Header */}
      <div className="flex items-center justify-between py-4 mb-2 sticky top-0 bg-[#0d110d]/90 backdrop-blur-md z-40">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#1a201a] rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div className="text-center">
          <h1 className="text-xl font-bold">{stock.name}</h1>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{stock.id}.TW</p>
        </div>
        <button className="p-2 hover:bg-[#1a201a] rounded-full transition-colors">
          <MoreHorizontal size={24} />
        </button>
      </div>

      {/* Real-time Price Section */}
      <div className="mb-6 px-1">
        <p className="text-gray-400 text-sm mb-1 font-medium">即時股價</p>
        <div className="flex items-baseline gap-3">
          <span className="text-6xl font-black tracking-tighter">{stock.price.toFixed(2)}</span>
          <div className={`flex flex-col font-bold ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-red-500'}`}>
            <span className="text-xl">{stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}</span>
            <span className="text-xs bg-[#1a2e1a] px-1.5 py-0.5 rounded w-fit">+{stock.changePercent}%</span>
          </div>
        </div>
        <p className="text-[10px] text-gray-600 mt-2 font-bold uppercase">最後更新: 13:30:00 (台灣時間)</p>
      </div>

      {/* Indicator Grid */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        {[
          { icon: <Globe className="text-[#00ff00]" size={18} />, label: "總市值", value: stock.marketCap },
          { icon: <Landmark className="text-[#00ff00]" size={18} />, label: "資本額", value: stock.capital },
          { icon: <TrendingUp className="text-[#00ff00]" size={18} />, label: "近四季EPS", value: stock.eps.reduce((a, b) => a + b, 0).toFixed(2) },
          { icon: <Users className="text-[#00ff00]" size={18} />, label: "十大股東持股", value: "72.5%" },
        ].map((item, i) => (
          <div key={i} className="bg-[#151b15] p-5 rounded-2xl border border-[#232b23]">
            <div className="flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2">
              {item.icon}
              {item.label}
            </div>
            <div className="text-xl font-bold text-white">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#1a201a] mb-6 overflow-x-auto no-scrollbar sticky top-[72px] bg-[#0d110d] z-30">
        {[
          { id: 'technical', label: '技術趨勢' },
          { id: 'financial', label: '財務面' },
          { id: 'chips', label: '籌碼面' },
          { id: 'news', label: '消息面' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-none px-6 py-4 font-bold text-sm transition-all relative ${
              activeTab === tab.id ? 'text-[#00ff00]' : 'text-gray-500'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#00ff00] rounded-t-full shadow-[0_-2px_8px_rgba(0,255,0,0.4)]" />}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="px-1">
        {activeTab === 'technical' && (
          <div className="space-y-8">
            <div className="bg-[#151b15] p-5 rounded-3xl border border-[#232b23]">
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2">
                  <span className="bg-[#1a2e1a] text-[#00ff00] px-3 py-1.5 rounded-xl text-[10px] font-black uppercase">日線</span>
                  <span className="text-gray-600 px-3 py-1.5 text-[10px] font-black uppercase">週線</span>
                  <span className="text-gray-600 px-3 py-1.5 text-[10px] font-black uppercase">月線</span>
                </div>
                <Maximize2 size={18} className="text-gray-600" />
              </div>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={techData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#232b23" />
                    <XAxis dataKey="date" hide />
                    <YAxis hide domain={['auto', 'auto']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#151b15', border: '1px solid #232b23', borderRadius: '16px' }}
                      itemStyle={{ color: '#00ff00', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="volume" yAxisId={0} fill="#3a4a3a" opacity={0.3} radius={[4, 4, 0, 0]} />
                    {/* Main Price Line as requested: K線圖要用折線圖 */}
                    <Line type="monotone" dataKey="close" stroke="#00ff00" dot={false} strokeWidth={3} name="股價" />
                    <Line type="monotone" dataKey="ma5" stroke="#f59e0b" dot={false} strokeWidth={1.5} opacity={0.8} name="5MA" />
                    <Line type="monotone" dataKey="ma10" stroke="#a855f7" dot={false} strokeWidth={1.5} opacity={0.8} name="10MA" />
                    <Line type="monotone" dataKey="ma30" stroke="#10b981" dot={false} strokeWidth={1.5} opacity={0.8} name="30MA" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#151b15] p-6 rounded-3xl border border-[#232b23]">
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-bold flex items-center gap-2 text-[#00ff00]">
                  <Sparkles size={20} /> AI 技術面分析
                </h4>
                <button 
                  onClick={() => handleAIRequest('technical')} 
                  disabled={aiAnalysis.technical.loading}
                  className="text-[10px] font-black uppercase bg-[#1a2e1a] text-[#00ff00] px-3 py-2 rounded-xl border border-[#00ff00]/20 hover:bg-[#00ff00] hover:text-black transition-all"
                >
                  {aiAnalysis.technical.loading ? '分析中...' : '生成報告'}
                </button>
              </div>
              <div className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap font-medium">
                {aiAnalysis.technical.text || "由 Gemini 驅動的專業分析系統，點擊按鈕獲取今日深度技術面報告..."}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="space-y-8">
            <div className="bg-[#151b15] p-5 rounded-3xl border border-[#232b23] space-y-8">
              <div className="h-[250px]">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">每月營收成長 (%)</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={finData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#232b23" />
                    <XAxis dataKey="date" hide />
                    <YAxis stroke="#4b5563" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#151b15', border: 'none' }} />
                    <Bar dataKey="revenueGrowth" fill="#00ff00" radius={[4, 4, 0, 0]} name="營收年增率" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="h-[250px]">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">每季 EPS 變化</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={finData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#232b23" />
                    <XAxis dataKey="date" hide />
                    <YAxis stroke="#4b5563" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#151b15', border: 'none' }} />
                    <Line type="step" dataKey="eps" stroke="#f59e0b" strokeWidth={3} dot={false} name="EPS" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#151b15] p-6 rounded-3xl border border-[#232b23]">
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-bold flex items-center gap-2 text-[#00ff00]">
                  <Sparkles size={20} /> AI 財務面分析
                </h4>
                <button 
                  onClick={() => handleAIRequest('financial')} 
                  disabled={aiAnalysis.financial.loading}
                  className="text-[10px] font-black uppercase bg-[#1a2e1a] text-[#00ff00] px-3 py-2 rounded-xl border border-[#00ff00]/20"
                >
                  {aiAnalysis.financial.loading ? '分析中...' : '生成報告'}
                </button>
              </div>
              <div className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap font-medium">
                {aiAnalysis.financial.text || "分析師將針對最新季報與月營收，為您解構企業獲利結構..."}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'chips' && (
          <div className="space-y-8">
            <div className="bg-[#151b15] p-5 rounded-3xl border border-[#232b23] space-y-8">
              <div className="h-[250px]">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">法人持股與散戶比例 (%)</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chipData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#232b23" />
                    <XAxis dataKey="date" hide />
                    <YAxis stroke="#4b5563" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#151b15', border: 'none' }} />
                    <Area type="monotone" dataKey="instRatio" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name="法人持股" />
                    <Area type="monotone" dataKey="retailRatio" stackId="1" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} name="散戶持股" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#151b15] p-6 rounded-3xl border border-[#232b23]">
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-bold flex items-center gap-2 text-[#00ff00]">
                  <Sparkles size={20} /> AI 籌碼面分析
                </h4>
                <button 
                  onClick={() => handleAIRequest('chips')} 
                  disabled={aiAnalysis.chips.loading}
                  className="text-[10px] font-black uppercase bg-[#1a2e1a] text-[#00ff00] px-3 py-2 rounded-xl border border-[#00ff00]/20"
                >
                  {aiAnalysis.chips.loading ? '分析中...' : '生成報告'}
                </button>
              </div>
              <div className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap font-medium">
                {aiAnalysis.chips.text || "追蹤三大法人動向，分析主力吸籌與散戶出逃情況..."}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="font-bold text-lg">相關新聞</h3>
              <button className="text-[#00ff00] text-sm font-bold uppercase tracking-widest">查看更多</button>
            </div>
            {MOCK_NEWS.map(news => (
              <div key={news.id} className="bg-[#151b15] p-4 rounded-[20px] border border-[#232b23] flex gap-4 hover:border-[#00ff00]/30 transition-all cursor-pointer">
                <div className="flex-1">
                  <h4 className="font-bold text-sm leading-snug line-clamp-2 text-white">{news.title}</h4>
                  <div className="flex gap-3 mt-3">
                    <span className="text-[10px] bg-[#1a201a] text-gray-500 px-2 py-1 rounded font-black uppercase tracking-widest">{news.source}</span>
                    <span className="text-[10px] text-gray-600 py-1 font-bold">2 小時前</span>
                  </div>
                </div>
                <div className="w-24 h-20 bg-[#0d110d] rounded-2xl flex items-center justify-center border border-[#232b23] group-hover:border-[#00ff00]/20">
                  <Globe className="text-gray-800" size={24} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0d110d]/95 backdrop-blur-xl border-t border-[#1a201a] p-5 pb-8 flex gap-4 z-50 rounded-t-[32px]">
        <button 
          onClick={() => {
            addToWatchlist(stock.id);
            alert("已加入觀察名單");
          }}
          className="flex-1 bg-[#151b15] border border-[#232b23] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#1a201a] transition-all"
        >
          <Plus size={18} className="text-[#00ff00]" /> 加入觀察
        </button>
        <button 
          onClick={() => setShowTradeDrawer(true)}
          className="flex-[1.5] bg-[#00ff00] text-black py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#00cc00] transition-all shadow-[0_0_24px_rgba(0,255,0,0.25)]"
        >
          <DollarSign size={18} strokeWidth={3} /> 下單交易
        </button>
      </div>

      {/* Trade Drawer / Modal */}
      {showTradeDrawer && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowTradeDrawer(false)} />
          <div className="relative w-full max-w-lg bg-[#151b15] border-t border-[#232b23] rounded-t-[40px] p-8 space-y-6 shadow-2xl transition-all">
            <div className="w-12 h-1 bg-gray-800 rounded-full mx-auto mb-4" />
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-white">下單交易</h2>
              <button onClick={() => setShowTradeDrawer(false)} className="p-2 bg-[#1a201a] rounded-full text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-5">
              <div className="bg-[#0d110d] p-4 rounded-2xl border border-[#232b23]">
                <label className="block text-[10px] font-black uppercase text-gray-600 mb-2 tracking-widest">購買日期</label>
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-[#00ff00]" />
                  <input type="date" className="bg-transparent border-none text-white w-full focus:ring-0 text-sm font-bold" value={buyForm.date} onChange={e => setBuyForm({...buyForm, date: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0d110d] p-4 rounded-2xl border border-[#232b23]">
                  <label className="block text-[10px] font-black uppercase text-gray-600 mb-2 tracking-widest">成交單價</label>
                  <input type="number" className="bg-transparent border-none text-white w-full focus:ring-0 text-lg font-bold" value={buyForm.price} onChange={e => setBuyForm({...buyForm, price: parseFloat(e.target.value)})} />
                </div>
                <div className="bg-[#0d110d] p-4 rounded-2xl border border-[#232b23]">
                  <label className="block text-[10px] font-black uppercase text-gray-600 mb-2 tracking-widest">購買張數</label>
                  <input type="number" className="bg-transparent border-none text-white w-full focus:ring-0 text-lg font-bold" value={buyForm.quantity} onChange={e => setBuyForm({...buyForm, quantity: parseInt(e.target.value)})} />
                </div>
              </div>
              <button 
                onClick={handleSaveToPortfolio}
                className="w-full bg-[#00ff00] text-black py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_8px_24px_rgba(0,255,0,0.3)] mt-2 active:scale-95 transition-all"
              >
                確認儲存交易
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockDetail;
