import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { playClick } from '@/lib/sound';

export default function FloatingOrb({ icon: Icon, title, desc, glowColor, path, delay, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className={className}
    >
      <Link
        to={path}
        onClick={playClick}
        className="group relative w-full h-full rounded-full flex flex-col items-center justify-center text-center p-2 glass-panel hover:-translate-y-1.5 transition-all duration-300"
        style={{ borderColor: `${glowColor}33`, boxShadow: `0 0 25px ${glowColor}1a` }}
      >
        <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1 transition-transform group-hover:scale-110" style={{ background: `${glowColor}1a`, boxShadow: `0 0 15px ${glowColor}33` }}>
          <Icon className="w-4 h-4" style={{ color: glowColor }} />
        </div>
        <div className="text-[9px] md:text-[10px] font-semibold text-[#E0F7FA] tracking-wide leading-tight px-1">{title}</div>
        <div className="text-[7px] md:text-[8px] text-[#E0F7FA]/35 tracking-[0.15em] uppercase mt-0.5">{desc}</div>
        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: `inset 0 0 30px ${glowColor}33, 0 0 30px ${glowColor}55` }} />
      </Link>
    </motion.div>
  );
}