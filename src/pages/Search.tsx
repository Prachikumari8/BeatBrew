
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { hindiSongs } from "@/data/songs";
import { SongRow } from "@/components/music/SongRow";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredSongs = searchQuery.length > 0
    ? hindiSongs.filter(song => 
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (song.album && song.album.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];
  
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold mb-6">Search</h1>
        
        <div className="max-w-md">
          <Input
            type="text"
            placeholder="Search for songs, artists or albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-muted/50"
          />
        </div>
        
        {searchQuery.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-2">Search Results ({filteredSongs.length})</h2>
            
            {filteredSongs.length > 0 ? (
              <div className="space-y-1 rounded-md overflow-hidden bg-card">
                {filteredSongs.map((song) => (
                  <SongRow key={song.id} song={song} showIndex={false} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                No results found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
        
        {searchQuery.length === 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            <div className="bg-primary/20 p-6 rounded-lg hover:bg-primary/30 transition-colors cursor-pointer">
              <h3 className="font-medium">Hindi Pop</h3>
            </div>
            <div className="bg-music-secondary/20 p-6 rounded-lg hover:bg-music-secondary/30 transition-colors cursor-pointer">
              <h3 className="font-medium">Romantic</h3>
            </div>
            <div className="bg-primary/10 p-6 rounded-lg hover:bg-primary/20 transition-colors cursor-pointer">
              <h3 className="font-medium">Bollywood</h3>
            </div>
            <div className="bg-music-secondary/10 p-6 rounded-lg hover:bg-music-secondary/20 transition-colors cursor-pointer">
              <h3 className="font-medium">Party</h3>
            </div>
            <div className="bg-primary/15 p-6 rounded-lg hover:bg-primary/25 transition-colors cursor-pointer">
              <h3 className="font-medium">Classical</h3>
            </div>
            <div className="bg-music-secondary/15 p-6 rounded-lg hover:bg-music-secondary/25 transition-colors cursor-pointer">
              <h3 className="font-medium">Devotional</h3>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Search;
