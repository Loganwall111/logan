import { useState, useEffect, useRef } from 'react';
import { Code2, Loader2 } from 'lucide-react';
import { generateCode } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';
import MessageBubble from '@/components/MessageBubble';
import InputBar from '@/components/InputBar';

export default function CodeGeneration() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { setMessages(loadMessages('code')); }, []);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setInput(promptParam);
  }, []);
  useEffect(() => {
    saveMessages('code', messages.map(({ streaming, ...m }) => m));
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
      const response = await generateCode(input.trim(), history);
      setMessages(prev => [...prev, { role: 'assistant', content: response, streaming: true }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error generating code. Please try again.', streaming: true }]);
    }
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#7C3AED]/10" style={{ boxShadow: '0 0 20px #7C3AED33' }}>
            <Code2 className="w-5 h-5 text-[#7C3AED]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Code Generation</h1>
            <p className="text-xs text-white/40">Complete, production-ready code in any language</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 max-w-4xl w-full mx-auto">
        {messages.length === 0 && (
          <div className="text-center mt-20">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[#7C3AED]/10">
              <Code2 className="w-8 h-8 text-[#7C3AED]/50" />
            </div>
            <p className="text-white/30 text-sm">Describe what you want to build.</p>
            <p className="text-white/20 text-xs mt-1">e.g. "A REST API in Node.js with Express"</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} accentColor="#7C3AED" />
        ))}
        {isGenerating && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#7C3AED]/10">
              <Loader2 className="w-4 h-4 text-[#7C3AED] animate-spin" />
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 md:p-6 max-w-4xl w-full mx-auto">
        <InputBar value={input} onChange={setInput} onSubmit={handleSend} placeholder="Describe what you want to build..." isGenerating={isGenerating} accentColor="#7C3AED" />
      </div>
    </div>
  );
}