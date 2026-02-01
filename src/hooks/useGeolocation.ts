import { useState, useCallback } from "react";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  isLoading: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
    isLoading: false,
  });

  const getCurrentPosition = useCallback((): Promise<{ latitude: number; longitude: number } | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setState((prev) => ({ ...prev, error: "Geolocation not supported" }));
        resolve(null);
        return;
      }

      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setState({
            latitude,
            longitude,
            error: null,
            isLoading: false,
          });
          resolve({ latitude, longitude });
        },
        (error) => {
          setState({
            latitude: null,
            longitude: null,
            error: error.message,
            isLoading: false,
          });
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }, []);

  const getLocationString = useCallback(() => {
    if (state.latitude && state.longitude) {
      return `https://maps.google.com/?q=${state.latitude},${state.longitude}`;
    }
    return null;
  }, [state.latitude, state.longitude]);

  return {
    ...state,
    getCurrentPosition,
    getLocationString,
  };
}
