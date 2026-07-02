const labels = ['REASON', 'CREATE', 'EVOLVE', 'ADAPT', 'CONNECT', 'TRANSCEND'];

export default function CentralCore() {
  return (
    <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border border-[#00F2FF]/15 animate-rotate-slow" style={{ borderTopColor: 'rgba(0,242,255,0.5)', borderRightColor: 'rgba(124,58,237,0.3)' }} />
      <div className="absolute inset-4 rounded-full border border-[#7C3AED]/15" />
      <div className="absolute inset-8 rounded-full border border-[#00F2FF]/8" />

      <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full glass-panel-strong flex flex-col items-center justify-center" style={{ boxShadow: '0 0 60px rgba(0,242,255,0.25), inset 0 0 50px rgba(0,242,255,0.12)' }}>
        <span className="text-6xl md:text-7xl text-[#00F2FF] animate-infinity font-light leading-none" style={{ textShadow: '0 0 30px rgba(0,242,255,0.8)' }}>∞</span>
      </div>

      <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-x-3 gap-y-1 w-60">
        {labels.map((l) => (
          <span key={l} className="text-[8px] md:text-[9px] text-[#E0F7FA]/45 font-mono tracking-[0.2em]">{l}</span>
        ))}
      </div>
    </div>
  );
}