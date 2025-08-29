import React, { useState, useEffect } from 'react';
import Flashcard from './Flashcard';
import LoadingSpinner from './LoadingSpinner';
import SettingsModal from './SettingsModal';
import { useLearningEngine } from '../hooks/useLearningEngine';
import type { UserData } from '../types';
import { SettingsIcon } from './icons/SettingsIcon';

interface FlashcardViewProps {
  userData: UserData;
  onReset: () => void;
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ userData, onReset }) => {
  const { deck, recordAnswer, isLoading, error } = useLearningEngine(userData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const currentPhrase = deck[currentIndex];

  const handleNextCard = (knewIt: boolean) => {
    if (!currentPhrase) return;
    recordAnswer(currentPhrase.id, knewIt);
    
    // Animate to next card
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % deck.length);
    }, 300); // Wait for flip back animation
  };

  useEffect(() => {
    setIsFlipped(false);
    // When deck is refreshed, reset to the first card
    setCurrentIndex(0);
  }, [deck]);

  const AnswerButtons = () => (
    <div className="flex justify-center space-x-4 w-full animate-fade-in">
      <button
        onClick={() => handleNextCard(false)}
        className="py-3 px-6 font-bold text-white bg-red-600/80 rounded-full hover:bg-red-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500 transform hover:scale-105 active:scale-100 transition duration-300"
      >
        I Forgot
      </button>
      <button
        onClick={() => handleNextCard(true)}
        className="py-3 px-8 font-bold text-white bg-green-600/80 rounded-full hover:bg-green-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transform hover:scale-105 active:scale-100 transition duration-300"
      >
        I Knew It!
      </button>
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center justify-between text-center p-4 h-full">
      <div className="absolute top-4 right-4 z-10">
        <button onClick={() => setIsSettingsOpen(true)} className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Open Settings">
          <SettingsIcon className="w-6 h-6" />
        </button>
      </div>

      <header className="mb-8 self-start w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Hello, {userData.name}!
        </h1>
        <p className="text-gray-400 mt-1 text-sm sm:text-base">
          Tap the card to flip it. Let's learn {userData.targetLanguage}!
        </p>
      </header>

      <main className="flex-grow flex flex-col justify-center items-center w-full">
        {isLoading && !currentPhrase ? (
          <div className="w-full h-56 flex flex-col justify-center items-center">
            <LoadingSpinner />
            <p className="mt-4 text-gray-400">Generating your first phrases...</p>
          </div>
        ) : error ? (
          <div className="w-full h-56 flex flex-col justify-center items-center bg-red-900/20 border border-red-500/50 rounded-lg p-4">
            <p className="text-red-400">Error</p>
            <p className="text-gray-300 mt-2">{error}</p>
          </div>
        ) : currentPhrase ? (
          <Flashcard
            key={currentPhrase.id}
            nativePhrase={currentPhrase.native}
            translatedPhrase={currentPhrase.translated}
            nativeLanguage={userData.nativeLanguage}
            targetLanguage={userData.targetLanguage}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped(!isFlipped)}
          />
        ) : (
             <div className="w-full h-56 flex flex-col justify-center items-center">
                <p className="text-gray-400">No phrases available. Check your connection or settings.</p>
            </div>
        )}
      </main>

      <footer className="mt-8 h-16 w-full flex items-center justify-center">
        {isFlipped && !isLoading && currentPhrase && <AnswerButtons />}
      </footer>
      
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onReset={onReset}
        userData={userData}
      />
    </div>
  );
};

export default FlashcardView;
