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
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 h-full flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
          <Key className="text-primary-600 dark:text-primary-400" size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">AI 상담 기능 활성화</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
          포트폴리오 맞춤형 상담을 받으려면 Google Gemini API Key가 필요합니다. 키는 브라우저에만 안전하게 저장됩니다.
        </p>
        <form onSubmit={handleSaveKey} className="w-full max-w-sm flex gap-2">
          <input
            type="password"
            value={tempKey}
            onChange={(e) => setTempKey(e.target.value)}
            placeholder="AI Studio API Key 입력"
            className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-4 py-2 border"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors shadow-sm font-medium whitespace-nowrap"
          >
            저장
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[600px] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bot className="text-primary-600 dark:text-primary-400" size={24} />
          <h3 className="font-bold text-gray-900 dark:text-white">AI 투자 컨설턴트</h3>
        </div>
        <button 
          onClick={handleResetKey}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
          title="API Key 재설정"
        >
          <RefreshCw size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/30 dark:bg-gray-900/20">
        {messages.map((message, index) => (
          <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot size={16} className="text-primary-600 dark:text-primary-400" />
              </div>
            )}
            
            <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm ${
              message.role === 'user' 
                ? 'bg-primary-600 text-white rounded-tr-sm' 
                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-sm'
            }`}>
              <div className="text-sm whitespace-pre-wrap leading-relaxed">
                {message.content}
              </div>
            </div>
            
            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                <User size={16} className="text-emerald-600 dark:text-emerald-400" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center flex-shrink-0 mt-1">
              <Bot size={16} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2">
              <Loader2 className="animate-spin text-primary-600 dark:text-primary-400" size={16} />
              <span className="text-sm text-gray-500 dark:text-gray-400">명쾌한 분석을 로딩 중입니다...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="포트폴리오에 대해 무엇이든 물어보세요..."
            disabled={isLoading}
            className="flex-1 rounded-full border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 px-5 py-3 border disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
          >
            <Send size={20} className={isLoading ? "oapcity-0" : ""} />
            {isLoading && <Loader2 size={20} className="animate-spin absolute" />}
          </button>
        </form>
      </div>
    </div>
  );
}
