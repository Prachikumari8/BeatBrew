
import { useState, useEffect } from "react";
import { useAudio, Song } from "@/context/AudioContext";
import { formatTime } from "@/data/songs";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

interface SongRowProps {
  song: Song;
  index?: number;
  showIndex?: boolean;
}

export const SongRow = ({ song, index, showIndex = true }: SongRowProps) => {
  const { currentSong, isPlaying, playSong, togglePlayPause, addToQueue } = useAudio();
  const [showOptions, setShowOptions] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const navigate = useNavigate();
  
  const isActive = currentSong?.id === song.id;
  
  // Check authentication status when component mounts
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
  
  const handlePlayPause = async () => {
    // Check if user is logged in
    const { data } = await supabase.auth.getSession();
    const isLoggedIn = !!data.session;
    
    if (!isLoggedIn) {
      toast.error("Please login to play music");
      navigate("/login");
      return;
    }
    
    if (isActive) {
      togglePlayPause();
    } else {
      playSong(song);
    }
  };
  
  return (
    <div 
      className={cn(
        "song-row grid grid-cols-[auto_auto_1fr_auto] md:grid-cols-[auto_auto_1fr_auto_auto] gap-3 p-3 rounded-md hover:bg-card-foreground/5 transition-colors",
        isActive && "bg-card-foreground/10"
      )}
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => setShowOptions(false)}
    >
      {showIndex && (
        <div className="w-8 flex justify-center items-center text-muted-foreground">
          {showOptions && isActive ? (
            <button onClick={handlePlayPause}>
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              )}
            </button>
          ) : showOptions ? (
            <button onClick={handlePlayPause}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          ) : (
            index !== undefined ? index + 1 : "•"
          )}
        </div>
      )}
      
      <div className="w-10 h-10 rounded overflow-hidden shadow-md">
        <img 
          src={song.cover} 
          alt={song.title}
          className="w-full h-full object-cover hover:opacity-80 transition-all duration-300" 
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className={cn(
          "truncate font-medium",
          isActive && "text-primary"
        )}>
          {song.title}
        </div>
        <div className="truncate text-sm text-muted-foreground">
          {song.artist}
        </div>
      </div>
      
      {song.album && (
        <div className="hidden md:block truncate text-sm text-muted-foreground max-w-[200px]">
          {song.album}
        </div>
      )}
      
      <div className="flex items-center gap-2">
        {showOptions && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              
              // Check if user is logged in
              supabase.auth.getSession().then(({ data }) => {
                const isLoggedIn = !!data.session;
                
                if (!isLoggedIn) {
                  toast.error("Please login to add songs to queue");
                  navigate("/login");
                  return;
                }
                
                addToQueue(song);
              });
            }}
            className="p-1.5 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 6.65685 16.3431 8 18 8Z" />
              <path d="M6 15C7.65685 15 9 13.6569 9 12C9 10.3431 7.65685 9 6 9C4.34315 9 3 10.3431 3 12C3 13.6569 4.34315 15 6 15Z" />
              <path d="M18 22C19.6569 22 21 20.6569 21 19C21 17.3431 19.6569 16 18 16C16.3431 16 15 17.3431 15 19C15 20.6569 16.3431 22 18 22Z" />
              <path d="M9 12H15" />
              <path d="M9 12V5H15V12" />
              <path d="M9 12V19H15" />
            </svg>
          </button>
        )}
        <div className="text-sm text-muted-foreground">
          {formatTime(song.duration || 0)}
        </div>
      </div>
    </div>
  );
};
