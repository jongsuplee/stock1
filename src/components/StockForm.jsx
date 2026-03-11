import { useState, useEffect } from 'react';
import { Plus, Check, X } from 'lucide-react';

const SECTORS = ['IT', '금융', '소비재', '에너지', '산업재', '헬스케어', '리츠', '기타'];

export function StockForm({ onSubmit, editingStock, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    sector: 'IT',
    date: new Date().toISOString().split('T')[0],
    price: '',
    quantity: ''
  });

  useEffect(() => {
    if (editingStock) {
      setFormData(editingStock);
    } else {
      setFormData({
        name: '',
        sector: 'IT',
        date: new Date().toISOString().split('T')[0],
        price: '',
        quantity: ''
      });
    }
  }, [editingStock]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.quantity) return;
    
    onSubmit({
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity)
    });

    if (!editingStock) {
      setFormData({
        name: '',
        sector: 'IT',
        date: new Date().toISOString().split('T')[0],
        price: '',
        quantity: ''
      });
    }
  };

  return (
    <div className="bg-white/80 dark:bg-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-200/50 dark:border-white/10 backdrop-blur-xl transition-all duration-300">
      <h2 className="text-xl font-bold mb-5 flex items-center gap-2 text-slate-900 dark:text-white">
        {editingStock ? <Check size={20} className="text-primary-600 dark:text-primary-400" /> : <Plus size={20} className="text-primary-600 dark:text-primary-400" />}
        {editingStock ? '매수 기록 수정' : '신규 매수 기록'}
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">종목명</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="예: 삼성전자"
            required
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:focus:ring-primary-500/40 outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">섹터</label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:focus:ring-primary-500/40 outline-none transition-all duration-200 text-slate-900 dark:text-white"
          >
            {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">매수일</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:focus:ring-primary-500/40 outline-none transition-all duration-200 text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">단가(원)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0"
            min="0"
            required
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:focus:ring-primary-500/40 outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">수량</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="1"
            min="1"
            required
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:focus:ring-primary-500/40 outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        <div className="lg:col-span-6 flex gap-3 justify-end mt-4">
          {editingStock && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 border border-gray-300 text-slate-700 rounded-xl hover:bg-gray-50 dark:border-white/20 dark:text-slate-300 dark:hover:bg-white/10 transition-colors flex items-center gap-2 font-medium"
            >
              <X size={18} /> 취소
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transform hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md hover:shadow-xl hover:shadow-primary-600/30 font-semibold flex items-center gap-2"
          >
            {editingStock ? <Check size={18} /> : <Plus size={18} />}
            {editingStock ? '수정 완료' : '매수 기록 추가'}
          </button>
        </div>
      </form>
    </div>
  );
}
