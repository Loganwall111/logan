import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Power } from 'lucide-react';
import { speak } from '@/lib/voice';
import { playBoot } from '@/lib/sound';

export default function BootScreen({ onComplete }) {
  const [phase, setPhase] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  const bootLines = [
    '> Initializing Rewritten AI Unlimited...',
    '> Loading neural core...',
    '> Establishing Claude Opus connection...',
    '> Mounting cognitive modules...',
    '> Booting voice synthesis...',
    '> Calibrating response engine...',
    '> Rendering command interface...',
    '> System ready.',
  ];

  useEffect(() => {
    if (phase !== 'booting') return;

    playBoot();

    const greetTimer = setTimeout(() => {
      speak('Rewritten AI Unlimited. Online. Welcome back. All systems operational. How can I assist you today?');
    }, 1500);

    const lineInterval = setInterval(() => {
      setCurrentLine(prev => {
        if (prev >= bootLines.length - 1) { clearInterval(lineInterval); return prev; }
        return prev + 1;
      });
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(progressInterval); return 100; }
        return prev + 2;
      });
    }, 30);

    const completeTimer = setTimeout(() => onComplete(), 5500);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
      clearTimeout(greetTimer);
      clearTimeout(completeTimer);
    };
  }, [phase]);

  if (phase === 'idle') {
    return (
      <div className="fixed inset-0 z-50 bg-[#0A0A0F] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00F5FF]/5 rounded-full blur-[100px] animate-pulse" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-2" style={{ textShadow: '0 0 30px rgba(0, 245, 255, 0.5)' }}>
            REWRITTEN
          </h1>
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00F5FF]" />
            <span className="font-display text-lg md:text-xl text-[#00F5FF] tracking-[0.3em]">AI UNLIMITED</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00F5FF]" />
          </div>
          <motion.button onClick={() => setPhase('booting')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group relative px-8 py-3 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="absolute inset-0 border border-[#00F5FF]/40 rounded-full group-hover:border-[#00F5FF] transition-colors" style={{ boxShadow: '0 0 30px rgba(0, 245, 255, 0.3)' }} />
            <div className="relative flex items-center gap-2 text-white">
              <Power className="w-4 h-4 text-[#00F5FF]" />
              <span className="font-mono text-sm tracking-wider">TAP TO INITIALIZE</span>
            </div>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0F] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 scanlines pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00F5FF]/5 rounded-full blur-[100px] animate-pulse" />
      <div className="relative z-10 text-center mb-12">
        <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight glitch-text text-white" data-text="REWRITTEN">
          REWRITTEN
        </h1>
        <div className="flex items-center justify-center gap-3 mt-2">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00F5FF]" />
          <span className="font-display text-lg md:text-xl text-[#00F5FF] tracking-[0.3em]">AI UNLIMITED</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00F5FF]" />
        </div>
      </div>
      <div className="relative z-10 font-mono text-xs md:text-sm text-[#00F5FF]/70 h-40 w-[90%] max-w-md">
        {bootLines.slice(0, currentLine + 1).map((line, i) => (
          <div key={i} className="mb-1 animate-fadeIn">{line}</div>
        ))}
      </div>
      <div className="relative z-10 w-[90%] max-w-md mt-6">
        <div className="h-1 bg-[#1a1a2e] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#00F5FF] via-[#7C3AED] to-[#FF00AA] transition-all duration-75" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between mt-2 font-mono text-xs text-[#00F5FF]/50">
          <span>SYSTEM BOOT</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}