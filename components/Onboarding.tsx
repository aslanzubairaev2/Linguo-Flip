import React, { useState } from 'react';
import type { UserData } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

const languages = [
  "Arabic",
  "Syrian Arabic",
  "Bengali",
  "Chinese (Mandarin)",
  "Czech",
  "Danish",
  "Dutch",
  "English",
  "Filipino (Tagalog)",
  "Finnish",
  "French",
  "German",
  "Greek",
  "Hebrew",
  "Hindi",
  "Indonesian",
  "Italian",
  "Japanese",
  "Korean",
  "Malay",
  "Norwegian",
  "Polish",
  "Portuguese",
  "Russian",
  "Spanish",
  "Swahili",
  "Swedish",
  "Thai",
  "Turkish",
  "Ukrainian",
  "Vietnamese",
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [nativeLanguage, setNativeLanguage] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && nativeLanguage.trim() && targetLanguage.trim()) {
      if (nativeLanguage === targetLanguage) {
        alert("Native and target languages can't be the same!");
        return;
      }
      onComplete({ name, nativeLanguage, targetLanguage });
    }
  };
  
  const selectClassName = "w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300 appearance-none";

  return (
    <div className="w-full max-w-md mx-auto bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-purple-500/20 p-8 text-center animate-fade-in">
      <div className="flex justify-center items-center mb-6">
        <SparklesIcon className="w-10 h-10 text-purple-400 mr-3"/>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Welcome to Gemini Flashcards
        </h1>
      </div>
      <p className="text-gray-400 mb-8">Let's get you set up for learning.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="What's your name?"
          className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          required
        />
        <select
          value={nativeLanguage}
          onChange={(e) => setNativeLanguage(e.target.value)}
          className={selectClassName}
          required
        >
            <option value="" disabled>Your native language</option>
            {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
        </select>
        <select
          value={targetLanguage}
          onChange={(e) => setTargetLanguage(e.target.value)}
          className={selectClassName}
          required
        >
            <option value="" disabled>Language to learn</option>
            {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
        </select>
        <button
          type="submit"
          className="w-full py-3 px-4 font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-pink-500 transform hover:scale-105 active:scale-100 transition duration-300"
        >
          Start Learning
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
