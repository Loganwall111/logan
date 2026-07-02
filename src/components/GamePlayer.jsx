import { useState } from 'react';
import { Play, Square } from 'lucide-react';

export default function GamePlayer({ code }) {
  const [playing, setPlaying] = useState(false);
  if (!code) return null;

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-[#FF00AA]/30 bg-[#0D0D1A]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#FF00AA]/5 border-b border-[#FF00AA]/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF00AA] animate-pulse" />
          <span className="font-mono text-xs text-[#FF00AA] uppercase tracking-wider">Game Preview</span>
        </div>
        <button
          onClick={() => setPlaying(!playing)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all"
          style={{ background: playing ? 'rgba(255,0,170,0.15)' : '#FF00AA', color: playing ? '#FF00AA' : 'white' }}
        >
          {playing ? <><Square className="w-3 h-3" /> Stop</> : <><Play className="w-3 h-3" /> Play Game</>}
        </button>
      </div>
      {playing && (
        <iframe srcDoc={code} title="Game Preview" className="w-full h-[500px] bg-black" sandbox="allow-scripts allow-same-origin" />
      )}
    </div>
  );
}