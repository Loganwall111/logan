import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Video, Loader2, Download, Sparkles, Play } from 'lucide-react';
import { generateVideo } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';
import { playClick, playSuccess, playError } from '@/lib/sound';

const loadingStages = [
  'Initializing generation...',
  'Processing prompt...',
  'Rendering frames...',
  'Applying effects...',
  'Finalizing video...',
];

export default function VideoGeneration() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [loadingStage, setLoadingStage] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setPrompt(promptParam);

    const saved = loadMessages('video_gallery');
    if (saved.length > 0) {
      setGallery(saved);
      setCurrentVideo(saved[0]);
    }
  }, []);

  useEffect(() => {
    if (!isGenerating) return;
    const interval = setInterval(() => {
      setLoadingStage(prev => (prev + 1) % loadingStages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setCurrentVideo(null);
    setError('');
    playClick();
    try {
      const url = await generateVideo(prompt.trim());
      const newVideo = { url, prompt: prompt.trim(), timestamp: Date.now() };
      setCurrentVideo(newVideo);
      const newGallery = [newVideo, ...gallery].slice(0, 12);
      setGallery(newGallery);
      saveMessages('video_gallery', newGallery);
      playSuccess();
    } catch (e) {
      setError('Failed to generate video. Please try again.');
      playError();
    }
    setIsGenerating(false);
  };

  const handleDownload = () => {
    if (!currentVideo) return;
    const a = document.createElement('a');
    a.href = currentVideo.url;
    a.download = 'rewritten-ai-video.mp4';
    a.target = '_blank';
    a.click();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#EC4899]/10" style={{ boxShadow: '0 0 20px #EC489933' }}>
            <Video className="w-5 h-5 text-[#EC4899]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Video Generation</h1>
            <p className="text-xs text-white/40">Generate videos from text prompts</p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 md:p-6 max-w-4xl w-full mx-auto">
        <div className="glass-panel rounded-2xl p-2 flex items-end gap-2 mb-6" style={{ boxShadow: '0 0 30px #EC489911' }}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }}
            placeholder="Describe the video you want to create..."
            rows={2}
            className="flex-1 bg-transparent text-white placeholder-white/30 px-3 py-2.5 resize-none focus:outline-none text-sm"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="h-10 px-4 rounded-xl flex items-center gap-2 transition-all flex-shrink-0"
            style={{ background: prompt.trim() && !isGenerating ? '#EC4899' : 'rgba(255,255,255,0.05)', boxShadow: prompt.trim() && !isGenerating ? '0 0 20px #EC489966' : 'none' }}
          >
            {isGenerating ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Sparkles className="w-4 h-4 text-white" />}
            <span className="text-sm font-medium text-white">{isGenerating ? 'Generating...' : 'Generate'}</span>
          </button>
        </div>

        {isGenerating && (
          <div className="aspect-video max-w-2xl mx-auto rounded-2xl border border-[#EC4899]/20 glass-panel flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-10 h-10 text-[#EC4899] animate-spin mx-auto mb-4" />
              <p className="text-white/60 text-sm mb-1">{loadingStages[loadingStage]}</p>
              <p className="text-white/30 text-xs">This takes 30-60 seconds</p>
            </div>
          </div>
        )}

        {currentVideo && !isGenerating && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl overflow-hidden border border-[#EC4899]/20 mb-6">
            <video src={currentVideo.url} controls className="w-full bg-black" />
            <div className="p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white/70 text-xs mb-2">{currentVideo.prompt}</p>
              <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EC4899] text-white text-xs font-medium">
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </motion.div>
        )}

        {error && !isGenerating && (
          <div className="glass-panel rounded-xl p-4 mb-6 border border-red-500/30">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {!currentVideo && !isGenerating && (
          <div className="text-center mt-20">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[#EC4899]/10">
              <Video className="w-8 h-8 text-[#EC4899]/50" />
            </div>
            <p className="text-white/30 text-sm">Generate videos from text descriptions.</p>
          </div>
        )}

        {gallery.length > 0 && (
          <div>
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-3 font-mono">Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {gallery.map((vid, i) => (
                <button key={i} onClick={() => { setCurrentVideo(vid); playClick(); }} className="relative aspect-video rounded-lg overflow-hidden border border-white/5 hover:border-[#EC4899]/30 transition-all group">
                  <video src={vid.url} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                    <Play className="w-6 h-6 text-white/70" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}