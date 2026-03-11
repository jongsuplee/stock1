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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-xl shadow-md text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-primary-100 text-sm font-medium mb-1">총 투자 금액</p>
            <h3 className="text-3xl font-bold">
              {totalInvested.toLocaleString()} <span className="text-xl font-normal">원</span>
            </h3>
          </div>
          <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
            <TrendingUp size={24} className="text-white" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">보유 종목 수</p>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              {totalStocks} <span className="text-lg font-normal text-gray-500">종목</span>
            </h3>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <Briefcase size={24} className="text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">가장 큰 비중의 섹터</p>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {sectors.length > 0 ? sectors[0].name : '-'}
            </h3>
          </div>
          <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
            <PieChart size={24} className="text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        
        {sectors.length > 0 && (
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 flex overflow-hidden">
            {sectors.map((sector, index) => {
              const colors = ['bg-primary-600', 'bg-purple-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];
              return (
                <div 
                  key={sector.name} 
                  className={`h-2.5 ${colors[index % colors.length]}`} 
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
