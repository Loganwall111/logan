import { useState, useRef } from 'react';
import { Mic, X, Volume2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createRecognition, speak, stopSpeaking, isVoiceSupported } from '@/lib/voice';
import { generateChatResponse } from '@/lib/ai';
import { stripMarkdown } from '@/lib/codeUtils';

export default function FloatingMic() {
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  if (!isVoiceSupported()) return null;

  const handleMicClick = () => {
    if (listening) { recognitionRef.current?.stop(); return; }
    stopSpeaking();
    setSpeaking(false);
    setTranscript('');
    setResponse('');
    setError('');
    setShowPanel(true);
    setListening(true);

    const recognition = createRecognition(
      (text) => { setTranscript(text); setListening(false); processQuery(text); },
      () => setListening(false),
      (err) => {
        setListening(false);
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          setError('Microphone access denied. Please allow microphone permissions in your browser settings.');
        } else if (err === 'no-speech') {
          setError('No speech detected. Please try again.');
        } else {
          setError('Speech recognition error. Please try again.');
        }
      }
    );
    if (recognition) { recognitionRef.current = recognition; recognition.start(); }
    else {
      setListening(false);
      setError('Speech recognition is not supported in this browser. Try Chrome or Edge.');
    }
  };

  const processQuery = async (text) => {
    setLoading(true);
    try {
      const result = await generateChatResponse(text);
      setResponse(result);
      setLoading(false);
      setSpeaking(true);
      speak(stripMarkdown(result), () => setSpeaking(false));
    } catch (e) {
      setResponse('I encountered an error processing your request.');
      setLoading(false);
      setError('Failed to get a response. Please try again.');
    }
  };

  const handleClose = () => {
    stopSpeaking();
    recognitionRef.current?.stop();
    setListening(false);
    setSpeaking(false);
    setShowPanel(false);
    setError('');
  };

  return (
    <>
      <motion.button
        onClick={handleMicClick}
        className="fixed bottom-20 md:bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          background: listening ? '#FF00AA' : speaking ? '#7C3AED' : '#00F5FF',
          boxShadow: `0 0 ${listening || speaking ? '40px' : '25px'} ${listening ? '#FF00AA66' : speaking ? '#7C3AED66' : '#00F5FF66'}`,
        }}
      >
        {(listening || speaking) && (
          <span className="absolute inset-0 rounded-full animate-ping" style={{ background: listening ? '#FF00AA' : '#7C3AED', opacity: 0.4 }} />
        )}
        {listening ? (
          <div className="flex items-end gap-0.5 h-5 relative z-10">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="w-1 bg-white rounded-full animate-waveform" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        ) : speaking ? (
          <Volume2 className="w-6 h-6 text-white relative z-10" />
        ) : (
          <Mic className="w-6 h-6 text-white relative z-10" />
        )}
      </motion.button>

      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-36 md:bottom-24 right-6 z-50 w-[90%] max-w-md glass-panel-strong rounded-2xl p-5"
          >
            <button onClick={handleClose} className="absolute top-3 right-3 text-white/40 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
            {listening && (
              <div className="text-center py-4">
                <p className="text-[#FF00AA] text-sm font-mono mb-2">LISTENING</p>
                <p className="text-white/50 text-xs">Speak now — say anything</p>
              </div>
            )}
            {transcript && (
              <div className="mb-3">
                <p className="text-xs text-[#00F5FF]/50 mb-1 font-mono">YOU SAID:</p>
                <p className="text-white text-sm">{transcript}</p>
              </div>
            )}
            {loading && (
              <div className="flex items-center gap-2 text-white/50 text-sm py-2">
                <Loader2 className="w-4 h-4 text-[#00F5FF] animate-spin" />
                Processing...
              </div>
            )}
            {response && (
              <div>
                <p className="text-xs text-[#7C3AED]/70 mb-1 font-mono">AI RESPONSE:</p>
                <p className="text-white/80 text-sm leading-relaxed">{response}</p>
              </div>
            )}
            {error && (
              <div className="mt-2">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}