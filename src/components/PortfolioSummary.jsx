import { PieChart, TrendingUp, Briefcase } from 'lucide-react';

export function PortfolioSummary({ stocks }) {
  const totalInvested = stocks.reduce((sum, stock) => sum + (stock.price * stock.quantity), 0);
  const totalStocks = stocks.length;
  
  // 섹터별 비중 계산
  const sectorMap = stocks.reduce((acc, stock) => {
    const invested = stock.price * stock.quantity;
    acc[stock.sector] = (acc[stock.sector] || 0) + invested;
    return acc;
  }, {});

  const sectors = Object.entries(sectorMap)
    .map(([name, amount]) => ({
      name,
      amount,
      percentage: totalInvested > 0 ? (amount / totalInvested) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-900 p-6 rounded-2xl shadow-xl shadow-primary-900/20 text-white transform hover:-translate-y-1 transition-all duration-300">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="flex justify-between items-start relative z-10">
          <div>
            <p className="text-primary-100 text-sm font-medium mb-1.5 opacity-90">총 투자 금액</p>
            <h3 className="text-3xl font-bold tracking-tight">
              {totalInvested.toLocaleString()} <span className="text-xl font-medium opacity-80">원</span>
            </h3>
          </div>
          <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 shadow-inner">
            <TrendingUp size={24} className="text-white" />
          </div>
        </div>
      </div>

      <div className="group bg-white/80 dark:bg-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-200/50 dark:border-white/10 backdrop-blur-xl transform hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1.5">보유 종목 수</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {totalStocks} <span className="text-lg font-medium text-slate-400">종목</span>
            </h3>
          </div>
          <div className="p-3 bg-blue-50/80 dark:bg-blue-500/10 rounded-xl border border-blue-100 dark:border-blue-500/20 group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors">
            <Briefcase size={24} className="text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </div>

      <div className="group bg-white/80 dark:bg-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-200/50 dark:border-white/10 backdrop-blur-xl transform hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-between items-start mb-5">
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1.5">가장 큰 비중의 섹터</p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {sectors.length > 0 ? sectors[0].name : '-'}
            </h3>
          </div>
          <div className="p-3 bg-purple-50/80 dark:bg-purple-500/10 rounded-xl border border-purple-100 dark:border-purple-500/20 group-hover:bg-purple-100 dark:group-hover:bg-purple-500/20 transition-colors">
            <PieChart size={24} className="text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        
        {sectors.length > 0 && (
          <div className="w-full bg-slate-100 rounded-full h-2.5 dark:bg-white/10 flex overflow-hidden shadow-inner">
            {sectors.map((sector, index) => {
              const colors = ['bg-primary-500', 'bg-purple-500', 'bg-emerald-400', 'bg-amber-400', 'bg-rose-400'];
              return (
                <div 
                  key={sector.name} 
                  className={`h-2.5 ${colors[index % colors.length]} transition-all duration-1000 ease-out`} 
                  style={{ width: `${sector.percentage}%` }}
                  title={`${sector.name} (${sector.percentage.toFixed(1)}%)`}
                ></div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
