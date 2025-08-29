import { useState, useEffect, useMemo, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';
import { Perceptron } from '../lib/perceptron';
import { generatePhrases } from '../services/geminiService';
import type { UserData, Phrase, TrackedPhrase } from '../types';

// Simple hashing function for a unique ID
const simpleHash = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString();
};

const FEATURES_COUNT = 2; // timesSeen, timesCorrect

export const useLearningEngine = (userData: UserData) => {
  const storageKey = `learning-progress-${userData.nativeLanguage}-${userData.targetLanguage}`;
  const [allPhrases, setAllPhrases] = useLocalStorage<TrackedPhrase[]>(storageKey, []);
  const [deck, setDeck] = useState<TrackedPhrase[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const perceptron = useMemo(() => new Perceptron(FEATURES_COUNT), []);

  const buildDeck = useCallback(() => {
    // Sort phrases by mastery level (ascending) to prioritize weaker phrases
    const sortedPhrases = [...allPhrases].sort((a, b) => a.mastery - b.mastery);
    setDeck(sortedPhrases.slice(0, 10));
  }, [allPhrases]);

  const fetchAndAddNewPhrases = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newPhrases = await generatePhrases(userData.nativeLanguage, userData.targetLanguage, allPhrases);
      const trackedNewPhrases: TrackedPhrase[] = newPhrases.map(p => ({
        ...p,
        id: simpleHash(p.native),
        timesSeen: 0,
        timesCorrect: 0,
        lastReviewed: 0,
        mastery: 0.5, // Start with neutral mastery
      }));

      // Filter out any duplicates that might have been generated
      const uniqueNewPhrases = trackedNewPhrases.filter(
        (newP) => !allPhrases.some((existingP) => existingP.id === newP.id)
      );

      setAllPhrases(prev => [...prev, ...uniqueNewPhrases]);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [userData.nativeLanguage, userData.targetLanguage, allPhrases, setAllPhrases]);

  // Initial load and deck building
  useEffect(() => {
    if (allPhrases.length < 10) {
      fetchAndAddNewPhrases();
    } else {
      buildDeck();
    }
  }, [allPhrases.length]); // Re-run only if the total number of phrases changes significantly

  useEffect(() => {
    buildDeck();
  }, [allPhrases, buildDeck]);

  const recordAnswer = (phraseId: string, knewIt: boolean) => {
    const updatedPhrases = allPhrases.map(p => {
      if (p.id === phraseId) {
        const updatedPhrase = {
          ...p,
          timesSeen: p.timesSeen + 1,
          timesCorrect: p.timesCorrect + (knewIt ? 1 : 0),
          lastReviewed: Date.now(),
        };

        const features = [updatedPhrase.timesSeen, updatedPhrase.timesCorrect];
        const target = knewIt ? 1 : 0;
        
        // Train the model
        perceptron.train(features, target);
        
        // Update mastery score based on new prediction
        updatedPhrase.mastery = perceptron.predict(features);
        
        return updatedPhrase;
      }
      return p;
    });
    setAllPhrases(updatedPhrases);
  };

  return { deck, recordAnswer, isLoading, error, needsMorePhrases: deck.length < 5 };
};
