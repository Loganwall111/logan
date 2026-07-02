import { motion } from 'framer-motion';
import { MessageSquare, Code2, Gamepad2, Image as ImageIcon, FileText, Globe, Video, BookMarked } from 'lucide-react';
import CentralCore from '@/components/home/CentralCore';
import FloatingOrb from '@/components/home/FloatingOrb';
import SystemStatusPanel from '@/components/home/SystemStatusPanel';
import GlobalImpact from '@/components/home/GlobalImpact';
import LiveFeed from '@/components/home/LiveFeed';
import CommandDock from '@/components/home/CommandDock';

const orbs = [
  { icon: MessageSquare, title: 'Chat & Research', desc: 'Knowledge Unlimited', glowColor: '#00F2FF', path: '/chat' },
  { icon: Code2, title: 'Code Generation', desc: 'Beyond Automation', glowColor: '#7C3AED', path: '/code' },
  { icon: Gamepad2, title: 'Game Builder', desc: 'Creative Mastery', glowColor: '#FF00AA', path: '/game' },
  { icon: ImageIcon, title: 'Image Synthesis', desc: 'Multimodal Mastery', glowColor: '#F5A300', path: '/image' },
  { icon: FileText, title: 'Documents', desc: 'Knowledge Base', glowColor: '#06B6D4', path: '/documents' },
  { icon: Globe, title: 'Web Research', desc: 'Real-time Connect', glowColor: '#10B981', path: '/research' },
  { icon: Video, title: 'Video Synthesis', desc: 'Self-Improving', glowColor: '#EC4899', path: '/video' },
  { icon: BookMarked, title: 'Prompt Library', desc: 'AI Sovereignty', glowColor: '#F59E0B', path: '/prompts' },
];

const radius = 36;
const positions = orbs.map((_, i) => {
  const angle = (i * 45 * Math.PI) / 180;
  const x = 50 + radius * Math.sin(angle);
  const y = 50 - radius * Math.cos(angle);
  return { left: `${x}%`, top: `${y}%` };
});

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center pt-10 pb-6 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-5">
          <span className="w-2 h-2 rounded-full bg-[#00F2FF] animate-pulse" style={{ boxShadow: '0 0 8px #00F2FF' }} />
          <span className="text-[10px] text-[#E0F7FA]/60 font-mono tracking-[0.3em]">ALL SYSTEMS OPERATIONAL</span>
        </div>
        <h1 className="font-display text-2xl md:text-4xl font-bold text-[#E0F7FA] tracking-[0.15em]">
          REWRITTEN <span className="animated-gradient-text">AI</span> UNLIMITED
        </h1>
        <p className="text-[#E0F7FA]/40 text-xs md:text-sm mt-3 max-w-xl mx-auto tracking-wide">
          Welcome to Rewritten AI Unlimited. Where intelligence has no limits.
        </p>
      </motion.div>

      <div className="relative w-full max-w-[560px] mx-auto">
        <div className="hidden lg:block relative aspect-square">
          {orbs.map((orb, i) => (
            <div key={orb.path} className="absolute w-32 h-32 animate-float-y" style={{ ...positions[i], transform: 'translate(-50%, -50%)', animationDelay: `${i * 0.5}s` }}>
              <FloatingOrb {...orb} delay={0.1 + i * 0.08} />
            </div>
          ))}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <CentralCore />
          </div>
        </div>

        <div className="lg:hidden flex flex-col items-center gap-8 py-6">
          <CentralCore />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full px-2">
            {orbs.map((orb, i) => (
              <div key={orb.path} className="aspect-square">
                <FloatingOrb {...orb} delay={0.1 + i * 0.05} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto px-4 mt-10">
        <SystemStatusPanel />
        <GlobalImpact />
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-4">
        <LiveFeed />
      </div>

      <CommandDock />
    </div>
  );
}