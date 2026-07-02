const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };


const synthesis = typeof window !== 'undefined' ? window.speechSynthesis : null;

export function isVoiceSupported() {
  return typeof window !== 'undefined' &&
    ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
}

export function createRecognition(onResult, onEnd, onError) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };
  recognition.onend = onEnd;
  recognition.onerror = (event) => {
    onError?.(event.error || 'unknown');
  };

  return recognition;
}

let currentAudio = null;

export async function speak(text, onEnd) {
  stopSpeaking();

  if (!text || text.trim().length === 0) { onEnd?.(); return; }

  const truncated = text.slice(0, 5000);

  try {
    const result = await db.integrations.Core.GenerateSpeech({
      text: truncated,
      voice: 'honey',
    });

    if (!result?.url) { onEnd?.(); return; }

    const audio = new Audio(result.url);
    currentAudio = audio;
    audio.onended = () => { currentAudio = null; onEnd?.(); };
    audio.onerror = () => { currentAudio = null; onEnd?.(); };
    await audio.play();
  } catch (e) {
    currentAudio = null;
    // Fallback to browser TTS if the integration fails
    fallbackSpeak(text, onEnd);
  }
}

function fallbackSpeak(text, onEnd) {
  if (!synthesis) { onEnd?.(); return; }
  synthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const setVoiceAndSpeak = () => {
    const voices = synthesis.getVoices();
    const preferredVoice =
      voices.find(v => v.name.includes('Google') && v.lang.startsWith('en')) ||
      voices.find(v => v.name.includes('Samantha')) ||
      voices.find(v => v.name.includes('Alex')) ||
      voices.find(v => v.name.includes('Daniel')) ||
      voices.find(v => v.lang.startsWith('en') && v.localService) ||
      voices.find(v => v.lang.startsWith('en'));
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onend = onEnd || (() => {});
    utterance.onerror = () => onEnd?.();
    synthesis.speak(utterance);
  };

  if (synthesis.getVoices().length === 0) {
    synthesis.onvoiceschanged = setVoiceAndSpeak;
    setTimeout(() => { if (synthesis && !synthesis.speaking) setVoiceAndSpeak(); }, 500);
  } else {
    setVoiceAndSpeak();
  }
}

export function stopSpeaking() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (synthesis) synthesis.cancel();
}