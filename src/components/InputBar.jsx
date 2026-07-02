import { Send, Loader2 } from 'lucide-react';
import { playClick } from '@/lib/sound';

export default function InputBar({ value, onChange, onSubmit, placeholder, isGenerating, accentColor = '#00F5FF' }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !isGenerating) playClick();
      onSubmit();
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-2 flex items-end gap-2" style={{ boxShadow: `0 0 30px ${accentColor}11` }}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className="flex-1 bg-transparent text-white placeholder-white/30 px-3 py-2.5 resize-none focus:outline-none max-h-32 text-sm"
      />
      <button
        onClick={() => { playClick(); onSubmit(); }}
        disabled={!value.trim() || isGenerating}
        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0"
        style={{
          background: value.trim() && !isGenerating ? accentColor : 'rgba(255,255,255,0.05)',
          boxShadow: value.trim() && !isGenerating ? `0 0 20px ${accentColor}66` : 'none',
        }}
      >
        {isGenerating ? <Loader2 className="w-4 h-4 text-white/50 animate-spin" /> : <Send className="w-4 h-4 text-white" />}
      </button>
    </div>
  );
}