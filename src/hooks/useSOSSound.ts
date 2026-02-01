import { useCallback, useRef } from "react";

export function useSOSSound() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isPlayingRef = useRef(false);

  const playSOSSound = useCallback(() => {
    if (isPlayingRef.current) return;

    try {
      // Create audio context
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioContext = audioContextRef.current;

      // Create oscillator for alarm sound
      oscillatorRef.current = audioContext.createOscillator();
      gainNodeRef.current = audioContext.createGain();

      const oscillator = oscillatorRef.current;
      const gainNode = gainNodeRef.current;

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Set up alarm pattern - alternating frequencies
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      
      // Create alternating pattern
      const duration = 5; // seconds
      for (let i = 0; i < duration * 4; i++) {
        const time = audioContext.currentTime + (i * 0.25);
        oscillator.frequency.setValueAtTime(i % 2 === 0 ? 800 : 600, time);
      }

      // Set volume
      gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);

      isPlayingRef.current = true;

      // Clean up after sound finishes
      oscillator.onended = () => {
        isPlayingRef.current = false;
      };
    } catch (error) {
      console.error("Failed to play SOS sound:", error);
    }
  }, []);

  const stopSOSSound = useCallback(() => {
    try {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      isPlayingRef.current = false;
    } catch (error) {
      console.error("Failed to stop SOS sound:", error);
    }
  }, []);

  return {
    playSOSSound,
    stopSOSSound,
    isPlaying: isPlayingRef.current,
  };
}
