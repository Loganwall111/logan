import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';

const feedItems = [
  { tag: 'AI Agent', text: 'Nova completed reasoning task #4821', color: '#00F2FF' },
  { tag: 'Knowledge Graph', text: '12 new nodes indexed across memory core', color: '#7C3AED' },
  { tag: 'Creative Studio', text: 'Image synthesis batch rendered', color: '#FF00AA' },
  { tag: 'System', text: 'Neural core optimization complete', color: '#10B981' },
  { tag: 'AI Agent', text: 'Atlas resolved research query in 0.3s', color: '#00F2FF' },
];

export default function LiveFeed() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % feedItems.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const visible = [
    feedItems[active],
    feedItems[(active + 1) % feedItems.length],
    feedItems[(active + 2) % feedItems.length],
    feedItems[(active + 3) % feedItems.length],
  ];

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-3.5 h-3.5 text-[#00F2FF]" />
        <h3 className="text-[10px] text-[#E0F7FA]/50 font-mono tracking-[0.25em] uppercase">Live Feed</h3>
        <span className="ml-auto flex items-center gap-1.5 text-[9px] text-[#10B981] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" /> LIVE
        </span>
      </div>
      <div className="space-y-2.5">
        {visible.map((item, i) => (
          <div key={i} className={`flex items-center gap-3 ${i === 0 ? 'opacity-100' : 'opacity-50'}`}>
            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded uppercase tracking-wider flex-shrink-0" style={{ background: `${item.color}1a`, color: item.color }}>{item.tag}</span>
            <span className="text-[11px] text-[#E0F7FA]/70 truncate">{item.text}</span>
            {i === 0 && <span className="ml-auto text-[8px] text-[#E0F7FA]/30 font-mono flex-shrink-0">now</span>}
          </div>
        ))}
      </div>
    </div>
  );
}