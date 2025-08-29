export interface UserData {
  name: string;
  nativeLanguage: string;
  targetLanguage: string;
}

export interface Phrase {
  native: string;
  translated: string;
}

export interface TrackedPhrase extends Phrase {
  id: string; // A unique identifier, e.g., a hash of the native phrase
  timesSeen: number;
  timesCorrect: number;
  lastReviewed: number; // timestamp
  mastery: number; // A score from 0 to 1, calculated by the learning model
}
