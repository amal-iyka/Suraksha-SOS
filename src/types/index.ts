export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  isPrimary: boolean;
}

export interface UserPreferences {
  language: "en" | "hi" | "ta" | "te" | "bn";
  silentMode: boolean;
  hasCompletedOnboarding: boolean;
}

export interface SOSLog {
  id: string;
  timestamp: number;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  contactsCalled: string[];
  smsSent: boolean;
}
