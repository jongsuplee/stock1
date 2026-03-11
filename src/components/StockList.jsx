import { Edit2, Trash2 } from 'lucide-react';

export function StockList({ stocks, onEdit, onDelete }) {
  if (stocks.length === 0) {
    return (
      <div className="bg-white/80 dark:bg-white/5 p-16 rounded-2xl text-center shadow-sm border border-gray-200/50 dark:border-white/10 backdrop-blur-xl transition-all">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 dark:bg-white/5 mb-5 shadow-inner">
          <svg className="w-10 h-10 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-xl font-semibold mb-2">등록된 매수 기록이 없습니다.</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto">새로운 자산을 추가하여 나만의 커스텀 포트폴리오를 구성하고 AI 분석을 받아보세요.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-white/5 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 overflow-hidden backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-white/5 border-b border-gray-200/80 dark:border-white/10 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <th className="p-4 pl-6 whitespace-nowrap">종목명</th>
              <th className="p-4 whitespace-nowrap">섹터</th>
              <th className="p-4 whitespace-nowrap">매수일</th>
              <th className="p-4 text-right whitespace-nowrap">단가</th>
              <th className="p-4 text-right whitespace-nowrap">수량</th>
              <th className="p-4 text-right pr-6 whitespace-nowrap">총 매수 금액</th>
              <th className="p-4 text-center whitespace-nowrap w-24">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {stocks.map(stock => (
              <tr key={stock.id} className="hover:bg-primary-50/40 dark:hover:bg-white/5 transition-colors group">
                <td className="p-4 pl-6 font-semibold text-slate-900 dark:text-slate-100">{stock.name}</td>
                <td className="p-4">
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-primary-50 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300 border border-primary-100 dark:border-primary-500/30">
                    {stock.sector}
                  </span>
                </td>
                <td className="p-4 text-slate-600 dark:text-slate-400 tabular-nums text-sm">{stock.date}</td>
                <td className="p-4 text-right text-slate-800 dark:text-slate-200 tabular-nums font-medium">{stock.price.toLocaleString()}원</td>
                <td className="p-4 text-right text-slate-800 dark:text-slate-200 tabular-nums">{stock.quantity}</td>
                <td className="p-4 pr-6 text-right font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {(stock.price * stock.quantity).toLocaleString()}원
                </td>
                <td className="p-4 text-center">
                  <div className="flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onEdit(stock)} 
                      className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-white/10 dark:hover:text-primary-400 rounded-lg transition-all"
                      title="수정"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => onDelete(stock.id)} 
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-white/10 dark:hover:text-rose-400 rounded-lg transition-all"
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
