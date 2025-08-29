import { GoogleGenAI, Type } from "@google/genai";
import type { Phrase, TrackedPhrase } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePhrases = async (nativeLanguage: string, targetLanguage: string, existingPhrases: TrackedPhrase[]): Promise<Phrase[]> => {
  try {
    const existingNativePhrases = existingPhrases.map(p => p.native).join(', ');
    const prompt = `You are a language learning assistant. Generate 10 common, useful, and simple phrases for a beginner.
The user's native language is "${nativeLanguage}".
The language they want to learn is "${targetLanguage}".

The user already knows these phrases, so please provide different ones: ${existingNativePhrases}.

Provide the phrases in both the native language and the target language.
The phrases should be something a tourist or a new learner would find helpful.
Keep the phrases relatively short.`;

    const schema = {
      type: Type.ARRAY,
      items: {
          type: Type.OBJECT,
          properties: {
            native: {
              type: Type.STRING,
              description: `The phrase in the user's native language: ${nativeLanguage}`,
            },
            translated: {
              type: Type.STRING,
              description: `The phrase translated into the target language: ${targetLanguage}`,
            },
          },
          required: ['native', 'translated'],
      }
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
        },
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString) as Phrase[];
    
    if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
    } else {
        throw new Error("Invalid phrase format received from API.");
    }
  } catch (error) {
    console.error("Error generating phrases with Gemini:", error);
    throw new Error("Failed to generate new phrases. Please check your API key and try again.");
  }
};
