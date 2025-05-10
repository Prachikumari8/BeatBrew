
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SongRow } from "@/components/music/SongRow";
import { Button } from "@/components/ui/button";
import { featuredPlaylists } from "@/data/songs";
import { useAudio } from "@/context/AudioContext";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";

const PlaylistPage = () => {
  const { id } = useParams<{ id: string }>();
  const [playlist, setPlaylist] = useState(featuredPlaylists[0]);
  
  useEffect(() => {
    const playlistId = parseInt(id || "1");
    const foundPlaylist = featuredPlaylists.find(p => p.id === playlistId);
    if (foundPlaylist) {
      setPlaylist(foundPlaylist);
    }
  }, [id]);
  
  return (
    <Layout>
      <PlaylistContent playlist={playlist} />
    </Layout>
  );
};

// Separate component that will be used within the Layout (which provides the AudioProvider)
const PlaylistContent = ({ playlist }: { playlist: typeof featuredPlaylists[0] }) => {
  const { playSong, isPlaying, currentSong, togglePlayPause } = useAudio();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const navigate = useNavigate();
  
  const isPlaylistPlaying = isPlaying && playlist.songs.some(song => song.id === currentSong?.id);
  
  // Check if user is logged in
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
  
  const handlePlayAll = () => {
    if (!isAuthenticated) {
      toast.error("Please login to play music");
      navigate("/login");
      return;
    }
    
    if (playlist.songs.length > 0) {
      if (isPlaylistPlaying) {
        togglePlayPause();
      } else {
        playSong(playlist.songs[0]);
      }
    }
  };
  
  return (
    <div className="space-y-6 p-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-40 h-40 md:w-60 md:h-60 flex-shrink-0 rounded-md overflow-hidden shadow-xl ring-1 ring-white/10">
          <img 
            src={playlist.cover} 
            alt={playlist.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
          />
        </div>
        
        <div className="flex flex-col justify-end">
          <h1 className="text-xs uppercase text-muted-foreground mb-1">Playlist</h1>
          <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-music-primary to-music-light bg-clip-text text-transparent">{playlist.title}</h2>
          <p className="text-muted-foreground mb-4">{playlist.description}</p>
          <p className="text-sm text-muted-foreground mb-4">{playlist.songs.length} songs</p>
          
          <Button onClick={handlePlayAll} size="lg" className="w-32 bg-music-primary hover:bg-music-primary/90">
            {isPlaylistPlaying && isPlaying ? "Pause" : "Play All"}
          </Button>
        </div>
      </div>
      
      <div className="bg-card rounded-md overflow-hidden shadow-lg">
        <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto] gap-4 px-4 py-3 border-b border-border text-sm text-muted-foreground">
          <div className="w-8 text-center">#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div>Duration</div>
        </div>
        
        <div className="space-y-1 p-1">
          {isAuthenticated ? (
            playlist.songs.map((song, index) => (
              <SongRow 
                key={song.id} 
                song={song} 
                index={index} 
              />
            ))
          ) : (
            <div className="p-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-medium mb-2">Login Required</h3>
                  <p className="text-muted-foreground mb-4">You need to be logged in to play music</p>
                  <Button onClick={() => navigate('/login')} className="bg-music-primary hover:bg-music-primary/90">
                    Login Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
