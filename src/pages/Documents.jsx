import { useState, useEffect, useRef } from 'react';
import { FileText, Upload, Loader2, Send, User, Bot } from 'lucide-react';
import { uploadFile, analyzeDocument } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';
import { playClick, playSuccess, playError } from '@/lib/sound';
import StreamingMessage from '@/components/StreamingMessage';

export default function Documents() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [fileUrl, setFileUrl] = useState(null);
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => { setMessages(loadMessages('documents')); }, []);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setInput(promptParam);
  }, []);
  useEffect(() => {
    saveMessages('documents', messages.map(({ streaming, ...m }) => m));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setFileUrl(url);
      setFileName(file.name);
    } catch (err) {
      playError();
    }
    setUploading(false);
  };

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;
    const userMessage = { role: 'user', content: input.trim(), timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsGenerating(true);
    playClick();
    try {
      const response = await analyzeDocument(fileUrl, input.trim());
      setMessages(prev => [...prev, { role: 'assistant', content: response, streaming: true }]);
      playSuccess();
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error analyzing document. Please try again.', streaming: true }]);
      playError();
    }
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#06B6D4]/10" style={{ boxShadow: '0 0 20px #06B6D433' }}>
            <FileText className="w-5 h-5 text-[#06B6D4]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Documents</h1>
            <p className="text-xs text-white/40">Upload and analyze documents with AI</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 max-w-4xl w-full mx-auto">
        {!fileUrl && (
          <div className="text-center mt-12">
            <div
              className="border-2 border-dashed border-[#06B6D4]/20 rounded-2xl p-12 max-w-md mx-auto cursor-pointer hover:border-[#06B6D4]/40 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? (
                <Loader2 className="w-8 h-8 text-[#06B6D4] animate-spin mx-auto mb-3" />
              ) : (
                <Upload className="w-8 h-8 text-[#06B6D4]/50 mx-auto mb-3" />
              )}
              <p className="text-white/50 text-sm">{uploading ? 'Uploading...' : 'Click to upload a document'}</p>
              <p className="text-white/20 text-xs mt-1">PDF, DOC, TXT, CSV, JSON, images</p>
            </div>
            <input ref={fileInputRef} type="file" onChange={handleFileSelect} className="hidden" accept=".pdf,.doc,.docx,.txt,.csv,.json,.png,.jpg,.jpeg" />
          </div>
        )}

        {fileUrl && (
          <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#06B6D4] flex-shrink-0" />
            <span className="text-sm text-white/70 truncate flex-1">{fileName}</span>
            <button onClick={() => { setFileUrl(null); setFileName(''); }} className="text-xs text-white/40 hover:text-white transition-colors">Change</button>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: msg.role === 'user' ? '#7C3AED15' : '#06B6D415', boxShadow: `0 0 15px ${msg.role === 'user' ? '#7C3AED33' : '#06B6D433'}` }}>
              {msg.role === 'user' ? <User className="w-4 h-4 text-[#7C3AED]" /> : <Bot className="w-4 h-4 text-[#06B6D4]" />}
            </div>
            <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-[#7C3AED]/10' : 'glass-panel'} rounded-2xl px-4 py-3`}>
              {msg.role === 'user' ? (
                <p className="text-white/90 text-sm whitespace-pre-wrap">{msg.content}</p>
              ) : (
                <StreamingMessage content={msg.content} isStreaming={msg.streaming} />
              )}
            </div>
          </div>
        ))}
        {isGenerating && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#06B6D4]/10">
              <Loader2 className="w-4 h-4 text-[#06B6D4] animate-spin" />
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-2 h-2 bg-[#06B6D4] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {fileUrl && (
        <div className="p-4 md:p-6 max-w-4xl w-full mx-auto">
          <div className="glass-panel rounded-2xl p-2 flex items-end gap-2" style={{ boxShadow: '0 0 30px #06B6D411' }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ask a question about your document..."
              rows={1}
              className="flex-1 bg-transparent text-white placeholder-white/30 px-3 py-2.5 resize-none focus:outline-none max-h-32 text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isGenerating}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
              style={{ background: input.trim() && !isGenerating ? '#06B6D4' : 'rgba(255,255,255,0.05)', boxShadow: input.trim() && !isGenerating ? '0 0 20px #06B6D466' : 'none' }}
            >
              {isGenerating ? <Loader2 className="w-4 h-4 text-white/50 animate-spin" /> : <Send className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}