import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, RefreshCw } from 'lucide-react';
import { StudentProfile, AiChatMessage } from '../types';

interface AiTutorProps {
  profile: StudentProfile;
}

export const AiTutor: React.FC<AiTutorProps> = ({ profile }) => {
  const isHindi = profile.language === 'HINDI';

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: isHindi
        ? `नमस्ते ${profile.name}! मैं आपका AI स्टडी गुरु हूँ। ${profile.targetExam} परीक्षा से जुड़ा कोई भी प्रश्न या Doubt पूछें।`
        : `Hello ${profile.name}! I am your AI Study Tutor for ${profile.targetExam}. Ask me any question, doubt, or shortcut formula!`,
      timestamp: 'Just now',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: AiChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    const query = inputText;
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = isHindi
        ? `"${query}" के लिए मुख्य सूत्र और व्याख्या:\n1. हमेशा आधारभूत अवधारणा से शुरुआत करें।\n2. शॉर्टकट विधि का प्रयोग करें: Result = (Base * %Change) / 100।\n3. अधिक अभ्यास के लिए विगत वर्षों के प्रश्नों को हल करें।`
        : `Explanation & Shortcut for "${query}":\n1. Always start with fundamental concept.\n2. Shortcut Trick: Net Result = (x + y + xy/100)%.\n3. Solve 5-10 PYQs to master this topic.`;

      const botMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-2xl p-3">
        <div className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
          <Bot className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xs font-bold text-white flex items-center gap-1.5">
            <span>AI Doubt Solver & Tutor</span>
            <span className="text-[9px] bg-emerald-950 text-emerald-400 font-bold px-1.5 py-0.5 rounded border border-emerald-800">
              Online
            </span>
          </h2>
          <p className="text-[10px] text-slate-400">Ask any concept, derivation or trick</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 border border-slate-700 text-indigo-400'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-bold animate-pulse p-2">
            <Bot className="w-4 h-4" />
            <span>AI Tutor is thinking...</span>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-2 rounded-2xl">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isHindi ? 'यहाँ अपना प्रश्न लिखें...' : 'Ask your doubt here...'}
          className="flex-1 bg-transparent px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
        />
        <button
          onClick={handleSend}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition shadow"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
