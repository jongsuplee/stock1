import { useState, useEffect } from 'react';
import { Moon, Sun, TrendingUp, Github } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { PortfolioSummary } from './components/PortfolioSummary';
import { StockForm } from './components/StockForm';
import { StockList } from './components/StockList';
import { AIConsultingChat } from './components/AIConsultingChat';

function App() {
  const [stocks, setStocks] = useLocalStorage('portfolio_stocks', []);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('theme_dark', false);
  const [editingStock, setEditingStock] = useState(null);

  // 다크 모드 토글 효과
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // 주식 기록 핸들러
  const handleAddOrUpdateStock = (stockData) => {
    if (editingStock) {
      setStocks(prev => prev.map(s => s.id === editingStock.id ? { ...stockData, id: s.id } : s));
      setEditingStock(null);
    } else {
      setStocks(prev => [...prev, { ...stockData, id: Date.now().toString() }]);
    }
  };

  const handleDeleteStock = (id) => {
    if (window.confirm('이 매수 기록을 삭제하시겠습니까?')) {
      setStocks(prev => prev.filter(s => s.id !== id));
      if (editingStock?.id === id) setEditingStock(null);
    }
  };

  return (
    <div className="min-h-screen pb-12 transition-colors duration-200">
      {/* 헤더 네비게이션 */}
      <nav className="bg-white/70 dark:bg-[#0f172a]/70 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-200/80 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl shadow-lg shadow-primary-500/30">
                <TrendingUp className="text-white" size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                스마트 주식 가계부
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-200"
                aria-label="테마 전환"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 메인 콘텐츠 영역 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* 요약 대시보드 */}
        <PortfolioSummary stocks={stocks} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 좌측: 입력 폼 및 기록 목록 (2단) */}
          <div className="lg:col-span-2 space-y-8 flex flex-col">
            <StockForm 
              onSubmit={handleAddOrUpdateStock} 
              editingStock={editingStock} 
              onCancel={() => setEditingStock(null)} 
            />
            <div className="flex-1 flex flex-col">
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">포트폴리오 내역</h2>
              <StockList 
                stocks={stocks} 
                onEdit={setEditingStock} 
                onDelete={handleDeleteStock} 
              />
            </div>
          </div>

          {/* 우측: AI 컨설턴트 봇 (1단) */}
          <div className="lg:col-span-1 border-gray-200 dark:border-gray-800 pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-8 flex flex-col">
            <AIConsultingChat stocks={stocks} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
