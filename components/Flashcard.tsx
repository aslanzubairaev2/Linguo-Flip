import React, { useState, useEffect } from 'react';

interface FlashcardProps {
  nativePhrase: string;
  translatedPhrase: string;
  nativeLanguage: string;
  targetLanguage: string;
  isFlipped: boolean;
  onFlip: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ nativePhrase, translatedPhrase, nativeLanguage, targetLanguage, isFlipped, onFlip }) => {

  const flipStyles = `
    .perspective-1000 { perspective: 1000px; }
    .transform-style-preserve-3d { transform-style: preserve-3d; }
    .rotate-y-180 { transform: rotateY(180deg); }
    .backface-hidden { backface-visibility: hidden; }
  `;

  return (
    <>
      <style>{flipStyles}</style>
      <div className="w-full h-56 perspective-1000 animate-fade-in" onClick={onFlip} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' || e.key === ' ' ? onFlip() : null} aria-live="polite">
        <div
          className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front of the card */}
          <div className="absolute w-full h-full backface-hidden bg-white/10 backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center p-6 cursor-pointer border border-white/20">
            <p className="text-gray-300 text-sm mb-2 capitalize">{nativeLanguage}</p>
            <p className="text-2xl font-semibold text-center text-white">{nativePhrase}</p>
          </div>

          {/* Back of the card */}
          <div className="absolute w-full h-full backface-hidden bg-purple-500/10 backdrop-blur-lg rounded-2xl flex flex-col justify-center items-center p-6 cursor-pointer border border-purple-400/20 transform rotate-y-180">
            <p className="text-purple-300 text-sm mb-2 capitalize">{targetLanguage}</p>
            <p className="text-2xl font-semibold text-center text-white">{translatedPhrase}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Flashcard;
