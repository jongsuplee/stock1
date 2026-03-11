import { useState, useRef, useEffect } from 'react';
import { Send, Key, Bot, User, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function AIConsultingChat({ stocks }) {
  const [apiKey, setApiKey] = useLocalStorage('gemini_api_key', '');
  const [messages, setMessages] = useState([
    { role: 'model', content: '안녕하세요! 전문 AI 투자 컨설턴트입니다. 현재 포트폴리오 구성을 바탕으로 궁금한 점을 물어보시면 맞춤형 조언을 제공해 드립니다.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isApiKeySet, setIsApiKeySet] = useState(!!apiKey);
  const [tempKey, setTempKey] = useState(apiKey);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (tempKey.trim()) {
      setApiKey(tempKey.trim());
      setIsApiKeySet(true);
    }
  };

  const handleResetKey = () => {
    setApiKey('');
    setTempKey('');
    setIsApiKeySet(false);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      // 요구사항에 명시된 모델 이름 사용
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

      const totalInvested = stocks.reduce((sum, s) => sum + (s.price * s.quantity), 0);
      const portfolioContext = `
[사용자 포트폴리오 요약]
총 투자 금액: ${totalInvested.toLocaleString()}원
종목 수: ${stocks.length}개
상세 보유 내역:
${stocks.length === 0 ? '보유 종목 없음' : stocks.map(s => `- ${s.name} (${s.sector}): 단가 ${s.price.toLocaleString()}원, 수량 ${s.quantity}주, 평가액 ${(s.price * s.quantity).toLocaleString()}원`).join('\n')}
`;

      const prompt = `당신은 전문적인 주식 투자 컨설턴트입니다. 다음 사용자의 포트폴리오를 참고하여, 사용자의 질문에 객관적이고 금융 지식에 기반한 유용한 조언을 한국어로 친절하게 제공해주세요. 마크다운을 사용하여 가독성 있게 작성해주세요.\n\n${portfolioContext}\n\n사용자 질문: ${userMessage}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', content: text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: `**오류 발생:** API 호출 중 문제가 발생했습니다. API Key가 유효한지 또는 할당량이 초과되지 않았는지 확인해주세요.\n\n상세 정보: ${error.message}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isApiKeySet) {
    return (
      <div className="bg-white/80 dark:bg-white/5 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 p-10 h-full flex flex-col items-center justify-center text-center backdrop-blur-xl transition-all">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-white/50 dark:ring-white/5">
          <Key className="text-primary-600 dark:text-primary-400" size={36} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">AI 상담 기능 활성화</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm leading-relaxed">
          내 포트폴리오를 기반으로 한 맞춤형 상담을 받기 위해 Google Gemini API Key를 입력해주세요. 안전하게 로컬에만 보관됩니다.
        </p>
        <form onSubmit={handleSaveKey} className="w-full max-w-sm flex gap-2">
          <input
            type="password"
            value={tempKey}
            onChange={(e) => setTempKey(e.target.value)}
            placeholder="AI Studio API Key 입력"
            className="flex-1 rounded-xl border border-gray-200 dark:border-white/10 px-4 py-3 bg-white/50 dark:bg-slate-800/50 shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all duration-200"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transform hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md font-semibold whitespace-nowrap"
          >
            연결
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-white/5 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 h-[650px] flex flex-col overflow-hidden backdrop-blur-xl transition-all">
      <div className="p-4 border-b border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-white/5 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg shadow-sm">
            <Bot className="text-white" size={20} />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white tracking-tight">AI 투자 컨설턴트</h3>
        </div>
        <button 
          onClick={handleResetKey}
          className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-white/10 active:scale-95"
          title="API Key 재설정"
        >
          <RefreshCw size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-50/50 dark:bg-transparent">
        {messages.map((message, index) => (
          <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-500/30 dark:to-purple-500/30 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm border border-white/50 dark:border-white/10">
                <Bot size={16} className="text-primary-700 dark:text-primary-300" />
              </div>
            )}
            
            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
              message.role === 'user' 
                ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-tr-sm shadow-primary-500/20' 
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-gray-100 dark:border-white/5 rounded-tl-sm'
            }`}>
              <div className="text-[15px] whitespace-pre-wrap leading-[1.6]">
                {message.content}
              </div>
            </div>
            
            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm border border-white/20">
                <User size={16} className="text-white" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start animate-pulse">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-500/30 dark:to-purple-500/30 flex items-center justify-center flex-shrink-0 mt-1 border border-white/50 dark:border-white/10">
              <Bot size={16} className="text-primary-700 dark:text-primary-300" />
            </div>
            <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-white/5 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-3">
              <Loader2 className="animate-spin text-primary-500" size={18} />
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">포트폴리오 분석 중...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200/50 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-md">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="포트폴리오나 투자에 대해 무엇이든 물어보세요..."
            disabled={isLoading}
            className="flex-1 rounded-full border border-gray-200 dark:border-white/10 px-5 py-3.5 bg-white/50 dark:bg-slate-800/50 shadow-inner focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all duration-200 disabled:opacity-50 text-slate-900 dark:text-white placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 hover:scale-105 active:scale-95 transition-all shadow-md disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
          >
            <Send size={20} className={isLoading ? "opacity-0" : ""} />
            {isLoading && <Loader2 size={20} className="animate-spin absolute" />}
          </button>
        </form>
      </div>
    </div>
  );
}
