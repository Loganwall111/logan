const metrics = [
  { label: 'Learning Rate', value: 'MAX' },
  { label: 'Adaptation', value: 'MAX' },
  { label: 'Response Time', value: 'MAX' },
  { label: 'Accuracy', value: 'MAX' },
  { label: 'Integrity', value: 'MAX' },
  { label: 'Integration', value: 'MAX' },
];

export default function SystemStatusPanel() {
  return (
    <div className="glass-panel rounded-2xl p-5 relative">
      <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#00F2FF]/15 text-[#00F2FF] text-[9px] font-mono tracking-[0.15em] border border-[#00F2FF]/30">OPTIMAL</div>
      <h3 className="text-[10px] text-[#E0F7FA]/50 font-mono tracking-[0.25em] uppercase mb-4">System Status</h3>
      <div className="flex items-center gap-5">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="#00F2FF" strokeWidth="5" strokeLinecap="round" strokeDasharray="283" strokeDashoffset="0" style={{ filter: 'drop-shadow(0 0 4px #00F2FF)' }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[#00F2FF] text-sm font-bold font-mono">100%</div>
        </div>
        <div className="flex-1 space-y-1.5">
          {metrics.map((m) => (
            <div key={m.label} className="flex items-center justify-between text-[11px]">
              <span className="text-[#E0F7FA]/50">{m.label}</span>
              <span className="text-[#00F2FF] font-mono tracking-[0.1em]">{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}