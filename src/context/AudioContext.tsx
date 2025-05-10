
import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

// Define the type for a song
export interface Song {
  id: number;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  audioSrc: string;
  duration?: number;
}

interface AudioContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playSong: (song: Song) => void;
  togglePlayPause: () => void;
  nextSong: () => void;
  prevSong: () => void;
  setVolume: (volume: number) => void;
  seekTo: (time: number) => void;
  queue: Song[];
  addToQueue: (song: Song) => void;
  removeFromQueue: (id: number) => void;
  clearQueue: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [queue, setQueue] = useState<Song[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Check if user is authenticated
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsAuthenticated(!!data.session);
    };
    
    checkAuth();
    
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsAuthenticated(!!session);
      }
    );
    
    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);
  
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };
    
    const handleEnded = () => {
      nextSong();
    };
    
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);
  
  const playSong = async (song: Song) => {
    // Check if user is logged in
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      return;
    }
    
    if (audioRef.current) {
      // Force audio to load by resetting the source
      audioRef.current.src = "";
      // Set the new source
      audioRef.current.src = song.audioSrc;
      audioRef.current.volume = volume;
      setCurrentSong(song);
      
      console.log("Playing song:", song.title, "Source:", song.audioSrc);
      
      try {
        // Play the song
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Error playing audio:", error);
        toast.error("Failed to play song. Please try again.");
      }
    }
  };
  
  const togglePlayPause = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      return;
    }
    
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else if (currentSong) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Error playing audio:", error);
          toast.error("Failed to play song. Please try again.");
        }
      }
    }
  };
  
  const nextSong = () => {
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      return;
    }
    
    if (queue.length > 0) {
      const nextSong = queue[0];
      const newQueue = queue.slice(1);
      setQueue(newQueue);
      playSong(nextSong);
    } else {
      // If no songs in queue, stop playing
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };
  
  const prevSong = () => {
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      return;
    }
    
    if (audioRef.current && currentTime > 3) {
      // If current song has been playing for more than 3 seconds, restart it
      audioRef.current.currentTime = 0;
    } else {
      // Otherwise go to previous song if it exists in history
      // For now, just restart the current song as we don't have history tracking
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    }
  };
  
  const updateVolume = (newVolume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setVolume(newVolume);
  };
  
  const seekTo = (time: number) => {
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      return;
    }
    
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };
  
  const addToQueue = (song: Song) => {
    if (!isAuthenticated) {
      toast.error("Please login to add to queue");
      return;
    }
    
    setQueue(prev => [...prev, song]);
    toast.success(`Added "${song.title}" to queue`);
  };
  
  const removeFromQueue = (id: number) => {
    if (!isAuthenticated) {
      toast.error("Please login to modify queue");
      return;
    }
    
    setQueue(prev => prev.filter(song => song.id !== id));
  };
  
  const clearQueue = () => {
    if (!isAuthenticated) {
      toast.error("Please login to clear queue");
      return;
    }
    
    setQueue([]);
  };
  
  const value = {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    playSong,
    togglePlayPause,
    nextSong,
    prevSong,
    setVolume: updateVolume,
    seekTo,
    queue,
    addToQueue,
    removeFromQueue,
    clearQueue,
  };
  
  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};
