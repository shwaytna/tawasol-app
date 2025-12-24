
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';
import { 
  PaperAirplaneIcon, 
  ArrowRightIcon, 
  PhoneIcon, 
  VideoCameraIcon, 
  EllipsisVerticalIcon,
  FaceSmileIcon,
  PaperClipIcon,
  MicrophoneIcon,
  CameraIcon
} from '@heroicons/react/24/solid';

interface Props {
  onBack: () => void;
  onCall: () => void;
}

const ChatInterface: React.FC<Props> = ({ onBack, onCall }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', text: 'مرحباً بك! أنا مساعدك الذكي من تواصل بلس.', timestamp: new Date(), status: 'read' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: 'أنت مساعد ذكي يعمل داخل تطبيق تواصل بلس الأرجواني. تحدث بودية باللغة العربية.',
        },
      });

      const modelMessageId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: modelMessageId, role: 'model', text: '', timestamp: new Date(), status: 'sent' }]);

      const streamResponse = await chat.sendMessageStream({ message: input });
      
      let accumulatedText = "";
      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        accumulatedText += c.text || "";
        setMessages(prev => prev.map(msg => 
          msg.id === modelMessageId ? { ...msg, text: accumulatedText } : msg
        ));
      }
      
      setMessages(prev => prev.map(msg => 
        msg.id === modelMessageId ? { ...msg, status: 'read' } : msg
      ));

    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full chat-bg overflow-hidden">
      {/* Header Room - Purple */}
      <div className="bg-[#5B21B6] text-white flex items-center p-2 gap-2 shadow-md">
        <button onClick={onBack} className="p-1"><ArrowRightIcon className="w-6 h-6 rotate-180" /></button>
        <div className="flex items-center flex-1 gap-2 cursor-pointer" onClick={onCall}>
          <img 
            src="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d47353046551606a546c.svg" 
            className="w-9 h-9 rounded-full bg-white p-1"
            alt="Gemini"
          />
          <div>
            <h3 className="font-bold text-sm">Gemini AI</h3>
            <span className="text-[10px] opacity-80">متصل الآن</span>
          </div>
        </div>
        <div className="flex gap-4 px-2">
          <VideoCameraIcon className="w-5 h-5" />
          <PhoneIcon className="w-5 h-5 cursor-pointer" onClick={onCall} />
          <EllipsisVerticalIcon className="w-5 h-5" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-2 px-3 shadow-sm text-sm ${
              msg.role === 'user' ? 'bubble-user border border-purple-100' : 'bubble-model border border-gray-100'
            }`}>
              <p className="text-gray-800 leading-tight mb-1 whitespace-pre-wrap">{msg.text}</p>
              <div className="flex items-center justify-end gap-1">
                <span className="text-[9px] text-gray-400 uppercase">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === 'user' && (
                  <span className={`text-[9px] ${msg.status === 'read' ? 'text-purple-600' : 'text-gray-300'}`}>
                    ✓✓
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-2 bg-transparent flex items-center gap-1 mb-2">
        <div className="flex-1 bg-white rounded-full flex items-center px-3 py-1 shadow-sm">
          <FaceSmileIcon className="w-6 h-6 text-gray-400" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="مراسلة"
            className="flex-1 px-2 py-2 outline-none text-sm"
          />
          <PaperClipIcon className="w-6 h-6 text-gray-400 -rotate-45" />
          {!input.trim() && <CameraIcon className="w-6 h-6 text-gray-400 ml-2" />}
        </div>
        
        <button
          onClick={handleSendMessage}
          className="bg-[#8B5CF6] text-white p-3 rounded-full shadow-md active:scale-95 transition-all"
        >
          {input.trim() ? (
            <PaperAirplaneIcon className="w-6 h-6 rotate-180" />
          ) : (
            <MicrophoneIcon className="w-6 h-6" />
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
