import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Loader2 } from 'lucide-react';
import { generateChatResponse } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';
import MessageBubble from '@/components/MessageBubble';
import InputBar from '@/components/InputBar';

export default function ChatResearch() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { setMessages(loadMessages('chat')); }, []);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setInput(promptParam);
  }, []);
  useEffect(() => {
    saveMessages('chat', messages.map(({ streaming, ...m }) => m));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;
    const userMessage = { role: 'user', content: input.trim(), timestamp: Date.now() };
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsGenerating(true);
    try {
      const response = await generateChatResponse(input.trim(), history);
      setMessages(prev => [...prev, { role: 'assistant', content: response, streaming: true }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I encountered an error. Please try again.', streaming: true }]);
    }
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#00F5FF]/10" style={{ boxShadow: '0 0 20px #00F5FF33' }}>
            <MessageSquare className="w-5 h-5 text-[#00F5FF]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Chat & Research</h1>
            <p className="text-xs text-white/40">Deep research and open-ended reasoning</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 max-w-4xl w-full mx-auto">
        {messages.length === 0 && (
          <div className="text-center mt-20">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[#00F5FF]/10">
              <MessageSquare className="w-8 h-8 text-[#00F5FF]/50" />
            </div>
            <p className="text-white/30 text-sm">Ask me anything. I can research, reason, and explain.</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} accentColor="#00F5FF" />
        ))}
        {isGenerating && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#00F5FF]/10">
              <Loader2 className="w-4 h-4 text-[#00F5FF] animate-spin" />
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-[#00F5FF] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 bg-[#00F5FF] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-2 h-2 bg-[#00F5FF] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 md:p-6 max-w-4xl w-full mx-auto">
        <InputBar value={input} onChange={setInput} onSubmit={handleSend} placeholder="Ask anything..." isGenerating={isGenerating} accentColor="#00F5FF" />
      </div>
    </div>
  );
}