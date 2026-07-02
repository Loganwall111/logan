import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { playClick } from '@/lib/sound';

export default function ModeCard({ icon: Icon, title, description, glowColor, path, delay }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}>
      <Link to={path} onClick={playClick} className="group relative glass-panel rounded-2xl p-6 overflow-hidden block transition-all duration-300 hover:-translate-y-1">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 50% 0%, ${glowColor}22, transparent 70%)` }} />
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110" style={{ background: `${glowColor}1a`, boxShadow: `0 0 30px ${glowColor}44` }}>
            <Icon className="w-7 h-7" style={{ color: glowColor }} />
          </div>
          <h3 className="font-display text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-sm text-white/50 mb-4">{description}</p>
          <div className="flex items-center gap-1.5 text-xs font-mono transition-colors" style={{ color: glowColor }}>
            ENTER <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px opacity-50" style={{ background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)` }} />
      </Link>
    </motion.div>
  );
}