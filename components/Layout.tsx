
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Eye, Briefcase, LineChart } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首頁', icon: <LayoutDashboard size={22} /> },
    { path: '/watchlist', label: '觀察', icon: <Eye size={22} /> },
    { path: '/portfolio', label: '資產', icon: <Briefcase size={22} /> },
  ];

  // Don't show footer navigation on Stock Detail page to match reference UI
  const isDetailPage = location.pathname.startsWith('/stock/');

  return (
    <div className="flex flex-col min-h-screen bg-[#0d110d] text-white">
      {!isDetailPage && (
        <header className="sticky top-0 z-50 bg-[#0d110d]/80 backdrop-blur-lg px-6 h-16 flex items-center justify-between border-b border-[#1a201a]">
          <div className="flex items-center gap-2">
            <div className="bg-[#00ff00] p-1.5 rounded-lg text-black">
              <LineChart size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight">ZenStock</span>
          </div>
        </header>
      )}

      <main className={`flex-1 container mx-auto px-4 md:px-8 max-w-4xl ${isDetailPage ? '' : 'pt-4'}`}>
        {children}
      </main>

      {!isDetailPage && (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#151b15]/90 backdrop-blur-xl border-t border-[#232b23] h-20 flex items-center justify-around z-50 px-6 rounded-t-3xl">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1.5 transition-all ${
                location.pathname === item.path ? 'text-[#00ff00]' : 'text-gray-500'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
              {location.pathname === item.path && <div className="w-1 h-1 bg-[#00ff00] rounded-full" />}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
};

export default Layout;
