
import { useNavigate } from "react-router-dom";
import { Playlist } from "@/data/songs";

interface PlaylistCardProps {
  playlist: Playlist;
}

export const PlaylistCard = ({ playlist }: PlaylistCardProps) => {
  const navigate = useNavigate();
  
  return (
    <div 
      className="music-card flex flex-col hover:scale-105 transition-all duration-300 bg-card/80 backdrop-blur-sm"
      onClick={() => navigate(`/playlist/${playlist.id}`)}
    >
      <div className="aspect-square rounded-lg overflow-hidden mb-3 shadow-lg ring-1 ring-white/10">
        <img 
          src={playlist.cover} 
          alt={playlist.title}
          className="w-full h-full object-cover hover:opacity-80 transition-opacity" 
        />
      </div>
      <h3 className="font-medium truncate text-music-light">{playlist.title}</h3>
      <p className="text-sm text-muted-foreground truncate">{playlist.description}</p>
    </div>
  );
};
