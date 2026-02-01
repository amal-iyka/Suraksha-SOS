import { useState, useEffect, useCallback } from "react";
import { UserPreferences } from "@/types";
import { Language } from "@/lib/translations";

const STORAGE_KEY = "sos_user_preferences";

const defaultPreferences: UserPreferences = {
  language: "en",
  silentMode: false,
  hasCompletedOnboarding: false,
};

export function usePreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setPreferences({ ...defaultPreferences, ...JSON.parse(stored) });
      } catch (e) {
        console.error("Failed to parse preferences", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    }
  }, [preferences, isLoaded]);

  const updatePreferences = useCallback((updates: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    updatePreferences({ language });
  }, [updatePreferences]);

  const toggleSilentMode = useCallback(() => {
    setPreferences((prev) => ({ ...prev, silentMode: !prev.silentMode }));
  }, []);

  const completeOnboarding = useCallback(() => {
    updatePreferences({ hasCompletedOnboarding: true });
  }, [updatePreferences]);

  return {
    preferences,
    isLoaded,
    updatePreferences,
    setLanguage,
    toggleSilentMode,
    completeOnboarding,
  };
}
