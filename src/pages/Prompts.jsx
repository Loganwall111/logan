import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Search, ArrowRight, Plus, Trash2, X } from 'lucide-react';
import { promptTemplates } from '@/lib/prompts';
import { loadMessages, saveMessages } from '@/lib/storage';
import { playClick } from '@/lib/sound';

const modeColors = {
  chat: '#00F5FF', code: '#7C3AED', game: '#FF00AA', image: '#F5A300',
  documents: '#06B6D4', research: '#10B981',
};

const modeLabels = {
  chat: 'Chat', code: 'Code', game: 'Game', image: 'Image',
  documents: 'Documents', research: 'Research',
};

export default function Prompts() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [customPrompts, setCustomPrompts] = useState(loadMessages('custom_prompts'));
  const [showForm, setShowForm] = useState(false);
  const [newPrompt, setNewPrompt] = useState({ title: '', prompt: '', mode: 'chat' });

  const categories = ['All', ...new Set(promptTemplates.map(p => p.category))];

  const filtered = promptTemplates.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.prompt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUse = (prompt, mode) => {
    playClick();
    const path = mode === 'research' ? '/research' : `/${mode}`;
    window.location.href = `${path}?prompt=${encodeURIComponent(prompt)}`;
  };

  const handleSaveCustom = () => {
    if (!newPrompt.title || !newPrompt.prompt) return;
    const saved = [...customPrompts, { ...newPrompt, id: Date.now() }];
    setCustomPrompts(saved);
    saveMessages('custom_prompts', saved);
    setNewPrompt({ title: '', prompt: '', mode: 'chat' });
    setShowForm(false);
    playClick();
  };

  const handleDeleteCustom = (id) => {
    const saved = customPrompts.filter(p => p.id !== id);
    setCustomPrompts(saved);
    saveMessages('custom_prompts', saved);
    playClick();
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Prompt Library</h1>
        <p className="text-white/40 text-sm mt-1">Pre-built and custom prompt templates</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 glass-panel rounded-xl p-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-white/30 ml-2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search prompts..." className="flex-1 bg-transparent text-white placeholder-white/30 px-2 py-2 focus:outline-none text-sm" />
        </div>
        <button onClick={() => { setShowForm(!showForm); playClick(); }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass-panel hover:bg-white/5 transition-colors text-sm text-white/70">
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />} {showForm ? 'Cancel' : 'New Prompt'}
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glass-panel rounded-xl p-4 mb-6 space-y-3 overflow-hidden">
          <input value={newPrompt.title} onChange={(e) => setNewPrompt({ ...newPrompt, title: e.target.value })} placeholder="Prompt title..." className="w-full bg-white/5 rounded-lg px-3 py-2 text-white placeholder-white/30 focus:outline-none text-sm" />
          <textarea value={newPrompt.prompt} onChange={(e) => setNewPrompt({ ...newPrompt, prompt: e.target.value })} placeholder="Enter your prompt..." rows={3} className="w-full bg-white/5 rounded-lg px-3 py-2 text-white placeholder-white/30 focus:outline-none text-sm resize-none" />
          <div className="flex items-center gap-2">
            <select value={newPrompt.mode} onChange={(e) => setNewPrompt({ ...newPrompt, mode: e.target.value })} className="bg-white/5 rounded-lg px-3 py-2 text-white text-sm focus:outline-none">
              {Object.entries(modeLabels).map(([key, label]) => <option key={key} value={key} className="bg-[#0D0D1A]">{label}</option>)}
            </select>
            <button onClick={handleSaveCustom} className="ml-auto px-4 py-2 rounded-lg bg-[#F59E0B] text-white text-sm font-medium">Save</button>
          </div>
        </motion.div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map(cat => (
          <button key={cat} onClick={() => { setActiveCategory(cat); playClick(); }} className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${activeCategory === cat ? 'bg-[#F59E0B]/20 text-[#F59E0B]' : 'glass-panel text-white/40 hover:text-white/70'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {filtered.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="glass-panel rounded-xl p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${modeColors[p.mode]}20`, color: modeColors[p.mode] }}>{modeLabels[p.mode]}</span>
              <span className="text-xs text-white/30">{p.category}</span>
            </div>
            <h3 className="text-white font-medium text-sm mb-2">{p.title}</h3>
            <p className="text-white/40 text-xs flex-1 mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.prompt}</p>
            <button onClick={() => handleUse(p.prompt, p.mode)} className="flex items-center gap-1 text-xs self-start" style={{ color: modeColors[p.mode] }}>
              Use <ArrowRight className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>

      {customPrompts.length > 0 && (
        <div>
          <h3 className="text-xs text-white/40 uppercase tracking-wider mb-3 font-mono">Custom Prompts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {customPrompts.map((p) => (
              <div key={p.id} className="glass-panel rounded-xl p-4 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${modeColors[p.mode]}20`, color: modeColors[p.mode] }}>{modeLabels[p.mode]}</span>
                  <button onClick={() => handleDeleteCustom(p.id)} className="text-white/30 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="text-white font-medium text-sm mb-2">{p.title}</h3>
                <p className="text-white/40 text-xs flex-1 mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.prompt}</p>
                <button onClick={() => handleUse(p.prompt, p.mode)} className="flex items-center gap-1 text-xs self-start" style={{ color: modeColors[p.mode] }}>
                  Use <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}