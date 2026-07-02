import { Globe } from 'lucide-react';

const stats = [
  { label: 'Projects', value: '1,228,842' },
  { label: 'Users', value: '8,745,221' },
  { label: 'Ideas Generated', value: '∞' },
  { label: 'Worlds Impacted', value: '∞' },
];

export default function GlobalImpact() {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[10px] text-[#E0F7FA]/50 font-mono tracking-[0.25em] uppercase">Global Impact</h3>
        <Globe className="w-4 h-4 text-[#10B981] animate-spin" style={{ animationDuration: '12s', filter: 'drop-shadow(0 0 6px #10B98166)' }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-xl font-display font-bold text-[#E0F7FA] tracking-tight">{s.value}</div>
            <div className="text-[9px] text-[#E0F7FA]/40 uppercase tracking-[0.1em] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}