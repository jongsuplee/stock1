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
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        {editingStock ? <Check size={20} className="text-primary-600" /> : <Plus size={20} className="text-primary-600" />}
        {editingStock ? '매수 기록 수정' : '신규 매수 기록'}
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">종목명</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="예: 삼성전자"
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-3 py-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">섹터</label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-3 py-2 border"
          >
            {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">매수일</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-3 py-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">단가(원)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0"
            min="0"
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-3 py-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">수량</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="1"
            min="1"
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-3 py-2 border"
          />
        </div>

        <div className="lg:col-span-6 flex gap-2 justify-end mt-2">
          {editingStock && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <X size={16} /> 취소
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors shadow-sm font-medium flex items-center gap-2"
          >
            {editingStock ? <Check size={16} /> : <Plus size={16} />}
            {editingStock ? '수정 완료' : '매수 기록 추가'}
          </button>
        </div>
      </form>
    </div>
  );
}
