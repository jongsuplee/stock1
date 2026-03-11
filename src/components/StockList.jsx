import { Edit2, Trash2 } from 'lucide-react';

export function StockList({ stocks, onEdit, onDelete }) {
  if (stocks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 p-12 rounded-xl text-center shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-lg">등록된 매수 기록이 없습니다.</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">새로운 매수 기록을 추가하여 포트폴리오를 관리해보세요.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300">
              <th className="p-4 whitespace-nowrap">종목명</th>
              <th className="p-4 whitespace-nowrap">섹터</th>
              <th className="p-4 whitespace-nowrap">매수일</th>
              <th className="p-4 text-right whitespace-nowrap">단가</th>
              <th className="p-4 text-right whitespace-nowrap">수량</th>
              <th className="p-4 text-right whitespace-nowrap">총 매수 금액</th>
              <th className="p-4 text-center whitespace-nowrap">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {stocks.map(stock => (
              <tr key={stock.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <td className="p-4 font-medium text-gray-900 dark:text-gray-100">{stock.name}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                    {stock.sector}
                  </span>
                </td>
                <td className="p-4 text-gray-600 dark:text-gray-300 tabular-nums">{stock.date}</td>
                <td className="p-4 text-right text-gray-900 dark:text-gray-100 tabular-nums">{stock.price.toLocaleString()}원</td>
                <td className="p-4 text-right text-gray-900 dark:text-gray-100 tabular-nums">{stock.quantity}</td>
                <td className="p-4 text-right font-medium text-gray-900 dark:text-gray-100 tabular-nums">
                  {(stock.price * stock.quantity).toLocaleString()}원
                </td>
                <td className="p-4 text-center">
                  <div className="flex justify-center gap-2">
                    <button 
                      onClick={() => onEdit(stock)} 
                      className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-gray-700 rounded transition-colors"
                      title="수정"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => onDelete(stock.id)} 
                      className="p-1.5 text-gray-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-gray-700 rounded transition-colors"
                      title="삭제"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
