import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../translations';

interface MachineProps {
  volume: number;
  progress: number;
  message: string;
  isJamming: boolean;
  language: Language;
}

export const Machine: React.FC<MachineProps> = ({ volume, progress, message, isJamming, language }) => {
  const t = getTranslation(language);
  
  // Calculate LED lights based on volume
  const totalLeds = 10;
  const activeLeds = Math.ceil((volume / 100) * totalLeds);

  return (
    <div className="relative w-full max-w-md mx-auto p-8 bg-machine-gray rounded-3xl shadow-2xl border-b-8 border-r-8 border-machine-dark">
      {/* Brand Label */}
      <div className="absolute top-4 right-6 text-machine-dark font-pixel text-xs opacity-50">
        {t.brand}
      </div>

      {/* Screen */}
      <div className="bg-black p-4 rounded-lg mb-6 border-4 border-gray-600 h-32 flex items-center justify-center relative overflow-hidden">
        <div className="text-green-500 font-mono text-center z-10 text-lg leading-relaxed typing-effect">
          {message}
        </div>
        {/* Scan lines effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent bg-[length:100%_4px] pointer-events-none animate-pulse"></div>
      </div>

      {/* Card Slot Area */}
      <div className="relative bg-gray-800 h-12 w-3/4 mx-auto rounded-full mb-8 shadow-inner border border-gray-600 flex items-center justify-center overflow-hidden">
        <div 
          className="h-full bg-yellow-400 transition-all duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white mix-blend-difference">
          {t.punching}
        </div>
      </div>

      {/* Volume Meter (LEDs) */}
      <div className="flex justify-between px-4 mb-4">
        {Array.from({ length: totalLeds }).map((_, i) => (
          <div
            key={i}
            className={`w-4 h-8 rounded-sm transition-colors duration-75 ${
              i < activeLeds
                ? i > 7 ? 'bg-led-red shadow-[0_0_10px_rgba(231,76,60,0.8)]' : 'bg-led-green shadow-[0_0_10px_rgba(46,204,113,0.8)]'
                : 'bg-led-off'
            }`}
          />
        ))}
      </div>
       <div className="text-center font-mono text-xs text-gray-600 mt-2">
          {t.sensor}
       </div>

      {/* Physical Shake Effect when jamming */}
      {isJamming && (
        <div className="absolute inset-0 pointer-events-none border-4 border-red-500/50 rounded-3xl animate-ping"></div>
      )}
    </div>
  );
};