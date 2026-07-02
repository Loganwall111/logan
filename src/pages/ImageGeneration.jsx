import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Download, Loader2, Sparkles } from 'lucide-react';
import { generateImage } from '@/lib/ai';
import { loadMessages, saveMessages } from '@/lib/storage';

export default function ImageGeneration() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = loadMessages('image_gallery');
    if (saved.length > 0) {
      setGallery(saved);
      setCurrentImage(saved[0]);
    }
  }, []);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const promptParam = params.get('prompt');
    if (promptParam) setPrompt(promptParam);
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setError('');
    try {
      const url = await generateImage(prompt.trim());
      const newImage = { url, prompt: prompt.trim(), timestamp: Date.now() };
      setCurrentImage(newImage);
      const newGallery = [newImage, ...gallery].slice(0, 12);
      setGallery(newGallery);
      saveMessages('image_gallery', newGallery);
    } catch (e) {
      setError('Failed to generate image. Please try again.');
    }
    setIsGenerating(false);
  };

  const handleDownload = () => {
    if (!currentImage) return;
    const a = document.createElement('a');
    a.href = currentImage.url;
    a.download = 'rewritten-ai-image.png';
    a.target = '_blank';
    a.click();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="glass-panel border-b border-white/5 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5A300]/10" style={{ boxShadow: '0 0 20px #F5A30033' }}>
            <ImageIcon className="w-5 h-5 text-[#F5A300]" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Image Generation</h1>
            <p className="text-xs text-white/40">Create stunning visuals from text</p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 md:p-6 max-w-4xl w-full mx-auto">
        <div className="glass-panel rounded-2xl p-2 flex items-end gap-2 mb-6" style={{ boxShadow: '0 0 30px #F5A30011' }}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }}
            placeholder="Describe the image you want to create..."
            rows={2}
            className="flex-1 bg-transparent text-white placeholder-white/30 px-3 py-2.5 resize-none focus:outline-none text-sm"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="h-10 px-4 rounded-xl flex items-center gap-2 transition-all flex-shrink-0"
            style={{
              background: prompt.trim() && !isGenerating ? '#F5A300' : 'rgba(255,255,255,0.05)',
              boxShadow: prompt.trim() && !isGenerating ? '0 0 20px #F5A30066' : 'none',
            }}
          >
            {isGenerating ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Sparkles className="w-4 h-4 text-white" />}
            <span className="text-sm font-medium text-white">{isGenerating ? 'Generating...' : 'Generate'}</span>
          </button>
        </div>

        {currentImage && !isGenerating && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative rounded-2xl overflow-hidden border border-[#F5A300]/20 mb-6">
            <img src={currentImage.url} alt={currentImage.prompt} className="w-full" />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white/70 text-xs mb-2">{currentImage.prompt}</p>
              <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5A300] text-white text-xs font-medium">
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </motion.div>
        )}

        {isGenerating && (
          <div className="aspect-square max-w-md mx-auto rounded-2xl border border-[#F5A300]/20 glass-panel flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 text-[#F5A300] animate-spin mx-auto mb-3" />
              <p className="text-white/40 text-sm">Synthesizing image...</p>
            </div>
          </div>
        )}

        {error && !isGenerating && (
          <div className="glass-panel rounded-xl p-4 mb-6 border border-red-500/30">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {gallery.length > 0 && (
          <div>
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-3 font-mono">Gallery</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
              {gallery.map((img, i) => (
                <button key={i} onClick={() => setCurrentImage(img)} className="relative aspect-square rounded-lg overflow-hidden border border-white/5 hover:border-[#F5A300]/30 transition-all group">
                  <img src={img.url} alt={img.prompt} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}