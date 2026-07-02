import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Code2, Gamepad2, Image as ImageIcon, Video, FileText, Clock, Copy, Check, Download, Trash2, DownloadCloud } from 'lucide-react';
import { loadMessages, saveMessages } from '@/lib/storage';
import { extractCode } from '@/lib/codeUtils';
import { playClick } from '@/lib/sound';

const modeConfig = {
  chat: { label: 'Chat', path: '/chat', color: '#00F5FF', icon: MessageSquare },
  code: { label: 'Code', path: '/code', color: '#7C3AED', icon: Code2 },
  game: { label: 'Game', path: '/game', color: '#FF00AA', icon: Gamepad2 },
  image: { label: 'Image', path: '/image', color: '#F5A300', icon: ImageIcon },
  video: { label: 'Video', path: '/video', color: '#EC4899', icon: Video },
  documents: { label: 'Document', path: '/documents', color: '#06B6D4', icon: FileText },
};

export default function History() {
  const [items, setItems] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const history = [];

    ['chat', 'code', 'game', 'documents'].forEach(mode => {
      const msgs = loadMessages(mode);
      msgs.forEach((msg, i) => {
        if (msg.role === 'user') {
          history.push({
            id: `${mode}-${i}`,
            mode,
            prompt: msg.content,
            timestamp: msg.timestamp || Date.now() - (msgs.length - i) * 60000,
            response: msgs[i + 1]?.content || '',
          });
        }
      });
    });

    const images = loadMessages('image_gallery');
    images.forEach((img, i) => {
      history.push({ id: `image-${i}`, mode: 'image', prompt: img.prompt, timestamp: img.timestamp || Date.now(), preview: img.url });
    });

    const videos = loadMessages('video_gallery');
    videos.forEach((vid, i) => {
      history.push({ id: `video-${i}`, mode: 'video', prompt: vid.prompt, timestamp: vid.timestamp || Date.now(), preview: vid.url });
    });

    history.sort((a, b) => b.timestamp - a.timestamp);
    setItems(history);
  }, []);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    playClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (item) => {
    playClick();
    if (item.preview) {
      const a = document.createElement('a');
      a.href = item.preview;
      a.download = `rewritten-ai-${item.mode}`;
      a.target = '_blank';
      a.click();
    } else if (item.response) {
      const code = extractCode(item.response);
      const content = code || item.response;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rewritten-ai-${item.mode}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleExportAll = () => {
    playClick();
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rewritten-ai-history.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAll = () => {
    ['chat', 'code', 'game', 'documents', 'image_gallery', 'video_gallery', 'research_history', 'custom_prompts'].forEach(key => {
      saveMessages(key, []);
    });
    setItems([]);
    playClick();
  };

  const formatTime = (ts) => {
    const date = new Date(ts);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">History</h1>
          <p className="text-white/40 text-sm mt-1">All your past work in one place</p>
        </div>
        {items.length > 0 && (
          <div className="flex gap-2">
            <button onClick={handleExportAll} className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass-panel hover:bg-white/5 transition-colors text-sm text-white/70">
              <DownloadCloud className="w-4 h-4" /> Export All
            </button>
            <button onClick={handleClearAll} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-colors text-sm text-red-400">
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center mt-20">
          <Clock className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/30 text-sm">No history yet. Start creating to see your work here.</p>
        </div>
      ) : (
        <div className="space-y-3 max-w-3xl">
          {items.map((item, i) => {
            const config = modeConfig[item.mode];
            if (!config) return null;
            const Icon = config.icon;
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="glass-panel rounded-xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${config.color}15`, boxShadow: `0 0 15px ${config.color}33` }}>
                  <Icon className="w-5 h-5" style={{ color: config.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white/80 text-sm truncate">{item.prompt}</p>
                  <p className="text-white/30 text-xs mt-0.5">{config.label} · {formatTime(item.timestamp)}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleCopy(item.id, item.prompt)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors text-white/40 hover:text-white">
                    {copiedId === item.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  {(item.response || item.preview) && (
                    <button onClick={() => handleDownload(item)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors text-white/40 hover:text-white">
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}