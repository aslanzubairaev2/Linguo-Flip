
import React, { useState, useEffect, useCallback } from 'react';
import Onboarding from './components/Onboarding';
import FlashcardView from './components/FlashcardView';
import useLocalStorage from './hooks/useLocalStorage';
import type { UserData } from './types';

const App: React.FC = () => {
  const [userData, setUserData] = useLocalStorage<UserData | null>('userData', null);

  const handleOnboardingComplete = (data: UserData) => {
    setUserData(data);
  };
  
  const handleReset = () => {
    setUserData(null);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4 font-sans">
      {!userData ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <FlashcardView userData={userData} onReset={handleReset} />
      )}
    </div>
  );
};

export default App;
