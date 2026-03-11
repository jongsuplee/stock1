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
      <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 p-2 rounded-lg">
                <TrendingUp className="text-white" size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                스마트 주식 가계부
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="테마 전환"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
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
