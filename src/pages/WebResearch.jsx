import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Search, Loader2, ExternalLink, Download } from 'lucide-react';
import { webResearch } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';
import { playClick, playSuccess, playError } from '@/lib/sound';

export default function WebResearch() {
  const [query, setQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setQuery(promptParam);

    const saved = loadMessages('research_history');
    if (saved.length > 0) setHistory(saved);
  }, []);

  const handleSearch = async () => {
    if (!query.trim() || isGenerating) return;
    setIsGenerating(true);
    setResult(null);
    playClick();
    try {
      const res = await webResearch(query.trim());
      setResult(res);
      const newItem = { prompt: query.trim(), result: res, timestamp: Date.now() };
      const newHistory = [newItem, ...history].slice(0, 10);
      setHistory(newHistory);
      saveMessages('research_history', newHistory);
      playSuccess();
    } catch (e) {
      setResult({ summary: 'Error performing research. Please try again.', key_findings: [], sources: [] });
      playError();
    }
    setIsGenerating(false);
  };

  const handleExport = () => {
    if (!result) return;
    playClick();
    const text = `Research Query: ${query}\n\nSummary:\n${result.summary}\n\nKey Findings:\n${result.key_findings?.map(f => `- ${f}`).join('\n')}\n\nSources:\n${result.sources?.map(s => `- ${s.title}: ${s.url}`).join('\n')}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'research-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#10B981]/10" style={{ boxShadow: '0 0 20px #10B98133' }}>
            <Globe className="w-5 h-5 text-[#10B981]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Web Research</h1>
            <p className="text-xs text-white/40">Real-time web search with cited sources</p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 md:p-6 max-w-4xl w-full mx-auto">
        <div className="glass-panel rounded-2xl p-2 flex items-end gap-2 mb-6" style={{ boxShadow: '0 0 30px #10B98111' }}>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSearch(); } }}
            placeholder="Research any topic..."
            rows={2}
            className="flex-1 bg-transparent text-white placeholder-white/30 px-3 py-2.5 resize-none focus:outline-none text-sm"
          />
          <button
            onClick={handleSearch}
            disabled={!query.trim() || isGenerating}
            className="h-10 px-4 rounded-xl flex items-center gap-2 transition-all flex-shrink-0"
            style={{ background: query.trim() && !isGenerating ? '#10B981' : 'rgba(255,255,255,0.05)', boxShadow: query.trim() && !isGenerating ? '0 0 20px #10B98166' : 'none' }}
          >
            {isGenerating ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Search className="w-4 h-4 text-white" />}
            <span className="text-sm font-medium text-white">{isGenerating ? 'Searching...' : 'Search'}</span>
          </button>
        </div>

        {isGenerating && (
          <div className="text-center py-20">
            <Loader2 className="w-8 h-8 text-[#10B981] animate-spin mx-auto mb-4" />
            <p className="text-white/40 text-sm">Searching the web...</p>
          </div>
        )}

        {result && !isGenerating && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-[#10B981] uppercase tracking-wider">Summary</h3>
                <button onClick={handleExport} className="flex items-center gap-1.5 text-xs text-white/50 hover:text-[#10B981] transition-colors">
                  <Download className="w-3.5 h-3.5" /> Export
                </button>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{result.summary}</p>
            </div>

            {result.key_findings && result.key_findings.length > 0 && (
              <div className="glass-panel rounded-2xl p-5">
                <h3 className="font-display text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Key Findings</h3>
                <ul className="space-y-2">
                  {result.key_findings.map((finding, i) => (
                    <li key={i} className="text-white/70 text-sm flex gap-2">
                      <span className="text-[#10B981] mt-0.5">▸</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.sources && result.sources.length > 0 && (
              <div className="glass-panel rounded-2xl p-5">
                <h3 className="font-display text-sm font-bold text-[#10B981] uppercase tracking-wider mb-3">Sources</h3>
                <div className="space-y-2">
                  {result.sources.map((source, i) => (
                    <a key={i} href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/60 hover:text-[#10B981] transition-colors group">
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate group-hover:underline">{source.title || source.url}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {!result && !isGenerating && (
          <div className="text-center mt-20">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[#10B981]/10">
              <Globe className="w-8 h-8 text-[#10B981]/50" />
            </div>
            <p className="text-white/30 text-sm">Search the web for real-time information.</p>
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-3 font-mono">Recent Searches</h3>
            <div className="space-y-2">
              {history.map((item, i) => (
                <button key={i} onClick={() => { setQuery(item.prompt); setResult(item.result); playClick(); }} className="w-full text-left glass-panel rounded-xl p-3 hover:bg-white/5 transition-colors">
                  <p className="text-white/60 text-sm truncate">{item.prompt}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}