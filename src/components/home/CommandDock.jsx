import { Link } from 'react-router-dom';
import { Home, Sparkles, Compass, Database, Users, Settings } from 'lucide-react';
import { playClick } from '@/lib/sound';

const leftDock = [
  { icon: Home, label: 'HOME', path: '/' },
  { icon: Sparkles, label: 'CREATE', path: '/code' },
  { icon: Compass, label: 'EXPLORE', path: '/research' },
];

const rightDock = [
  { icon: Database, label: 'MEMORY', path: '/history' },
  { icon: Users, label: 'COLLAB', path: '/chat' },
  { icon: Settings, label: 'SETTINGS', path: '/prompts' },
];

export default function CommandDock() {
  const renderItem = (item) => (
    <Link key={item.label} to={item.path} onClick={playClick} className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl hover:bg-[#00F2FF]/10 transition-colors group">
      <item.icon className="w-4 h-4 text-[#E0F7FA]/50 group-hover:text-[#00F2FF] transition-colors" />
      <span className="text-[8px] text-[#E0F7FA]/40 group-hover:text-[#00F2FF] font-mono tracking-[0.15em] transition-colors">{item.label}</span>
    </Link>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 mt-10 mb-8">
      <div className="glass-panel-strong rounded-2xl px-3 py-2 flex items-center justify-around">
        {leftDock.map(renderItem)}
        <Link to="/" onClick={playClick} className="w-11 h-11 rounded-full flex items-center justify-center mx-1 bg-[#00F2FF]/10 border border-[#00F2FF]/30" style={{ boxShadow: '0 0 20px rgba(0,242,255,0.3)' }}>
          <span className="text-2xl text-[#00F2FF] font-light" style={{ textShadow: '0 0 12px rgba(0,242,255,0.8)' }}>∞</span>
        </Link>
        {rightDock.map(renderItem)}
      </div>
      <p className="text-center text-[9px] text-[#E0F7FA]/30 font-mono tracking-[0.3em] mt-5">
        THINK WITHOUT LIMITS · CREATE WITHOUT BOUNDARIES · REWRITE EVERYTHING
      </p>
    </div>
  );
}