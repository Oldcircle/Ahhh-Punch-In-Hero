import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Machine } from './components/Machine';
import { getBossReview } from './services/geminiService';
import { GameState, BossReview, Language } from './types';
import { getTranslation } from './translations';

const THRESHOLD = 30; // Minimum volume to start filling the bar
const FILL_RATE = 0.8; // How fast the bar fills
const DECAY_RATE = 1.5; // How fast the bar drops if you stop screaming

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [volume, setVolume] = useState(0);
  const [progress, setProgress] = useState(0);
  const [review, setReview] = useState<BossReview | null>(null);
  
  // Auto-detect language
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof navigator !== 'undefined' && navigator.language.startsWith('zh')) {
      return 'zh';
    }
    return 'en';
  });
  
  const t = getTranslation(language);

  // Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);

  // Game Stats Refs
  const maxVolumeRef = useRef(0);
  const startTimeRef = useRef(0);

  const cleanupAudio = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (sourceRef.current) sourceRef.current.disconnect();
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
       audioContextRef.current.close();
    }
    audioContextRef.current = null;
  };

  const startAudio = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      sourceRef.current.connect(analyserRef.current);
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      setGameState(GameState.READY);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert(t.error.mic);
    }
  };

  const startGame = () => {
    setGameState(GameState.SCREAMING);
    setProgress(0);
    maxVolumeRef.current = 0;
    startTimeRef.current = Date.now();
    loop();
  };

  const finishGame = useCallback(async (success: boolean) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setGameState(success ? GameState.SUCCESS : GameState.FAILED);
    
    // Brief pause before getting review
    setTimeout(async () => {
      setGameState(GameState.PROCESSING_REVIEW);
      const duration = (Date.now() - startTimeRef.current) / 1000;
      const reviewData = await getBossReview(maxVolumeRef.current, duration, success, language);
      setReview(reviewData);
      setGameState(GameState.REVIEW_RECEIVED);
    }, 1500);
  }, [language]);

  const loop = () => {
    if (!analyserRef.current || !dataArrayRef.current) return;

    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    
    // Calculate average volume
    let sum = 0;
    for (let i = 0; i < dataArrayRef.current.length; i++) {
      sum += dataArrayRef.current[i];
    }
    const average = sum / dataArrayRef.current.length;
    // Normalize roughly to 0-100
    const normalizedVolume = Math.min(100, (average / 128) * 100);
    
    setVolume(normalizedVolume);
    
    // Track max volume for stats
    if (normalizedVolume > maxVolumeRef.current) {
      maxVolumeRef.current = normalizedVolume;
    }

    // Game Logic inside the loop to ensure sync
    setProgress(prev => {
      let next = prev;
      if (normalizedVolume > THRESHOLD) {
        // Boost fill rate based on how loud you are above threshold
        const intensityMultiplier = 1 + ((normalizedVolume - THRESHOLD) / 50);
        next += FILL_RATE * intensityMultiplier;
      } else {
        next -= DECAY_RATE;
      }
      
      // Clamp
      if (next < 0) next = 0;
      
      return next;
    });

    rafRef.current = requestAnimationFrame(loop);
  };

  // Check win/loss condition based on progress
  useEffect(() => {
    if (gameState === GameState.SCREAMING) {
      if (progress >= 100) {
        finishGame(true);
      }
    }
  }, [progress, gameState, finishGame]);

  const getMessage = () => {
    switch (gameState) {
      case GameState.IDLE: return t.messages.idle;
      case GameState.READY: return t.messages.ready;
      case GameState.SCREAMING: 
        if (volume < THRESHOLD) return t.messages.tooQuiet;
        if (volume < 70) return t.messages.louder;
        return t.messages.processing;
      case GameState.SUCCESS: return t.messages.success;
      case GameState.FAILED: return t.messages.failed;
      case GameState.PROCESSING_REVIEW: return t.messages.uploading;
      case GameState.REVIEW_RECEIVED: return t.messages.reviewReady;
      default: return "";
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans bg-[#2c3e50] relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
         <div className="grid grid-cols-12 h-full">
            {Array.from({length: 12}).map((_,i) => (
                <div key={i} className="border-r border-white h-full"></div>
            ))}
         </div>
      </div>

      {/* Language Toggle */}
      <button 
        onClick={toggleLanguage}
        className="absolute top-4 right-4 z-50 bg-gray-800 text-white border border-gray-600 px-3 py-1 rounded font-mono text-xs hover:bg-gray-700 transition-colors"
      >
        {language === 'en' ? '中文' : 'ENGLISH'}
      </button>

      <h1 className="text-3xl md:text-5xl font-pixel text-yellow-400 mb-8 text-center drop-shadow-[4px_4px_0_rgba(0,0,0,1)] z-10">
        {t.title}
      </h1>

      <Machine 
        volume={volume} 
        progress={progress} 
        message={getMessage()}
        isJamming={gameState === GameState.SCREAMING && progress > 10 && volume < THRESHOLD}
        language={language}
      />

      <div className="mt-8 z-10 w-full max-w-md">
        {gameState === GameState.IDLE && (
          <button 
            onClick={startAudio}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-xl shadow-[0_4px_0_rgb(30,58,138)] active:shadow-none active:translate-y-1 transition-all"
          >
            {t.buttonInit}
          </button>
        )}

        {gameState === GameState.READY && (
          <button 
            onClick={startGame}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-xl shadow-[0_4px_0_rgb(153,27,27)] active:shadow-none active:translate-y-1 transition-all animate-bounce"
          >
            {t.buttonScream}
          </button>
        )}
        
        {/* Helper text during screaming */}
        {gameState === GameState.SCREAMING && (
           <div className="text-center text-gray-400 text-sm animate-pulse">
             {t.buttonScreamHint}
           </div>
        )}

        {gameState === GameState.REVIEW_RECEIVED && review && (
          <div className="bg-white text-black p-6 rounded-lg shadow-2xl transform rotate-1 transition-all border-4 border-gray-300">
             <div className="border-b-2 border-black pb-2 mb-4 flex justify-between items-center">
                <h2 className="font-bold text-xl uppercase">{t.hrTitle}</h2>
                <span className="text-xs font-mono">{new Date().toLocaleDateString()}</span>
             </div>
             
             <div className="space-y-4">
               <div>
                 <span className="font-bold text-gray-500 text-xs uppercase">{t.ratingLabel}</span>
                 <p className="text-2xl font-pixel text-blue-800">{review.rating}</p>
               </div>
               
               <div className="bg-gray-100 p-4 rounded border-l-4 border-blue-800 italic font-serif">
                 "{review.comment}"
               </div>

               <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-gray-500 text-xs uppercase">{t.adjustmentLabel}</span>
                  <span className={`font-mono font-bold text-xl ${review.bonus >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {review.bonus >= 0 ? '+' : ''}${review.bonus.toFixed(2)}
                  </span>
               </div>
             </div>

             <button 
                onClick={() => {
                  setGameState(GameState.READY);
                  setReview(null);
                  setVolume(0);
                  setProgress(0);
                }}
                className="mt-6 w-full bg-gray-900 text-white py-3 font-mono text-sm hover:bg-gray-700 transition-colors"
             >
               {t.buttonRetry}
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;