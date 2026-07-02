import { User, Bot } from 'lucide-react';
import StreamingMessage from './StreamingMessage';

export default function MessageBubble({ message, accentColor = '#00F5FF' }) {
  const isUser = message.role === 'user';
  const userColor = '#7C3AED';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: isUser ? `${userColor}15` : `${accentColor}15`,
          boxShadow: `0 0 15px ${isUser ? `${userColor}33` : `${accentColor}33`}`,
        }}
      >
        {isUser ? <User className="w-4 h-4" style={{ color: userColor }} /> : <Bot className="w-4 h-4" style={{ color: accentColor }} />}
      </div>
      <div className={`max-w-[80%] ${isUser ? 'bg-[#7C3AED]/10' : 'glass-panel'} rounded-2xl px-4 py-3`}>
        {isUser ? (
          <p className="text-white/90 text-sm whitespace-pre-wrap">{message.content}</p>
        ) : (
          <StreamingMessage content={message.content} isStreaming={message.streaming} />
        )}
      </div>
    </div>
  );
}