
import { useRef } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useAudio, Song } from "@/context/AudioContext";
import { formatTime } from "@/data/songs";




export const MusicPlayer = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlayPause,
    nextSong,
    prevSong,
    setVolume,
    seekTo,
  } = useAudio();
  
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const clickPosition = e.clientX - rect.left;
      const clickPercentage = clickPosition / rect.width;
      const seekTime = clickPercentage * duration;
      seekTo(seekTime);
    }
  };
  
  if (!currentSong) {
    return (
      <div className="h-20 bg-card border-t border-border flex items-center justify-center text-muted-foreground">
        No song currently playing
      </div>
    );
  }
  
  return (
    <div className="h-20 bg-card border-t border-border p-3 flex items-center px-4">
      {/* Song info */}
      <div className="flex items-center gap-3 w-1/4">
        <div className="w-12 h-12 rounded overflow-hidden">
          <img 
            src={currentSong.cover} 
            alt={currentSong.title}
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="hidden xs:block overflow-hidden">
          <div className="font-medium truncate">{currentSong.title}</div>
          <div className="text-xs text-muted-foreground truncate">{currentSong.artist}</div>
        </div>
      </div>
      
      {/* Player controls */}
      <div className="flex flex-1 flex-col items-center justify-center gap-1 px-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            onClick={prevSong}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m11 17-5-5 5-5" />
              <path d="m18 17-5-5 5-5" />
            </svg>
          </Button>
          
          <Button 
            variant="outline"
            size="icon" 
            className="rounded-full"
            onClick={togglePlayPause}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            onClick={nextSong}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 17 5-5-5-5" />
              <path d="m13 17 5-5-5-5" />
            </svg>
          </Button>
        </div>
        
        <div className="w-full flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">{formatTime(currentTime)}</span>
          <div 
            ref={progressRef}
            className="flex-1 h-1 bg-muted rounded-full overflow-hidden cursor-pointer"
            onClick={handleProgressClick}
          >
            <div 
              className="h-full bg-primary"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
          <span className="text-muted-foreground">{formatTime(duration)}</span>
        </div>
      </div>
      
      {/* Volume control */}
      <div className="hidden md:flex items-center gap-2 w-1/4 justify-end">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
        <Slider 
          value={[volume * 100]} 
          min={0} 
          max={100} 
          step={1}
          onValueChange={(value) => setVolume(value[0] / 100)}
          className="w-24" 
        />
      </div>
    </div>
  );
};
