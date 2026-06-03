"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface AudioContextType {
  isPlaying: boolean;
  toggleAudio: () => void;
  fadeInAudio: () => void;
  fadeOutAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const targetVolume = 0.35;
  const fadeDuration = 1500; // 1.5 seconds

  // Initialize Audio
  useEffect(() => {
    // Create HTML5 Audio instance
    const audio = new Audio("/got.mp3");
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    // Check localStorage preference
    const savedPreference = localStorage.getItem("got-audio-enabled");
    
    const startPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        fadeInAudio();
      } catch (err) {
        console.log("Autoplay blocked. Waiting for user interaction to restore audio preference.");
        // Set up first interaction fallback if preference is enabled
        const handleFirstInteraction = async () => {
          try {
            await audio.play();
            setIsPlaying(true);
            fadeInAudio();
            cleanupInteractionListeners();
          } catch (e) {
            console.error("Audio playback failed on interaction:", e);
          }
        };

        const cleanupInteractionListeners = () => {
          document.removeEventListener("click", handleFirstInteraction);
          document.removeEventListener("keydown", handleFirstInteraction);
          document.removeEventListener("touchstart", handleFirstInteraction);
        };

        document.addEventListener("click", handleFirstInteraction);
        document.addEventListener("keydown", handleFirstInteraction);
        document.addEventListener("touchstart", handleFirstInteraction);
      }
    };

    if (savedPreference === "true") {
      startPlay();
    }

    return () => {
      // Cleanup to prevent memory leaks
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeInAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    audio.volume = Math.max(0, audio.volume);
    
    // Ensure it is playing
    if (audio.paused) {
      audio.play().catch(err => console.error("Play failed during fade in:", err));
    }

    const stepTime = 50; // ms
    const totalSteps = fadeDuration / stepTime;
    const volumeStep = targetVolume / totalSteps;

    fadeIntervalRef.current = setInterval(() => {
      if (audio.volume + volumeStep >= targetVolume) {
        audio.volume = targetVolume;
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      } else {
        audio.volume += volumeStep;
      }
    }, stepTime);
  };

  const fadeOutAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    const stepTime = 50; // ms
    const totalSteps = fadeDuration / stepTime;
    const volumeStep = targetVolume / totalSteps;

    fadeIntervalRef.current = setInterval(() => {
      if (audio.volume - volumeStep <= 0) {
        audio.volume = 0;
        audio.pause();
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      } else {
        audio.volume -= volumeStep;
      }
    }, stepTime);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeOutAudio();
      setIsPlaying(false);
      localStorage.setItem("got-audio-enabled", "false");
    } else {
      fadeInAudio();
      setIsPlaying(true);
      localStorage.setItem("got-audio-enabled", "true");
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, toggleAudio, fadeInAudio, fadeOutAudio }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};
