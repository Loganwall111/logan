import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Code2, Gamepad2, Image as ImageIcon, FileText, Globe, Video, BookMarked, History as HistoryIcon, Volume2, VolumeX, Zap, ZapOff } from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, playClick } from '@/lib/sound';
import { getModelPreference, setModelPreference } from '@/lib/storage';

const mainNavItems = [
  { path: '/', label: 'Dashboard', short: 'Home', icon: Home, color: '#00F2FF' },
  { path: '/chat', label: 'Chat & Research', short: 'Chat', icon: MessageSquare, color: '#00F2FF' },
  { path: '/code', label: 'Code Generation', short: 'Code', icon: Code2, color: '#7C3AED' },
  { path: '/game', label: 'Game Builder', short: 'Game', icon: Gamepad2, color: '#FF00AA' },
  { path: '/image', label: 'Image Generation', short: 'Image', icon: ImageIcon, color: '#F5A300' },
];

const extraNavItems = [
  { path: '/documents', label: 'Documents', icon: FileText, color: '#06B6D4' },
  { path: '/research', label: 'Web Research', icon: Globe, color: '#10B981' },
  { path: '/video', label: 'Video Generation', icon: Video, color: '#EC4899' },
  { path: '/prompts', label: 'Prompt Library', icon: BookMarked, color: '#F59E0B' },
  { path: '/history', label: 'History', icon: HistoryIcon, color: '#8B5CF6' },
];

export default function Sidebar() {
  const location = useLocation();
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [advancedModel, setAdvancedModel] = useState(getModelPreference() === 'advanced');

  const toggleSound = () => {
    const newVal = !soundOn;
    setSoundOn(newVal);
    setSoundEnabled(newVal);
    if (newVal) playClick();
  };

  const toggleModel = () => {
    const newVal = !advancedModel;
    setAdvancedModel(newVal);
    setModelPreference(newVal ? 'advanced' : 'standard');
    playClick();
  };

  const handleNavClick = () => playClick();

  const renderNavItem = (item) => {
    const isActive = location.pathname === item.path;
    return (
      <Link key={item.path} to={item.path} onClick={handleNavClick} className={`group flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${isActive ? 'bg-[#00F2FF]/8' : 'hover:bg-white/5'}`} style={isActive ? { boxShadow: `inset 0 0 20px ${item.color}18` } : {}}>
        <item.icon className={`w-4 h-4 transition-colors`} style={{ color: isActive ? item.color : 'rgba(224,247,250,0.4)' }} strokeWidth={1.5} />
        <span className={`text-[11px] uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-[#E0F7FA]' : 'text-[#E0F7FA]/40 group-hover:text-[#E0F7FA]/70'}`}>{item.label}</span>
        {isActive && <div className="ml-auto w-1 h-1 rounded-full" style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }} />}
      </Link>
    );
  };

  return (
    <>
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-60 glass-panel border-r border-[#00F2FF]/8 flex-col z-40">
        <div className="p-6">
          <Link to="/" onClick={handleNavClick} className="block">
            <div className="font-display text-base font-bold text-[#E0F7FA] tracking-[0.1em]">REWRITTEN AI</div>
            <div className="font-display text-[10px] text-[#00F2FF] tracking-[0.4em] mt-0.5">UNLIMITED</div>
          </Link>
        </div>
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {mainNavItems.map(renderNavItem)}
          <div className="my-3 px-4">
            <div className="h-px bg-[#00F2FF]/8" />
          </div>
          {extraNavItems.map(renderNavItem)}
        </nav>
        <div className="p-4 border-t border-[#00F2FF]/8">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-white/5 mb-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00F2FF] to-[#7C3AED] flex items-center justify-center text-[11px] font-bold text-white">U</div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-[#E0F7FA]/70 truncate">User</div>
              <div className="text-[8px] text-[#00F2FF] font-mono tracking-[0.15em]">PREMIUM</div>
            </div>
            <span className="text-[#00F2FF] text-sm" style={{ textShadow: '0 0 8px #00F2FF66' }}>∞</span>
          </div>
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-1.5 text-[9px] text-[#E0F7FA]/30 font-mono tracking-[0.15em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              ONLINE
            </div>
            <button onClick={toggleModel} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors" title={advancedModel ? 'Opus 4.8 (uses more credits)' : 'Standard model (saves credits)'}>
              {advancedModel ? <Zap className="w-3.5 h-3.5 text-[#F5A300]" strokeWidth={1.5} style={{ filter: 'drop-shadow(0 0 4px #F5A30088)' }} /> : <ZapOff className="w-3.5 h-3.5 text-[#E0F7FA]/30" strokeWidth={1.5} />}
            </button>
            <button onClick={toggleSound} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors" title={soundOn ? 'Sound On' : 'Sound Off'}>
              {soundOn ? <Volume2 className="w-3.5 h-3.5 text-[#00F2FF]" strokeWidth={1.5} /> : <VolumeX className="w-3.5 h-3.5 text-[#E0F7FA]/30" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel-strong border-t border-[#00F2FF]/10 z-40">
        <div className="flex justify-around py-2">
          {mainNavItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={handleNavClick} className="flex flex-col items-center gap-1 px-2 py-1">
                <item.icon className="w-5 h-5" strokeWidth={1.5} style={{ color: isActive ? item.color : 'rgba(224,247,250,0.3)' }} />
                <span className="text-[9px] tracking-[0.1em] uppercase" style={{ color: isActive ? item.color : 'rgba(224,247,250,0.3)' }}>{item.short}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}