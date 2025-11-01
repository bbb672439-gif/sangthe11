import { useState, useEffect, useCallback, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';

interface CreativeApiSettings {
  keys: string[];
  currentIndex: number;
}

const STORAGE_KEY = 'creative-api-settings';

export function useCreativeApiKeys() {
  const [settings, setSettings] = useState<CreativeApiSettings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed.keys) && typeof parsed.currentIndex === 'number') {
          return parsed;
        }
      }
    } catch (error) {
      console.error("Failed to parse creative API settings", error);
    }
    return { keys: [], currentIndex: 0 };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const setApiKeys = (newKeys: string[]) => {
    setSettings(prev => {
      const newIndex = Math.max(0, Math.min(prev.currentIndex, newKeys.length - 1));
      return { keys: newKeys, currentIndex: newIndex };
    });
  };

  const rotateCreativeApiKey = useCallback(() => {
    setSettings(prev => {
      const validKeys = prev.keys.filter(k => k.trim() !== '');
      if (validKeys.length === 0) {
        return prev;
      }
      
      const validIndices = prev.keys
        .map((key, index) => (key.trim() !== '' ? index : -1))
        .filter(index => index !== -1);
        
      if (validIndices.length <= 1) {
          if (validIndices.length === 1 && prev.currentIndex !== validIndices[0]) {
              return { ...prev, currentIndex: validIndices[0] };
          }
        return prev;
      }
        
      const currentValidIndexPosition = validIndices.indexOf(prev.currentIndex);

      let nextValidIndex;
      if (currentValidIndexPosition === -1) {
        nextValidIndex = validIndices[0];
      } else {
        const nextPosition = (currentValidIndexPosition + 1) % validIndices.length;
        nextValidIndex = validIndices[nextPosition];
      }
      
      return { ...prev, currentIndex: nextValidIndex };
    });
  }, []);

  const effectiveApiKey = useMemo(() => {
    if (settings.keys.length > 0 && settings.currentIndex < settings.keys.length) {
      return settings.keys[settings.currentIndex];
    }
    return null;
  }, [settings]);

  const geminiService = useMemo(() => {
    if (!effectiveApiKey) return null;
    try {
      return new GoogleGenAI({ apiKey: effectiveApiKey });
    } catch (error) {
      console.error("Failed to initialize creative Gemini client:", error);
      return null;
    }
  }, [effectiveApiKey]);
  
  const hasConfiguredKeys = useMemo(() => {
    return settings.keys.some(k => k.trim() !== '');
  }, [settings]);

  return {
    creativeApiKeys: settings.keys,
    currentCreativeApiKeyIndex: settings.currentIndex,
    setCreativeApiKeys: setApiKeys,
    rotateCreativeApiKey,
    creativeGeminiService: geminiService,
    hasCreativeApiKeys: hasConfiguredKeys,
  };
}
